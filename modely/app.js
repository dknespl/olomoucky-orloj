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
var Tl="180",Bn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Hn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},El=0,la=1,Al=2;var ca=1,Rl=2,mn=3,Ci=0,Xt=1,Lt=2,Gn=0,ts=1,ha=2,ua=3,da=4,Cl=5,Ii=100,Il=101,Pl=102,kl=103,Dl=104,Ll=200,Ul=201,Nl=202,zl=203,Fl=204,Ol=205,Bl=206,Hl=207,Gl=208,Wl=209,Vl=210,Xl=211,jl=212,ql=213,Zl=214,qs=0,Zs=1,Ys=2,ns=3,Ks=4,Js=5,$s=6,Qs=7,Yl=0,Kl=1,Jl=2,ln=0,$l=1,Ql=2,ec=3,tc=4,nc=5,ic=6,sc=7;var Pi=301,ei=302,ki=303,er=304,is=306,fa=1000,rc=1001,ac=1002,Di=1003,oc=1004;var ss=1005;var gn=1006,tr=1007;var Li=1008;var Wn=1009,lc=1010,cc=1011,rs=1012,pa=1013,Ui=1014,_n=1015,as=1016,ma=1017,ga=1018,Ni=1020,hc=35902,uc=35899,dc=1021,fc=1022,jt=1023,nr=1026,os=1027,pc=1028,_a=1029,mc=1030,va=1031;var ya=1033,ir=33776,sr=33777,rr=33778,ar=33779,xa=35840,ba=35841,Sa=35842,Ma=35843,wa=36196,Ta=37492,Ea=37496,Aa=37808,Ra=37809,Ca=37810,Ia=37811,Pa=37812,ka=37813,Da=37814,La=37815,Ua=37816,Na=37817,za=37818,Fa=37819,Oa=37820,Ba=37821,Ha=36492,Ga=36494,Wa=36495,Va=36283,Xa=36284,ja=36285,qa=36286;var gc=3201;var _c=0,vc=1,ti="",Za="srgb",ls="srgb-linear",Ya="linear",it="srgb";var yc=512,xc=513,bc=514,Ka=515,Sc=516,Mc=517,wc=518,Tc=519;var Ja="300 es",$a=2000;class Rn{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var St=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rl=1234567,$i=Math.PI/180,Ai=180/Math.PI;function zi(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(St[e&255]+St[e>>8&255]+St[e>>16&255]+St[e>>24&255]+"-"+St[t&255]+St[t>>8&255]+"-"+St[t>>16&15|64]+St[t>>24&255]+"-"+St[n&63|128]+St[n>>8&255]+"-"+St[n>>16&255]+St[n>>24&255]+St[i&255]+St[i>>8&255]+St[i>>16&255]+St[i>>24&255]).toLowerCase()}function je(e,t,n){return Math.max(t,Math.min(n,e))}function Qa(e,t){return(e%t+t)%t}function ou(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function lu(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function Qi(e,t,n){return(1-n)*e+n*t}function cu(e,t,n,i){return Qi(e,t,1-Math.exp(-n*i))}function hu(e,t=1){return t-Math.abs(Qa(e,t*2)-t)}function uu(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function du(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function fu(e,t){return e+Math.floor(Math.random()*(t-e+1))}function pu(e,t){return e+Math.random()*(t-e)}function mu(e){return e*(0.5-Math.random())}function gu(e){if(e!==void 0)rl=e;let t=rl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _u(e){return e*$i}function vu(e){return e*Ai}function yu(e){return(e&e-1)===0&&e!==0}function xu(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function bu(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Su(e,t,n,i,s){let{cos:r,sin:o}=Math,a=r(n/2),l=o(n/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),m=r((i-t)/2),y=o((i-t)/2);switch(s){case"XYX":e.set(a*h,l*u,l*d,a*c);break;case"YZY":e.set(l*d,a*h,l*u,a*c);break;case"ZXZ":e.set(l*u,l*d,a*h,a*c);break;case"XZX":e.set(a*h,l*y,l*m,a*c);break;case"YXY":e.set(l*m,a*h,l*y,a*c);break;case"ZYZ":e.set(l*y,l*m,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ti(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error("Invalid component type.")}}function Pt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error("Invalid component type.")}}var eo={DEG2RAD:$i,RAD2DEG:Ai,generateUUID:zi,clamp:je,euclideanModulo:Qa,mapLinear:ou,inverseLerp:lu,lerp:Qi,damp:cu,pingpong:hu,smoothstep:uu,smootherstep:du,randInt:fu,randFloat:pu,randFloatSpread:mu,seededRandom:gu,degToRad:_u,radToDeg:vu,isPowerOfTwo:yu,ceilPowerOfTwo:xu,floorPowerOfTwo:bu,setQuaternionFromProperEuler:Su,normalize:Pt,denormalize:Ti};class Oe{constructor(e=0,t=0){Oe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class cn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,o){let a=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r+0],d=s[r+1],m=s[r+2],y=s[r+3];if(o===0){e[t+0]=a,e[t+1]=l,e[t+2]=c,e[t+3]=h;return}if(o===1){e[t+0]=u,e[t+1]=d,e[t+2]=m,e[t+3]=y;return}if(h!==y||a!==u||l!==d||c!==m){let v=1-o,f=a*u+l*d+c*m+h*y,p=f>=0?1:-1,A=1-f*f;if(A>Number.EPSILON){let T=Math.sqrt(A),L=Math.atan2(T,f*p);v=Math.sin(v*L)/T,o=Math.sin(o*L)/T}let x=o*p;if(a=a*v+u*x,l=l*v+d*x,c=c*v+m*x,h=h*v+y*x,v===1-o){let T=1/Math.sqrt(a*a+l*l+c*c+h*h);a*=T,l*=T,c*=T,h*=T}}e[t]=a,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let o=n[i],a=n[i+1],l=n[i+2],c=n[i+3],h=s[r],u=s[r+1],d=s[r+2],m=s[r+3];return e[t]=o*m+c*h+a*d-l*u,e[t+1]=a*m+c*u+l*h-o*d,e[t+2]=l*m+c*d+o*u-a*h,e[t+3]=c*m-o*h-a*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:o,sin:a}=Math,l=o(n/2),c=o(i/2),h=o(s/2),u=a(n/2),d=a(i/2),m=a(s/2);switch(r){case"XYZ":this._x=u*c*h+l*d*m,this._y=l*d*h-u*c*m,this._z=l*c*m+u*d*h,this._w=l*c*h-u*d*m;break;case"YXZ":this._x=u*c*h+l*d*m,this._y=l*d*h-u*c*m,this._z=l*c*m-u*d*h,this._w=l*c*h+u*d*m;break;case"ZXY":this._x=u*c*h-l*d*m,this._y=l*d*h+u*c*m,this._z=l*c*m+u*d*h,this._w=l*c*h-u*d*m;break;case"ZYX":this._x=u*c*h-l*d*m,this._y=l*d*h+u*c*m,this._z=l*c*m-u*d*h,this._w=l*c*h+u*d*m;break;case"YZX":this._x=u*c*h+l*d*m,this._y=l*d*h+u*c*m,this._z=l*c*m-u*d*h,this._w=l*c*h-u*d*m;break;case"XZY":this._x=u*c*h-l*d*m,this._y=l*d*h-u*c*m,this._z=l*c*m+u*d*h,this._w=l*c*h+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10],u=n+o+h;if(u>0){let d=0.5/Math.sqrt(u+1);this._w=0.25/d,this._x=(c-a)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(c-a)/d,this._x=0.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(s-l)/d,this._x=(i+r)/d,this._y=0.25*d,this._z=(a+c)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(a+c)/d,this._z=0.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:o,_y:a,_z:l,_w:c}=t;return this._x=n*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-n*l,this._z=s*c+r*l+n*a-i*o,this._w=r*c-n*o-i*a-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,o=r*e._w+n*e._x+i*e._y+s*e._z;if(o<0)this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o;else this.copy(e);if(o>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let a=1-o*o;if(a<=Number.EPSILON){let d=1-t;return this._w=d*r+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(a),c=Math.atan2(l,o),h=Math.sin((1-t)*c)/l,u=Math.sin(t*c)/l;return this._w=r*h+this._w*u,this._x=n*h+this._x*u,this._y=i*h+this._y*u,this._z=s*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,n=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(al.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(al.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:a}=e,l=2*(r*i-o*n),c=2*(o*t-s*i),h=2*(s*n-r*t);return this.x=t+a*l+r*h-o*c,this.y=n+a*c+o*l-s*h,this.z=i+a*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:o,z:a}=t;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Br.copy(this).projectOnVector(e),this.sub(Br)}reflect(e){return this.sub(Br.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Br=new U,al=new cn;class He{constructor(e,t,n,i,s,r,o,a,l){if(He.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,a,l)}set(e,t,n,i,s,r,o,a,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=t,c[4]=s,c[5]=a,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],m=n[8],y=i[0],v=i[3],f=i[6],p=i[1],A=i[4],x=i[7],T=i[2],L=i[5],E=i[8];return s[0]=r*y+o*p+a*T,s[3]=r*v+o*A+a*L,s[6]=r*f+o*x+a*E,s[1]=l*y+c*p+h*T,s[4]=l*v+c*A+h*L,s[7]=l*f+c*x+h*E,s[2]=u*y+d*p+m*T,s[5]=u*v+d*A+m*L,s[8]=u*f+d*x+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8];return t*r*c-t*o*l-n*s*c+n*o*a+i*s*l-i*r*a}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=c*r-o*l,u=o*a-c*s,d=l*s-r*a,m=t*h+n*u+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=h*y,e[1]=(i*l-c*n)*y,e[2]=(o*n-i*r)*y,e[3]=u*y,e[4]=(c*t-i*a)*y,e[5]=(i*s-o*t)*y,e[6]=d*y,e[7]=(n*a-l*t)*y,e[8]=(r*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*o)+r+e,-i*l,i*a,-i*(-l*r+a*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Hr.makeScale(e,t)),this}rotate(e){return this.premultiply(Hr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Hr.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Hr=new He;function to(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function es(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Ec(){let e=es("canvas");return e.style.display="block",e}var ol={};function Ri(e){if(e in ol)return;ol[e]=!0,console.warn(e)}function Ac(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var ll=new He().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),cl=new He().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Mu(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){if(this.enabled===!1||r===o||!r||!o)return s;if(this.spaces[r].transfer==="srgb")s.r=En(s.r),s.g=En(s.g),s.b=En(s.b);if(this.spaces[r].primaries!==this.spaces[o].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer==="srgb")s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ri("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ri("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,r)}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:ll,fromXYZ:cl,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:ll,fromXYZ:cl,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var Ye=Mu();function En(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Ei(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var fi;class no{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(fi===void 0)fi=es("canvas");fi.width=e.width,fi.height=e.height;let i=fi.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=fi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=es("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=En(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(En(t[n]/255)*255);else t[n]=En(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var wu=0;class cs{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=zi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(t instanceof VideoFrame)e.set(t.displayHeight,t.displayWidth,0);else if(t!==null)e.set(t.width,t.height,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(Gr(i[r].image));else s.push(Gr(i[r]))}else s=Gr(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Gr(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return no.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var Tu=0,Wr=new U;class wt extends Rn{constructor(e=wt.DEFAULT_IMAGE,t=wt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,l=wt.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=zi(),this.name="",this.source=new cs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(Wr).x}get height(){return this.source.getSize(Wr).y}get depth(){return this.source.getSize(Wr).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}wt.DEFAULT_IMAGE=null;wt.DEFAULT_MAPPING=300;wt.DEFAULT_ANISOTROPY=1;class ht{constructor(e=0,t=0,n=0,i=1){ht.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);if(t<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/t,this.y=e.y/t,this.z=e.z/t;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,o=0.1,a=e.elements,l=a[0],c=a[4],h=a[8],u=a[1],d=a[5],m=a[9],y=a[2],v=a[6],f=a[10];if(Math.abs(c-u)<0.01&&Math.abs(h-y)<0.01&&Math.abs(m-v)<0.01){if(Math.abs(c+u)<0.1&&Math.abs(h+y)<0.1&&Math.abs(m+v)<0.1&&Math.abs(l+d+f-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(l+1)/2,x=(d+1)/2,T=(f+1)/2,L=(c+u)/4,E=(h+y)/4,P=(m+v)/4;if(A>x&&A>T)if(A<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(A),i=L/n,s=E/n;else if(x>T)if(x<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(x),n=L/i,s=P/i;else if(T<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(T),n=E/s,i=P/s;return this.set(n,i,s,t),this}let p=Math.sqrt((v-m)*(v-m)+(h-y)*(h-y)+(u-c)*(u-c));if(Math.abs(p)<0.001)p=1;return this.x=(v-m)/p,this.y=(h-y)/p,this.z=(u-c)/p,this.w=Math.acos((l+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class io extends Rn{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new wt(i);this.textures=[];let r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(e!==null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new cs(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null)this.depthTexture=e.depthTexture.clone();return this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cn extends io{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class or extends wt{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class hs extends wt{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class In{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=nn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(e.isMesh===!0)e.getVertexPosition(r,nn);else nn.fromBufferAttribute(s,r);nn.applyMatrix4(e.matrixWorld),this.expandByPoint(nn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Cs.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Cs.copy(n.boundingBox)}Cs.applyMatrix4(e.matrixWorld),this.union(Cs)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,nn),nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zi),Is.subVectors(this.max,Zi),pi.subVectors(e.a,Zi),mi.subVectors(e.b,Zi),gi.subVectors(e.c,Zi),Ln.subVectors(mi,pi),Un.subVectors(gi,mi),Kn.subVectors(pi,gi);let t=[0,-Ln.z,Ln.y,0,-Un.z,Un.y,0,-Kn.z,Kn.y,Ln.z,0,-Ln.x,Un.z,0,-Un.x,Kn.z,0,-Kn.x,-Ln.y,Ln.x,0,-Un.y,Un.x,0,-Kn.y,Kn.x,0];if(!Vr(t,pi,mi,gi,Is))return!1;if(t=[1,0,0,0,1,0,0,0,1],!Vr(t,pi,mi,gi,Is))return!1;return Ps.crossVectors(Ln,Un),t=[Ps.x,Ps.y,Ps.z],Vr(t,pi,mi,gi,Is)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,nn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(nn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bn),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var bn=[new U,new U,new U,new U,new U,new U,new U,new U],nn=new U,Cs=new In,pi=new U,mi=new U,gi=new U,Ln=new U,Un=new U,Kn=new U,Zi=new U,Is=new U,Ps=new U,Jn=new U;function Vr(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){Jn.fromArray(e,r);let a=s.x*Math.abs(Jn.x)+s.y*Math.abs(Jn.y)+s.z*Math.abs(Jn.z),l=t.dot(Jn),c=n.dot(Jn),h=i.dot(Jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Eu=new In,Yi=new U,Xr=new U;class us{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Eu.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yi.subVectors(e,this.center);let t=Yi.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(Yi,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Xr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yi.copy(e.center).add(Xr)),this.expandByPoint(Yi.copy(e.center).sub(Xr));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Sn=new U,jr=new U,ks=new U,Nn=new U,qr=new U,Ds=new U,Zr=new U;class Fi{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Sn.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Sn.copy(this.origin).addScaledVector(this.direction,t),Sn.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){jr.copy(e).add(t).multiplyScalar(0.5),ks.copy(t).sub(e).normalize(),Nn.copy(this.origin).sub(jr);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(ks),o=Nn.dot(this.direction),a=-Nn.dot(ks),l=Nn.lengthSq(),c=Math.abs(1-r*r),h,u,d,m;if(c>0)if(h=r*a-o,u=r*o-a,m=s*c,h>=0)if(u>=-m)if(u<=m){let y=1/c;h*=y,u*=y,d=h*(h+r*u+2*o)+u*(r*h+u+2*a)+l}else u=s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;else u=-s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;else if(u<=-m)h=Math.max(0,-(-r*s+o)),u=h>0?-s:Math.min(Math.max(-s,-a),s),d=-h*h+u*(u+2*a)+l;else if(u<=m)h=0,u=Math.min(Math.max(-s,-a),s),d=u*(u+2*a)+l;else h=Math.max(0,-(r*s+o)),u=h>0?s:Math.min(Math.max(-s,-a),s),d=-h*h+u*(u+2*a)+l;else u=r>0?-s:s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(jr).addScaledVector(ks,u);return d}intersectSphere(e,t){Sn.subVectors(e.center,this.origin);let n=Sn.dot(this.direction),i=Sn.dot(Sn)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;if(a<0)return null;if(o<0)return this.at(a,t);return this.at(o,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,o,a,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;if(l>=0)n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l;else n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l;if(c>=0)s=(e.min.y-u.y)*c,r=(e.max.y-u.y)*c;else s=(e.max.y-u.y)*c,r=(e.min.y-u.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)o=(e.min.z-u.z)*h,a=(e.max.z-u.z)*h;else o=(e.max.z-u.z)*h,a=(e.min.z-u.z)*h;if(n>a||o>i)return null;if(o>n||n!==n)n=o;if(a<i||i!==i)i=a;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Sn)!==null}intersectTriangle(e,t,n,i,s){qr.subVectors(t,e),Ds.subVectors(n,e),Zr.crossVectors(qr,Ds);let r=this.direction.dot(Zr),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Nn.subVectors(this.origin,e);let a=o*this.direction.dot(Ds.crossVectors(Nn,Ds));if(a<0)return null;let l=o*this.direction.dot(qr.cross(Nn));if(l<0)return null;if(a+l>r)return null;let c=-o*Nn.dot(Zr);if(c<0)return null;return this.at(c/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rt{constructor(e,t,n,i,s,r,o,a,l,c,h,u,d,m,y,v){if(rt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,a,l,c,h,u,d,m,y,v)}set(e,t,n,i,s,r,o,a,l,c,h,u,d,m,y,v){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=s,f[5]=r,f[9]=o,f[13]=a,f[2]=l,f[6]=c,f[10]=h,f[14]=u,f[3]=d,f[7]=m,f[11]=y,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rt().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/_i.setFromMatrixColumn(e,0).length(),s=1/_i.setFromMatrixColumn(e,1).length(),r=1/_i.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let u=r*c,d=r*h,m=o*c,y=o*h;t[0]=a*c,t[4]=-a*h,t[8]=l,t[1]=d+m*l,t[5]=u-y*l,t[9]=-o*a,t[2]=y-u*l,t[6]=m+d*l,t[10]=r*a}else if(e.order==="YXZ"){let u=a*c,d=a*h,m=l*c,y=l*h;t[0]=u+y*o,t[4]=m*o-d,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-o,t[2]=d*o-m,t[6]=y+u*o,t[10]=r*a}else if(e.order==="ZXY"){let u=a*c,d=a*h,m=l*c,y=l*h;t[0]=u-y*o,t[4]=-r*h,t[8]=m+d*o,t[1]=d+m*o,t[5]=r*c,t[9]=y-u*o,t[2]=-r*l,t[6]=o,t[10]=r*a}else if(e.order==="ZYX"){let u=r*c,d=r*h,m=o*c,y=o*h;t[0]=a*c,t[4]=m*l-d,t[8]=u*l+y,t[1]=a*h,t[5]=y*l+u,t[9]=d*l-m,t[2]=-l,t[6]=o*a,t[10]=r*a}else if(e.order==="YZX"){let u=r*a,d=r*l,m=o*a,y=o*l;t[0]=a*c,t[4]=y-u*h,t[8]=m*h+d,t[1]=h,t[5]=r*c,t[9]=-o*c,t[2]=-l*c,t[6]=d*h+m,t[10]=u-y*h}else if(e.order==="XZY"){let u=r*a,d=r*l,m=o*a,y=o*l;t[0]=a*c,t[4]=-h,t[8]=l*c,t[1]=u*h+y,t[5]=r*c,t[9]=d*h-m,t[2]=m*h-d,t[6]=o*c,t[10]=y*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Au,e,Ru)}lookAt(e,t,n){let i=this.elements;if(Wt.subVectors(e,t),Wt.lengthSq()===0)Wt.z=1;if(Wt.normalize(),zn.crossVectors(n,Wt),zn.lengthSq()===0){if(Math.abs(n.z)===1)Wt.x+=0.0001;else Wt.z+=0.0001;Wt.normalize(),zn.crossVectors(n,Wt)}return zn.normalize(),Ls.crossVectors(Wt,zn),i[0]=zn.x,i[4]=Ls.x,i[8]=Wt.x,i[1]=zn.y,i[5]=Ls.y,i[9]=Wt.y,i[2]=zn.z,i[6]=Ls.z,i[10]=Wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],m=n[2],y=n[6],v=n[10],f=n[14],p=n[3],A=n[7],x=n[11],T=n[15],L=i[0],E=i[4],P=i[8],H=i[12],S=i[1],b=i[5],I=i[9],G=i[13],X=i[2],z=i[6],q=i[10],V=i[14],Q=i[3],R=i[7],Y=i[11],Z=i[15];return s[0]=r*L+o*S+a*X+l*Q,s[4]=r*E+o*b+a*z+l*R,s[8]=r*P+o*I+a*q+l*Y,s[12]=r*H+o*G+a*V+l*Z,s[1]=c*L+h*S+u*X+d*Q,s[5]=c*E+h*b+u*z+d*R,s[9]=c*P+h*I+u*q+d*Y,s[13]=c*H+h*G+u*V+d*Z,s[2]=m*L+y*S+v*X+f*Q,s[6]=m*E+y*b+v*z+f*R,s[10]=m*P+y*I+v*q+f*Y,s[14]=m*H+y*G+v*V+f*Z,s[3]=p*L+A*S+x*X+T*Q,s[7]=p*E+A*b+x*z+T*R,s[11]=p*P+A*I+x*q+T*Y,s[15]=p*H+A*G+x*V+T*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],a=e[9],l=e[13],c=e[2],h=e[6],u=e[10],d=e[14],m=e[3],y=e[7],v=e[11],f=e[15];return m*(+s*a*h-i*l*h-s*o*u+n*l*u+i*o*d-n*a*d)+y*(+t*a*d-t*l*u+s*r*u-i*r*d+i*l*c-s*a*c)+v*(+t*l*h-t*o*d-s*r*h+n*r*d+s*o*c-n*l*c)+f*(-i*o*c-t*a*h+t*o*u+i*r*h-n*r*u+n*a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=e[9],u=e[10],d=e[11],m=e[12],y=e[13],v=e[14],f=e[15],p=h*v*l-y*u*l+y*a*d-o*v*d-h*a*f+o*u*f,A=m*u*l-c*v*l-m*a*d+r*v*d+c*a*f-r*u*f,x=c*y*l-m*h*l+m*o*d-r*y*d-c*o*f+r*h*f,T=m*h*a-c*y*a-m*o*u+r*y*u+c*o*v-r*h*v,L=t*p+n*A+i*x+s*T;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/L;return e[0]=p*E,e[1]=(y*u*s-h*v*s-y*i*d+n*v*d+h*i*f-n*u*f)*E,e[2]=(o*v*s-y*a*s+y*i*l-n*v*l-o*i*f+n*a*f)*E,e[3]=(h*a*s-o*u*s-h*i*l+n*u*l+o*i*d-n*a*d)*E,e[4]=A*E,e[5]=(c*v*s-m*u*s+m*i*d-t*v*d-c*i*f+t*u*f)*E,e[6]=(m*a*s-r*v*s-m*i*l+t*v*l+r*i*f-t*a*f)*E,e[7]=(r*u*s-c*a*s+c*i*l-t*u*l-r*i*d+t*a*d)*E,e[8]=x*E,e[9]=(m*h*s-c*y*s-m*n*d+t*y*d+c*n*f-t*h*f)*E,e[10]=(r*y*s-m*o*s+m*n*l-t*y*l-r*n*f+t*o*f)*E,e[11]=(c*o*s-r*h*s-c*n*l+t*h*l+r*n*d-t*o*d)*E,e[12]=T*E,e[13]=(c*y*i-m*h*i+m*n*u-t*y*u-c*n*v+t*h*v)*E,e[14]=(m*o*i-r*y*i-m*n*a+t*y*a+r*n*v-t*o*v)*E,e[15]=(r*h*i-c*o*i+c*n*a-t*h*a-r*n*u+t*o*u)*E,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:o,z:a}=e,l=s*r,c=s*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+n,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:a}=t,l=s+s,c=r+r,h=o+o,u=s*l,d=s*c,m=s*h,y=r*c,v=r*h,f=o*h,p=a*l,A=a*c,x=a*h,{x:T,y:L,z:E}=n;return i[0]=(1-(y+f))*T,i[1]=(d+x)*T,i[2]=(m-A)*T,i[3]=0,i[4]=(d-x)*L,i[5]=(1-(u+f))*L,i[6]=(v+p)*L,i[7]=0,i[8]=(m+A)*E,i[9]=(v-p)*E,i[10]=(1-(u+y))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=_i.set(i[0],i[1],i[2]).length(),r=_i.set(i[4],i[5],i[6]).length(),o=_i.set(i[8],i[9],i[10]).length();if(this.determinant()<0)s=-s;e.x=i[12],e.y=i[13],e.z=i[14],sn.copy(this);let l=1/s,c=1/r,h=1/o;return sn.elements[0]*=l,sn.elements[1]*=l,sn.elements[2]*=l,sn.elements[4]*=c,sn.elements[5]*=c,sn.elements[6]*=c,sn.elements[8]*=h,sn.elements[9]*=h,sn.elements[10]*=h,t.setFromRotationMatrix(sn),n.x=s,n.y=r,n.z=o,this}makePerspective(e,t,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),m,y;if(a)m=s/(r-s),y=r*s/(r-s);else if(o===2000)m=-(r+s)/(r-s),y=-2*r*s/(r-s);else if(o===2001)m=-r/(r-s),y=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),u=-(t+e)/(t-e),d=-(n+i)/(n-i),m,y;if(a)m=1/(r-s),y=r/(r-s);else if(o===2000)m=-2/(r-s),y=-(r+s)/(r-s);else if(o===2001)m=-1/(r-s),y=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var _i=new U,sn=new rt,Au=new U(0,0,0),Ru=new U(1,1,1),zn=new U,Ls=new U,Wt=new U,hl=new rt,ul=new cn;class on{constructor(e=0,t=0,n=0,i=on.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(t){case"XYZ":if(this._y=Math.asin(je(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(u,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-je(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(o,d),this._z=Math.atan2(a,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(je(u,-1,1)),Math.abs(u)<0.9999999)this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-je(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(u,d),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(je(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(o,d);break;case"XZY":if(this._z=Math.asin(-je(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(u,l),this._y=Math.atan2(o,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return hl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ul.setFromEuler(this),this.setFromQuaternion(ul,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}on.DEFAULT_ORDER="XYZ";class ds{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Cu=0,dl=new U,vi=new cn,Mn=new rt,Us=new U,Ki=new U,Iu=new U,Pu=new cn,fl=new U(1,0,0),pl=new U(0,1,0),ml=new U(0,0,1),gl={type:"added"},ku={type:"removed"},yi={type:"childadded",child:null},Yr={type:"childremoved",child:null};class Dt extends Rn{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Dt.DEFAULT_UP.clone();let e=new U,t=new on,n=new cn,i=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new rt},normalMatrix:{value:new He}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=Dt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vi.setFromAxisAngle(e,t),this.quaternion.multiply(vi),this}rotateOnWorldAxis(e,t){return vi.setFromAxisAngle(e,t),this.quaternion.premultiply(vi),this}rotateX(e){return this.rotateOnAxis(fl,e)}rotateY(e){return this.rotateOnAxis(pl,e)}rotateZ(e){return this.rotateOnAxis(ml,e)}translateOnAxis(e,t){return dl.copy(e).applyQuaternion(this.quaternion),this.position.add(dl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fl,e)}translateY(e){return this.translateOnAxis(pl,e)}translateZ(e){return this.translateOnAxis(ml,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)Us.copy(e);else Us.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Ki.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Mn.lookAt(Ki,Us,this.up);else Mn.lookAt(Us,Ki,this.up);if(this.quaternion.setFromRotationMatrix(Mn),i)Mn.extractRotation(i.matrixWorld),vi.setFromRotationMatrix(Mn),this.quaternion.premultiply(vi.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gl),yi.child=e,this.dispatchEvent(yi),yi.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(ku),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Mn.multiply(e.parent.matrixWorld);return e.applyMatrix4(Mn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gl),yi.child=e,this.dispatchEvent(yi),yi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,e,Iu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,Pu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null)n.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,this.name!=="")i.name=this.name;if(this.castShadow===!0)i.castShadow=!0;if(this.receiveShadow===!0)i.receiveShadow=!0;if(this.visible===!1)i.visible=!1;if(this.frustumCulled===!1)i.frustumCulled=!1;if(this.renderOrder!==0)i.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1)i.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((o)=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(e);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let h=a[l];s(e.shapes,h)}else s(e.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(e.materials,this.material[a]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(e.animations,a))}}if(t){let o=r(e.geometries),a=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),u=r(e.skeletons),d=r(e.animations),m=r(e.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(u.length>0)n.skeletons=u;if(d.length>0)n.animations=d;if(m.length>0)n.nodes=m}return n.object=i,n;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}}Dt.DEFAULT_UP=new U(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rn=new U,wn=new U,Kr=new U,Tn=new U,xi=new U,bi=new U,_l=new U,Jr=new U,$r=new U,Qr=new U,ea=new ht,ta=new ht,na=new ht;class $t{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),rn.subVectors(e,t),i.cross(rn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){rn.subVectors(i,t),wn.subVectors(n,t),Kr.subVectors(e,t);let r=rn.dot(rn),o=rn.dot(wn),a=rn.dot(Kr),l=wn.dot(wn),c=wn.dot(Kr),h=r*l-o*o;if(h===0)return s.set(0,0,0),null;let u=1/h,d=(l*a-o*c)*u,m=(r*c-o*a)*u;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Tn)===null)return!1;return Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getInterpolation(e,t,n,i,s,r,o,a){if(this.getBarycoord(e,t,n,i,Tn)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(s,Tn.x),a.addScaledVector(r,Tn.y),a.addScaledVector(o,Tn.z),a}static getInterpolatedAttribute(e,t,n,i,s,r){return ea.setScalar(0),ta.setScalar(0),na.setScalar(0),ea.fromBufferAttribute(e,t),ta.fromBufferAttribute(e,n),na.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(ea,s.x),r.addScaledVector(ta,s.y),r.addScaledVector(na,s.z),r}static isFrontFacing(e,t,n,i){return rn.subVectors(n,t),wn.subVectors(e,t),rn.cross(wn).dot(i)<0?!0:!1}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rn.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),rn.cross(wn).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return $t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return $t.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return $t.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return $t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return $t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,o;xi.subVectors(i,n),bi.subVectors(s,n),Jr.subVectors(e,n);let a=xi.dot(Jr),l=bi.dot(Jr);if(a<=0&&l<=0)return t.copy(n);$r.subVectors(e,i);let c=xi.dot($r),h=bi.dot($r);if(c>=0&&h<=c)return t.copy(i);let u=a*h-c*l;if(u<=0&&a>=0&&c<=0)return r=a/(a-c),t.copy(n).addScaledVector(xi,r);Qr.subVectors(e,s);let d=xi.dot(Qr),m=bi.dot(Qr);if(m>=0&&d<=m)return t.copy(s);let y=d*l-a*m;if(y<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(bi,o);let v=c*m-d*h;if(v<=0&&h-c>=0&&d-m>=0)return _l.subVectors(s,i),o=(h-c)/(h-c+(d-m)),t.copy(i).addScaledVector(_l,o);let f=1/(v+y+u);return r=y*f,o=u*f,t.copy(n).addScaledVector(xi,r).addScaledVector(bi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}var Rc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function ia(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class Ze{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ye.workingColorSpace){if(e=Qa(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=ia(r,s,e+0.3333333333333333),this.g=ia(r,s,e),this.b=ia(r,s,e-0.3333333333333333)}return Ye.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Rc[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else console.warn("THREE.Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=En(e.r),this.g=En(e.g),this.b=En(e.b),this}copyLinearToSRGB(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Ye.workingToColorSpace(Mt.copy(this),e),Math.round(je(Mt.r*255,0,255))*65536+Math.round(je(Mt.g*255,0,255))*256+Math.round(je(Mt.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.workingToColorSpace(Mt.copy(this),t);let{r:n,g:i,b:s}=Mt,r=Math.max(n,i,s),o=Math.min(n,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let h=r-o;switch(l=c<=0.5?h/(r+o):h/(2-r-o),r){case n:a=(i-s)/h+(i<s?6:0);break;case i:a=(s-n)/h+2;break;case s:a=(n-i)/h+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getRGB(e,t=Ye.workingColorSpace){return Ye.workingToColorSpace(Mt.copy(this),t),e.r=Mt.r,e.g=Mt.g,e.b=Mt.b,e}getStyle(e="srgb"){Ye.workingToColorSpace(Mt.copy(this),e);let{r:t,g:n,b:i}=Mt;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Fn),this.setHSL(Fn.h+e,Fn.s+t,Fn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fn),e.getHSL(Ns);let n=Qi(Fn.h,Ns.h,t),i=Qi(Fn.s,Ns.s,t),s=Qi(Fn.l,Ns.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Mt=new Ze;Ze.NAMES=Rc;var Du=0;class ni extends Rn{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!=="")n.name=this.name;if(this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)n.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.shadowSide!==null)n.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)n.blending=this.blending;if(this.side!==0)n.side=this.side;if(this.vertexColors===!0)n.vertexColors=!0;if(this.opacity<1)n.opacity=this.opacity;if(this.transparent===!0)n.transparent=!0;if(this.blendSrc!==204)n.blendSrc=this.blendSrc;if(this.blendDst!==205)n.blendDst=this.blendDst;if(this.blendEquation!==100)n.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)n.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)n.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)n.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)n.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)n.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)n.depthFunc=this.depthFunc;if(this.depthTest===!1)n.depthTest=this.depthTest;if(this.depthWrite===!1)n.depthWrite=this.depthWrite;if(this.colorWrite===!1)n.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)n.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)n.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)n.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)n.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)n.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)n.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)n.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)n.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)n.rotation=this.rotation;if(this.polygonOffset===!0)n.polygonOffset=!0;if(this.polygonOffsetFactor!==0)n.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)n.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)n.linewidth=this.linewidth;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.dithering===!0)n.dithering=!0;if(this.alphaTest>0)n.alphaTest=this.alphaTest;if(this.alphaHash===!0)n.alphaHash=!0;if(this.alphaToCoverage===!0)n.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)n.premultipliedAlpha=!0;if(this.forceSinglePass===!0)n.forceSinglePass=!0;if(this.wireframe===!0)n.wireframe=!0;if(this.wireframeLinewidth>1)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)n.flatShading=!0;if(this.visible===!1)n.visible=!1;if(this.toneMapped===!1)n.toneMapped=!1;if(this.fog===!1)n.fog=!1;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class Oi extends ni{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var ft=new U,zs=new Oe,Lu=0;class pt{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zs.fromBufferAttribute(this,t),zs.applyMatrix3(e),this.setXY(t,zs.x,zs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=Ti(n,this.array);return n}setComponent(e,t,n){if(this.normalized)n=Pt(n,this.array);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=Ti(t,this.array);return t}setX(e,t){if(this.normalized)t=Pt(t,this.array);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=Ti(t,this.array);return t}setY(e,t){if(this.normalized)t=Pt(t,this.array);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=Ti(t,this.array);return t}setZ(e,t){if(this.normalized)t=Pt(t,this.array);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=Ti(t,this.array);return t}setW(e,t){if(this.normalized)t=Pt(t,this.array);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=Pt(t,this.array),n=Pt(n,this.array);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array),s=Pt(s,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")e.name=this.name;if(this.usage!==35044)e.usage=this.usage;return e}}class lr extends pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class cr extends pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class An extends pt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Uu=0,Jt=new rt,sa=new Dt,Si=new U,Vt=new In,Ji=new In,xt=new U;class qt extends Rn{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((to(e))?cr:lr)(e,1);else this.index=e;return this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new He().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(e){return Jt.makeRotationFromQuaternion(e),this.applyMatrix4(Jt),this}rotateX(e){return Jt.makeRotationX(e),this.applyMatrix4(Jt),this}rotateY(e){return Jt.makeRotationY(e),this.applyMatrix4(Jt),this}rotateZ(e){return Jt.makeRotationZ(e),this.applyMatrix4(Jt),this}translate(e,t,n){return Jt.makeTranslation(e,t,n),this.applyMatrix4(Jt),this}scale(e,t,n){return Jt.makeScale(e,t,n),this.applyMatrix4(Jt),this}lookAt(e){return sa.lookAt(e),sa.updateMatrix(),this.applyMatrix4(sa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Si).negate(),this.translate(Si.x,Si.y,Si.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new An(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new In;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(Vt.setFromBufferAttribute(s),this.morphTargetsRelative)xt.addVectors(this.boundingBox.min,Vt.min),this.boundingBox.expandByPoint(xt),xt.addVectors(this.boundingBox.max,Vt.max),this.boundingBox.expandByPoint(xt);else this.boundingBox.expandByPoint(Vt.min),this.boundingBox.expandByPoint(Vt.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new us;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Vt.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];if(Ji.setFromBufferAttribute(o),this.morphTargetsRelative)xt.addVectors(Vt.min,Ji.min),Vt.expandByPoint(xt),xt.addVectors(Vt.max,Ji.max),Vt.expandByPoint(xt);else Vt.expandByPoint(Ji.min),Vt.expandByPoint(Ji.max)}Vt.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)xt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(xt));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++){if(xt.fromBufferAttribute(o,l),a)Si.fromBufferAttribute(e,l),xt.add(Si);i=Math.max(i,n.distanceToSquared(xt))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new pt(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),o=[],a=[];for(let P=0;P<n.count;P++)o[P]=new U,a[P]=new U;let l=new U,c=new U,h=new U,u=new Oe,d=new Oe,m=new Oe,y=new U,v=new U;function f(P,H,S){l.fromBufferAttribute(n,P),c.fromBufferAttribute(n,H),h.fromBufferAttribute(n,S),u.fromBufferAttribute(s,P),d.fromBufferAttribute(s,H),m.fromBufferAttribute(s,S),c.sub(l),h.sub(l),d.sub(u),m.sub(u);let b=1/(d.x*m.y-m.x*d.y);if(!isFinite(b))return;y.copy(c).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(b),v.copy(h).multiplyScalar(d.x).addScaledVector(c,-m.x).multiplyScalar(b),o[P].add(y),o[H].add(y),o[S].add(y),a[P].add(v),a[H].add(v),a[S].add(v)}let p=this.groups;if(p.length===0)p=[{start:0,count:e.count}];for(let P=0,H=p.length;P<H;++P){let S=p[P],{start:b,count:I}=S;for(let G=b,X=b+I;G<X;G+=3)f(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let A=new U,x=new U,T=new U,L=new U;function E(P){T.fromBufferAttribute(i,P),L.copy(T);let H=o[P];A.copy(H),A.sub(T.multiplyScalar(T.dot(H))).normalize(),x.crossVectors(L,H);let b=x.dot(a[P])<0?-1:1;r.setXYZW(P,A.x,A.y,A.z,b)}for(let P=0,H=p.length;P<H;++P){let S=p[P],{start:b,count:I}=S;for(let G=b,X=b+I;G<X;G+=3)E(e.getX(G+0)),E(e.getX(G+1)),E(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new U,s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),y=e.getX(u+1),v=e.getX(u+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,v),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),o.fromBufferAttribute(n,m),a.fromBufferAttribute(n,y),l.fromBufferAttribute(n,v),o.add(c),a.add(c),l.add(c),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xt.fromBufferAttribute(e,t),xt.normalize(),e.setXYZ(t,xt.x,xt.y,xt.z)}toNonIndexed(){function e(o,a){let{array:l,itemSize:c,normalized:h}=o,u=new l.constructor(a.length*c),d=0,m=0;for(let y=0,v=a.length;y<v;y++){if(o.isInterleavedBufferAttribute)d=a[y]*o.data.stride+o.offset;else d=a[y]*c;for(let f=0;f<c;f++)u[m++]=l[d++]}return new pt(u,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new qt,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=e(a,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,h=l.length;c<h;c++){let u=l[c],d=e(u,n);a.push(d)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!=="")e.name=this.name;if(Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)e[l]=a[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let a in n){let l=n[a];e.data.attributes[a]=l.toJSON(e.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];c.push(d.toJSON(e.data))}if(c.length>0)i[a]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)e.data.boundingSphere=o.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let u=0,d=h.length;u<d;u++)c.push(h[u].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=e.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var vl=new rt,$n=new Fi,Fs=new us,yl=new U,Os=new U,Bs=new U,Hs=new U,ra=new U,Gs=new U,xl=new U,Ws=new U;class Tt extends Dt{constructor(e=new qt,t=new Oi){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Gs.set(0,0,0);for(let a=0,l=s.length;a<l;a++){let c=o[a],h=s[a];if(c===0)continue;if(ra.fromBufferAttribute(h,e),r)Gs.addScaledVector(ra,c);else Gs.addScaledVector(ra.sub(t),c)}t.add(Gs)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Fs.copy(n.boundingSphere),Fs.applyMatrix4(s),$n.copy(e.ray).recast(e.near),Fs.containsPoint($n.origin)===!1){if($n.intersectSphere(Fs,yl)===null)return;if($n.origin.distanceToSquared(yl)>(e.far-e.near)**2)return}if(vl.copy(s).invert(),$n.copy(e.ray).applyMatrix4(vl),n.boundingBox!==null){if($n.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,$n)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:u,drawRange:d}=s;if(o!==null)if(Array.isArray(r))for(let m=0,y=u.length;m<y;m++){let v=u[m],f=r[v.materialIndex],p=Math.max(v.start,d.start),A=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let x=p,T=A;x<T;x+=3){let L=o.getX(x),E=o.getX(x+1),P=o.getX(x+2);if(i=Vs(this,f,e,n,l,c,h,L,E,P),i)i.faceIndex=Math.floor(x/3),i.face.materialIndex=v.materialIndex,t.push(i)}}else{let m=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let v=m,f=y;v<f;v+=3){let p=o.getX(v),A=o.getX(v+1),x=o.getX(v+2);if(i=Vs(this,r,e,n,l,c,h,p,A,x),i)i.faceIndex=Math.floor(v/3),t.push(i)}}else if(a!==void 0)if(Array.isArray(r))for(let m=0,y=u.length;m<y;m++){let v=u[m],f=r[v.materialIndex],p=Math.max(v.start,d.start),A=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let x=p,T=A;x<T;x+=3){let L=x,E=x+1,P=x+2;if(i=Vs(this,f,e,n,l,c,h,L,E,P),i)i.faceIndex=Math.floor(x/3),i.face.materialIndex=v.materialIndex,t.push(i)}}else{let m=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let v=m,f=y;v<f;v+=3){let p=v,A=v+1,x=v+2;if(i=Vs(this,r,e,n,l,c,h,p,A,x),i)i.faceIndex=Math.floor(v/3),t.push(i)}}}}function Nu(e,t,n,i,s,r,o,a){let l;if(t.side===1)l=i.intersectTriangle(o,r,s,!0,a);else l=i.intersectTriangle(s,r,o,t.side===0,a);if(l===null)return null;Ws.copy(a),Ws.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Ws);if(c<n.near||c>n.far)return null;return{distance:c,point:Ws.clone(),object:e}}function Vs(e,t,n,i,s,r,o,a,l,c){e.getVertexPosition(a,Os),e.getVertexPosition(l,Bs),e.getVertexPosition(c,Hs);let h=Nu(e,t,n,i,Os,Bs,Hs,xl);if(h){let u=new U;if($t.getBarycoord(xl,Os,Bs,Hs,u),s)h.uv=$t.getInterpolatedAttribute(s,a,l,c,u,new Oe);if(r)h.uv1=$t.getInterpolatedAttribute(r,a,l,c,u,new Oe);if(o){if(h.normal=$t.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let d={a,b:l,c,normal:new U,materialIndex:0};$t.getNormal(Os,Bs,Hs,d.normal),h.face=d,h.barycoord=u}return h}class Bi extends qt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],c=[],h=[],u=0,d=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new An(l,3)),this.setAttribute("normal",new An(c,3)),this.setAttribute("uv",new An(h,2));function m(y,v,f,p,A,x,T,L,E,P,H){let S=x/E,b=T/P,I=x/2,G=T/2,X=L/2,z=E+1,q=P+1,V=0,Q=0,R=new U;for(let Y=0;Y<q;Y++){let Z=Y*b-G;for(let le=0;le<z;le++){let ue=le*S-I;R[y]=ue*p,R[v]=Z*A,R[f]=X,l.push(R.x,R.y,R.z),R[y]=0,R[v]=0,R[f]=L>0?1:-1,c.push(R.x,R.y,R.z),h.push(le/E),h.push(1-Y/P),V+=1}}for(let Y=0;Y<P;Y++)for(let Z=0;Z<E;Z++){let le=u+Z+z*Y,ue=u+Z+z*(Y+1),Xe=u+(Z+1)+z*(Y+1),be=u+(Z+1)+z*Y;a.push(le,ue,be),a.push(ue,Xe,be),Q+=6}o.addGroup(d,Q,H),d+=Q,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ii(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion))if(s.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))t[n][i]=s.slice();else t[n][i]=s}}return t}function Et(e){let t={};for(let n=0;n<e.length;n++){let i=ii(e[n]);for(let s in i)t[s]=i[s]}return t}function zu(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function so(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return Ye.workingColorSpace}var Cc={clone:ii,merge:Et},Fu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ou=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vn extends ni{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fu,this.fragmentShader=Ou,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ii(e.uniforms),this.uniformsGroups=zu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}}class hr extends Dt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var On=new U,bl=new Oe,Sl=new Oe;class kt extends hr{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Ai*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($i*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Ai*2*Math.atan(Math.tan($i*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){On.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(On.x,On.y).multiplyScalar(-e/On.z),On.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(On.x,On.y).multiplyScalar(-e/On.z)}getViewSize(e,t){return this.getViewBounds(e,bl,Sl),t.subVectors(Sl,bl)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($i*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:l}=r;s+=r.offsetX*i/a,t-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}let o=this.filmOffset;if(o!==0)s+=e*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}var Mi=-90,wi=1;class ro extends Dt{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new kt(Mi,wi,e,t);i.layers=this.layers,this.add(i);let s=new kt(Mi,wi,e,t);s.layers=this.layers,this.add(s);let r=new kt(Mi,wi,e,t);r.layers=this.layers,this.add(r);let o=new kt(Mi,wi,e,t);o.layers=this.layers,this.add(o);let a=new kt(Mi,wi,e,t);a.layers=this.layers,this.add(a);let l=new kt(Mi,wi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,o,a]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,a,l,c]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,a),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,c),e.setRenderTarget(h,u,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class ur extends wt{constructor(e=[],t=301,n,i,s,r,o,a,l,c){super(e,t,n,i,s,r,o,a,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ao extends Cn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ur(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Bi(5,5,5),s=new vn({name:"CubemapFromEquirect",uniforms:ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let r=new Tt(i,s),o=t.minFilter;if(t.minFilter===1008)t.minFilter=1006;return new ro(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class pn extends Dt{constructor(){super();this.isGroup=!0,this.type="Group"}}var Bu={type:"move"};class fs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let y of e.hand.values()){let v=t.getJointPose(y,n),f=this._getHandJoint(l,y);if(v!==null)f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius;f.visible=v!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),d=0.02,m=0.005;if(l.inputState.pinching&&u>d+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&u<=d-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(a!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity);else a.hasLinearVelocity=!1;if(s.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity);else a.hasAngularVelocity=!1}}if(o!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(Bu)}}}if(o!==null)o.visible=i!==null;if(a!==null)a.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class dr extends Dt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){if(super.copy(e,t),e.background!==null)this.background=e.background.clone();if(e.environment!==null)this.environment=e.environment.clone();if(e.fog!==null)this.fog=e.fog.clone();if(this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null)this.overrideMaterial=e.overrideMaterial.clone();return this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)t.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)t.object.backgroundIntensity=this.backgroundIntensity;if(t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)t.object.environmentIntensity=this.environmentIntensity;return t.object.environmentRotation=this.environmentRotation.toArray(),t}}class fr extends wt{constructor(e=null,t=1,n=1,i,s,r,o,a,l=1003,c=1003,h,u){super(null,r,o,a,l,c,i,s,h,u);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var aa=new U,Hu=new U,Gu=new He;class an{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=aa.subVectors(n,t).cross(Hu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(aa),i=this.normal.dot(n);if(i===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let s=-(e.start.dot(this.normal)+this.constant)/i;if(s<0||s>1)return null;return t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gu.getNormalMatrix(e),i=this.coplanarPoint(aa).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}var Qn=new us,Wu=new Oe(0.5,0.5),Xs=new U;class pr{constructor(e=new an,t=new an,n=new an,i=new an,s=new an,r=new an){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],m=s[8],y=s[9],v=s[10],f=s[11],p=s[12],A=s[13],x=s[14],T=s[15];if(i[0].setComponents(l-r,d-c,f-m,T-p).normalize(),i[1].setComponents(l+r,d+c,f+m,T+p).normalize(),i[2].setComponents(l+o,d+h,f+y,T+A).normalize(),i[3].setComponents(l-o,d-h,f-y,T-A).normalize(),n)i[4].setComponents(a,u,v,x).normalize(),i[5].setComponents(l-a,d-u,f-v,T-x).normalize();else if(i[4].setComponents(l-a,d-u,f-v,T-x).normalize(),t===2000)i[5].setComponents(l+a,d+u,f+v,T+x).normalize();else if(t===2001)i[5].setComponents(a,u,v,x).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(e){Qn.center.set(0,0,0);let t=Wu.distanceTo(e.center);return Qn.radius=0.7071067811865476+t,Qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Xs.x=i.normal.x>0?e.max.x:e.min.x,Xs.y=i.normal.y>0?e.max.y:e.min.y,Xs.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Xs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class mr extends wt{constructor(e,t,n=1014,i,s,r,o=1003,a=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,i,s,r,o,a,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);if(this.compareFunction!==null)t.compareFunction=this.compareFunction;return t}}class gr extends wt{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ps extends qt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,o=Math.floor(n),a=Math.floor(i),l=o+1,c=a+1,h=e/o,u=t/a,d=[],m=[],y=[],v=[];for(let f=0;f<c;f++){let p=f*u-r;for(let A=0;A<l;A++){let x=A*h-s;m.push(x,-p,0),y.push(0,0,1),v.push(A/o),v.push(1-f/a)}}for(let f=0;f<a;f++)for(let p=0;p<o;p++){let A=p+l*f,x=p+l*(f+1),T=p+1+l*(f+1),L=p+1+l*f;d.push(A,x,L),d.push(x,T,L)}this.setIndex(d),this.setAttribute("position",new An(m,3)),this.setAttribute("normal",new An(y,3)),this.setAttribute("uv",new An(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ps(e.width,e.height,e.widthSegments,e.heightSegments)}}class ms extends ni{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class oo extends ni{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class lo extends ni{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function js(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Vu(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}class Hi{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];if(e<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let o=n+r>>>1;if(e<t[o])r=o;else n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class co extends Hi{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,o=2*t-n;break;case 2402:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,a=2*n-t;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=e-1,a=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(a-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),y=m*m,v=y*m,f=-u*v+2*u*y-u*m,p=(1+u)*v+(-1.5-2*u)*y+(-0.5+u)*m+1,A=(-1-d)*v+(1.5+d)*y+0.5*m,x=d*v-d*y;for(let T=0;T!==o;++T)s[T]=f*r[c+T]+p*r[l+T]+A*r[a+T]+x*r[h+T];return s}}class ho extends Hi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=(n-t)/(i-t),h=1-c;for(let u=0;u!==o;++u)s[u]=r[l+u]*h+r[a+u]*c;return s}}class uo extends Hi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Qt{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=js(t,this.TimeBufferType),this.values=js(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:js(e.times,Array),values:js(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new co(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(r!==null&&r>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,a,r),e=!1;break}r=a}if(i!==void 0){if(Vu(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(!i){let h=o*n,u=h-n,d=h+n;for(let m=0;m!==n;++m){let y=t[h+m];if(y!==t[u+m]||y!==t[d+m]){a=!0;break}}}else a=!0;if(a){if(o!==r){e[r]=e[o];let h=o*n,u=r*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,a=r*n,l=0;l!==n;++l)t[a+l]=t[o+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Qt.prototype.ValueTypeName="";Qt.prototype.TimeBufferType=Float32Array;Qt.prototype.ValueBufferType=Float32Array;Qt.prototype.DefaultInterpolation=2301;class si extends Qt{constructor(e,t,n){super(e,t,n)}}si.prototype.ValueTypeName="bool";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=2300;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;class fo extends Qt{constructor(e,t,n,i){super(e,t,n,i)}}fo.prototype.ValueTypeName="color";class po extends Qt{constructor(e,t,n,i){super(e,t,n,i)}}po.prototype.ValueTypeName="number";class mo extends Hi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-t)/(i-t),l=e*o;for(let c=l+o;l!==c;l+=4)cn.slerpFlat(s,0,r,l-o,r,l,a);return s}}class _r extends Qt{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new mo(this.times,this.values,this.getValueSize(),e)}}_r.prototype.ValueTypeName="quaternion";_r.prototype.InterpolantFactoryMethodSmooth=void 0;class ri extends Qt{constructor(e,t,n){super(e,t,n)}}ri.prototype.ValueTypeName="string";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=2300;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;class go extends Qt{constructor(e,t,n,i){super(e,t,n,i)}}go.prototype.ValueTypeName="vector";class _o{constructor(e,t,n){let i=this,s=!1,r=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(c){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,o)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(a)return a(c);return c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],m=l[h+1];if(d.global)d.lastIndex=0;if(d.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var Ic=new _o;class vo{constructor(e){this.manager=e!==void 0?e:Ic,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}vo.DEFAULT_MATERIAL_NAME="__DEFAULT";class yo extends Dt{constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);if(t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0)t.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)t.object.distance=this.distance;if(this.angle!==void 0)t.object.angle=this.angle;if(this.decay!==void 0)t.object.decay=this.decay;if(this.penumbra!==void 0)t.object.penumbra=this.penumbra;if(this.shadow!==void 0)t.object.shadow=this.shadow.toJSON();if(this.target!==void 0)t.object.target=this.target.uuid;return t}}class xo extends hr{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+t,a=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class vr extends yo{constructor(e,t){super(e,t);this.isAmbientLight=!0,this.type="AmbientLight"}}class bo extends kt{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}var So="\\[\\]\\.:\\/",Xu=new RegExp("["+So+"]","g"),Mo="[^"+So+"]",ju="[^"+So.replace("\\.","")+"]",qu=/((?:WC+[\/:])*)/.source.replace("WC",Mo),Zu=/(WCOD+)?/.source.replace("WCOD",ju),Yu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mo),Ku=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mo),Ju=new RegExp("^"+qu+Zu+Yu+Ku+"$"),$u=["material","materials","bones","map"];class Pc{constructor(e,t,n){let i=n||Je.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Je{constructor(e,t,n){this.path=t,this.parsedPath=n||Je.parseTrackName(t),this.node=Je.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new Je(e,t,n);else return new Je.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xu,"")}static parseTrackName(e){let t=Ju.exec(e);if(t===null)throw Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if($u.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let a=n(o.children);if(a)return a}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=Je.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Je.Composite=Pc;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var c_=new Float32Array(1);var Ml=new rt;class yr{constructor(e,t,n=0,i=1/0){this.ray=new Fi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ds,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ml.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ml),this}intersectObject(e,t=!0,n=[]){return oa(e,this,n,t),n.sort(wl),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)oa(e[i],this,n,t);return n.sort(wl),n}}function wl(e,t){return e.distance-t.distance}function oa(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let o=0,a=r.length;o<a;o++)oa(r[o],t,n,!0)}}class gs{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=je(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){if(this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(e,n),this.phi=Math.acos(je(t/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class xr extends Rn{constructor(e,t=null){super();this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}if(this.domElement!==null)this.disconnect();this.domElement=e}disconnect(){}dispose(){}update(){}}function wo(e,t,n,i){let s=Qu(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Qu(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function th(){let e=null,t=!1,n=null,i=null;function s(r,o){n(r,o),i=e.requestAnimationFrame(s)}return{start:function(){if(t===!0)return;if(n===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function td(e){let t=new WeakMap;function n(a,l){let{array:c,usage:h}=a,u=c.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=e.HALF_FLOAT;else if(c instanceof Uint16Array)if(a.isFloat16BufferAttribute)m=e.HALF_FLOAT;else m=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=e.SHORT;else if(c instanceof Uint32Array)m=e.UNSIGNED_INT;else if(c instanceof Int32Array)m=e.INT;else if(c instanceof Int8Array)m=e.BYTE;else if(c instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let{array:h,updateRanges:u}=l;if(e.bindBuffer(c,a),u.length===0)e.bufferSubData(c,0,h);else{u.sort((m,y)=>m.start-y.start);let d=0;for(let m=1;m<u.length;m++){let y=u[d],v=u[m];if(v.start<=y.start+y.count+1)y.count=Math.max(y.count,v.start+v.count-y.start);else++d,u[d]=v}u.length=d+1;for(let m=0,y=u.length;m<y;m++){let v=u[m];e.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){if(a.isInterleavedBufferAttribute)a=a.data;return t.get(a)}function r(a){if(a.isInterleavedBufferAttribute)a=a.data;let l=t.get(a);if(l)e.deleteBuffer(l.buffer),t.delete(a)}function o(a,l){if(a.isInterleavedBufferAttribute)a=a.data;if(a.isGLBufferAttribute){let h=t.get(a);if(!h||h.version<a.version)t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var nd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,id=`#ifdef USE_ALPHAHASH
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
#endif`,sd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ad=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,od=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ld=`#ifdef USE_AOMAP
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
#endif`,cd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hd=`#ifdef USE_BATCHING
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
#endif`,ud=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,md=`#ifdef USE_IRIDESCENCE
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
#endif`,gd=`#ifdef USE_BUMPMAP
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
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Md=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Td=`#define PI 3.141592653589793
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
} // validated`,Ed=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ad=`vec3 transformedNormal = objectNormal;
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
#endif`,Rd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Id=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Ud=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nd=`#ifdef USE_ENVMAP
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
#endif`,zd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fd=`#ifdef USE_ENVMAP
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
#endif`,Od=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wd=`#ifdef USE_GRADIENTMAP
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
}`,Vd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qd=`uniform bool receiveShadow;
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
#endif`,Zd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qd=`PhysicalMaterial material;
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
#endif`,ef=`struct PhysicalMaterial {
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
}`,tf=`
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
#endif`,nf=`#if defined( RE_IndirectDiffuse )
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
#endif`,sf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,af=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,of=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,df=`#if defined( USE_POINTS_UV )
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
#endif`,ff=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_f=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vf=`#ifdef USE_MORPHTARGETS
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
#endif`,yf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tf=`#ifdef USE_NORMALMAP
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
#endif`,Ef=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Af=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,If=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Df=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ff=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Of=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hf=`float getShadowMask() {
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
}`,Gf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wf=`#ifdef USE_SKINNING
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
#endif`,Vf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xf=`#ifdef USE_SKINNING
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
#endif`,jf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kf=`#ifdef USE_TRANSMISSION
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
#endif`,Jf=`#ifdef USE_TRANSMISSION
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
#endif`,$f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,np=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ip=`uniform sampler2D t2D;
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
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,op=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lp=`#include <common>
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
}`,cp=`#if DEPTH_PACKING == 3200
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
}`,hp=`#define DISTANCE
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
}`,up=`#define DISTANCE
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
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pp=`uniform float scale;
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
}`,mp=`uniform vec3 diffuse;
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
}`,gp=`#include <common>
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
}`,_p=`uniform vec3 diffuse;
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
}`,vp=`#define LAMBERT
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
}`;var yp=`#define LAMBERT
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
}`,xp=`#define MATCAP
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
}`,bp=`#define MATCAP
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
}`,Sp=`#define NORMAL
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
}`,Mp=`#define NORMAL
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
}`,wp=`#define PHONG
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
}`,Tp=`#define PHONG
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
}`,Ep=`#define STANDARD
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
}`,Ap=`#define STANDARD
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
}`,Rp=`#define TOON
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
}`,Cp=`#define TOON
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
}`,Ip=`uniform float size;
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
}`,Pp=`uniform vec3 diffuse;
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
}`,kp=`#include <common>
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
}`,Dp=`uniform vec3 color;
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
}`,Lp=`uniform float rotation;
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
}`,Up=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:nd,alphahash_pars_fragment:id,alphamap_fragment:sd,alphamap_pars_fragment:rd,alphatest_fragment:ad,alphatest_pars_fragment:od,aomap_fragment:ld,aomap_pars_fragment:cd,batching_pars_vertex:hd,batching_vertex:ud,begin_vertex:dd,beginnormal_vertex:fd,bsdfs:pd,iridescence_fragment:md,bumpmap_pars_fragment:gd,clipping_planes_fragment:_d,clipping_planes_pars_fragment:vd,clipping_planes_pars_vertex:yd,clipping_planes_vertex:xd,color_fragment:bd,color_pars_fragment:Sd,color_pars_vertex:Md,color_vertex:wd,common:Td,cube_uv_reflection_fragment:Ed,defaultnormal_vertex:Ad,displacementmap_pars_vertex:Rd,displacementmap_vertex:Cd,emissivemap_fragment:Id,emissivemap_pars_fragment:Pd,colorspace_fragment:kd,colorspace_pars_fragment:Dd,envmap_fragment:Ld,envmap_common_pars_fragment:Ud,envmap_pars_fragment:Nd,envmap_pars_vertex:zd,envmap_physical_pars_fragment:Zd,envmap_vertex:Fd,fog_vertex:Od,fog_pars_vertex:Bd,fog_fragment:Hd,fog_pars_fragment:Gd,gradientmap_pars_fragment:Wd,lightmap_pars_fragment:Vd,lights_lambert_fragment:Xd,lights_lambert_pars_fragment:jd,lights_pars_begin:qd,lights_toon_fragment:Yd,lights_toon_pars_fragment:Kd,lights_phong_fragment:Jd,lights_phong_pars_fragment:$d,lights_physical_fragment:Qd,lights_physical_pars_fragment:ef,lights_fragment_begin:tf,lights_fragment_maps:nf,lights_fragment_end:sf,logdepthbuf_fragment:rf,logdepthbuf_pars_fragment:af,logdepthbuf_pars_vertex:of,logdepthbuf_vertex:lf,map_fragment:cf,map_pars_fragment:hf,map_particle_fragment:uf,map_particle_pars_fragment:df,metalnessmap_fragment:ff,metalnessmap_pars_fragment:pf,morphinstance_vertex:mf,morphcolor_vertex:gf,morphnormal_vertex:_f,morphtarget_pars_vertex:vf,morphtarget_vertex:yf,normal_fragment_begin:xf,normal_fragment_maps:bf,normal_pars_fragment:Sf,normal_pars_vertex:Mf,normal_vertex:wf,normalmap_pars_fragment:Tf,clearcoat_normal_fragment_begin:Ef,clearcoat_normal_fragment_maps:Af,clearcoat_pars_fragment:Rf,iridescence_pars_fragment:Cf,opaque_fragment:If,packing:Pf,premultiplied_alpha_fragment:kf,project_vertex:Df,dithering_fragment:Lf,dithering_pars_fragment:Uf,roughnessmap_fragment:Nf,roughnessmap_pars_fragment:zf,shadowmap_pars_fragment:Ff,shadowmap_pars_vertex:Of,shadowmap_vertex:Bf,shadowmask_pars_fragment:Hf,skinbase_vertex:Gf,skinning_pars_vertex:Wf,skinning_vertex:Vf,skinnormal_vertex:Xf,specularmap_fragment:jf,specularmap_pars_fragment:qf,tonemapping_fragment:Zf,tonemapping_pars_fragment:Yf,transmission_fragment:Kf,transmission_pars_fragment:Jf,uv_pars_fragment:$f,uv_pars_vertex:Qf,uv_vertex:ep,worldpos_vertex:tp,background_vert:np,background_frag:ip,backgroundCube_vert:sp,backgroundCube_frag:rp,cube_vert:ap,cube_frag:op,depth_vert:lp,depth_frag:cp,distanceRGBA_vert:hp,distanceRGBA_frag:up,equirect_vert:dp,equirect_frag:fp,linedashed_vert:pp,linedashed_frag:mp,meshbasic_vert:gp,meshbasic_frag:_p,meshlambert_vert:vp,meshlambert_frag:yp,meshmatcap_vert:xp,meshmatcap_frag:bp,meshnormal_vert:Sp,meshnormal_frag:Mp,meshphong_vert:wp,meshphong_frag:Tp,meshphysical_vert:Ep,meshphysical_frag:Ap,meshtoon_vert:Rp,meshtoon_frag:Cp,points_vert:Ip,points_frag:Pp,shadow_vert:kp,shadow_frag:Dp,sprite_vert:Lp,sprite_frag:Up},oe={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Oe(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},yn={basic:{uniforms:Et([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Et([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Ze(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Et([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Et([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Et([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new Ze(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Et([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Et([oe.points,oe.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Et([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Et([oe.common,oe.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Et([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Et([oe.sprite,oe.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Et([oe.common,oe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Et([oe.lights,oe.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};yn.physical={uniforms:Et([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var br={r:0,b:0,g:0},ai=new on,Np=new rt;function zp(e,t,n,i,s,r,o){let a=new Ze(0),l=r===!0?0:1,c,h,u=null,d=0,m=null;function y(x){let T=x.isScene===!0?x.background:null;if(T&&T.isTexture)T=(x.backgroundBlurriness>0?n:t).get(T);return T}function v(x){let T=!1,L=y(x);if(L===null)p(a,l);else if(L&&L.isColor)p(L,1),T=!0;let E=e.xr.getEnvironmentBlendMode();if(E==="additive")i.buffers.color.setClear(0,0,0,1,o);else if(E==="alpha-blend")i.buffers.color.setClear(0,0,0,0,o);if(e.autoClear||T)i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function f(x,T){let L=y(T);if(L&&(L.isCubeTexture||L.mapping===is)){if(h===void 0)h=new Tt(new Bi(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:ii(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,P,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h);if(ai.copy(T.backgroundRotation),ai.x*=-1,ai.y*=-1,ai.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1)ai.y*=-1,ai.z*=-1;if(h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Np.makeRotationFromEuler(ai)),h.material.toneMapped=Ye.getTransfer(L.colorSpace)!==it,u!==L||d!==L.version||m!==e.toneMapping)h.material.needsUpdate=!0,u=L,d=L.version,m=e.toneMapping;h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)}else if(L&&L.isTexture){if(c===void 0)c=new Tt(new ps(2,2),new vn({name:"BackgroundMaterial",uniforms:ii(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c);if(c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=Ye.getTransfer(L.colorSpace)!==it,L.matrixAutoUpdate===!0)L.updateMatrix();if(c.material.uniforms.uvTransform.value.copy(L.matrix),u!==L||d!==L.version||m!==e.toneMapping)c.material.needsUpdate=!0,u=L,d=L.version,m=e.toneMapping;c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)}}function p(x,T){x.getRGB(br,so(e)),i.buffers.color.setClear(br.r,br.g,br.b,T,o)}function A(){if(h!==void 0)h.geometry.dispose(),h.material.dispose(),h=void 0;if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0}return{getClearColor:function(){return a},setClearColor:function(x,T=1){a.set(x),l=T,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:v,addToRenderList:f,dispose:A}}function Fp(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(b,I,G,X,z){let q=!1,V=u(X,G,I);if(r!==V)r=V,c(r.object);if(q=m(b,X,G,z),q)y(b,X,G,z);if(z!==null)t.update(z,e.ELEMENT_ARRAY_BUFFER);if(q||o){if(o=!1,T(b,I,G,X),z!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(z).buffer)}}function l(){return e.createVertexArray()}function c(b){return e.bindVertexArray(b)}function h(b){return e.deleteVertexArray(b)}function u(b,I,G){let X=G.wireframe===!0,z=i[b.id];if(z===void 0)z={},i[b.id]=z;let q=z[I.id];if(q===void 0)q={},z[I.id]=q;let V=q[X];if(V===void 0)V=d(l()),q[X]=V;return V}function d(b){let I=[],G=[],X=[];for(let z=0;z<n;z++)I[z]=0,G[z]=0,X[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:G,attributeDivisors:X,object:b,attributes:{},index:null}}function m(b,I,G,X){let z=r.attributes,q=I.attributes,V=0,Q=G.getAttributes();for(let R in Q)if(Q[R].location>=0){let Z=z[R],le=q[R];if(le===void 0){if(R==="instanceMatrix"&&b.instanceMatrix)le=b.instanceMatrix;if(R==="instanceColor"&&b.instanceColor)le=b.instanceColor}if(Z===void 0)return!0;if(Z.attribute!==le)return!0;if(le&&Z.data!==le.data)return!0;V++}if(r.attributesNum!==V)return!0;if(r.index!==X)return!0;return!1}function y(b,I,G,X){let z={},q=I.attributes,V=0,Q=G.getAttributes();for(let R in Q)if(Q[R].location>=0){let Z=q[R];if(Z===void 0){if(R==="instanceMatrix"&&b.instanceMatrix)Z=b.instanceMatrix;if(R==="instanceColor"&&b.instanceColor)Z=b.instanceColor}let le={};if(le.attribute=Z,Z&&Z.data)le.data=Z.data;z[R]=le,V++}r.attributes=z,r.attributesNum=V,r.index=X}function v(){let b=r.newAttributes;for(let I=0,G=b.length;I<G;I++)b[I]=0}function f(b){p(b,0)}function p(b,I){let G=r.newAttributes,X=r.enabledAttributes,z=r.attributeDivisors;if(G[b]=1,X[b]===0)e.enableVertexAttribArray(b),X[b]=1;if(z[b]!==I)e.vertexAttribDivisor(b,I),z[b]=I}function A(){let b=r.newAttributes,I=r.enabledAttributes;for(let G=0,X=I.length;G<X;G++)if(I[G]!==b[G])e.disableVertexAttribArray(G),I[G]=0}function x(b,I,G,X,z,q,V){if(V===!0)e.vertexAttribIPointer(b,I,G,z,q);else e.vertexAttribPointer(b,I,G,X,z,q)}function T(b,I,G,X){v();let z=X.attributes,q=G.getAttributes(),V=I.defaultAttributeValues;for(let Q in q){let R=q[Q];if(R.location>=0){let Y=z[Q];if(Y===void 0){if(Q==="instanceMatrix"&&b.instanceMatrix)Y=b.instanceMatrix;if(Q==="instanceColor"&&b.instanceColor)Y=b.instanceColor}if(Y!==void 0){let Z=Y.normalized,le=Y.itemSize,ue=t.get(Y);if(ue===void 0)continue;let{buffer:Xe,type:be,bytesPerElement:B}=ue,te=be===e.INT||be===e.UNSIGNED_INT||Y.gpuType===pa;if(Y.isInterleavedBufferAttribute){let ee=Y.data,pe=ee.stride,Ie=Y.offset;if(ee.isInstancedInterleavedBuffer){for(let De=0;De<R.locationSize;De++)p(R.location+De,ee.meshPerAttribute);if(b.isInstancedMesh!==!0&&X._maxInstanceCount===void 0)X._maxInstanceCount=ee.meshPerAttribute*ee.count}else for(let De=0;De<R.locationSize;De++)f(R.location+De);e.bindBuffer(e.ARRAY_BUFFER,Xe);for(let De=0;De<R.locationSize;De++)x(R.location+De,le/R.locationSize,be,Z,pe*B,(Ie+le/R.locationSize*De)*B,te)}else{if(Y.isInstancedBufferAttribute){for(let ee=0;ee<R.locationSize;ee++)p(R.location+ee,Y.meshPerAttribute);if(b.isInstancedMesh!==!0&&X._maxInstanceCount===void 0)X._maxInstanceCount=Y.meshPerAttribute*Y.count}else for(let ee=0;ee<R.locationSize;ee++)f(R.location+ee);e.bindBuffer(e.ARRAY_BUFFER,Xe);for(let ee=0;ee<R.locationSize;ee++)x(R.location+ee,le/R.locationSize,be,Z,le*B,le/R.locationSize*ee*B,te)}}else if(V!==void 0){let Z=V[Q];if(Z!==void 0)switch(Z.length){case 2:e.vertexAttrib2fv(R.location,Z);break;case 3:e.vertexAttrib3fv(R.location,Z);break;case 4:e.vertexAttrib4fv(R.location,Z);break;default:e.vertexAttrib1fv(R.location,Z)}}}}A()}function L(){H();for(let b in i){let I=i[b];for(let G in I){let X=I[G];for(let z in X)h(X[z].object),delete X[z];delete I[G]}delete i[b]}}function E(b){if(i[b.id]===void 0)return;let I=i[b.id];for(let G in I){let X=I[G];for(let z in X)h(X[z].object),delete X[z];delete I[G]}delete i[b.id]}function P(b){for(let I in i){let G=i[I];if(G[b.id]===void 0)continue;let X=G[b.id];for(let z in X)h(X[z].object),delete X[z];delete G[b.id]}}function H(){if(S(),o=!0,r===s)return;r=s,c(r.object)}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:H,resetDefaultState:S,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:f,disableUnusedAttributes:A}}function Op(e,t,n){let i;function s(c){i=c}function r(c,h){e.drawArrays(i,c,h),n.update(h,i,1)}function o(c,h,u){if(u===0)return;e.drawArraysInstanced(i,c,h,u),n.update(h,i,u)}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let m=0;for(let y=0;y<u;y++)m+=h[y];n.update(m,i,1)}function l(c,h,u,d){if(u===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let y=0;y<c.length;y++)o(c[y],h[y],d[y]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let y=0;for(let v=0;v<u;v++)y+=h[v]*d[v];n.update(y,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Bp(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){if(P!==jt&&i.convert(P)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(P){let H=P===as&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(P!==Wn&&i.convert(P)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==_n&&!H)return!1;return!0}function l(P){if(P==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";P="mediump"}if(P==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let u=n.logarithmicDepthBuffer===!0,d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),A=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),T=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),L=y>0,E=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:y,maxTextureSize:v,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:A,maxVaryings:x,maxFragmentUniforms:T,vertexTextures:L,maxSamples:E}}function Hp(e){let t=this,n=null,i=0,s=!1,r=!1,o=new an,a=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||i!==0||s;return s=d,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,m){let{clippingPlanes:y,clipIntersection:v,clipShadows:f}=u,p=e.get(u);if(!s||y===null||y.length===0||r&&!f)if(r)h(null);else c();else{let A=r?0:i,x=A*4,T=p.clippingState||null;l.value=T,T=h(y,d,x,m);for(let L=0;L!==x;++L)T[L]=n[L];p.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=A}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(u,d,m,y){let v=u!==null?u.length:0,f=null;if(v!==0){if(f=l.value,y!==!0||f===null){let p=m+v*4,A=d.matrixWorldInverse;if(a.getNormalMatrix(A),f===null||f.length<p)f=new Float32Array(p);for(let x=0,T=m;x!==v;++x,T+=4)o.copy(u[x]).applyMatrix4(A,a),o.normal.toArray(f,T),f[T+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,f}}function Gp(e){let t=new WeakMap;function n(o,a){if(a===ki)o.mapping=Pi;else if(a===er)o.mapping=ei;return o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ki||a===er)if(t.has(o)){let l=t.get(o).texture;return n(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ao(l.height);return c.fromEquirectangularTexture(e,o),t.set(o,c),o.addEventListener("dispose",s),n(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);if(l!==void 0)t.delete(a),l.dispose()}function r(){t=new WeakMap}return{get:i,dispose:r}}var Wi=4,kc=[0.125,0.215,0.35,0.446,0.526,0.582],ci=20,To=new xo,Dc=new Ze,Eo=null,Ao=0,Ro=0,Co=!1,li=(1+Math.sqrt(5))/2,Gi=1/li,Lc=[new U(-li,Gi,0),new U(li,Gi,0),new U(-Gi,0,li),new U(Gi,0,li),new U(0,li,-Gi),new U(0,li,Gi),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Wp=new U;class ys{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:o=Wp}=s;Eo=this._renderer.getRenderTarget(),Ao=this._renderer.getActiveCubeFace(),Ro=this._renderer.getActiveMipmapLevel(),Co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let a=this._allocateTargets();if(a.depthBuffer=!0,this._sceneToCubeUV(e,n,i,a,o),t>0)this._blur(a,0,0,t);return this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=zc(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Nc(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Eo,Ao,Ro),this._renderer.xr.enabled=Co,e.scissorTest=!1,Sr(e,0,0,e.width,e.height)}_fromTexture(e,t){if(e.mapping===Pi||e.mapping===ei)this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);Eo=this._renderer.getRenderTarget(),Ao=this._renderer.getActiveCubeFace(),Ro=this._renderer.getActiveMipmapLevel(),Co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:as,format:jt,colorSpace:ls,depthBuffer:!1},i=Uc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=Uc(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vp(s)),this._blurMaterial=Xp(s,e,t)}return i}_compileMaterial(e){let t=new Tt(this._lodPlanes[0],e);this._renderer.compile(t,To)}_sceneToCubeUV(e,t,n,i,s){let a=new kt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,{autoClear:u,toneMapping:d}=h;if(h.getClearColor(Dc),h.toneMapping=ln,h.autoClear=!1,h.state.buffers.depth.getReversed())h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null);let y=new Oi({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),v=new Tt(new Bi,y),f=!1,p=e.background;if(p){if(p.isColor)y.color.copy(p),e.background=null,f=!0}else y.color.copy(Dc),f=!0;for(let A=0;A<6;A++){let x=A%3;if(x===0)a.up.set(0,l[A],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+c[A],s.y,s.z);else if(x===1)a.up.set(0,0,l[A]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+c[A],s.z);else a.up.set(0,l[A],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+c[A]);let T=this._cubeSize;if(Sr(i,x*T,A>2?T:0,T,T),h.setRenderTarget(i),f)h.render(v,a);h.render(e,a)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Pi||e.mapping===ei;if(i){if(this._cubemapMaterial===null)this._cubemapMaterial=zc();this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=Nc();let s=i?this._cubemapMaterial:this._equirectMaterial,r=new Tt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let a=this._cubeSize;Sr(t,0,0,3*a,2*a),n.setRenderTarget(t),n.render(r,To)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Lc[(i-s-1)%Lc.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,r,o){let a=this._renderer,l=this._blurMaterial;if(r!=="latitudinal"&&r!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let c=3,h=new Tt(this._lodPlanes[i],l),u=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*ci-1),y=s/m,v=isFinite(s)?1+Math.floor(c*y):ci;if(v>ci)console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${ci}`);let f=[],p=0;for(let E=0;E<ci;++E){let P=E/y,H=Math.exp(-P*P/2);if(f.push(H),E===0)p+=H;else if(E<v)p+=2*H}for(let E=0;E<f.length;E++)f[E]=f[E]/p;if(u.envMap.value=e.texture,u.samples.value=v,u.weights.value=f,u.latitudinal.value=r==="latitudinal",o)u.poleAxis.value=o;let{_lodMax:A}=this;u.dTheta.value=m,u.mipInt.value=A-n;let x=this._sizeLods[i],T=3*x*(i>A-Wi?i-A+Wi:0),L=4*(this._cubeSize-x);Sr(t,T,L,3*x,2*x),a.setRenderTarget(t),a.render(h,To)}}function Vp(e){let t=[],n=[],i=[],s=e,r=e-Wi+1+kc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);n.push(a);let l=1/a;if(o>e-Wi)l=kc[o-e+Wi-1];else if(o===0)l=0;i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,y=6,v=3,f=2,p=1,A=new Float32Array(v*y*m),x=new Float32Array(f*y*m),T=new Float32Array(p*y*m);for(let E=0;E<m;E++){let P=E%3*2/3-1,H=E>2?0:-1,S=[P,H,0,P+0.6666666666666666,H,0,P+0.6666666666666666,H+1,0,P,H,0,P+0.6666666666666666,H+1,0,P,H+1,0];A.set(S,v*y*E),x.set(d,f*y*E);let b=[E,E,E,E,E,E];T.set(b,p*y*E)}let L=new qt;if(L.setAttribute("position",new pt(A,v)),L.setAttribute("uv",new pt(x,f)),L.setAttribute("faceIndex",new pt(T,p)),t.push(L),s>Wi)s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Uc(e,t,n){let i=new Cn(e,t,n);return i.texture.mapping=is,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Sr(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function Xp(e,t,n){let i=new Float32Array(ci),s=new U(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ko(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Nc(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ko(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function zc(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ko(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function ko(){return`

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
	`}function jp(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===ki||l===er,h=l===Pi||l===ei;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d){if(n===null)n=new ys(e);return u=c?n.fromEquirectangular(a,u):n.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture}else if(u!==void 0)return u.texture;else{let m=a.image;if(c&&m&&m.height>0||h&&m&&s(m)){if(n===null)n=new ys(e);return u=c?n.fromEquirectangular(a):n.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)if(a[h]!==void 0)l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);if(c!==void 0)t.delete(l),c.dispose()}function o(){if(t=new WeakMap,n!==null)n.dispose(),n=null}return{get:i,dispose:o}}function qp(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Ri("THREE.WebGLRenderer: "+i+" extension not supported.");return s}}}function Zp(e,t,n,i){let s={},r=new WeakMap;function o(u){let d=u.target;if(d.index!==null)t.remove(d.index);for(let y in d.attributes)t.remove(d.attributes[y]);d.removeEventListener("dispose",o),delete s[d.id];let m=r.get(d);if(m)t.remove(m),r.delete(d);if(i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0)delete d._maxInstanceCount;n.memory.geometries--}function a(u,d){if(s[d.id]===!0)return d;return d.addEventListener("dispose",o),s[d.id]=!0,n.memory.geometries++,d}function l(u){let d=u.attributes;for(let m in d)t.update(d[m],e.ARRAY_BUFFER)}function c(u){let d=[],m=u.index,y=u.attributes.position,v=0;if(m!==null){let A=m.array;v=m.version;for(let x=0,T=A.length;x<T;x+=3){let L=A[x+0],E=A[x+1],P=A[x+2];d.push(L,E,E,P,P,L)}}else if(y!==void 0){let A=y.array;v=y.version;for(let x=0,T=A.length/3-1;x<T;x+=3){let L=x+0,E=x+1,P=x+2;d.push(L,E,E,P,P,L)}}else return;let f=new((to(d))?cr:lr)(d,1);f.version=v;let p=r.get(u);if(p)t.remove(p);r.set(u,f)}function h(u){let d=r.get(u);if(d){let m=u.index;if(m!==null){if(d.version<m.version)c(u)}}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Yp(e,t,n){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,m){e.drawElements(i,m,r,d*o),n.update(m,i,1)}function c(d,m,y){if(y===0)return;e.drawElementsInstanced(i,m,r,d*o,y),n.update(m,i,y)}function h(d,m,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,d,0,y);let f=0;for(let p=0;p<y;p++)f+=m[p];n.update(f,i,1)}function u(d,m,y,v){if(y===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<d.length;p++)c(d[p]/o,m[p],v[p]);else{f.multiDrawElementsInstancedWEBGL(i,m,0,r,d,0,v,0,y);let p=0;for(let A=0;A<y;A++)p+=m[A]*v[A];n.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Kp(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Jp(e,t,n){let i=new WeakMap,s=new ht;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let S=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",S)};if(d!==void 0)d.texture.dispose();let m=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],x=0;if(m===!0)x=1;if(y===!0)x=2;if(v===!0)x=3;let T=a.attributes.position.count*x,L=1;if(T>t.maxTextureSize)L=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize;let E=new Float32Array(T*L*4*u),P=new or(E,T,L,u);P.type=_n,P.needsUpdate=!0;let H=x*4;for(let b=0;b<u;b++){let I=f[b],G=p[b],X=A[b],z=T*L*4*b;for(let q=0;q<I.count;q++){let V=q*H;if(m===!0)s.fromBufferAttribute(I,q),E[z+V+0]=s.x,E[z+V+1]=s.y,E[z+V+2]=s.z,E[z+V+3]=0;if(y===!0)s.fromBufferAttribute(G,q),E[z+V+4]=s.x,E[z+V+5]=s.y,E[z+V+6]=s.z,E[z+V+7]=0;if(v===!0)s.fromBufferAttribute(X,q),E[z+V+8]=s.x,E[z+V+9]=s.y,E[z+V+10]=s.z,E[z+V+11]=X.itemSize===4?s.w:1}}d={count:u,texture:P,size:new Oe(T,L)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let y=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",y),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function $p(e,t,n,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c)t.update(u),s.set(u,c);if(l.isInstancedMesh){if(l.hasEventListener("dispose",a)===!1)l.addEventListener("dispose",a);if(s.get(l)!==c){if(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null)n.update(l.instanceColor,e.ARRAY_BUFFER);s.set(l,c)}}if(l.isSkinnedMesh){let d=l.skeleton;if(s.get(d)!==c)d.update(),s.set(d,c)}return u}function o(){s=new WeakMap}function a(l){let c=l.target;if(c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null)n.remove(c.instanceColor)}return{update:r,dispose:o}}var nh=new wt,Fc=new mr(1,1),ih=new or,sh=new hs,rh=new ur,Oc=[],Bc=[],Hc=new Float32Array(16),Gc=new Float32Array(9),Wc=new Float32Array(4);function Vi(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Oc[s];if(r===void 0)r=new Float32Array(s),Oc[s]=r;if(t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function gt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function _t(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function wr(e,t){let n=Bc[t];if(n===void 0)n=new Int32Array(t),Bc[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Qp(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function em(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(gt(n,t))return;e.uniform2fv(this.addr,t),_t(n,t)}}function tm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(gt(n,t))return;e.uniform3fv(this.addr,t),_t(n,t)}}function nm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(gt(n,t))return;e.uniform4fv(this.addr,t),_t(n,t)}}function im(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(gt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),_t(n,t)}else{if(gt(n,i))return;Wc.set(i),e.uniformMatrix2fv(this.addr,!1,Wc),_t(n,i)}}function sm(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(gt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),_t(n,t)}else{if(gt(n,i))return;Gc.set(i),e.uniformMatrix3fv(this.addr,!1,Gc),_t(n,i)}}function rm(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(gt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),_t(n,t)}else{if(gt(n,i))return;Hc.set(i),e.uniformMatrix4fv(this.addr,!1,Hc),_t(n,i)}}function am(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function om(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(gt(n,t))return;e.uniform2iv(this.addr,t),_t(n,t)}}function lm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(gt(n,t))return;e.uniform3iv(this.addr,t),_t(n,t)}}function cm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(gt(n,t))return;e.uniform4iv(this.addr,t),_t(n,t)}}function hm(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function um(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(gt(n,t))return;e.uniform2uiv(this.addr,t),_t(n,t)}}function dm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(gt(n,t))return;e.uniform3uiv(this.addr,t),_t(n,t)}}function fm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(gt(n,t))return;e.uniform4uiv(this.addr,t),_t(n,t)}}function pm(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)Fc.compareFunction=Ka,r=Fc;else r=nh;n.setTexture2D(t||r,s)}function mm(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||sh,s)}function gm(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTextureCube(t||rh,s)}function _m(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||ih,s)}function vm(e){switch(e){case 5126:return Qp;case 35664:return em;case 35665:return tm;case 35666:return nm;case 35674:return im;case 35675:return sm;case 35676:return rm;case 5124:case 35670:return am;case 35667:case 35671:return om;case 35668:case 35672:return lm;case 35669:case 35673:return cm;case 5125:return hm;case 36294:return um;case 36295:return dm;case 36296:return fm;case 35678:case 36198:case 36298:case 36306:case 35682:return pm;case 35679:case 36299:case 36307:return mm;case 35680:case 36300:case 36308:case 36293:return gm;case 36289:case 36303:case 36311:case 36292:return _m}}function ym(e,t){e.uniform1fv(this.addr,t)}function xm(e,t){let n=Vi(t,this.size,2);e.uniform2fv(this.addr,n)}function bm(e,t){let n=Vi(t,this.size,3);e.uniform3fv(this.addr,n)}function Sm(e,t){let n=Vi(t,this.size,4);e.uniform4fv(this.addr,n)}function Mm(e,t){let n=Vi(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function wm(e,t){let n=Vi(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Tm(e,t){let n=Vi(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Em(e,t){e.uniform1iv(this.addr,t)}function Am(e,t){e.uniform2iv(this.addr,t)}function Rm(e,t){e.uniform3iv(this.addr,t)}function Cm(e,t){e.uniform4iv(this.addr,t)}function Im(e,t){e.uniform1uiv(this.addr,t)}function Pm(e,t){e.uniform2uiv(this.addr,t)}function km(e,t){e.uniform3uiv(this.addr,t)}function Dm(e,t){e.uniform4uiv(this.addr,t)}function Lm(e,t,n){let i=this.cache,s=t.length,r=wr(n,s);if(!gt(i,r))e.uniform1iv(this.addr,r),_t(i,r);for(let o=0;o!==s;++o)n.setTexture2D(t[o]||nh,r[o])}function Um(e,t,n){let i=this.cache,s=t.length,r=wr(n,s);if(!gt(i,r))e.uniform1iv(this.addr,r),_t(i,r);for(let o=0;o!==s;++o)n.setTexture3D(t[o]||sh,r[o])}function Nm(e,t,n){let i=this.cache,s=t.length,r=wr(n,s);if(!gt(i,r))e.uniform1iv(this.addr,r),_t(i,r);for(let o=0;o!==s;++o)n.setTextureCube(t[o]||rh,r[o])}function zm(e,t,n){let i=this.cache,s=t.length,r=wr(n,s);if(!gt(i,r))e.uniform1iv(this.addr,r),_t(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||ih,r[o])}function Fm(e){switch(e){case 5126:return ym;case 35664:return xm;case 35665:return bm;case 35666:return Sm;case 35674:return Mm;case 35675:return wm;case 35676:return Tm;case 5124:case 35670:return Em;case 35667:case 35671:return Am;case 35668:case 35672:return Rm;case 35669:case 35673:return Cm;case 5125:return Im;case 36294:return Pm;case 36295:return km;case 36296:return Dm;case 35678:case 36198:case 36298:case 36306:case 35682:return Lm;case 35679:case 36299:case 36307:return Um;case 35680:case 36300:case 36308:case 36293:return Nm;case 36289:case 36303:case 36311:case 36292:return zm}}class ah{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vm(t.type)}}class oh{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fm(t.type)}}class lh{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,t[o.id],n)}}}var Io=/(\w+)(\])?(\[|\.)?/g;function Vc(e,t){e.seq.push(t),e.map[t.id]=t}function Om(e,t,n){let i=e.name,s=i.length;Io.lastIndex=0;while(!0){let r=Io.exec(i),o=Io.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l)a=a|0;if(c===void 0||c==="["&&o+2===s){Vc(n,c===void 0?new ah(a,e,t):new oh(a,e,t));break}else{let u=n.map[a];if(u===void 0)u=new lh(a),Vc(n,u);n=u}}}class vs{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);Om(s,r,this)}}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let o=t[s],a=n[o.id];if(a.needsUpdate!==!1)o.setValue(e,a.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Xc(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Bm=37297,Hm=0;function Gm(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var jc=new He;function Wm(e){Ye._getMatrix(jc,Ye.workingColorSpace,e);let t=`mat3( ${jc.elements.map((n)=>n.toFixed(4))} )`;switch(Ye.getTransfer(e)){case Ya:return[t,"LinearTransferOETF"];case it:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function qc(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+Gm(e.getShaderSource(t),a)}else return r}function Vm(e,t){let n=Wm(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Xm(e,t){let n;switch(t){case $l:n="Linear";break;case Ql:n="Reinhard";break;case ec:n="Cineon";break;case tc:n="ACESFilmic";break;case ic:n="AgX";break;case sc:n="Neutral";break;case nc:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Mr=new U;function jm(){Ye.getLuminanceCoefficients(Mr);let e=Mr.x.toFixed(4),t=Mr.y.toFixed(4),n=Mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function qm(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_s).join(`
`)}function Zm(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function Ym(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),o=r.name,a=1;if(r.type===e.FLOAT_MAT2)a=2;if(r.type===e.FLOAT_MAT3)a=3;if(r.type===e.FLOAT_MAT4)a=4;n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function _s(e){return e!==""}function Zc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Km=/^[ \t]*#include +<([\w\d./]+)>/gm;function Po(e){return e.replace(Km,$m)}var Jm=new Map;function $m(e,t){let n=We[t];if(n===void 0){let i=Jm.get(t);if(i!==void 0)n=We[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw Error("Can not resolve #include <"+t+">")}return Po(n)}var Qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kc(e){return e.replace(Qm,eg)}function eg(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jc(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}function tg(e){let t="SHADOWMAP_TYPE_BASIC";if(e.shadowMapType===ca)t="SHADOWMAP_TYPE_PCF";else if(e.shadowMapType===Rl)t="SHADOWMAP_TYPE_PCF_SOFT";else if(e.shadowMapType===mn)t="SHADOWMAP_TYPE_VSM";return t}function ng(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Pi:case ei:t="ENVMAP_TYPE_CUBE";break;case is:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ig(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case ei:t="ENVMAP_MODE_REFRACTION";break}return t}function sg(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Yl:t="ENVMAP_BLENDING_MULTIPLY";break;case Kl:t="ENVMAP_BLENDING_MIX";break;case Jl:t="ENVMAP_BLENDING_ADD";break}return t}function rg(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function ag(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:o,fragmentShader:a}=n,l=tg(n),c=ng(n),h=ig(n),u=sg(n),d=rg(n),m=qm(n),y=Zm(r),v=s.createProgram(),f,p,A=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(_s).join(`
`),f.length>0)f+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(_s).join(`
`),p.length>0)p+=`
`}else f=[Jc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(_s).join(`
`),p=[Jc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ln?"#define TONE_MAPPING":"",n.toneMapping!==ln?We.tonemapping_pars_fragment:"",n.toneMapping!==ln?Xm("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Vm("linearToOutputTexel",n.outputColorSpace),jm(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(_s).join(`
`);if(o=Po(o),o=Zc(o,n),o=Yc(o,n),a=Po(a),a=Zc(a,n),a=Yc(a,n),o=Kc(o),a=Kc(a),n.isRawShaderMaterial!==!0)A=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",n.glslVersion===Ja?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Ja?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let x=A+f+o,T=A+p+a,L=Xc(s,s.VERTEX_SHADER,x),E=Xc(s,s.FRAGMENT_SHADER,T);if(s.attachShader(v,L),s.attachShader(v,E),n.index0AttributeName!==void 0)s.bindAttribLocation(v,0,n.index0AttributeName);else if(n.morphTargets===!0)s.bindAttribLocation(v,0,"position");s.linkProgram(v);function P(I){if(e.debug.checkShaderErrors){let G=s.getProgramInfoLog(v)||"",X=s.getShaderInfoLog(L)||"",z=s.getShaderInfoLog(E)||"",q=G.trim(),V=X.trim(),Q=z.trim(),R=!0,Y=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(R=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,v,L,E);else{let Z=qc(s,L,"vertex"),le=qc(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+q+`
`+Z+`
`+le)}else if(q!=="")console.warn("THREE.WebGLProgram: Program Info Log:",q);else if(V===""||Q==="")Y=!1;if(Y)I.diagnostics={runnable:R,programLog:q,vertexShader:{log:V,prefix:f},fragmentShader:{log:Q,prefix:p}}}s.deleteShader(L),s.deleteShader(E),H=new vs(s,v),S=Ym(s,v)}let H;this.getUniforms=function(){if(H===void 0)P(this);return H};let S;this.getAttributes=function(){if(S===void 0)P(this);return S};let b=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(b===!1)b=s.getProgramParameter(v,Bm);return b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Hm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=E,this}var og=0;class ch{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let{vertexShader:t,fragmentShader:n}=e,i=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);if(r.has(i)===!1)r.add(i),i.usedTimes++;if(r.has(s)===!1)r.add(s),s.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new hh(e),t.set(e,n);return n}}class hh{constructor(e){this.id=og++,this.code=e,this.usedTimes=0}}function lg(e,t,n,i,s,r,o){let a=new ds,l=new ch,c=new Set,h=[],{logarithmicDepthBuffer:u,vertexTextures:d,precision:m}=s,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){if(c.add(S),S===0)return"uv";return`uv${S}`}function f(S,b,I,G,X){let z=G.fog,q=X.geometry,V=S.isMeshStandardMaterial?G.environment:null,Q=(S.isMeshStandardMaterial?n:t).get(S.envMap||V),R=!!Q&&Q.mapping===is?Q.image.height:null,Y=y[S.type];if(S.precision!==null){if(m=s.getMaxPrecision(S.precision),m!==S.precision)console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead.")}let Z=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,le=Z!==void 0?Z.length:0,ue=0;if(q.morphAttributes.position!==void 0)ue=1;if(q.morphAttributes.normal!==void 0)ue=2;if(q.morphAttributes.color!==void 0)ue=3;let Xe,be,B,te;if(Y){let $e=yn[Y];Xe=$e.vertexShader,be=$e.fragmentShader}else Xe=S.vertexShader,be=S.fragmentShader,l.update(S),B=l.getVertexShaderID(S),te=l.getFragmentShaderID(S);let ee=e.getRenderTarget(),pe=e.state.buffers.depth.getReversed(),Ie=X.isInstancedMesh===!0,De=X.isBatchedMesh===!0,Be=!!S.map,w=!!S.matcap,Ge=!!Q,Le=!!S.aoMap,Ue=!!S.lightMap,me=!!S.bumpMap,at=!!S.normalMap,Ae=!!S.displacementMap,Pe=!!S.emissiveMap,bt=!!S.metalnessMap,yt=!!S.roughnessMap,ut=S.anisotropy>0,M=S.clearcoat>0,g=S.dispersion>0,N=S.iridescence>0,j=S.sheen>0,J=S.transmission>0,W=ut&&!!S.anisotropyMap,_e=M&&!!S.clearcoatMap,re=M&&!!S.clearcoatNormalMap,Se=M&&!!S.clearcoatRoughnessMap,Ne=N&&!!S.iridescenceMap,se=N&&!!S.iridescenceThicknessMap,de=j&&!!S.sheenColorMap,we=j&&!!S.sheenRoughnessMap,Te=!!S.specularMap,fe=!!S.specularColorMap,Ve=!!S.specularIntensityMap,C=J&&!!S.transmissionMap,ce=J&&!!S.thicknessMap,ae=!!S.gradientMap,ve=!!S.alphaMap,ne=S.alphaTest>0,K=!!S.alphaHash,xe=!!S.extensions,Fe=ln;if(S.toneMapped){if(ee===null||ee.isXRRenderTarget===!0)Fe=e.toneMapping}let tt={shaderID:Y,shaderType:S.type,shaderName:S.name,vertexShader:Xe,fragmentShader:be,defines:S.defines,customVertexShaderID:B,customFragmentShaderID:te,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:De,batchingColor:De&&X._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&X.instanceColor!==null,instancingMorph:Ie&&X.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:ls,alphaToCoverage:!!S.alphaToCoverage,map:Be,matcap:w,envMap:Ge,envMapMode:Ge&&Q.mapping,envMapCubeUVHeight:R,aoMap:Le,lightMap:Ue,bumpMap:me,normalMap:at,displacementMap:d&&Ae,emissiveMap:Pe,normalMapObjectSpace:at&&S.normalMapType===vc,normalMapTangentSpace:at&&S.normalMapType===_c,metalnessMap:bt,roughnessMap:yt,anisotropy:ut,anisotropyMap:W,clearcoat:M,clearcoatMap:_e,clearcoatNormalMap:re,clearcoatRoughnessMap:Se,dispersion:g,iridescence:N,iridescenceMap:Ne,iridescenceThicknessMap:se,sheen:j,sheenColorMap:de,sheenRoughnessMap:we,specularMap:Te,specularColorMap:fe,specularIntensityMap:Ve,transmission:J,transmissionMap:C,thicknessMap:ce,gradientMap:ae,opaque:S.transparent===!1&&S.blending===ts&&S.alphaToCoverage===!1,alphaMap:ve,alphaTest:ne,alphaHash:K,combine:S.combine,mapUv:Be&&v(S.map.channel),aoMapUv:Le&&v(S.aoMap.channel),lightMapUv:Ue&&v(S.lightMap.channel),bumpMapUv:me&&v(S.bumpMap.channel),normalMapUv:at&&v(S.normalMap.channel),displacementMapUv:Ae&&v(S.displacementMap.channel),emissiveMapUv:Pe&&v(S.emissiveMap.channel),metalnessMapUv:bt&&v(S.metalnessMap.channel),roughnessMapUv:yt&&v(S.roughnessMap.channel),anisotropyMapUv:W&&v(S.anisotropyMap.channel),clearcoatMapUv:_e&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:re&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:se&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:de&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:we&&v(S.sheenRoughnessMap.channel),specularMapUv:Te&&v(S.specularMap.channel),specularColorMapUv:fe&&v(S.specularColorMap.channel),specularIntensityMapUv:Ve&&v(S.specularIntensityMap.channel),transmissionMapUv:C&&v(S.transmissionMap.channel),thicknessMapUv:ce&&v(S.thicknessMap.channel),alphaMapUv:ve&&v(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(at||ut),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!q.attributes.uv&&(Be||ve),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pe,skinning:X.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:ue,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&I.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:Be&&S.map.isVideoTexture===!0&&Ye.getTransfer(S.map.colorSpace)===it,decodeVideoTextureEmissive:Pe&&S.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(S.emissiveMap.colorSpace)===it,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Lt,flipSided:S.side===Xt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:xe&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&S.extensions.multiDraw===!0||De)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return tt.vertexUv1s=c.has(1),tt.vertexUv2s=c.has(2),tt.vertexUv3s=c.has(3),c.clear(),tt}function p(S){let b=[];if(S.shaderID)b.push(S.shaderID);else b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID);if(S.defines!==void 0)for(let I in S.defines)b.push(I),b.push(S.defines[I]);if(S.isRawShaderMaterial===!1)A(b,S),x(b,S),b.push(e.outputColorSpace);return b.push(S.customProgramCacheKey),b.join()}function A(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function x(S,b){if(a.disableAll(),b.supportsVertexTextures)a.enable(0);if(b.instancing)a.enable(1);if(b.instancingColor)a.enable(2);if(b.instancingMorph)a.enable(3);if(b.matcap)a.enable(4);if(b.envMap)a.enable(5);if(b.normalMapObjectSpace)a.enable(6);if(b.normalMapTangentSpace)a.enable(7);if(b.clearcoat)a.enable(8);if(b.iridescence)a.enable(9);if(b.alphaTest)a.enable(10);if(b.vertexColors)a.enable(11);if(b.vertexAlphas)a.enable(12);if(b.vertexUv1s)a.enable(13);if(b.vertexUv2s)a.enable(14);if(b.vertexUv3s)a.enable(15);if(b.vertexTangents)a.enable(16);if(b.anisotropy)a.enable(17);if(b.alphaHash)a.enable(18);if(b.batching)a.enable(19);if(b.dispersion)a.enable(20);if(b.batchingColor)a.enable(21);if(b.gradientMap)a.enable(22);if(S.push(a.mask),a.disableAll(),b.fog)a.enable(0);if(b.useFog)a.enable(1);if(b.flatShading)a.enable(2);if(b.logarithmicDepthBuffer)a.enable(3);if(b.reversedDepthBuffer)a.enable(4);if(b.skinning)a.enable(5);if(b.morphTargets)a.enable(6);if(b.morphNormals)a.enable(7);if(b.morphColors)a.enable(8);if(b.premultipliedAlpha)a.enable(9);if(b.shadowMapEnabled)a.enable(10);if(b.doubleSided)a.enable(11);if(b.flipSided)a.enable(12);if(b.useDepthPacking)a.enable(13);if(b.dithering)a.enable(14);if(b.transmission)a.enable(15);if(b.sheen)a.enable(16);if(b.opaque)a.enable(17);if(b.pointsUvs)a.enable(18);if(b.decodeVideoTexture)a.enable(19);if(b.decodeVideoTextureEmissive)a.enable(20);if(b.alphaToCoverage)a.enable(21);S.push(a.mask)}function T(S){let b=y[S.type],I;if(b){let G=yn[b];I=Cc.clone(G.uniforms)}else I=S.uniforms;return I}function L(S,b){let I;for(let G=0,X=h.length;G<X;G++){let z=h[G];if(z.cacheKey===b){I=z,++I.usedTimes;break}}if(I===void 0)I=new ag(e,b,S,r),h.push(I);return I}function E(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function P(S){l.remove(S)}function H(){l.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:T,acquireProgram:L,releaseProgram:E,releaseShaderCache:P,programs:h,dispose:H}}function cg(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);if(a===void 0)a={},e.set(o,a);return a}function i(o){e.delete(o)}function s(o,a,l){e.get(o)[a]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function hg(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function $c(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function Qc(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(u,d,m,y,v,f){let p=e[t];if(p===void 0)p={id:u.id,object:u,geometry:d,material:m,groupOrder:y,renderOrder:u.renderOrder,z:v,group:f},e[t]=p;else p.id=u.id,p.object=u,p.geometry=d,p.material=m,p.groupOrder=y,p.renderOrder=u.renderOrder,p.z=v,p.group=f;return t++,p}function a(u,d,m,y,v,f){let p=o(u,d,m,y,v,f);if(m.transmission>0)i.push(p);else if(m.transparent===!0)s.push(p);else n.push(p)}function l(u,d,m,y,v,f){let p=o(u,d,m,y,v,f);if(m.transmission>0)i.unshift(p);else if(m.transparent===!0)s.unshift(p);else n.unshift(p)}function c(u,d){if(n.length>1)n.sort(u||hg);if(i.length>1)i.sort(d||$c);if(s.length>1)s.sort(d||$c)}function h(){for(let u=t,d=e.length;u<d;u++){let m=e[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function ug(){let e=new WeakMap;function t(i,s){let r=e.get(i),o;if(r===void 0)o=new Qc,e.set(i,[o]);else if(s>=r.length)o=new Qc,r.push(o);else o=r[s];return o}function n(){e=new WeakMap}return{get:t,dispose:n}}function dg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new U,color:new Ze};break;case"SpotLight":n={position:new U,direction:new U,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new U,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":n={direction:new U,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":n={color:new Ze,position:new U,halfWidth:new U,halfHeight:new U};break}return e[t.id]=n,n}}}function fg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var pg=0;function mg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function gg(e){let t=new dg,n=fg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,r=new rt,o=new rt;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let m=0,y=0,v=0,f=0,p=0,A=0,x=0,T=0,L=0,E=0,P=0;c.sort(mg);for(let S=0,b=c.length;S<b;S++){let I=c[S],{color:G,intensity:X,distance:z}=I,q=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=G.r*X,u+=G.g*X,d+=G.b*X;else if(I.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(I.sh.coefficients[V],X);P++}else if(I.isDirectionalLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,R=n.get(I);R.shadowIntensity=Q.intensity,R.shadowBias=Q.bias,R.shadowNormalBias=Q.normalBias,R.shadowRadius=Q.radius,R.shadowMapSize=Q.mapSize,i.directionalShadow[m]=R,i.directionalShadowMap[m]=q,i.directionalShadowMatrix[m]=I.shadow.matrix,A++}i.directional[m]=V,m++}else if(I.isSpotLight){let V=t.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(G).multiplyScalar(X),V.distance=z,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,i.spot[v]=V;let Q=I.shadow;if(I.map){if(i.spotLightMap[L]=I.map,L++,Q.updateMatrices(I),I.castShadow)E++}if(i.spotLightMatrix[v]=Q.matrix,I.castShadow){let R=n.get(I);R.shadowIntensity=Q.intensity,R.shadowBias=Q.bias,R.shadowNormalBias=Q.normalBias,R.shadowRadius=Q.radius,R.shadowMapSize=Q.mapSize,i.spotShadow[v]=R,i.spotShadowMap[v]=q,T++}v++}else if(I.isRectAreaLight){let V=t.get(I);V.color.copy(G).multiplyScalar(X),V.halfWidth.set(I.width*0.5,0,0),V.halfHeight.set(0,I.height*0.5,0),i.rectArea[f]=V,f++}else if(I.isPointLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let Q=I.shadow,R=n.get(I);R.shadowIntensity=Q.intensity,R.shadowBias=Q.bias,R.shadowNormalBias=Q.normalBias,R.shadowRadius=Q.radius,R.shadowMapSize=Q.mapSize,R.shadowCameraNear=Q.camera.near,R.shadowCameraFar=Q.camera.far,i.pointShadow[y]=R,i.pointShadowMap[y]=q,i.pointShadowMatrix[y]=I.shadow.matrix,x++}i.point[y]=V,y++}else if(I.isHemisphereLight){let V=t.get(I);V.skyColor.copy(I.color).multiplyScalar(X),V.groundColor.copy(I.groundColor).multiplyScalar(X),i.hemi[p]=V,p++}}if(f>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=oe.LTC_FLOAT_1,i.rectAreaLTC2=oe.LTC_FLOAT_2;else i.rectAreaLTC1=oe.LTC_HALF_1,i.rectAreaLTC2=oe.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let H=i.hash;if(H.directionalLength!==m||H.pointLength!==y||H.spotLength!==v||H.rectAreaLength!==f||H.hemiLength!==p||H.numDirectionalShadows!==A||H.numPointShadows!==x||H.numSpotShadows!==T||H.numSpotMaps!==L||H.numLightProbes!==P)i.directional.length=m,i.spot.length=v,i.rectArea.length=f,i.point.length=y,i.hemi.length=p,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=T+L-E,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=P,H.directionalLength=m,H.pointLength=y,H.spotLength=v,H.rectAreaLength=f,H.hemiLength=p,H.numDirectionalShadows=A,H.numPointShadows=x,H.numSpotShadows=T,H.numSpotMaps=L,H.numLightProbes=P,i.version=pg++}function l(c,h){let u=0,d=0,m=0,y=0,v=0,f=h.matrixWorldInverse;for(let p=0,A=c.length;p<A;p++){let x=c[p];if(x.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),u++}else if(x.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),m++}else if(x.isRectAreaLight){let T=i.rectArea[y];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(f),o.identity(),r.copy(x.matrixWorld),r.premultiply(f),o.extractRotation(r),T.halfWidth.set(x.width*0.5,0,0),T.halfHeight.set(0,x.height*0.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),y++}else if(x.isPointLight){let T=i.point[d];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(f),d++}else if(x.isHemisphereLight){let T=i.hemi[v];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(f),v++}}}return{setup:a,setupView:l,state:i}}function eh(e){let t=new gg(e),n=[],i=[];function s(h){c.camera=h,n.length=0,i.length=0}function r(h){n.push(h)}function o(h){i.push(h)}function a(){t.setup(n)}function l(h){t.setupView(n,h)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function _g(e){let t=new WeakMap;function n(s,r=0){let o=t.get(s),a;if(o===void 0)a=new eh(e),t.set(s,[a]);else if(r>=o.length)a=new eh(e),o.push(a);else a=o[r];return a}function i(){t=new WeakMap}return{get:n,dispose:i}}var vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yg=`uniform sampler2D shadow_pass;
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
}`;function xg(e,t,n){let i=new pr,s=new Oe,r=new Oe,o=new ht,a=new oo({depthPacking:gc}),l=new lo,c={},h=n.maxTextureSize,u={[Ci]:Xt,[Xt]:Ci,[Lt]:Lt},d=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:vg,fragmentShader:yg}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let y=new qt;y.setAttribute("position",new pt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let v=new Tt(y,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ca;let p=this.type;this.render=function(E,P,H){if(f.enabled===!1)return;if(f.autoUpdate===!1&&f.needsUpdate===!1)return;if(E.length===0)return;let S=e.getRenderTarget(),b=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),G=e.state;if(G.setBlending(Gn),G.buffers.depth.getReversed()===!0)G.buffers.color.setClear(0,0,0,0);else G.buffers.color.setClear(1,1,1,1);G.buffers.depth.setTest(!0),G.setScissorTest(!1);let X=p!==mn&&this.type===mn,z=p===mn&&this.type!==mn;for(let q=0,V=E.length;q<V;q++){let Q=E[q],R=Q.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let Y=R.getFrameExtents();if(s.multiply(Y),r.copy(R.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,R.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,R.mapSize.y=r.y}if(R.map===null||X===!0||z===!0){let le=this.type!==mn?{minFilter:Di,magFilter:Di}:{};if(R.map!==null)R.map.dispose();R.map=new Cn(s.x,s.y,le),R.map.texture.name=Q.name+".shadowMap",R.camera.updateProjectionMatrix()}e.setRenderTarget(R.map),e.clear();let Z=R.getViewportCount();for(let le=0;le<Z;le++){let ue=R.getViewport(le);o.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),G.viewport(o),R.updateMatrices(Q,le),i=R.getFrustum(),T(P,H,R.camera,Q,this.type)}if(R.isPointLightShadow!==!0&&this.type===mn)A(R,H);R.needsUpdate=!1}p=this.type,f.needsUpdate=!1,e.setRenderTarget(S,b,I)};function A(E,P){let H=t.update(v);if(d.defines.VSM_SAMPLES!==E.blurSamples)d.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0;if(E.mapPass===null)E.mapPass=new Cn(s.x,s.y);d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(P,null,H,d,v,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(P,null,H,m,v,null)}function x(E,P,H,S){let b=null,I=H.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)b=I;else if(b=H.isPointLight===!0?l:a,e.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let G=b.uuid,X=P.uuid,z=c[G];if(z===void 0)z={},c[G]=z;let q=z[X];if(q===void 0)q=b.clone(),z[X]=q,P.addEventListener("dispose",L);b=q}if(b.visible=P.visible,b.wireframe=P.wireframe,S===mn)b.side=P.shadowSide!==null?P.shadowSide:P.side;else b.side=P.shadowSide!==null?P.shadowSide:u[P.side];if(b.alphaMap=P.alphaMap,b.alphaTest=P.alphaToCoverage===!0?0.5:P.alphaTest,b.map=P.map,b.clipShadows=P.clipShadows,b.clippingPlanes=P.clippingPlanes,b.clipIntersection=P.clipIntersection,b.displacementMap=P.displacementMap,b.displacementScale=P.displacementScale,b.displacementBias=P.displacementBias,b.wireframeLinewidth=P.wireframeLinewidth,b.linewidth=P.linewidth,H.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let G=e.properties.get(b);G.light=H}return b}function T(E,P,H,S,b){if(E.visible===!1)return;if(E.layers.test(P.layers)&&(E.isMesh||E.isLine||E.isPoints)){if((E.castShadow||E.receiveShadow&&b===mn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld);let X=t.update(E),z=E.material;if(Array.isArray(z)){let q=X.groups;for(let V=0,Q=q.length;V<Q;V++){let R=q[V],Y=z[R.materialIndex];if(Y&&Y.visible){let Z=x(E,Y,S,b);E.onBeforeShadow(e,E,P,H,X,Z,R),e.renderBufferDirect(H,null,X,Z,E,R),E.onAfterShadow(e,E,P,H,X,Z,R)}}}else if(z.visible){let q=x(E,z,S,b);E.onBeforeShadow(e,E,P,H,X,q,null),e.renderBufferDirect(H,null,X,q,E,null),E.onAfterShadow(e,E,P,H,X,q,null)}}}let G=E.children;for(let X=0,z=G.length;X<z;X++)T(G[X],P,H,S,b)}function L(E){E.target.removeEventListener("dispose",L);for(let H in c){let S=c[H],b=E.target.uuid;if(b in S)S[b].dispose(),delete S[b]}}}var bg={[qs]:Zs,[Ys]:$s,[Ks]:Qs,[ns]:Js,[Zs]:qs,[$s]:Ys,[Qs]:Ks,[Js]:ns};function Sg(e,t){function n(){let C=!1,ce=new ht,ae=null,ve=new ht(0,0,0,0);return{setMask:function(ne){if(ae!==ne&&!C)e.colorMask(ne,ne,ne,ne),ae=ne},setLocked:function(ne){C=ne},setClear:function(ne,K,xe,Fe,tt){if(tt===!0)ne*=Fe,K*=Fe,xe*=Fe;if(ce.set(ne,K,xe,Fe),ve.equals(ce)===!1)e.clearColor(ne,K,xe,Fe),ve.copy(ce)},reset:function(){C=!1,ae=null,ve.set(-1,0,0,0)}}}function i(){let C=!1,ce=!1,ae=null,ve=null,ne=null;return{setReversed:function(K){if(ce!==K){let xe=t.get("EXT_clip_control");if(K)xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT);else xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT);ce=K;let Fe=ne;ne=null,this.setClear(Fe)}},getReversed:function(){return ce},setTest:function(K){if(K)ee(e.DEPTH_TEST);else pe(e.DEPTH_TEST)},setMask:function(K){if(ae!==K&&!C)e.depthMask(K),ae=K},setFunc:function(K){if(ce)K=bg[K];if(ve!==K){switch(K){case qs:e.depthFunc(e.NEVER);break;case Zs:e.depthFunc(e.ALWAYS);break;case Ys:e.depthFunc(e.LESS);break;case ns:e.depthFunc(e.LEQUAL);break;case Ks:e.depthFunc(e.EQUAL);break;case Js:e.depthFunc(e.GEQUAL);break;case $s:e.depthFunc(e.GREATER);break;case Qs:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ve=K}},setLocked:function(K){C=K},setClear:function(K){if(ne!==K){if(ce)K=1-K;e.clearDepth(K),ne=K}},reset:function(){C=!1,ae=null,ve=null,ne=null,ce=!1}}}function s(){let C=!1,ce=null,ae=null,ve=null,ne=null,K=null,xe=null,Fe=null,tt=null;return{setTest:function($e){if(!C)if($e)ee(e.STENCIL_TEST);else pe(e.STENCIL_TEST)},setMask:function($e){if(ce!==$e&&!C)e.stencilMask($e),ce=$e},setFunc:function($e,dn,fn){if(ae!==$e||ve!==dn||ne!==fn)e.stencilFunc($e,dn,fn),ae=$e,ve=dn,ne=fn},setOp:function($e,dn,fn){if(K!==$e||xe!==dn||Fe!==fn)e.stencilOp($e,dn,fn),K=$e,xe=dn,Fe=fn},setLocked:function($e){C=$e},setClear:function($e){if(tt!==$e)e.clearStencil($e),tt=$e},reset:function(){C=!1,ce=null,ae=null,ve=null,ne=null,K=null,xe=null,Fe=null,tt=null}}}let r=new n,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,m=[],y=null,v=!1,f=null,p=null,A=null,x=null,T=null,L=null,E=null,P=new Ze(0,0,0),H=0,S=!1,b=null,I=null,G=null,X=null,z=null,q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Q=0,R=e.getParameter(e.VERSION);if(R.indexOf("WebGL")!==-1)Q=parseFloat(/^WebGL (\d)/.exec(R)[1]),V=Q>=1;else if(R.indexOf("OpenGL ES")!==-1)Q=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),V=Q>=2;let Y=null,Z={},le=e.getParameter(e.SCISSOR_BOX),ue=e.getParameter(e.VIEWPORT),Xe=new ht().fromArray(le),be=new ht().fromArray(ue);function B(C,ce,ae,ve){let ne=new Uint8Array(4),K=e.createTexture();e.bindTexture(C,K),e.texParameteri(C,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(C,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let xe=0;xe<ae;xe++)if(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)e.texImage3D(ce,0,e.RGBA,1,1,ve,0,e.RGBA,e.UNSIGNED_BYTE,ne);else e.texImage2D(ce+xe,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ne);return K}let te={};te[e.TEXTURE_2D]=B(e.TEXTURE_2D,e.TEXTURE_2D,1),te[e.TEXTURE_CUBE_MAP]=B(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[e.TEXTURE_2D_ARRAY]=B(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),te[e.TEXTURE_3D]=B(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(e.DEPTH_TEST),o.setFunc(ns),me(!1),at(la),ee(e.CULL_FACE),Le(Gn);function ee(C){if(h[C]!==!0)e.enable(C),h[C]=!0}function pe(C){if(h[C]!==!1)e.disable(C),h[C]=!1}function Ie(C,ce){if(u[C]!==ce){if(e.bindFramebuffer(C,ce),u[C]=ce,C===e.DRAW_FRAMEBUFFER)u[e.FRAMEBUFFER]=ce;if(C===e.FRAMEBUFFER)u[e.DRAW_FRAMEBUFFER]=ce;return!0}return!1}function De(C,ce){let ae=m,ve=!1;if(C){if(ae=d.get(ce),ae===void 0)ae=[],d.set(ce,ae);let ne=C.textures;if(ae.length!==ne.length||ae[0]!==e.COLOR_ATTACHMENT0){for(let K=0,xe=ne.length;K<xe;K++)ae[K]=e.COLOR_ATTACHMENT0+K;ae.length=ne.length,ve=!0}}else if(ae[0]!==e.BACK)ae[0]=e.BACK,ve=!0;if(ve)e.drawBuffers(ae)}function Be(C){if(y!==C)return e.useProgram(C),y=C,!0;return!1}let w={[Ii]:e.FUNC_ADD,[Il]:e.FUNC_SUBTRACT,[Pl]:e.FUNC_REVERSE_SUBTRACT};w[kl]=e.MIN,w[Dl]=e.MAX;let Ge={[Ll]:e.ZERO,[Ul]:e.ONE,[Nl]:e.SRC_COLOR,[Fl]:e.SRC_ALPHA,[Vl]:e.SRC_ALPHA_SATURATE,[Gl]:e.DST_COLOR,[Bl]:e.DST_ALPHA,[zl]:e.ONE_MINUS_SRC_COLOR,[Ol]:e.ONE_MINUS_SRC_ALPHA,[Wl]:e.ONE_MINUS_DST_COLOR,[Hl]:e.ONE_MINUS_DST_ALPHA,[Xl]:e.CONSTANT_COLOR,[jl]:e.ONE_MINUS_CONSTANT_COLOR,[ql]:e.CONSTANT_ALPHA,[Zl]:e.ONE_MINUS_CONSTANT_ALPHA};function Le(C,ce,ae,ve,ne,K,xe,Fe,tt,$e){if(C===Gn){if(v===!0)pe(e.BLEND),v=!1;return}if(v===!1)ee(e.BLEND),v=!0;if(C!==Cl){if(C!==f||$e!==S){if(p!==Ii||T!==Ii)e.blendEquation(e.FUNC_ADD),p=Ii,T=Ii;if($e)switch(C){case ts:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ha:e.blendFunc(e.ONE,e.ONE);break;case ua:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case da:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case ts:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ha:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ua:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case da:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}A=null,x=null,L=null,E=null,P.set(0,0,0),H=0,f=C,S=$e}return}if(ne=ne||ce,K=K||ae,xe=xe||ve,ce!==p||ne!==T)e.blendEquationSeparate(w[ce],w[ne]),p=ce,T=ne;if(ae!==A||ve!==x||K!==L||xe!==E)e.blendFuncSeparate(Ge[ae],Ge[ve],Ge[K],Ge[xe]),A=ae,x=ve,L=K,E=xe;if(Fe.equals(P)===!1||tt!==H)e.blendColor(Fe.r,Fe.g,Fe.b,tt),P.copy(Fe),H=tt;f=C,S=!1}function Ue(C,ce){C.side===Lt?pe(e.CULL_FACE):ee(e.CULL_FACE);let ae=C.side===Xt;if(ce)ae=!ae;me(ae),C.blending===ts&&C.transparent===!1?Le(Gn):Le(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let ve=C.stencilWrite;if(a.setTest(ve),ve)a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass);Pe(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ee(e.SAMPLE_ALPHA_TO_COVERAGE):pe(e.SAMPLE_ALPHA_TO_COVERAGE)}function me(C){if(b!==C){if(C)e.frontFace(e.CW);else e.frontFace(e.CCW);b=C}}function at(C){if(C!==El){if(ee(e.CULL_FACE),C!==I)if(C===la)e.cullFace(e.BACK);else if(C===Al)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else pe(e.CULL_FACE);I=C}function Ae(C){if(C!==G){if(V)e.lineWidth(C);G=C}}function Pe(C,ce,ae){if(C){if(ee(e.POLYGON_OFFSET_FILL),X!==ce||z!==ae)e.polygonOffset(ce,ae),X=ce,z=ae}else pe(e.POLYGON_OFFSET_FILL)}function bt(C){if(C)ee(e.SCISSOR_TEST);else pe(e.SCISSOR_TEST)}function yt(C){if(C===void 0)C=e.TEXTURE0+q-1;if(Y!==C)e.activeTexture(C),Y=C}function ut(C,ce,ae){if(ae===void 0)if(Y===null)ae=e.TEXTURE0+q-1;else ae=Y;let ve=Z[ae];if(ve===void 0)ve={type:void 0,texture:void 0},Z[ae]=ve;if(ve.type!==C||ve.texture!==ce){if(Y!==ae)e.activeTexture(ae),Y=ae;e.bindTexture(C,ce||te[C]),ve.type=C,ve.texture=ce}}function M(){let C=Z[Y];if(C!==void 0&&C.type!==void 0)e.bindTexture(C.type,null),C.type=void 0,C.texture=void 0}function g(){try{e.compressedTexImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function N(){try{e.compressedTexImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function j(){try{e.texSubImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function J(){try{e.texSubImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function W(){try{e.compressedTexSubImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function _e(){try{e.compressedTexSubImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function re(){try{e.texStorage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Se(){try{e.texStorage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Ne(){try{e.texImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function se(){try{e.texImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function de(C){if(Xe.equals(C)===!1)e.scissor(C.x,C.y,C.z,C.w),Xe.copy(C)}function we(C){if(be.equals(C)===!1)e.viewport(C.x,C.y,C.z,C.w),be.copy(C)}function Te(C,ce){let ae=c.get(ce);if(ae===void 0)ae=new WeakMap,c.set(ce,ae);let ve=ae.get(C);if(ve===void 0)ve=e.getUniformBlockIndex(ce,C.name),ae.set(C,ve)}function fe(C,ce){let ve=c.get(ce).get(C);if(l.get(ce)!==ve)e.uniformBlockBinding(ce,ve,C.__bindingPointIndex),l.set(ce,ve)}function Ve(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},Y=null,Z={},u={},d=new WeakMap,m=[],y=null,v=!1,f=null,p=null,A=null,x=null,T=null,L=null,E=null,P=new Ze(0,0,0),H=0,S=!1,b=null,I=null,G=null,X=null,z=null,Xe.set(0,0,e.canvas.width,e.canvas.height),be.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ee,disable:pe,bindFramebuffer:Ie,drawBuffers:De,useProgram:Be,setBlending:Le,setMaterial:Ue,setFlipSided:me,setCullFace:at,setLineWidth:Ae,setPolygonOffset:Pe,setScissorTest:bt,activeTexture:yt,bindTexture:ut,unbindTexture:M,compressedTexImage2D:g,compressedTexImage3D:N,texImage2D:Ne,texImage3D:se,updateUBOMapping:Te,uniformBlockBinding:fe,texStorage2D:re,texStorage3D:Se,texSubImage2D:j,texSubImage3D:J,compressedTexSubImage2D:W,compressedTexSubImage3D:_e,scissor:de,viewport:we,reset:Ve}}function Mg(e,t,n,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,h=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(M){}function y(M,g){return m?new OffscreenCanvas(M,g):es("canvas")}function v(M,g,N){let j=1,J=ut(M);if(J.width>N||J.height>N)j=N/Math.max(J.width,J.height);if(j<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let W=Math.floor(j*J.width),_e=Math.floor(j*J.height);if(u===void 0)u=y(W,_e);let re=g?y(W,_e):u;return re.width=W,re.height=_e,re.getContext("2d").drawImage(M,0,0,W,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+W+"x"+_e+")."),re}else{if("data"in M)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+").");return M}return M}function f(M){return M.generateMipmaps}function p(M){e.generateMipmap(M)}function A(M){if(M.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(M.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function x(M,g,N,j,J=!1){if(M!==null){if(e[M]!==void 0)return e[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let W=g;if(g===e.RED){if(N===e.FLOAT)W=e.R32F;if(N===e.HALF_FLOAT)W=e.R16F;if(N===e.UNSIGNED_BYTE)W=e.R8}if(g===e.RED_INTEGER){if(N===e.UNSIGNED_BYTE)W=e.R8UI;if(N===e.UNSIGNED_SHORT)W=e.R16UI;if(N===e.UNSIGNED_INT)W=e.R32UI;if(N===e.BYTE)W=e.R8I;if(N===e.SHORT)W=e.R16I;if(N===e.INT)W=e.R32I}if(g===e.RG){if(N===e.FLOAT)W=e.RG32F;if(N===e.HALF_FLOAT)W=e.RG16F;if(N===e.UNSIGNED_BYTE)W=e.RG8}if(g===e.RG_INTEGER){if(N===e.UNSIGNED_BYTE)W=e.RG8UI;if(N===e.UNSIGNED_SHORT)W=e.RG16UI;if(N===e.UNSIGNED_INT)W=e.RG32UI;if(N===e.BYTE)W=e.RG8I;if(N===e.SHORT)W=e.RG16I;if(N===e.INT)W=e.RG32I}if(g===e.RGB_INTEGER){if(N===e.UNSIGNED_BYTE)W=e.RGB8UI;if(N===e.UNSIGNED_SHORT)W=e.RGB16UI;if(N===e.UNSIGNED_INT)W=e.RGB32UI;if(N===e.BYTE)W=e.RGB8I;if(N===e.SHORT)W=e.RGB16I;if(N===e.INT)W=e.RGB32I}if(g===e.RGBA_INTEGER){if(N===e.UNSIGNED_BYTE)W=e.RGBA8UI;if(N===e.UNSIGNED_SHORT)W=e.RGBA16UI;if(N===e.UNSIGNED_INT)W=e.RGBA32UI;if(N===e.BYTE)W=e.RGBA8I;if(N===e.SHORT)W=e.RGBA16I;if(N===e.INT)W=e.RGBA32I}if(g===e.RGB){if(N===e.UNSIGNED_INT_5_9_9_9_REV)W=e.RGB9_E5;if(N===e.UNSIGNED_INT_10F_11F_11F_REV)W=e.R11F_G11F_B10F}if(g===e.RGBA){let _e=J?Ya:Ye.getTransfer(j);if(N===e.FLOAT)W=e.RGBA32F;if(N===e.HALF_FLOAT)W=e.RGBA16F;if(N===e.UNSIGNED_BYTE)W=_e===it?e.SRGB8_ALPHA8:e.RGBA8;if(N===e.UNSIGNED_SHORT_4_4_4_4)W=e.RGBA4;if(N===e.UNSIGNED_SHORT_5_5_5_1)W=e.RGB5_A1}if(W===e.R16F||W===e.R32F||W===e.RG16F||W===e.RG32F||W===e.RGBA16F||W===e.RGBA32F)t.get("EXT_color_buffer_float");return W}function T(M,g){let N;if(M){if(g===null||g===Ui||g===Ni)N=e.DEPTH24_STENCIL8;else if(g===_n)N=e.DEPTH32F_STENCIL8;else if(g===rs)N=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(g===null||g===Ui||g===Ni)N=e.DEPTH_COMPONENT24;else if(g===_n)N=e.DEPTH_COMPONENT32F;else if(g===rs)N=e.DEPTH_COMPONENT16;return N}function L(M,g){if(f(M)===!0||M.isFramebufferTexture&&M.minFilter!==Di&&M.minFilter!==gn)return Math.log2(Math.max(g.width,g.height))+1;else if(M.mipmaps!==void 0&&M.mipmaps.length>0)return M.mipmaps.length;else if(M.isCompressedTexture&&Array.isArray(M.image))return g.mipmaps.length;else return 1}function E(M){let g=M.target;if(g.removeEventListener("dispose",E),H(g),g.isVideoTexture)h.delete(g)}function P(M){let g=M.target;g.removeEventListener("dispose",P),b(g)}function H(M){let g=i.get(M);if(g.__webglInit===void 0)return;let N=M.source,j=d.get(N);if(j){let J=j[g.__cacheKey];if(J.usedTimes--,J.usedTimes===0)S(M);if(Object.keys(j).length===0)d.delete(N)}i.remove(M)}function S(M){let g=i.get(M);e.deleteTexture(g.__webglTexture);let N=M.source,j=d.get(N);delete j[g.__cacheKey],o.memory.textures--}function b(M){let g=i.get(M);if(M.depthTexture)M.depthTexture.dispose(),i.remove(M.depthTexture);if(M.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(g.__webglFramebuffer[j]))for(let J=0;J<g.__webglFramebuffer[j].length;J++)e.deleteFramebuffer(g.__webglFramebuffer[j][J]);else e.deleteFramebuffer(g.__webglFramebuffer[j]);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer[j])}else{if(Array.isArray(g.__webglFramebuffer))for(let j=0;j<g.__webglFramebuffer.length;j++)e.deleteFramebuffer(g.__webglFramebuffer[j]);else e.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer);if(g.__webglMultisampledFramebuffer)e.deleteFramebuffer(g.__webglMultisampledFramebuffer);if(g.__webglColorRenderbuffer){for(let j=0;j<g.__webglColorRenderbuffer.length;j++)if(g.__webglColorRenderbuffer[j])e.deleteRenderbuffer(g.__webglColorRenderbuffer[j])}if(g.__webglDepthRenderbuffer)e.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let N=M.textures;for(let j=0,J=N.length;j<J;j++){let W=i.get(N[j]);if(W.__webglTexture)e.deleteTexture(W.__webglTexture),o.memory.textures--;i.remove(N[j])}i.remove(M)}let I=0;function G(){I=0}function X(){let M=I;if(M>=s.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+s.maxTextures);return I+=1,M}function z(M){let g=[];return g.push(M.wrapS),g.push(M.wrapT),g.push(M.wrapR||0),g.push(M.magFilter),g.push(M.minFilter),g.push(M.anisotropy),g.push(M.internalFormat),g.push(M.format),g.push(M.type),g.push(M.generateMipmaps),g.push(M.premultiplyAlpha),g.push(M.flipY),g.push(M.unpackAlignment),g.push(M.colorSpace),g.join()}function q(M,g){let N=i.get(M);if(M.isVideoTexture)bt(M);if(M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&N.__version!==M.version){let j=M.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(N,M,g);return}}else if(M.isExternalTexture)N.__webglTexture=M.sourceTexture?M.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,N.__webglTexture,e.TEXTURE0+g)}function V(M,g){let N=i.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&N.__version!==M.version){te(N,M,g);return}n.bindTexture(e.TEXTURE_2D_ARRAY,N.__webglTexture,e.TEXTURE0+g)}function Q(M,g){let N=i.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&N.__version!==M.version){te(N,M,g);return}n.bindTexture(e.TEXTURE_3D,N.__webglTexture,e.TEXTURE0+g)}function R(M,g){let N=i.get(M);if(M.version>0&&N.__version!==M.version){ee(N,M,g);return}n.bindTexture(e.TEXTURE_CUBE_MAP,N.__webglTexture,e.TEXTURE0+g)}let Y={[fa]:e.REPEAT,[rc]:e.CLAMP_TO_EDGE,[ac]:e.MIRRORED_REPEAT},Z={[Di]:e.NEAREST,[oc]:e.NEAREST_MIPMAP_NEAREST,[ss]:e.NEAREST_MIPMAP_LINEAR,[gn]:e.LINEAR,[tr]:e.LINEAR_MIPMAP_NEAREST,[Li]:e.LINEAR_MIPMAP_LINEAR},le={[yc]:e.NEVER,[Tc]:e.ALWAYS,[xc]:e.LESS,[Ka]:e.LEQUAL,[bc]:e.EQUAL,[wc]:e.GEQUAL,[Sc]:e.GREATER,[Mc]:e.NOTEQUAL};function ue(M,g){if(g.type===_n&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===gn||g.magFilter===tr||g.magFilter===ss||g.magFilter===Li||g.minFilter===gn||g.minFilter===tr||g.minFilter===ss||g.minFilter===Li))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(M,e.TEXTURE_WRAP_S,Y[g.wrapS]),e.texParameteri(M,e.TEXTURE_WRAP_T,Y[g.wrapT]),M===e.TEXTURE_3D||M===e.TEXTURE_2D_ARRAY)e.texParameteri(M,e.TEXTURE_WRAP_R,Y[g.wrapR]);if(e.texParameteri(M,e.TEXTURE_MAG_FILTER,Z[g.magFilter]),e.texParameteri(M,e.TEXTURE_MIN_FILTER,Z[g.minFilter]),g.compareFunction)e.texParameteri(M,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(M,e.TEXTURE_COMPARE_FUNC,le[g.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Di)return;if(g.minFilter!==ss&&g.minFilter!==Li)return;if(g.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||i.get(g).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");e.texParameterf(M,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy}}}function Xe(M,g){let N=!1;if(M.__webglInit===void 0)M.__webglInit=!0,g.addEventListener("dispose",E);let j=g.source,J=d.get(j);if(J===void 0)J={},d.set(j,J);let W=z(g);if(W!==M.__cacheKey){if(J[W]===void 0)J[W]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,N=!0;J[W].usedTimes++;let _e=J[M.__cacheKey];if(_e!==void 0){if(J[M.__cacheKey].usedTimes--,_e.usedTimes===0)S(g)}M.__cacheKey=W,M.__webglTexture=J[W].texture}return N}function be(M,g,N){return Math.floor(Math.floor(M/N)/g)}function B(M,g,N,j){let W=M.updateRanges;if(W.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,g.width,g.height,N,j,g.data);else{W.sort((se,de)=>se.start-de.start);let _e=0;for(let se=1;se<W.length;se++){let de=W[_e],we=W[se],Te=de.start+de.count,fe=be(we.start,g.width,4),Ve=be(de.start,g.width,4);if(we.start<=Te+1&&fe===Ve&&be(we.start+we.count-1,g.width,4)===fe)de.count=Math.max(de.count,we.start+we.count-de.start);else++_e,W[_e]=we}W.length=_e+1;let re=e.getParameter(e.UNPACK_ROW_LENGTH),Se=e.getParameter(e.UNPACK_SKIP_PIXELS),Ne=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,g.width);for(let se=0,de=W.length;se<de;se++){let we=W[se],Te=Math.floor(we.start/4),fe=Math.ceil(we.count/4),Ve=Te%g.width,C=Math.floor(Te/g.width),ce=fe,ae=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ve),e.pixelStorei(e.UNPACK_SKIP_ROWS,C),n.texSubImage2D(e.TEXTURE_2D,0,Ve,C,ce,1,N,j,g.data)}M.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,re),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Se),e.pixelStorei(e.UNPACK_SKIP_ROWS,Ne)}}function te(M,g,N){let j=e.TEXTURE_2D;if(g.isDataArrayTexture||g.isCompressedArrayTexture)j=e.TEXTURE_2D_ARRAY;if(g.isData3DTexture)j=e.TEXTURE_3D;let J=Xe(M,g),W=g.source;n.bindTexture(j,M.__webglTexture,e.TEXTURE0+N);let _e=i.get(W);if(W.version!==_e.__version||J===!0){n.activeTexture(e.TEXTURE0+N);let re=Ye.getPrimaries(Ye.workingColorSpace),Se=g.colorSpace===ti?null:Ye.getPrimaries(g.colorSpace),Ne=g.colorSpace===ti||re===Se?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let se=v(g.image,!1,s.maxTextureSize);se=yt(g,se);let de=r.convert(g.format,g.colorSpace),we=r.convert(g.type),Te=x(g.internalFormat,de,we,g.colorSpace,g.isVideoTexture);ue(j,g);let fe,Ve=g.mipmaps,C=g.isVideoTexture!==!0,ce=_e.__version===void 0||J===!0,ae=W.dataReady,ve=L(g,se);if(g.isDepthTexture){if(Te=T(g.format===os,g.type),ce)if(C)n.texStorage2D(e.TEXTURE_2D,1,Te,se.width,se.height);else n.texImage2D(e.TEXTURE_2D,0,Te,se.width,se.height,0,de,we,null)}else if(g.isDataTexture)if(Ve.length>0){if(C&&ce)n.texStorage2D(e.TEXTURE_2D,ve,Te,Ve[0].width,Ve[0].height);for(let ne=0,K=Ve.length;ne<K;ne++)if(fe=Ve[ne],C){if(ae)n.texSubImage2D(e.TEXTURE_2D,ne,0,0,fe.width,fe.height,de,we,fe.data)}else n.texImage2D(e.TEXTURE_2D,ne,Te,fe.width,fe.height,0,de,we,fe.data);g.generateMipmaps=!1}else if(C){if(ce)n.texStorage2D(e.TEXTURE_2D,ve,Te,se.width,se.height);if(ae)B(g,se,de,we)}else n.texImage2D(e.TEXTURE_2D,0,Te,se.width,se.height,0,de,we,se.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){if(C&&ce)n.texStorage3D(e.TEXTURE_2D_ARRAY,ve,Te,Ve[0].width,Ve[0].height,se.depth);for(let ne=0,K=Ve.length;ne<K;ne++)if(fe=Ve[ne],g.format!==jt)if(de!==null)if(C){if(ae)if(g.layerUpdates.size>0){let xe=wo(fe.width,fe.height,g.format,g.type);for(let Fe of g.layerUpdates){let tt=fe.data.subarray(Fe*xe/fe.data.BYTES_PER_ELEMENT,(Fe+1)*xe/fe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,Fe,fe.width,fe.height,1,de,tt)}g.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,se.depth,de,fe.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ne,Te,fe.width,fe.height,se.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(C){if(ae)n.texSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,se.depth,de,we,fe.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,ne,Te,fe.width,fe.height,se.depth,0,de,we,fe.data)}else{if(C&&ce)n.texStorage2D(e.TEXTURE_2D,ve,Te,Ve[0].width,Ve[0].height);for(let ne=0,K=Ve.length;ne<K;ne++)if(fe=Ve[ne],g.format!==jt)if(de!==null)if(C){if(ae)n.compressedTexSubImage2D(e.TEXTURE_2D,ne,0,0,fe.width,fe.height,de,fe.data)}else n.compressedTexImage2D(e.TEXTURE_2D,ne,Te,fe.width,fe.height,0,fe.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(C){if(ae)n.texSubImage2D(e.TEXTURE_2D,ne,0,0,fe.width,fe.height,de,we,fe.data)}else n.texImage2D(e.TEXTURE_2D,ne,Te,fe.width,fe.height,0,de,we,fe.data)}else if(g.isDataArrayTexture)if(C){if(ce)n.texStorage3D(e.TEXTURE_2D_ARRAY,ve,Te,se.width,se.height,se.depth);if(ae)if(g.layerUpdates.size>0){let ne=wo(se.width,se.height,g.format,g.type);for(let K of g.layerUpdates){let xe=se.data.subarray(K*ne/se.data.BYTES_PER_ELEMENT,(K+1)*ne/se.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,K,se.width,se.height,1,de,we,xe)}g.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,de,we,se.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Te,se.width,se.height,se.depth,0,de,we,se.data);else if(g.isData3DTexture)if(C){if(ce)n.texStorage3D(e.TEXTURE_3D,ve,Te,se.width,se.height,se.depth);if(ae)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,de,we,se.data)}else n.texImage3D(e.TEXTURE_3D,0,Te,se.width,se.height,se.depth,0,de,we,se.data);else if(g.isFramebufferTexture){if(ce)if(C)n.texStorage2D(e.TEXTURE_2D,ve,Te,se.width,se.height);else{let ne=se.width,K=se.height;for(let xe=0;xe<ve;xe++)n.texImage2D(e.TEXTURE_2D,xe,Te,ne,K,0,de,we,null),ne>>=1,K>>=1}}else if(Ve.length>0){if(C&&ce){let ne=ut(Ve[0]);n.texStorage2D(e.TEXTURE_2D,ve,Te,ne.width,ne.height)}for(let ne=0,K=Ve.length;ne<K;ne++)if(fe=Ve[ne],C){if(ae)n.texSubImage2D(e.TEXTURE_2D,ne,0,0,de,we,fe)}else n.texImage2D(e.TEXTURE_2D,ne,Te,de,we,fe);g.generateMipmaps=!1}else if(C){if(ce){let ne=ut(se);n.texStorage2D(e.TEXTURE_2D,ve,Te,ne.width,ne.height)}if(ae)n.texSubImage2D(e.TEXTURE_2D,0,0,0,de,we,se)}else n.texImage2D(e.TEXTURE_2D,0,Te,de,we,se);if(f(g))p(j);if(_e.__version=W.version,g.onUpdate)g.onUpdate(g)}M.__version=g.version}function ee(M,g,N){if(g.image.length!==6)return;let j=Xe(M,g),J=g.source;n.bindTexture(e.TEXTURE_CUBE_MAP,M.__webglTexture,e.TEXTURE0+N);let W=i.get(J);if(J.version!==W.__version||j===!0){n.activeTexture(e.TEXTURE0+N);let _e=Ye.getPrimaries(Ye.workingColorSpace),re=g.colorSpace===ti?null:Ye.getPrimaries(g.colorSpace),Se=g.colorSpace===ti||_e===re?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Ne=g.isCompressedTexture||g.image[0].isCompressedTexture,se=g.image[0]&&g.image[0].isDataTexture,de=[];for(let K=0;K<6;K++){if(!Ne&&!se)de[K]=v(g.image[K],!0,s.maxCubemapSize);else de[K]=se?g.image[K].image:g.image[K];de[K]=yt(g,de[K])}let we=de[0],Te=r.convert(g.format,g.colorSpace),fe=r.convert(g.type),Ve=x(g.internalFormat,Te,fe,g.colorSpace),C=g.isVideoTexture!==!0,ce=W.__version===void 0||j===!0,ae=J.dataReady,ve=L(g,we);ue(e.TEXTURE_CUBE_MAP,g);let ne;if(Ne){if(C&&ce)n.texStorage2D(e.TEXTURE_CUBE_MAP,ve,Ve,we.width,we.height);for(let K=0;K<6;K++){ne=de[K].mipmaps;for(let xe=0;xe<ne.length;xe++){let Fe=ne[xe];if(g.format!==jt)if(Te!==null)if(C){if(ae)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe,0,0,Fe.width,Fe.height,Te,Fe.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe,Ve,Fe.width,Fe.height,0,Fe.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(C){if(ae)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe,0,0,Fe.width,Fe.height,Te,fe,Fe.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe,Ve,Fe.width,Fe.height,0,Te,fe,Fe.data)}}}else{if(ne=g.mipmaps,C&&ce){if(ne.length>0)ve++;let K=ut(de[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,ve,Ve,K.width,K.height)}for(let K=0;K<6;K++)if(se){if(C){if(ae)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,de[K].width,de[K].height,Te,fe,de[K].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ve,de[K].width,de[K].height,0,Te,fe,de[K].data);for(let xe=0;xe<ne.length;xe++){let tt=ne[xe].image[K].image;if(C){if(ae)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe+1,0,0,tt.width,tt.height,Te,fe,tt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe+1,Ve,tt.width,tt.height,0,Te,fe,tt.data)}}else{if(C){if(ae)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Te,fe,de[K])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ve,Te,fe,de[K]);for(let xe=0;xe<ne.length;xe++){let Fe=ne[xe];if(C){if(ae)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe+1,0,0,Te,fe,Fe.image[K])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,xe+1,Ve,Te,fe,Fe.image[K])}}}if(f(g))p(e.TEXTURE_CUBE_MAP);if(W.__version=J.version,g.onUpdate)g.onUpdate(g)}M.__version=g.version}function pe(M,g,N,j,J,W){let _e=r.convert(N.format,N.colorSpace),re=r.convert(N.type),Se=x(N.internalFormat,_e,re,N.colorSpace),Ne=i.get(g),se=i.get(N);if(se.__renderTarget=g,!Ne.__hasExternalTextures){let de=Math.max(1,g.width>>W),we=Math.max(1,g.height>>W);if(J===e.TEXTURE_3D||J===e.TEXTURE_2D_ARRAY)n.texImage3D(J,W,Se,de,we,g.depth,0,_e,re,null);else n.texImage2D(J,W,Se,de,we,0,_e,re,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,M),Pe(g))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,j,J,se.__webglTexture,0,Ae(g));else if(J===e.TEXTURE_2D||J>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,j,J,se.__webglTexture,W);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ie(M,g,N){if(e.bindRenderbuffer(e.RENDERBUFFER,M),g.depthBuffer){let j=g.depthTexture,J=j&&j.isDepthTexture?j.type:null,W=T(g.stencilBuffer,J),_e=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=Ae(g);if(Pe(g))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,re,W,g.width,g.height);else if(N)e.renderbufferStorageMultisample(e.RENDERBUFFER,re,W,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,W,g.width,g.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,_e,e.RENDERBUFFER,M)}else{let j=g.textures;for(let J=0;J<j.length;J++){let W=j[J],_e=r.convert(W.format,W.colorSpace),re=r.convert(W.type),Se=x(W.internalFormat,_e,re,W.colorSpace),Ne=Ae(g);if(N&&Pe(g)===!1)e.renderbufferStorageMultisample(e.RENDERBUFFER,Ne,Se,g.width,g.height);else if(Pe(g))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ne,Se,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,Se,g.width,g.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function De(M,g){if(g&&g.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,M),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(g.depthTexture);if(j.__renderTarget=g,!j.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0;q(g.depthTexture,0);let J=j.__webglTexture,W=Ae(g);if(g.depthTexture.format===nr)if(Pe(g))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,J,0,W);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,J,0);else if(g.depthTexture.format===os)if(Pe(g))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,J,0,W);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,J,0);else throw Error("Unknown depthTexture format")}function Be(M){let g=i.get(M),N=M.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==M.depthTexture){let j=M.depthTexture;if(g.__depthDisposeCallback)g.__depthDisposeCallback();if(j){let J=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,j.removeEventListener("dispose",J)};j.addEventListener("dispose",J),g.__depthDisposeCallback=J}g.__boundDepthTexture=j}if(M.depthTexture&&!g.__autoAllocateDepthBuffer){if(N)throw Error("target.depthTexture not supported in Cube render targets");let j=M.texture.mipmaps;if(j&&j.length>0)De(g.__webglFramebuffer[0],M);else De(g.__webglFramebuffer,M)}else if(N){g.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[j]),g.__webglDepthbuffer[j]===void 0)g.__webglDepthbuffer[j]=e.createRenderbuffer(),Ie(g.__webglDepthbuffer[j],M,!1);else{let J=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,W=g.__webglDepthbuffer[j];e.bindRenderbuffer(e.RENDERBUFFER,W),e.framebufferRenderbuffer(e.FRAMEBUFFER,J,e.RENDERBUFFER,W)}}else{let j=M.texture.mipmaps;if(j&&j.length>0)n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer);if(g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=e.createRenderbuffer(),Ie(g.__webglDepthbuffer,M,!1);else{let J=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,W=g.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,W),e.framebufferRenderbuffer(e.FRAMEBUFFER,J,e.RENDERBUFFER,W)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function w(M,g,N){let j=i.get(M);if(g!==void 0)pe(j.__webglFramebuffer,M,M.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(N!==void 0)Be(M)}function Ge(M){let g=M.texture,N=i.get(M),j=i.get(g);M.addEventListener("dispose",P);let J=M.textures,W=M.isWebGLCubeRenderTarget===!0,_e=J.length>1;if(!_e){if(j.__webglTexture===void 0)j.__webglTexture=e.createTexture();j.__version=g.version,o.memory.textures++}if(W){N.__webglFramebuffer=[];for(let re=0;re<6;re++)if(g.mipmaps&&g.mipmaps.length>0){N.__webglFramebuffer[re]=[];for(let Se=0;Se<g.mipmaps.length;Se++)N.__webglFramebuffer[re][Se]=e.createFramebuffer()}else N.__webglFramebuffer[re]=e.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){N.__webglFramebuffer=[];for(let re=0;re<g.mipmaps.length;re++)N.__webglFramebuffer[re]=e.createFramebuffer()}else N.__webglFramebuffer=e.createFramebuffer();if(_e)for(let re=0,Se=J.length;re<Se;re++){let Ne=i.get(J[re]);if(Ne.__webglTexture===void 0)Ne.__webglTexture=e.createTexture(),o.memory.textures++}if(M.samples>0&&Pe(M)===!1){N.__webglMultisampledFramebuffer=e.createFramebuffer(),N.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let re=0;re<J.length;re++){let Se=J[re];N.__webglColorRenderbuffer[re]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,N.__webglColorRenderbuffer[re]);let Ne=r.convert(Se.format,Se.colorSpace),se=r.convert(Se.type),de=x(Se.internalFormat,Ne,se,Se.colorSpace,M.isXRRenderTarget===!0),we=Ae(M);e.renderbufferStorageMultisample(e.RENDERBUFFER,we,de,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,N.__webglColorRenderbuffer[re])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),M.depthBuffer)N.__webglDepthRenderbuffer=e.createRenderbuffer(),Ie(N.__webglDepthRenderbuffer,M,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(W){n.bindTexture(e.TEXTURE_CUBE_MAP,j.__webglTexture),ue(e.TEXTURE_CUBE_MAP,g);for(let re=0;re<6;re++)if(g.mipmaps&&g.mipmaps.length>0)for(let Se=0;Se<g.mipmaps.length;Se++)pe(N.__webglFramebuffer[re][Se],M,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se);else pe(N.__webglFramebuffer[re],M,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);if(f(g))p(e.TEXTURE_CUBE_MAP);n.unbindTexture()}else if(_e){for(let re=0,Se=J.length;re<Se;re++){let Ne=J[re],se=i.get(Ne),de=e.TEXTURE_2D;if(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)de=M.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(de,se.__webglTexture),ue(de,Ne),pe(N.__webglFramebuffer,M,Ne,e.COLOR_ATTACHMENT0+re,de,0),f(Ne))p(de)}n.unbindTexture()}else{let re=e.TEXTURE_2D;if(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)re=M.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(re,j.__webglTexture),ue(re,g),g.mipmaps&&g.mipmaps.length>0)for(let Se=0;Se<g.mipmaps.length;Se++)pe(N.__webglFramebuffer[Se],M,g,e.COLOR_ATTACHMENT0,re,Se);else pe(N.__webglFramebuffer,M,g,e.COLOR_ATTACHMENT0,re,0);if(f(g))p(re);n.unbindTexture()}if(M.depthBuffer)Be(M)}function Le(M){let g=M.textures;for(let N=0,j=g.length;N<j;N++){let J=g[N];if(f(J)){let W=A(M),_e=i.get(J).__webglTexture;n.bindTexture(W,_e),p(W),n.unbindTexture()}}}let Ue=[],me=[];function at(M){if(M.samples>0){if(Pe(M)===!1){let{textures:g,width:N,height:j}=M,J=e.COLOR_BUFFER_BIT,W=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,_e=i.get(M),re=g.length>1;if(re)for(let Ne=0;Ne<g.length;Ne++)n.bindFramebuffer(e.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ne,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,_e.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ne,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);let Se=M.texture.mipmaps;if(Se&&Se.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Ne=0;Ne<g.length;Ne++){if(M.resolveDepthBuffer){if(M.depthBuffer)J|=e.DEPTH_BUFFER_BIT;if(M.stencilBuffer&&M.resolveStencilBuffer)J|=e.STENCIL_BUFFER_BIT}if(re){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,_e.__webglColorRenderbuffer[Ne]);let se=i.get(g[Ne]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,se,0)}if(e.blitFramebuffer(0,0,N,j,0,0,N,j,J,e.NEAREST),l===!0){if(Ue.length=0,me.length=0,Ue.push(e.COLOR_ATTACHMENT0+Ne),M.depthBuffer&&M.resolveDepthBuffer===!1)Ue.push(W),me.push(W),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,me);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ue)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),re)for(let Ne=0;Ne<g.length;Ne++){n.bindFramebuffer(e.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ne,e.RENDERBUFFER,_e.__webglColorRenderbuffer[Ne]);let se=i.get(g[Ne]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,_e.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ne,e.TEXTURE_2D,se,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&l){let g=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[g])}}}function Ae(M){return Math.min(s.maxSamples,M.samples)}function Pe(M){let g=i.get(M);return M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function bt(M){let g=o.render.frame;if(h.get(M)!==g)h.set(M,g),M.update()}function yt(M,g){let{colorSpace:N,format:j,type:J}=M;if(M.isCompressedTexture===!0||M.isVideoTexture===!0)return g;if(N!==ls&&N!==ti)if(Ye.getTransfer(N)===it){if(j!==jt||J!==Wn)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",N);return g}function ut(M){if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement)c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height;else if(typeof VideoFrame<"u"&&M instanceof VideoFrame)c.width=M.displayWidth,c.height=M.displayHeight;else c.width=M.width,c.height=M.height;return c}this.allocateTextureUnit=X,this.resetTextureUnits=G,this.setTexture2D=q,this.setTexture2DArray=V,this.setTexture3D=Q,this.setTextureCube=R,this.rebindTextures=w,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Pe}function wg(e,t){function n(i,s=ti){let r,o=Ye.getTransfer(s);if(i===Wn)return e.UNSIGNED_BYTE;if(i===ma)return e.UNSIGNED_SHORT_4_4_4_4;if(i===ga)return e.UNSIGNED_SHORT_5_5_5_1;if(i===hc)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===uc)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===lc)return e.BYTE;if(i===cc)return e.SHORT;if(i===rs)return e.UNSIGNED_SHORT;if(i===pa)return e.INT;if(i===Ui)return e.UNSIGNED_INT;if(i===_n)return e.FLOAT;if(i===as)return e.HALF_FLOAT;if(i===dc)return e.ALPHA;if(i===fc)return e.RGB;if(i===jt)return e.RGBA;if(i===nr)return e.DEPTH_COMPONENT;if(i===os)return e.DEPTH_STENCIL;if(i===pc)return e.RED;if(i===_a)return e.RED_INTEGER;if(i===mc)return e.RG;if(i===va)return e.RG_INTEGER;if(i===ya)return e.RGBA_INTEGER;if(i===ir||i===sr||i===rr||i===ar)if(o===it)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xa||i===ba||i===Sa||i===Ma)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ma)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wa||i===Ta||i===Ea)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===wa||i===Ta)return o===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ea)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Aa||i===Ra||i===Ca||i===Ia||i===Pa||i===ka||i===Da||i===La||i===Ua||i===Na||i===za||i===Fa||i===Oa||i===Ba)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Aa)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ra)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ca)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ia)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pa)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ka)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Da)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===La)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ua)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Na)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===za)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fa)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Oa)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ba)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ha||i===Ga||i===Wa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ha)return o===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ga)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Va||i===Xa||i===ja||i===qa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Va)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Ni)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var Tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Eg=`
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

}`;class uh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new gr(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new vn({vertexShader:Tg,fragmentShader:Eg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new ps(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dh extends Rn{constructor(e,t){super();let n=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,c=null,h=null,u=null,d=null,m=null,y=typeof XRWebGLBinding<"u",v=new uh,f={},p=t.getContextAttributes(),A=null,x=null,T=[],L=[],E=new Oe,P=null,H=new kt;H.viewport=new ht;let S=new kt;S.viewport=new ht;let b=[H,S],I=new bo,G=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let te=T[B];if(te===void 0)te=new fs,T[B]=te;return te.getTargetRaySpace()},this.getControllerGrip=function(B){let te=T[B];if(te===void 0)te=new fs,T[B]=te;return te.getGripSpace()},this.getHand=function(B){let te=T[B];if(te===void 0)te=new fs,T[B]=te;return te.getHandSpace()};function z(B){let te=L.indexOf(B.inputSource);if(te===-1)return;let ee=T[te];if(ee!==void 0)ee.update(B.inputSource,B.frame,l||r),ee.dispatchEvent({type:B.type,data:B.inputSource})}function q(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",V);for(let B=0;B<T.length;B++){let te=L[B];if(te===null)continue;L[B]=null,T[B].disconnect(te)}G=null,X=null,v.reset();for(let B in f)delete f[B];e.setRenderTarget(A),d=null,u=null,h=null,i=null,x=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){if(s=B,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){if(o=B,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){if(h===null&&y)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(A=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",q),i.addEventListener("inputsourceschange",V),p.xrCompatible!==!0)await t.makeXRCompatible();if(P=e.getPixelRatio(),e.getSize(E),!(y&&("createProjectionLayer"in XRWebGLBinding.prototype))){let ee={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Cn(d.framebufferWidth,d.framebufferHeight,{format:jt,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ee=null,pe=null,Ie=null;if(p.depth)Ie=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=p.stencil?os:nr,pe=p.stencil?Ni:Ui;let De={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(De),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new Cn(u.textureWidth,u.textureHeight,{format:jt,type:Wn,depthTexture:new mr(u.textureWidth,u.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),be.setContext(i),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(B){for(let te=0;te<B.removed.length;te++){let ee=B.removed[te],pe=L.indexOf(ee);if(pe>=0)L[pe]=null,T[pe].disconnect(ee)}for(let te=0;te<B.added.length;te++){let ee=B.added[te],pe=L.indexOf(ee);if(pe===-1){for(let De=0;De<T.length;De++)if(De>=L.length){L.push(ee),pe=De;break}else if(L[De]===null){L[De]=ee,pe=De;break}if(pe===-1)break}let Ie=T[pe];if(Ie)Ie.connect(ee)}}let Q=new U,R=new U;function Y(B,te,ee){Q.setFromMatrixPosition(te.matrixWorld),R.setFromMatrixPosition(ee.matrixWorld);let pe=Q.distanceTo(R),Ie=te.projectionMatrix.elements,De=ee.projectionMatrix.elements,Be=Ie[14]/(Ie[10]-1),w=Ie[14]/(Ie[10]+1),Ge=(Ie[9]+1)/Ie[5],Le=(Ie[9]-1)/Ie[5],Ue=(Ie[8]-1)/Ie[0],me=(De[8]+1)/De[0],at=Be*Ue,Ae=Be*me,Pe=pe/(-Ue+me),bt=Pe*-Ue;if(te.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(bt),B.translateZ(Pe),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),Ie[10]===-1)B.projectionMatrix.copy(te.projectionMatrix),B.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let yt=Be+Pe,ut=w+Pe,M=at-bt,g=Ae+(pe-bt),N=Ge*w/ut*yt,j=Le*w/ut*yt;B.projectionMatrix.makePerspective(M,g,N,j,yt,ut),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function Z(B,te){if(te===null)B.matrixWorld.copy(B.matrix);else B.matrixWorld.multiplyMatrices(te.matrixWorld,B.matrix);B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;let{near:te,far:ee}=B;if(v.texture!==null){if(v.depthNear>0)te=v.depthNear;if(v.depthFar>0)ee=v.depthFar}if(I.near=S.near=H.near=te,I.far=S.far=H.far=ee,G!==I.near||X!==I.far)i.updateRenderState({depthNear:I.near,depthFar:I.far}),G=I.near,X=I.far;I.layers.mask=B.layers.mask|6,H.layers.mask=I.layers.mask&3,S.layers.mask=I.layers.mask&5;let pe=B.parent,Ie=I.cameras;Z(I,pe);for(let De=0;De<Ie.length;De++)Z(Ie[De],pe);if(Ie.length===2)Y(I,H,S);else I.projectionMatrix.copy(H.projectionMatrix);le(B,I,pe)};function le(B,te,ee){if(ee===null)B.matrix.copy(te.matrixWorld);else B.matrix.copy(ee.matrixWorld),B.matrix.invert(),B.matrix.multiply(te.matrixWorld);if(B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(te.projectionMatrix),B.projectionMatrixInverse.copy(te.projectionMatrixInverse),B.isPerspectiveCamera)B.fov=Ai*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1}this.getCamera=function(){return I},this.getFoveation=function(){if(u===null&&d===null)return;return a},this.setFoveation=function(B){if(a=B,u!==null)u.fixedFoveation=B;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=B},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(I)},this.getCameraTexture=function(B){return f[B]};let ue=null;function Xe(B,te){if(c=te.getViewerPose(l||r),m=te,c!==null){let ee=c.views;if(d!==null)e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x);let pe=!1;if(ee.length!==I.cameras.length)I.cameras.length=0,pe=!0;for(let w=0;w<ee.length;w++){let Ge=ee[w],Le=null;if(d!==null)Le=d.getViewport(Ge);else{let me=h.getViewSubImage(u,Ge);if(Le=me.viewport,w===0)e.setRenderTargetTextures(x,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(x)}let Ue=b[w];if(Ue===void 0)Ue=new kt,Ue.layers.enable(w),Ue.viewport=new ht,b[w]=Ue;if(Ue.matrix.fromArray(Ge.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(Ge.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Le.x,Le.y,Le.width,Le.height),w===0)I.matrix.copy(Ue.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale);if(pe===!0)I.cameras.push(Ue)}let Ie=i.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let w=h.getDepthInformation(ee[0]);if(w&&w.isValid&&w.texture)v.init(w,i.renderState)}if(Ie&&Ie.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let w=0;w<ee.length;w++){let Ge=ee[w].camera;if(Ge){let Le=f[Ge];if(!Le)Le=new gr,f[Ge]=Le;let Ue=h.getCameraImage(Ge);Le.sourceTexture=Ue}}}}for(let ee=0;ee<T.length;ee++){let pe=L[ee],Ie=T[ee];if(pe!==null&&Ie!==void 0)Ie.update(pe,te,l||r)}if(ue)ue(B,te);if(te.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:te});m=null}let be=new th;be.setAnimationLoop(Xe),this.setAnimationLoop=function(B){ue=B},this.dispose=function(){}}}var oi=new on,Ag=new rt;function Rg(e,t){function n(f,p){if(f.matrixAutoUpdate===!0)f.updateMatrix();p.value.copy(f.matrix)}function i(f,p){if(p.color.getRGB(f.fogColor.value,so(e)),p.isFog)f.fogNear.value=p.near,f.fogFar.value=p.far;else if(p.isFogExp2)f.fogDensity.value=p.density}function s(f,p,A,x,T){if(p.isMeshBasicMaterial)r(f,p);else if(p.isMeshLambertMaterial)r(f,p);else if(p.isMeshToonMaterial)r(f,p),u(f,p);else if(p.isMeshPhongMaterial)r(f,p),h(f,p);else if(p.isMeshStandardMaterial){if(r(f,p),d(f,p),p.isMeshPhysicalMaterial)m(f,p,T)}else if(p.isMeshMatcapMaterial)r(f,p),y(f,p);else if(p.isMeshDepthMaterial)r(f,p);else if(p.isMeshDistanceMaterial)r(f,p),v(f,p);else if(p.isMeshNormalMaterial)r(f,p);else if(p.isLineBasicMaterial){if(o(f,p),p.isLineDashedMaterial)a(f,p)}else if(p.isPointsMaterial)l(f,p,A,x);else if(p.isSpriteMaterial)c(f,p);else if(p.isShadowMaterial)f.color.value.copy(p.color),f.opacity.value=p.opacity;else if(p.isShaderMaterial)p.uniformsNeedUpdate=!1}function r(f,p){if(f.opacity.value=p.opacity,p.color)f.diffuse.value.copy(p.color);if(p.emissive)f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity);if(p.map)f.map.value=p.map,n(p.map,f.mapTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.bumpMap){if(f.bumpMap.value=p.bumpMap,n(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===Xt)f.bumpScale.value*=-1}if(p.normalMap){if(f.normalMap.value=p.normalMap,n(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===Xt)f.normalScale.value.negate()}if(p.displacementMap)f.displacementMap.value=p.displacementMap,n(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias;if(p.emissiveMap)f.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,f.emissiveMapTransform);if(p.specularMap)f.specularMap.value=p.specularMap,n(p.specularMap,f.specularMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest;let A=t.get(p),{envMap:x,envMapRotation:T}=A;if(x){if(f.envMap.value=x,oi.copy(T),oi.x*=-1,oi.y*=-1,oi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1)oi.y*=-1,oi.z*=-1;f.envMapRotation.value.setFromMatrix4(Ag.makeRotationFromEuler(oi)),f.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio}if(p.lightMap)f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,f.lightMapTransform);if(p.aoMap)f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,f.aoMapTransform)}function o(f,p){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map)f.map.value=p.map,n(p.map,f.mapTransform)}function a(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,A,x){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*A,f.scale.value=x*0.5,p.map)f.map.value=p.map,n(p.map,f.uvTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest}function c(f,p){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map)f.map.value=p.map,n(p.map,f.mapTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,0.0001)}function u(f,p){if(p.gradientMap)f.gradientMap.value=p.gradientMap}function d(f,p){if(f.metalness.value=p.metalness,p.metalnessMap)f.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,f.metalnessMapTransform);if(f.roughness.value=p.roughness,p.roughnessMap)f.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,f.roughnessMapTransform);if(p.envMap)f.envMapIntensity.value=p.envMapIntensity}function m(f,p,A){if(f.ior.value=p.ior,p.sheen>0){if(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap)f.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,f.sheenColorMapTransform);if(p.sheenRoughnessMap)f.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,f.sheenRoughnessMapTransform)}if(p.clearcoat>0){if(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap)f.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,f.clearcoatMapTransform);if(p.clearcoatRoughnessMap)f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform);if(p.clearcoatNormalMap){if(f.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xt)f.clearcoatNormalScale.value.negate()}}if(p.dispersion>0)f.dispersion.value=p.dispersion;if(p.iridescence>0){if(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap)f.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,f.iridescenceMapTransform);if(p.iridescenceThicknessMap)f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform)}if(p.transmission>0){if(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=A.texture,f.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap)f.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,f.transmissionMapTransform);if(f.thickness.value=p.thickness,p.thicknessMap)f.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,f.thicknessMapTransform);f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)}if(p.anisotropy>0){if(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap)f.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,f.anisotropyMapTransform)}if(f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap)f.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,f.specularColorMapTransform);if(p.specularIntensityMap)f.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,f.specularIntensityMapTransform)}function y(f,p){if(p.matcap)f.matcap.value=p.matcap}function v(f,p){let A=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(A.matrixWorld),f.nearDistance.value=A.shadow.camera.near,f.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Cg(e,t,n,i){let s={},r={},o=[],a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,x){let T=x.program;i.uniformBlockBinding(A,T)}function c(A,x){let T=s[A.id];if(T===void 0)y(A),T=h(A),s[A.id]=T,A.addEventListener("dispose",f);let L=x.program;i.updateUBOMapping(A,L);let E=t.render.frame;if(r[A.id]!==E)d(A),r[A.id]=E}function h(A){let x=u();A.__bindingPointIndex=x;let T=e.createBuffer(),{__size:L,usage:E}=A;return e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferData(e.UNIFORM_BUFFER,L,E),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,T),T}function u(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){let x=s[A.id],{uniforms:T,__cache:L}=A;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let E=0,P=T.length;E<P;E++){let H=Array.isArray(T[E])?T[E]:[T[E]];for(let S=0,b=H.length;S<b;S++){let I=H[S];if(m(I,E,S,L)===!0){let G=I.__offset,X=Array.isArray(I.value)?I.value:[I.value],z=0;for(let q=0;q<X.length;q++){let V=X[q],Q=v(V);if(typeof V==="number"||typeof V==="boolean")I.__data[0]=V,e.bufferSubData(e.UNIFORM_BUFFER,G+z,I.__data);else if(V.isMatrix3)I.__data[0]=V.elements[0],I.__data[1]=V.elements[1],I.__data[2]=V.elements[2],I.__data[3]=0,I.__data[4]=V.elements[3],I.__data[5]=V.elements[4],I.__data[6]=V.elements[5],I.__data[7]=0,I.__data[8]=V.elements[6],I.__data[9]=V.elements[7],I.__data[10]=V.elements[8],I.__data[11]=0;else V.toArray(I.__data,z),z+=Q.storage/Float32Array.BYTES_PER_ELEMENT}e.bufferSubData(e.UNIFORM_BUFFER,G,I.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(A,x,T,L){let E=A.value,P=x+"_"+T;if(L[P]===void 0){if(typeof E==="number"||typeof E==="boolean")L[P]=E;else L[P]=E.clone();return!0}else{let H=L[P];if(typeof E==="number"||typeof E==="boolean"){if(H!==E)return L[P]=E,!0}else if(H.equals(E)===!1)return H.copy(E),!0}return!1}function y(A){let x=A.uniforms,T=0,L=16;for(let P=0,H=x.length;P<H;P++){let S=Array.isArray(x[P])?x[P]:[x[P]];for(let b=0,I=S.length;b<I;b++){let G=S[b],X=Array.isArray(G.value)?G.value:[G.value];for(let z=0,q=X.length;z<q;z++){let V=X[z],Q=v(V),R=T%L,Y=R%Q.boundary,Z=R+Y;if(T+=Y,Z!==0&&L-Z<Q.storage)T+=L-Z;G.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=T,T+=Q.storage}}}let E=T%L;if(E>0)T+=L-E;return A.__size=T,A.__cache={},this}function v(A){let x={boundary:0,storage:0};if(typeof A==="number"||typeof A==="boolean")x.boundary=4,x.storage=4;else if(A.isVector2)x.boundary=8,x.storage=8;else if(A.isVector3||A.isColor)x.boundary=16,x.storage=12;else if(A.isVector4)x.boundary=16,x.storage=16;else if(A.isMatrix3)x.boundary=48,x.storage=48;else if(A.isMatrix4)x.boundary=64,x.storage=64;else if(A.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A);return x}function f(A){let x=A.target;x.removeEventListener("dispose",f);let T=o.indexOf(x.__bindingPointIndex);o.splice(T,1),e.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let A in s)e.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Do{constructor(e={}){let{canvas:t=Ec(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;let m=new Uint32Array(4),y=new Int32Array(4),v=null,f=null,p=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,T=!1;this._outputColorSpace=Za;let L=0,E=0,P=null,H=-1,S=null,b=new ht,I=new ht,G=null,X=new Ze(0),z=0,{width:q,height:V}=t,Q=1,R=null,Y=null,Z=new ht(0,0,q,V),le=new ht(0,0,q,V),ue=!1,Xe=new pr,be=!1,B=!1,te=new rt,ee=new U,pe=new ht,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function Be(){return P===null?Q:1}let w=n;function Ge(_,k){return t.getContext(_,k)}try{let _={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Tl}`);if(t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",ae,!1),t.addEventListener("webglcontextcreationerror",ve,!1),w===null){if(w=Ge("webgl2",_),w===null)if(Ge("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Le,Ue,me,at,Ae,Pe,bt,yt,ut,M,g,N,j,J,W,_e,re,Se,Ne,se,de,we,Te,fe;function Ve(){if(Le=new qp(w),Le.init(),we=new wg(w,Le),Ue=new Bp(w,Le,e,we),me=new Sg(w,Le),Ue.reversedDepthBuffer&&u)me.buffers.depth.setReversed(!0);at=new Kp(w),Ae=new cg,Pe=new Mg(w,Le,me,Ae,Ue,we,at),bt=new Gp(x),yt=new jp(x),ut=new td(w),Te=new Fp(w,ut),M=new Zp(w,ut,at,Te),g=new $p(w,M,ut,at),Ne=new Jp(w,Ue,Pe),_e=new Hp(Ae),N=new lg(x,bt,yt,Le,Ue,Te,_e),j=new Rg(x,Ae),J=new ug,W=new _g(Le),Se=new zp(x,bt,yt,me,g,d,a),re=new xg(x,g,Ue),fe=new Cg(w,at,Ue,me),se=new Op(w,Le,at),de=new Yp(w,Le,at),at.programs=N.programs,x.capabilities=Ue,x.extensions=Le,x.properties=Ae,x.renderLists=J,x.shadowMap=re,x.state=me,x.info=at}Ve();let C=new dh(x,w);this.xr=C,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let _=Le.get("WEBGL_lose_context");if(_)_.loseContext()},this.forceContextRestore=function(){let _=Le.get("WEBGL_lose_context");if(_)_.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(_){if(_===void 0)return;Q=_,this.setSize(q,V,!1)},this.getSize=function(_){return _.set(q,V)},this.setSize=function(_,k,F=!0){if(C.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(q=_,V=k,t.width=Math.floor(_*Q),t.height=Math.floor(k*Q),F===!0)t.style.width=_+"px",t.style.height=k+"px";this.setViewport(0,0,_,k)},this.getDrawingBufferSize=function(_){return _.set(q*Q,V*Q).floor()},this.setDrawingBufferSize=function(_,k,F){q=_,V=k,Q=F,t.width=Math.floor(_*F),t.height=Math.floor(k*F),this.setViewport(0,0,_,k)},this.getCurrentViewport=function(_){return _.copy(b)},this.getViewport=function(_){return _.copy(Z)},this.setViewport=function(_,k,F,O){if(_.isVector4)Z.set(_.x,_.y,_.z,_.w);else Z.set(_,k,F,O);me.viewport(b.copy(Z).multiplyScalar(Q).round())},this.getScissor=function(_){return _.copy(le)},this.setScissor=function(_,k,F,O){if(_.isVector4)le.set(_.x,_.y,_.z,_.w);else le.set(_,k,F,O);me.scissor(I.copy(le).multiplyScalar(Q).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(_){me.setScissorTest(ue=_)},this.setOpaqueSort=function(_){R=_},this.setTransparentSort=function(_){Y=_},this.getClearColor=function(_){return _.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(_=!0,k=!0,F=!0){let O=0;if(_){let D=!1;if(P!==null){let ie=P.texture.format;D=ie===ya||ie===va||ie===_a}if(D){let ie=P.texture.type,he=ie===Wn||ie===Ui||ie===rs||ie===Ni||ie===ma||ie===ga,ye=Se.getClearColor(),ge=Se.getClearAlpha(),{r:ke,g:ze,b:Re}=ye;if(he)m[0]=ke,m[1]=ze,m[2]=Re,m[3]=ge,w.clearBufferuiv(w.COLOR,0,m);else y[0]=ke,y[1]=ze,y[2]=Re,y[3]=ge,w.clearBufferiv(w.COLOR,0,y)}else O|=w.COLOR_BUFFER_BIT}if(k)O|=w.DEPTH_BUFFER_BIT;if(F)O|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);w.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",ae,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Se.dispose(),J.dispose(),W.dispose(),Ae.dispose(),bt.dispose(),yt.dispose(),g.dispose(),Te.dispose(),fe.dispose(),N.dispose(),C.dispose(),C.removeEventListener("sessionstart",dn),C.removeEventListener("sessionend",fn),Zn.stop()};function ce(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ae(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let _=at.autoReset,k=re.enabled,F=re.autoUpdate,O=re.needsUpdate,D=re.type;Ve(),at.autoReset=_,re.enabled=k,re.autoUpdate=F,re.needsUpdate=O,re.type=D}function ve(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function ne(_){let k=_.target;k.removeEventListener("dispose",ne),K(k)}function K(_){xe(_),Ae.remove(_)}function xe(_){let k=Ae.get(_).programs;if(k!==void 0){if(k.forEach(function(F){N.releaseProgram(F)}),_.isShaderMaterial)N.releaseShaderCache(_)}}this.renderBufferDirect=function(_,k,F,O,D,ie){if(k===null)k=Ie;let he=D.isMesh&&D.matrixWorld.determinant()<0,ye=tu(_,k,F,O,D);me.setMaterial(O,he);let ge=F.index,ke=1;if(O.wireframe===!0){if(ge=M.getWireframeAttribute(F),ge===void 0)return;ke=2}let ze=F.drawRange,Re=F.attributes.position,qe=ze.start*ke,Qe=(ze.start+ze.count)*ke;if(ie!==null)qe=Math.max(qe,ie.start*ke),Qe=Math.min(Qe,(ie.start+ie.count)*ke);if(ge!==null)qe=Math.max(qe,0),Qe=Math.min(Qe,ge.count);else if(Re!==void 0&&Re!==null)qe=Math.max(qe,0),Qe=Math.min(Qe,Re.count);let ct=Qe-qe;if(ct<0||ct===1/0)return;Te.setup(D,O,ye,F,ge);let st,nt=se;if(ge!==null)st=ut.get(ge),nt=de,nt.setIndex(st);if(D.isMesh)if(O.wireframe===!0)me.setLineWidth(O.wireframeLinewidth*Be()),nt.setMode(w.LINES);else nt.setMode(w.TRIANGLES);else if(D.isLine){let Ce=O.linewidth;if(Ce===void 0)Ce=1;if(me.setLineWidth(Ce*Be()),D.isLineSegments)nt.setMode(w.LINES);else if(D.isLineLoop)nt.setMode(w.LINE_LOOP);else nt.setMode(w.LINE_STRIP)}else if(D.isPoints)nt.setMode(w.POINTS);else if(D.isSprite)nt.setMode(w.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)Ri("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),nt.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(!Le.get("WEBGL_multi_draw")){let{_multiDrawStarts:Ce,_multiDrawCounts:ot,_multiDrawCount:Ke}=D,Ht=ge?ut.get(ge).bytesPerElement:1,di=Ae.get(O).currentProgram.getUniforms();for(let Gt=0;Gt<Ke;Gt++)di.setValue(w,"_gl_DrawID",Gt),nt.render(Ce[Gt]/Ht,ot[Gt])}else nt.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else if(D.isInstancedMesh)nt.renderInstances(qe,ct,D.count);else if(F.isInstancedBufferGeometry){let Ce=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,ot=Math.min(F.instanceCount,Ce);nt.renderInstances(qe,ct,ot)}else nt.render(qe,ct)};function Fe(_,k,F){if(_.transparent===!0&&_.side===Lt&&_.forceSinglePass===!1)_.side=Xt,_.needsUpdate=!0,Rs(_,k,F),_.side=Ci,_.needsUpdate=!0,Rs(_,k,F),_.side=Lt;else Rs(_,k,F)}this.compile=function(_,k,F=null){if(F===null)F=_;if(f=W.get(F),f.init(k),A.push(f),F.traverseVisible(function(D){if(D.isLight&&D.layers.test(k.layers)){if(f.pushLight(D),D.castShadow)f.pushShadow(D)}}),_!==F)_.traverseVisible(function(D){if(D.isLight&&D.layers.test(k.layers)){if(f.pushLight(D),D.castShadow)f.pushShadow(D)}});f.setupLights();let O=new Set;return _.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let ie=D.material;if(ie)if(Array.isArray(ie))for(let he=0;he<ie.length;he++){let ye=ie[he];Fe(ye,F,D),O.add(ye)}else Fe(ie,F,D),O.add(ie)}),f=A.pop(),O},this.compileAsync=function(_,k,F=null){let O=this.compile(_,k,F);return new Promise((D)=>{function ie(){if(O.forEach(function(he){if(Ae.get(he).currentProgram.isReady())O.delete(he)}),O.size===0){D(_);return}setTimeout(ie,10)}if(Le.get("KHR_parallel_shader_compile")!==null)ie();else setTimeout(ie,10)})};let tt=null;function $e(_){if(tt)tt(_)}function dn(){Zn.stop()}function fn(){Zn.start()}let Zn=new th;if(Zn.setAnimationLoop($e),typeof self<"u")Zn.setContext(self);this.setAnimationLoop=function(_){tt=_,C.setAnimationLoop(_),_===null?Zn.stop():Zn.start()},C.addEventListener("sessionstart",dn),C.addEventListener("sessionend",fn),this.render=function(_,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(_.matrixWorldAutoUpdate===!0)_.updateMatrixWorld();if(k.parent===null&&k.matrixWorldAutoUpdate===!0)k.updateMatrixWorld();if(C.enabled===!0&&C.isPresenting===!0){if(C.cameraAutoUpdate===!0)C.updateCamera(k);k=C.getCamera()}if(_.isScene===!0)_.onBeforeRender(x,_,k,P);if(f=W.get(_,A.length),f.init(k),A.push(f),te.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Xe.setFromProjectionMatrix(te,$a,k.reversedDepth),B=this.localClippingEnabled,be=_e.init(this.clippingPlanes,B),v=J.get(_,p.length),v.init(),p.push(v),C.enabled===!0&&C.isPresenting===!0){let ie=x.xr.getDepthSensingMesh();if(ie!==null)Fr(ie,k,-1/0,x.sortObjects)}if(Fr(_,k,0,x.sortObjects),v.finish(),x.sortObjects===!0)v.sort(R,Y);if(De=C.enabled===!1||C.isPresenting===!1||C.hasDepthSensing()===!1,De)Se.addToRenderList(v,_);if(this.info.render.frame++,be===!0)_e.beginShadows();let F=f.state.shadowsArray;if(re.render(F,_,k),be===!0)_e.endShadows();if(this.info.autoReset===!0)this.info.reset();let O=v.opaque,D=v.transmissive;if(f.setupLights(),k.isArrayCamera){let ie=k.cameras;if(D.length>0)for(let he=0,ye=ie.length;he<ye;he++){let ge=ie[he];tl(O,D,_,ge)}if(De)Se.render(_);for(let he=0,ye=ie.length;he<ye;he++){let ge=ie[he];el(v,_,ge,ge.viewport)}}else{if(D.length>0)tl(O,D,_,k);if(De)Se.render(_);el(v,_,k)}if(P!==null&&E===0)Pe.updateMultisampleRenderTarget(P),Pe.updateRenderTargetMipmap(P);if(_.isScene===!0)_.onAfterRender(x,_,k);if(Te.resetDefaultState(),H=-1,S=null,A.pop(),A.length>0){if(f=A[A.length-1],be===!0)_e.setGlobalState(x.clippingPlanes,f.state.camera)}else f=null;if(p.pop(),p.length>0)v=p[p.length-1];else v=null};function Fr(_,k,F,O){if(_.visible===!1)return;if(_.layers.test(k.layers)){if(_.isGroup)F=_.renderOrder;else if(_.isLOD){if(_.autoUpdate===!0)_.update(k)}else if(_.isLight){if(f.pushLight(_),_.castShadow)f.pushShadow(_)}else if(_.isSprite){if(!_.frustumCulled||Xe.intersectsSprite(_)){if(O)pe.setFromMatrixPosition(_.matrixWorld).applyMatrix4(te);let he=g.update(_),ye=_.material;if(ye.visible)v.push(_,he,ye,F,pe.z,null)}}else if(_.isMesh||_.isLine||_.isPoints){if(!_.frustumCulled||Xe.intersectsObject(_)){let he=g.update(_),ye=_.material;if(O){if(_.boundingSphere!==void 0){if(_.boundingSphere===null)_.computeBoundingSphere();pe.copy(_.boundingSphere.center)}else{if(he.boundingSphere===null)he.computeBoundingSphere();pe.copy(he.boundingSphere.center)}pe.applyMatrix4(_.matrixWorld).applyMatrix4(te)}if(Array.isArray(ye)){let ge=he.groups;for(let ke=0,ze=ge.length;ke<ze;ke++){let Re=ge[ke],qe=ye[Re.materialIndex];if(qe&&qe.visible)v.push(_,he,qe,F,pe.z,Re)}}else if(ye.visible)v.push(_,he,ye,F,pe.z,null)}}}let ie=_.children;for(let he=0,ye=ie.length;he<ye;he++)Fr(ie[he],k,F,O)}function el(_,k,F,O){let{opaque:D,transmissive:ie,transparent:he}=_;if(f.setupLightsView(F),be===!0)_e.setGlobalState(x.clippingPlanes,F);if(O)me.viewport(b.copy(O));if(D.length>0)As(D,k,F);if(ie.length>0)As(ie,k,F);if(he.length>0)As(he,k,F);me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function tl(_,k,F,O){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;if(f.state.transmissionRenderTarget[O.id]===void 0)f.state.transmissionRenderTarget[O.id]=new Cn(1,1,{generateMipmaps:!0,type:Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float")?as:Wn,minFilter:Li,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace});let ie=f.state.transmissionRenderTarget[O.id],he=O.viewport||b;ie.setSize(he.z*x.transmissionResolutionScale,he.w*x.transmissionResolutionScale);let ye=x.getRenderTarget(),ge=x.getActiveCubeFace(),ke=x.getActiveMipmapLevel();if(x.setRenderTarget(ie),x.getClearColor(X),z=x.getClearAlpha(),z<1)x.setClearColor(16777215,0.5);if(x.clear(),De)Se.render(F);let ze=x.toneMapping;x.toneMapping=ln;let Re=O.viewport;if(O.viewport!==void 0)O.viewport=void 0;if(f.setupLightsView(O),be===!0)_e.setGlobalState(x.clippingPlanes,O);if(As(_,F,O),Pe.updateMultisampleRenderTarget(ie),Pe.updateRenderTargetMipmap(ie),Le.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Qe=0,ct=k.length;Qe<ct;Qe++){let st=k[Qe],{object:nt,geometry:Ce,material:ot,group:Ke}=st;if(ot.side===Lt&&nt.layers.test(O.layers)){let Ht=ot.side;ot.side=Xt,ot.needsUpdate=!0,nl(nt,F,O,Ce,ot,Ke),ot.side=Ht,ot.needsUpdate=!0,qe=!0}}if(qe===!0)Pe.updateMultisampleRenderTarget(ie),Pe.updateRenderTargetMipmap(ie)}if(x.setRenderTarget(ye,ge,ke),x.setClearColor(X,z),Re!==void 0)O.viewport=Re;x.toneMapping=ze}function As(_,k,F){let O=k.isScene===!0?k.overrideMaterial:null;for(let D=0,ie=_.length;D<ie;D++){let he=_[D],{object:ye,geometry:ge,group:ke,material:ze}=he;if(ze.allowOverride===!0&&O!==null)ze=O;if(ye.layers.test(F.layers))nl(ye,k,F,ge,ze,ke)}}function nl(_,k,F,O,D,ie){if(_.onBeforeRender(x,k,F,O,D,ie),_.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),D.onBeforeRender(x,k,F,O,_,ie),D.transparent===!0&&D.side===Lt&&D.forceSinglePass===!1)D.side=Xt,D.needsUpdate=!0,x.renderBufferDirect(F,k,O,D,_,ie),D.side=Ci,D.needsUpdate=!0,x.renderBufferDirect(F,k,O,D,_,ie),D.side=Lt;else x.renderBufferDirect(F,k,O,D,_,ie);_.onAfterRender(x,k,F,O,D,ie)}function Rs(_,k,F){if(k.isScene!==!0)k=Ie;let O=Ae.get(_),D=f.state.lights,ie=f.state.shadowsArray,he=D.state.version,ye=N.getParameters(_,D.state,ie,k,F),ge=N.getProgramCacheKey(ye),ke=O.programs;if(O.environment=_.isMeshStandardMaterial?k.environment:null,O.fog=k.fog,O.envMap=(_.isMeshStandardMaterial?yt:bt).get(_.envMap||O.environment),O.envMapRotation=O.environment!==null&&_.envMap===null?k.environmentRotation:_.envMapRotation,ke===void 0)_.addEventListener("dispose",ne),ke=new Map,O.programs=ke;let ze=ke.get(ge);if(ze!==void 0){if(O.currentProgram===ze&&O.lightsStateVersion===he)return sl(_,ye),ze}else ye.uniforms=N.getUniforms(_),_.onBeforeCompile(ye,x),ze=N.acquireProgram(ye,ge),ke.set(ge,ze),O.uniforms=ye.uniforms;let Re=O.uniforms;if(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)Re.clippingPlanes=_e.uniform;if(sl(_,ye),O.needsLights=iu(_),O.lightsStateVersion=he,O.needsLights)Re.ambientLightColor.value=D.state.ambient,Re.lightProbe.value=D.state.probe,Re.directionalLights.value=D.state.directional,Re.directionalLightShadows.value=D.state.directionalShadow,Re.spotLights.value=D.state.spot,Re.spotLightShadows.value=D.state.spotShadow,Re.rectAreaLights.value=D.state.rectArea,Re.ltc_1.value=D.state.rectAreaLTC1,Re.ltc_2.value=D.state.rectAreaLTC2,Re.pointLights.value=D.state.point,Re.pointLightShadows.value=D.state.pointShadow,Re.hemisphereLights.value=D.state.hemi,Re.directionalShadowMap.value=D.state.directionalShadowMap,Re.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Re.spotShadowMap.value=D.state.spotShadowMap,Re.spotLightMatrix.value=D.state.spotLightMatrix,Re.spotLightMap.value=D.state.spotLightMap,Re.pointShadowMap.value=D.state.pointShadowMap,Re.pointShadowMatrix.value=D.state.pointShadowMatrix;return O.currentProgram=ze,O.uniformsList=null,ze}function il(_){if(_.uniformsList===null){let k=_.currentProgram.getUniforms();_.uniformsList=vs.seqWithValue(k.seq,_.uniforms)}return _.uniformsList}function sl(_,k){let F=Ae.get(_);F.outputColorSpace=k.outputColorSpace,F.batching=k.batching,F.batchingColor=k.batchingColor,F.instancing=k.instancing,F.instancingColor=k.instancingColor,F.instancingMorph=k.instancingMorph,F.skinning=k.skinning,F.morphTargets=k.morphTargets,F.morphNormals=k.morphNormals,F.morphColors=k.morphColors,F.morphTargetsCount=k.morphTargetsCount,F.numClippingPlanes=k.numClippingPlanes,F.numIntersection=k.numClipIntersection,F.vertexAlphas=k.vertexAlphas,F.vertexTangents=k.vertexTangents,F.toneMapping=k.toneMapping}function tu(_,k,F,O,D){if(k.isScene!==!0)k=Ie;Pe.resetTextureUnits();let ie=k.fog,he=O.isMeshStandardMaterial?k.environment:null,ye=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ls,ge=(O.isMeshStandardMaterial?yt:bt).get(O.envMap||he),ke=O.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,ze=!!F.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Re=!!F.morphAttributes.position,qe=!!F.morphAttributes.normal,Qe=!!F.morphAttributes.color,ct=ln;if(O.toneMapped){if(P===null||P.isXRRenderTarget===!0)ct=x.toneMapping}let st=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,nt=st!==void 0?st.length:0,Ce=Ae.get(O),ot=f.state.lights;if(be===!0){if(B===!0||_!==S){let It=_===S&&O.id===H;_e.setState(O,_,It)}}let Ke=!1;if(O.version===Ce.__version){if(Ce.needsLights&&Ce.lightsStateVersion!==ot.state.version)Ke=!0;else if(Ce.outputColorSpace!==ye)Ke=!0;else if(D.isBatchedMesh&&Ce.batching===!1)Ke=!0;else if(!D.isBatchedMesh&&Ce.batching===!0)Ke=!0;else if(D.isBatchedMesh&&Ce.batchingColor===!0&&D.colorTexture===null)Ke=!0;else if(D.isBatchedMesh&&Ce.batchingColor===!1&&D.colorTexture!==null)Ke=!0;else if(D.isInstancedMesh&&Ce.instancing===!1)Ke=!0;else if(!D.isInstancedMesh&&Ce.instancing===!0)Ke=!0;else if(D.isSkinnedMesh&&Ce.skinning===!1)Ke=!0;else if(!D.isSkinnedMesh&&Ce.skinning===!0)Ke=!0;else if(D.isInstancedMesh&&Ce.instancingColor===!0&&D.instanceColor===null)Ke=!0;else if(D.isInstancedMesh&&Ce.instancingColor===!1&&D.instanceColor!==null)Ke=!0;else if(D.isInstancedMesh&&Ce.instancingMorph===!0&&D.morphTexture===null)Ke=!0;else if(D.isInstancedMesh&&Ce.instancingMorph===!1&&D.morphTexture!==null)Ke=!0;else if(Ce.envMap!==ge)Ke=!0;else if(O.fog===!0&&Ce.fog!==ie)Ke=!0;else if(Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==_e.numPlanes||Ce.numIntersection!==_e.numIntersection))Ke=!0;else if(Ce.vertexAlphas!==ke)Ke=!0;else if(Ce.vertexTangents!==ze)Ke=!0;else if(Ce.morphTargets!==Re)Ke=!0;else if(Ce.morphNormals!==qe)Ke=!0;else if(Ce.morphColors!==Qe)Ke=!0;else if(Ce.toneMapping!==ct)Ke=!0;else if(Ce.morphTargetsCount!==nt)Ke=!0}else Ke=!0,Ce.__version=O.version;let Ht=Ce.currentProgram;if(Ke===!0)Ht=Rs(O,k,D);let di=!1,Gt=!1,qi=!1,lt=Ht.getUniforms(),Yt=Ce.uniforms;if(me.useProgram(Ht.program))di=!0,Gt=!0,qi=!0;if(O.id!==H)H=O.id,Gt=!0;if(di||S!==_){if(me.buffers.depth.getReversed()&&_.reversedDepth!==!0)_._reversedDepth=!0,_.updateProjectionMatrix();lt.setValue(w,"projectionMatrix",_.projectionMatrix),lt.setValue(w,"viewMatrix",_.matrixWorldInverse);let Ft=lt.map.cameraPosition;if(Ft!==void 0)Ft.setValue(w,ee.setFromMatrixPosition(_.matrixWorld));if(Ue.logarithmicDepthBuffer)lt.setValue(w,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2));if(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)lt.setValue(w,"isOrthographic",_.isOrthographicCamera===!0);if(S!==_)S=_,Gt=!0,qi=!0}if(D.isSkinnedMesh){lt.setOptional(w,D,"bindMatrix"),lt.setOptional(w,D,"bindMatrixInverse");let It=D.skeleton;if(It){if(It.boneTexture===null)It.computeBoneTexture();lt.setValue(w,"boneTexture",It.boneTexture,Pe)}}if(D.isBatchedMesh){if(lt.setOptional(w,D,"batchingTexture"),lt.setValue(w,"batchingTexture",D._matricesTexture,Pe),lt.setOptional(w,D,"batchingIdTexture"),lt.setValue(w,"batchingIdTexture",D._indirectTexture,Pe),lt.setOptional(w,D,"batchingColorTexture"),D._colorsTexture!==null)lt.setValue(w,"batchingColorTexture",D._colorsTexture,Pe)}let Kt=F.morphAttributes;if(Kt.position!==void 0||Kt.normal!==void 0||Kt.color!==void 0)Ne.update(D,F,Ht);if(Gt||Ce.receiveShadow!==D.receiveShadow)Ce.receiveShadow=D.receiveShadow,lt.setValue(w,"receiveShadow",D.receiveShadow);if(O.isMeshGouraudMaterial&&O.envMap!==null)Yt.envMap.value=ge,Yt.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1;if(O.isMeshStandardMaterial&&O.envMap===null&&k.environment!==null)Yt.envMapIntensity.value=k.environmentIntensity;if(Gt){if(lt.setValue(w,"toneMappingExposure",x.toneMappingExposure),Ce.needsLights)nu(Yt,qi);if(ie&&O.fog===!0)j.refreshFogUniforms(Yt,ie);j.refreshMaterialUniforms(Yt,O,Q,V,f.state.transmissionRenderTarget[_.id]),vs.upload(w,il(Ce),Yt,Pe)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0)vs.upload(w,il(Ce),Yt,Pe),O.uniformsNeedUpdate=!1;if(O.isSpriteMaterial)lt.setValue(w,"center",D.center);if(lt.setValue(w,"modelViewMatrix",D.modelViewMatrix),lt.setValue(w,"normalMatrix",D.normalMatrix),lt.setValue(w,"modelMatrix",D.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){let It=O.uniformsGroups;for(let Ft=0,Or=It.length;Ft<Or;Ft++){let Yn=It[Ft];fe.update(Yn,Ht),fe.bind(Yn,Ht)}}return Ht}function nu(_,k){_.ambientLightColor.needsUpdate=k,_.lightProbe.needsUpdate=k,_.directionalLights.needsUpdate=k,_.directionalLightShadows.needsUpdate=k,_.pointLights.needsUpdate=k,_.pointLightShadows.needsUpdate=k,_.spotLights.needsUpdate=k,_.spotLightShadows.needsUpdate=k,_.rectAreaLights.needsUpdate=k,_.hemisphereLights.needsUpdate=k}function iu(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(_,k,F){let O=Ae.get(_);if(O.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1)O.__useRenderToTexture=!1;Ae.get(_.texture).__webglTexture=k,Ae.get(_.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:F,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,k){let F=Ae.get(_);F.__webglFramebuffer=k,F.__useDefaultFramebuffer=k===void 0};let su=w.createFramebuffer();this.setRenderTarget=function(_,k=0,F=0){P=_,L=k,E=F;let O=!0,D=null,ie=!1,he=!1;if(_){let ge=Ae.get(_);if(ge.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(w.FRAMEBUFFER,null),O=!1;else if(ge.__webglFramebuffer===void 0)Pe.setupRenderTarget(_);else if(ge.__hasExternalTextures)Pe.rebindTextures(_,Ae.get(_.texture).__webglTexture,Ae.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Re=_.depthTexture;if(ge.__boundDepthTexture!==Re){if(Re!==null&&Ae.has(Re)&&(_.width!==Re.image.width||_.height!==Re.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(_)}}let ke=_.texture;if(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)he=!0;let ze=Ae.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget){if(Array.isArray(ze[k]))D=ze[k][F];else D=ze[k];ie=!0}else if(_.samples>0&&Pe.useMultisampledRTT(_)===!1)D=Ae.get(_).__webglMultisampledFramebuffer;else if(Array.isArray(ze))D=ze[F];else D=ze;b.copy(_.viewport),I.copy(_.scissor),G=_.scissorTest}else b.copy(Z).multiplyScalar(Q).floor(),I.copy(le).multiplyScalar(Q).floor(),G=ue;if(F!==0)D=su;if(me.bindFramebuffer(w.FRAMEBUFFER,D)&&O)me.drawBuffers(_,D);if(me.viewport(b),me.scissor(I),me.setScissorTest(G),ie){let ge=Ae.get(_.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+k,ge.__webglTexture,F)}else if(he){let ge=k;for(let ke=0;ke<_.textures.length;ke++){let ze=Ae.get(_.textures[ke]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+ke,ze.__webglTexture,F,ge)}}else if(_!==null&&F!==0){let ge=Ae.get(_.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,ge.__webglTexture,F)}H=-1},this.readRenderTargetPixels=function(_,k,F,O,D,ie,he,ye=0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Ae.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&he!==void 0)ge=ge[he];if(ge){me.bindFramebuffer(w.FRAMEBUFFER,ge);try{let ke=_.textures[ye],{format:ze,type:Re}=ke;if(!Ue.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(k>=0&&k<=_.width-O&&(F>=0&&F<=_.height-D)){if(_.textures.length>1)w.readBuffer(w.COLOR_ATTACHMENT0+ye);w.readPixels(k,F,O,D,we.convert(ze),we.convert(Re),ie)}}finally{let ke=P!==null?Ae.get(P).__webglFramebuffer:null;me.bindFramebuffer(w.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(_,k,F,O,D,ie,he,ye=0){if(!(_&&_.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Ae.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&he!==void 0)ge=ge[he];if(ge)if(k>=0&&k<=_.width-O&&(F>=0&&F<=_.height-D)){me.bindFramebuffer(w.FRAMEBUFFER,ge);let ke=_.textures[ye],{format:ze,type:Re}=ke;if(!Ue.textureFormatReadable(ze))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(Re))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=w.createBuffer();if(w.bindBuffer(w.PIXEL_PACK_BUFFER,qe),w.bufferData(w.PIXEL_PACK_BUFFER,ie.byteLength,w.STREAM_READ),_.textures.length>1)w.readBuffer(w.COLOR_ATTACHMENT0+ye);w.readPixels(k,F,O,D,we.convert(ze),we.convert(Re),0);let Qe=P!==null?Ae.get(P).__webglFramebuffer:null;me.bindFramebuffer(w.FRAMEBUFFER,Qe);let ct=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await Ac(w,ct,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,qe),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,ie),w.deleteBuffer(qe),w.deleteSync(ct),ie}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,k=null,F=0){let O=Math.pow(2,-F),D=Math.floor(_.image.width*O),ie=Math.floor(_.image.height*O),he=k!==null?k.x:0,ye=k!==null?k.y:0;Pe.setTexture2D(_,0),w.copyTexSubImage2D(w.TEXTURE_2D,F,0,0,he,ye,D,ie),me.unbindTexture()};let ru=w.createFramebuffer(),au=w.createFramebuffer();if(this.copyTextureToTexture=function(_,k,F=null,O=null,D=0,ie=null){if(ie===null)if(D!==0)Ri("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=D,D=0;else ie=0;let he,ye,ge,ke,ze,Re,qe,Qe,ct,st=_.isCompressedTexture?_.mipmaps[ie]:_.image;if(F!==null)he=F.max.x-F.min.x,ye=F.max.y-F.min.y,ge=F.isBox3?F.max.z-F.min.z:1,ke=F.min.x,ze=F.min.y,Re=F.isBox3?F.min.z:0;else{let Kt=Math.pow(2,-D);if(he=Math.floor(st.width*Kt),ye=Math.floor(st.height*Kt),_.isDataArrayTexture)ge=st.depth;else if(_.isData3DTexture)ge=Math.floor(st.depth*Kt);else ge=1;ke=0,ze=0,Re=0}if(O!==null)qe=O.x,Qe=O.y,ct=O.z;else qe=0,Qe=0,ct=0;let nt=we.convert(k.format),Ce=we.convert(k.type),ot;if(k.isData3DTexture)Pe.setTexture3D(k,0),ot=w.TEXTURE_3D;else if(k.isDataArrayTexture||k.isCompressedArrayTexture)Pe.setTexture2DArray(k,0),ot=w.TEXTURE_2D_ARRAY;else Pe.setTexture2D(k,0),ot=w.TEXTURE_2D;w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,k.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,k.unpackAlignment);let Ke=w.getParameter(w.UNPACK_ROW_LENGTH),Ht=w.getParameter(w.UNPACK_IMAGE_HEIGHT),di=w.getParameter(w.UNPACK_SKIP_PIXELS),Gt=w.getParameter(w.UNPACK_SKIP_ROWS),qi=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,st.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,st.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,ke),w.pixelStorei(w.UNPACK_SKIP_ROWS,ze),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Re);let lt=_.isDataArrayTexture||_.isData3DTexture,Yt=k.isDataArrayTexture||k.isData3DTexture;if(_.isDepthTexture){let Kt=Ae.get(_),It=Ae.get(k),Ft=Ae.get(Kt.__renderTarget),Or=Ae.get(It.__renderTarget);me.bindFramebuffer(w.READ_FRAMEBUFFER,Ft.__webglFramebuffer),me.bindFramebuffer(w.DRAW_FRAMEBUFFER,Or.__webglFramebuffer);for(let Yn=0;Yn<ge;Yn++){if(lt)w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ae.get(_).__webglTexture,D,Re+Yn),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ae.get(k).__webglTexture,ie,ct+Yn);w.blitFramebuffer(ke,ze,he,ye,qe,Qe,he,ye,w.DEPTH_BUFFER_BIT,w.NEAREST)}me.bindFramebuffer(w.READ_FRAMEBUFFER,null),me.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(D!==0||_.isRenderTargetTexture||Ae.has(_)){let Kt=Ae.get(_),It=Ae.get(k);me.bindFramebuffer(w.READ_FRAMEBUFFER,ru),me.bindFramebuffer(w.DRAW_FRAMEBUFFER,au);for(let Ft=0;Ft<ge;Ft++){if(lt)w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Kt.__webglTexture,D,Re+Ft);else w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Kt.__webglTexture,D);if(Yt)w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,It.__webglTexture,ie,ct+Ft);else w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,It.__webglTexture,ie);if(D!==0)w.blitFramebuffer(ke,ze,he,ye,qe,Qe,he,ye,w.COLOR_BUFFER_BIT,w.NEAREST);else if(Yt)w.copyTexSubImage3D(ot,ie,qe,Qe,ct+Ft,ke,ze,he,ye);else w.copyTexSubImage2D(ot,ie,qe,Qe,ke,ze,he,ye)}me.bindFramebuffer(w.READ_FRAMEBUFFER,null),me.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(Yt)if(_.isDataTexture||_.isData3DTexture)w.texSubImage3D(ot,ie,qe,Qe,ct,he,ye,ge,nt,Ce,st.data);else if(k.isCompressedArrayTexture)w.compressedTexSubImage3D(ot,ie,qe,Qe,ct,he,ye,ge,nt,st.data);else w.texSubImage3D(ot,ie,qe,Qe,ct,he,ye,ge,nt,Ce,st);else if(_.isDataTexture)w.texSubImage2D(w.TEXTURE_2D,ie,qe,Qe,he,ye,nt,Ce,st.data);else if(_.isCompressedTexture)w.compressedTexSubImage2D(w.TEXTURE_2D,ie,qe,Qe,st.width,st.height,nt,st.data);else w.texSubImage2D(w.TEXTURE_2D,ie,qe,Qe,he,ye,nt,Ce,st);if(w.pixelStorei(w.UNPACK_ROW_LENGTH,Ke),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Ht),w.pixelStorei(w.UNPACK_SKIP_PIXELS,di),w.pixelStorei(w.UNPACK_SKIP_ROWS,Gt),w.pixelStorei(w.UNPACK_SKIP_IMAGES,qi),ie===0&&k.generateMipmaps)w.generateMipmap(ot);me.unbindTexture()},this.initRenderTarget=function(_){if(Ae.get(_).__webglFramebuffer===void 0)Pe.setupRenderTarget(_)},this.initTexture=function(_){if(_.isCubeTexture)Pe.setTextureCube(_,0);else if(_.isData3DTexture)Pe.setTexture3D(_,0);else if(_.isDataArrayTexture||_.isCompressedArrayTexture)Pe.setTexture2DArray(_,0);else Pe.setTexture2D(_,0);me.unbindTexture()},this.resetState=function(){L=0,E=0,P=null,me.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $a}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}}var fh={type:"change"},Uo={type:"start"},mh={type:"end"},Er=new Fi,ph=new an,Ig=Math.cos(70*eo.DEG2RAD),vt=new U,Ot=2*Math.PI,et={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Lo=0.000001;class No extends xr{constructor(e,t=null){super(e,t);if(this.state=et.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Bn.ROTATE,MIDDLE:Bn.DOLLY,RIGHT:Bn.PAN},this.touches={ONE:Hn.ROTATE,TWO:Hn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new cn,this._lastTargetPosition=new U,this._quat=new cn().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new gs,this._sphericalDelta=new gs,this._scale=1,this._panOffset=new U,this._rotateStart=new Oe,this._rotateEnd=new Oe,this._rotateDelta=new Oe,this._panStart=new Oe,this._panEnd=new Oe,this._panDelta=new Oe,this._dollyStart=new Oe,this._dollyEnd=new Oe,this._dollyDelta=new Oe,this._dollyDirection=new U,this._mouse=new Oe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=kg.bind(this),this._onPointerDown=Pg.bind(this),this._onPointerUp=Dg.bind(this),this._onContextMenu=Bg.bind(this),this._onMouseWheel=Ng.bind(this),this._onKeyDown=zg.bind(this),this._onTouchStart=Fg.bind(this),this._onTouchMove=Og.bind(this),this._onMouseDown=Lg.bind(this),this._onMouseMove=Ug.bind(this),this._interceptControlDown=Hg.bind(this),this._interceptControlUp=Gg.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(fh),this.update(),this.state=et.NONE}update(e=null){let t=this.object.position;if(vt.copy(t).sub(this.target),vt.applyQuaternion(this._quat),this._spherical.setFromVector3(vt),this.autoRotate&&this.state===et.NONE)this._rotateLeft(this._getAutoRotationAngle(e));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=Ot;else if(n>Math.PI)n-=Ot;if(i<-Math.PI)i+=Ot;else if(i>Math.PI)i-=Ot;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(vt.setFromSpherical(this._spherical),vt.applyQuaternion(this._quatInverse),t.copy(this.target).add(vt),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=vt.length();r=this._clampDistance(o*this._scale);let a=o-r;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),s=!!a}else if(this.object.isOrthographicCamera){let o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=a!==this.object.zoom;let l=new U(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),r=vt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(Er.origin.copy(this.object.position),Er.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Er.direction))<Ig)this.object.lookAt(this.target);else ph.setFromNormalAndCoplanarPoint(this.object.up,this.target),Er.intersectPlane(ph,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Lo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Lo||this._lastTargetPosition.distanceToSquared(this.target)>Lo)return this.dispatchEvent(fh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(e){if(e!==null)return Ot/60*this.autoRotateSpeed*e;else return Ot/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*0.01);return Math.pow(0.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){vt.setFromMatrixColumn(t,0),vt.multiplyScalar(-e),this._panOffset.add(vt)}_panUp(e,t){if(this.screenSpacePanning===!0)vt.setFromMatrixColumn(t,1);else vt.setFromMatrixColumn(t,0),vt.crossVectors(this.object.up,vt);vt.multiplyScalar(e),this._panOffset.add(vt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;vt.copy(i).sub(this.target);let s=vt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,s=t-n.top,{width:r,height:o}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ot*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ot*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){if(this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){if(this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0)this._dollyIn(this._getZoomScale(e.deltaY));else if(e.deltaY>0)this._dollyOut(this._getZoomScale(e.deltaY));this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(Ot*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);t=!0;break;case this.keys.BOTTOM:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(-Ot*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);t=!0;break;case this.keys.LEFT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(Ot*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);t=!0;break;case this.keys.RIGHT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(-Ot*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);t=!0;break}if(t)e.preventDefault(),this.update()}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enablePan)this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enableRotate)this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=0.5*(e.pageX+n.x),s=0.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ot*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ot*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*0.5,o=(e.pageY+t.y)*0.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enablePan)this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enableRotate)this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];if(t===void 0)t=new Oe,this._pointerPositions[e.pointerId]=t;t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(e.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function Pg(e){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(e))return;if(this._addPointer(e),e.pointerType==="touch")this._onTouchStart(e);else this._onMouseDown(e)}function kg(e){if(this.enabled===!1)return;if(e.pointerType==="touch")this._onTouchMove(e);else this._onMouseMove(e)}function Dg(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(mh),this.state=et.NONE;break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function Lg(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Bn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=et.DOLLY;break;case Bn.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=et.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=et.ROTATE}break;case Bn.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=et.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=et.PAN}break;default:this.state=et.NONE}if(this.state!==et.NONE)this.dispatchEvent(Uo)}function Ug(e){switch(this.state){case et.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case et.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case et.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function Ng(e){if(this.enabled===!1||this.enableZoom===!1||this.state!==et.NONE)return;e.preventDefault(),this.dispatchEvent(Uo),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(mh)}function zg(e){if(this.enabled===!1)return;this._handleKeyDown(e)}function Fg(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Hn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=et.TOUCH_ROTATE;break;case Hn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=et.TOUCH_PAN;break;default:this.state=et.NONE}break;case 2:switch(this.touches.TWO){case Hn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=et.TOUCH_DOLLY_PAN;break;case Hn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=et.TOUCH_DOLLY_ROTATE;break;default:this.state=et.NONE}break;default:this.state=et.NONE}if(this.state!==et.NONE)this.dispatchEvent(Uo)}function Og(e){switch(this._trackPointer(e),this.state){case et.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case et.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case et.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case et.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=et.NONE}}function Bg(e){if(this.enabled===!1)return;e.preventDefault()}function Hg(e){if(e.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function Gg(e){if(e.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function Fo(e,t,n){let i=e.length,s=new Uint32Array(2*i),r=new Float32Array(6*i),o=[];return e.forEach(([a,l,c],h)=>{let u=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let d=a;d<a+l;d++)for(let m=0,y=3*(n?n[d]:d);m<3;m++){let v=t[y+m];if(v<u[m])u[m]=v;if(v>u[m+3])u[m+3]=v}s[2*h]=a,s[2*h+1]=l,r.set(u,6*h),o.push(c)}),{n:i,at:s,box:r,id:o}}var zo=new rt,gh=new Oe,hi=new yr,Pn=new U,At=new U,Ar=new U;function Wg(e,t,n){let i=0,s=n;for(let r=0;r<3;r++){let o=r?r===1?Pn.y:Pn.z:Pn.x,a=r?r===1?At.y:At.z:At.x,l=e[6*t+r]-0.000001,c=e[6*t+r+3]+0.000001;if(Math.abs(a)<0.000000000001){if(o<l||o>c)return 1/0;continue}let h=(l-o)/a,u=(c-o)/a;if(h<u){if(h>i)i=h;if(u<s)s=u}else{if(u>i)i=u;if(h<s)s=h}if(i>s)return 1/0}return i}function Rr(e,t,n,i,s){let r=e[t],o=e[t+1],a=e[t+2],l=e[n]-r,c=e[n+1]-o,h=e[n+2]-a,u=e[i]-r,d=e[i+1]-o,m=e[i+2]-a,y=At.y*m-At.z*d,v=At.z*u-At.x*m,f=At.x*d-At.y*u,p=l*y+c*v+h*f;if(s?Math.abs(p)<0.00000000000000000001:p<0.00000000000000000001)return 1/0;let A=Pn.x-r,x=Pn.y-o,T=Pn.z-a,L=(A*y+x*v+T*f)/p;if(L<0||L>1)return 1/0;let E=x*h-T*c,P=T*l-A*h,H=A*c-x*l,S=(At.x*E+At.y*P+At.z*H)/p;if(S<0||L+S>1)return 1/0;return(u*E+d*P+m*H)/p}function _h({ren:e,cam:t,orb:n,roots:i,seen:s=()=>!0,front:r=()=>null,text:o,wide:a=()=>!1,redraw:l,tip:c}){let h=e.domElement,u=new Map,d=new Map,m=new Map,y=null,v=0,f=0,p=0,A=0,x=null,T=!1,L=null,E=(R)=>{for(let Y=R;Y;Y=Y.parent)if(!Y.visible)return!1;return!0},P=()=>L||=i.flatMap((R)=>{let Y=[];return R.traverse((Z)=>{if(Z.isMesh&&!Z.userData.over&&!Z.userData.mute)Y.push(Z)}),Y});function H(R,Y){t.updateMatrixWorld();for(let B of i)B.updateMatrixWorld();let Z=h.getBoundingClientRect();gh.set((R-Z.left)/Z.width*2-1,1-(Y-Z.top)/Z.height*2),hi.setFromCamera(gh,t);let le=1/0,ue=null;for(let B of P()){if(B.material.transparent||!E(B))continue;let te=B.geometry,ee=te.attributes.position.array,pe=B.userData.parts,Ie=B.material.side===Lt;zo.copy(B.matrixWorld).invert(),Pn.copy(hi.ray.origin).applyMatrix4(zo);{let Be=zo.elements,w=hi.ray.direction;At.set(Be[0]*w.x+Be[4]*w.y+Be[8]*w.z,Be[1]*w.x+Be[5]*w.y+Be[9]*w.z,Be[2]*w.x+Be[6]*w.y+Be[10]*w.z)}let De=(Be,w)=>{if(Be>t.near&&Be<le&&s(B,Ar.copy(hi.ray.direction).multiplyScalar(Be).add(hi.ray.origin)))le=Be,ue={m:B,who:w}};if(pe){let Be=te.index?.array;for(let w=0;w<pe.n;w++)if(Wg(pe.box,w,le)<le)for(let Ge=pe.at[2*w],Le=Ge+pe.at[2*w+1];Ge<Le;Ge+=3)De(Be?Rr(ee,3*Be[Ge],3*Be[Ge+1],3*Be[Ge+2],Ie):Rr(ee,3*Ge,3*Ge+3,3*Ge+6,Ie),pe.id[w])}else{if(!te.boundingSphere)te.computeBoundingSphere();let Be=te.boundingSphere,w=Ar.copy(Be.center).sub(Pn).dot(At)/At.lengthSq();if(Ar.copy(At).multiplyScalar(w).add(Pn).distanceToSquared(Be.center)>Be.radius**2)continue;let Ge=te.index?.array,Le=te.drawRange,Ue=Math.min(Ge?Ge.length:ee.length/3,Le.start+Le.count);for(let me=Le.start;me+2<Ue;me+=3)De(Ge?Rr(ee,3*Ge[me],3*Ge[me+1],3*Ge[me+2],Ie):Rr(ee,3*me,3*me+3,3*me+6,Ie),null)}}if(!ue)return null;let Xe=ue.who??S(ue.m),be=r(Xe,Ar.copy(hi.ray.direction).multiplyScalar(le).add(hi.ray.origin),t.position);return be?{m:ue.m,who:be,id:be}:{...ue,id:Xe}}let S=(R)=>R.userData.help||R.userData.layer;function b(R,Y){let Z=new qt;for(let B in R.geometry.attributes)if(B==="position")Z.setAttribute(B,R.geometry.attributes[B]);if(Z.setIndex(R.geometry.index),!Y)Z.setDrawRange(R.geometry.drawRange.start,R.geometry.drawRange.count);Z.boundingSphere=R.geometry.boundingSphere||(R.geometry.computeBoundingSphere(),R.geometry.boundingSphere);let le=R.material.clippingPlanes||null,ue=R.material.side,Xe=ue+"|"+(le?le.length:0);if(!u.has(Xe))u.set(Xe,new Oi({color:16757575,transparent:!0,opacity:0.3,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4,clippingPlanes:le,side:ue,toneMapped:!1}));for(let[B,te]of Y||[])Z.addGroup(B,te,0);let be=new Tt(Z,Y?[u.get(Xe)]:u.get(Xe));if(be.userData.over=!0,be.renderOrder=5,be.visible=!1,be.frustumCulled=R.frustumCulled,R.parent.add(be),!R.matrixAutoUpdate)be.matrixAutoUpdate=!1,be.matrix.copy(R.matrix);else be.position.copy(R.position),be.quaternion.copy(R.quaternion),be.scale.copy(R.scale);return be}function I(R){if(a(R.id))return[];let Y=R.who===null?R.m.uuid:R.id;if(m.has(Y))return m.get(Y);let Z=[];if(R.who===null)Z.push(b(R.m,null));else for(let le of P()){let ue=le.userData.parts,Xe=[];if(!ue)continue;for(let be=0;be<ue.n;be++)if(ue.id[be]===R.id){let B=ue.at[2*be],te=ue.at[2*be+1],ee=Xe.at(-1);if(ee&&ee[0]+ee[1]===B)ee[1]+=te;else Xe.push([B,te])}if(Xe.length)Z.push(b(le,Xe))}return m.set(Y,Z),Z}function G(R,Y,Z){let{offsetWidth:le,offsetHeight:ue}=c,be=h.getBoundingClientRect(),B=Math.min(innerWidth,Math.max(be.right,le+16))-8,te=innerHeight-8,ee=Z?R-le/2:R+16,pe=Z?Y-ue-22:Y+20;if(ee+le>B&&!Z)ee=R-le-12;if(ee=Math.max(8,Math.min(ee,B-le)),pe+ue>te)pe=Y-ue-14;if(pe<8)pe=Math.min(Y+22,te-ue);c.style.transform=`translate(${Math.round(ee)}px,${Math.round(pe)}px)`}function X(R){c.replaceChildren();let Y=document.createElement("b");Y.textContent=R[0],c.append(Y);for(let[Z,le]of[[1,"veta"],[2,"jistota"]])if(R[Z]){let ue=document.createElement("span");ue.className=le,ue.textContent=R[Z],c.append(ue)}c.hidden=!1}function z(){if(clearTimeout(v),c.dataset.kind)delete c.dataset.kind,c.hidden=!0;if(y){for(let R of y.l)R.visible=!1;y=null,l()}}function q(R,Y,Z){let le=performance.now(),ue=H(R,Y),Xe=ue&&o(ue.id);if(A=performance.now(),Q.ms=A-le,!Xe)return z();let be=ue.who===null?ue.m.uuid:ue.id;if(y?.own!==be){z();let B=I(ue);for(let te of B)te.visible=!0;y={own:be,l:B,id:ue.id},X(Xe),c.dataset.kind="cast",l()}G(R,Y,Z)}h.addEventListener("pointermove",(R)=>{if(R.pointerType==="touch"||T||R.buttons)return;f=R.clientX,p=R.clientY,clearTimeout(v),v=setTimeout(q,y?Math.max(0,50-(performance.now()-A)):160,f,p)}),h.addEventListener("pointerleave",z),h.addEventListener("wheel",z,{passive:!0}),h.addEventListener("pointerdown",(R)=>{x=[R.clientX,R.clientY,R.pointerType],clearTimeout(v)}),n.addEventListener("start",()=>T=!0),n.addEventListener("end",()=>T=!1),n.addEventListener("change",()=>{if(T)z()}),h.addEventListener("click",(R)=>{if(!x||Math.hypot(R.clientX-x[0],R.clientY-x[1])>6)return;let Y=x[2]!=="mouse";if(q(R.clientX,R.clientY,Y),Y&&y)v=setTimeout(z,9000)}),addEventListener("keydown",(R)=>{if(R.key==="Escape")z()}),addEventListener("blur",z),addEventListener("pointerdown",(R)=>{if(R.target!==h)z()},!0);function V(R){let Y=()=>{z(),X([R.getAttribute("aria-label")]),c.dataset.kind="tlacitko";let Z=R.getBoundingClientRect(),{offsetWidth:le,offsetHeight:ue}=c;c.style.transform=`translate(${Math.round(Math.min(Math.max(8,Z.left+Z.width/2-le/2),innerWidth-le-8))}px,${Math.round(Z.bottom+ue+14>innerHeight?Z.top-ue-8:Z.bottom+8)}px)`};R.addEventListener("pointerenter",(Z)=>{if(Z.pointerType==="mouse"&&!R.disabled)clearTimeout(v),v=setTimeout(Y,350)}),R.addEventListener("focus",()=>{if(R.matches(":focus-visible"))Y()});for(let Z of["pointerleave","blur","click"])R.addEventListener(Z,z)}let Q={pick:H,show:q,hide:z,button:V,ms:0,roots(R){if(z(),i=R,L=null,!d.has(R[0]))d.set(R[0],new Map);m=d.get(R[0])},get id(){return y?.id??null},get count(){return P().length}};return Q}var vh={title:["Barokní orloj v olomoucké radnici","The Baroque clock of the Olomouc town hall","Die barocke Uhr am Olmützer Rathaus"],back:["Všechny podoby orloje","All versions of the clock","Alle Fassungen der Uhr"],name1747:["Tereziánský orloj, 1747","The clock under Maria Theresa, 1747","Die Uhr unter Maria Theresia, 1747"],name1811:["Briegelův orloj, 1811","Briegel’s clock, 1811","Briegels Uhr, 1811"],over:["Orloj v olomoucké radnici","The clock of the Olomouc town hall","Die Uhr am Olmützer Rathaus"],states:["Podoba orloje","State of the clock","Zustand der Uhr"],loading:["Načítám model…","Loading the model…","Modell wird geladen…"],failed:["Model se nepodařilo načíst. Zkuste stránku obnovit.","The model could not be loaded. Please reload the page.","Das Modell konnte nicht geladen werden. Bitte die Seite neu laden."],ruler:["Vládce dne","Ruler of the day","Tagesregent"],sunin:["Slunce ve znamení","Sun in the sign of","Sonne im Zeichen"],age:["Stáří Měsíce","Age of the Moon","Mondalter"],controls:["Ovládání","Controls","Steuerung"],close:["Zavřít ovládání","Close the controls","Steuerung schließen"],parts:["Části ovládání","Parts of the controls","Teile der Steuerung"],theme:["Světlý nebo tmavý vzhled","Light or dark appearance","Helles oder dunkles Aussehen"],full:["Celá obrazovka","Full screen","Vollbild"],help:["Nápověda","Help","Hilfe"],tour:["Prohlídka","Tour","Rundgang"],stops:["Zastávky prohlídky","Stops of the tour","Stationen des Rundgangs"],prev:["Předchozí zastávka","Previous stop","Vorige Station"],next:["Další zastávka","Next stop","Nächste Station"],nth:["Zastávka {0} z {1}","Stop {0} of {1}","Station {0} von {1}"],pause:["Pozastavit","Pause","Anhalten"],start:["Spustit","Start","Starten"],speed:["Rychlost času","Speed of time","Geschwindigkeit der Zeit"],perday:["den/s","day/s","Tag/s"],note:["Polohy ručiček jsou dnešní výpočet, ne doklad o chodu původního stroje.","The positions of the hands are computed today; they are no evidence of how the original movement ran.","Die Stellungen der Zeiger sind heute berechnet und kein Beleg für den Gang des ursprünglichen Werks."],tabTime:["Čas","Time","Zeit"],tabModel:["O modelu","About the model","Zum Modell"],when:["Datum a hodina","Date and hour","Datum und Stunde"],date:["Datum","Date","Datum"],hour:["Sluneční čas","Solar time","Sonnenzeit"],m30:["−30 dnů","−30 days","−30 Tage"],m1:["−1 den","−1 day","−1 Tag"],p1:["+1 den","+1 day","+1 Tag"],p30:["+30 dnů","+30 days","+30 Tage"],today:["Dnešní den a hodina","Today and now","Heute und jetzt"],own1747:["26. srpen 1747","26 August 1747","26. August 1747"],own1811:["30. červenec 1811","30 July 1811","30. Juli 1811"],solar:["Hodiny ukazují pravý sluneční čas v Olomouci: ve dvanáct je Slunce nejvýš. Od dnešních hodinek se liší až o půl hodiny, v létě o další hodinu.","The dials show the true solar time of Olomouc: at twelve the Sun is highest. It differs from the watch by up to half an hour, in summer by one hour more.","Die Zifferblätter zeigen die wahre Sonnenzeit von Olmütz: Um zwölf steht die Sonne am höchsten. Sie weicht von der heutigen Uhr um bis zu einer halben Stunde ab, im Sommer um eine weitere Stunde."],shows:["Co orloj právě ukazuje","What the clock shows now","Was die Uhr gerade zeigt"],rHour:["Hodina na astrolábu","Hour on the astrolabe","Stunde am Astrolabium"],rStrokes:["Naposledy odbilo","Last struck","Zuletzt geschlagen"],rSeconds:["Sekundy","Seconds","Sekunden"],rDay:["Den v kalendáři","Day in the calendar","Tag im Kalender"],rMoon:["Fáze Měsíce","Phase of the Moon","Mondphase"],whatis:["Co model ukazuje","What the model shows","Was das Modell zeigt"],moves:["Co se hýbe a co ne","What moves and what does not","Was sich bewegt und was nicht"],moves1:["Ručky, síť hvězd, kalendář, kotouč vládců dnů a Měsíc se otáčejí tak, jak to popisují prameny nebo jak plyne z dochovaných kusů. Kde se smysl nebo krok nezachoval, je zvolený dnes: kotouč vládců dnů například přeskakuje o půlnoci.","The hands, the net of stars, the calendar, the disc of the rulers of the days and the Moon turn as the sources describe or as follows from the surviving pieces. Where the sense or the step is not recorded it is a present-day choice: the disc of the rulers, for example, jumps at midnight.","Zeiger, Sternennetz, Kalender, Scheibe der Tagesregenten und Mond drehen sich so, wie es die Quellen beschreiben oder wie es aus den erhaltenen Stücken folgt. Wo Drehsinn oder Schritt nicht überliefert sind, ist es eine heutige Wahl: Die Scheibe der Regenten springt zum Beispiel um Mitternacht."],moves2:["Figury, andělé, zvonky a měsíční koule stojí. Prameny píšou, že se hýbaly, ale ne jak.","The figures, the angels, the bells and the Moon ball stand still. The sources say that they moved, but not how.","Figuren, Engel, Glocken und Mondkugel stehen still. Die Quellen schreiben, dass sie sich bewegten, aber nicht wie."],later:["Stav v roce 1863","The state in 1863","Der Zustand 1863"],credits:["Autor a použitá díla","Author and works used","Urheber und verwendete Werke"],author:["© 2026 David Knespl. Prameny: Vlastivědné muzeum v Olomouci (dochované kusy a fotografie orloje z roku 1863), popisy z let 1746 a 1813, akvarel J. V. Fischera z roku 1805.","© 2026 David Knespl. Sources: Regional Museum in Olomouc (surviving pieces and the photograph of the clock from 1863), descriptions of 1746 and 1813, a watercolour by J. V. Fischer of 1805.","© 2026 David Knespl. Quellen: Heimatkundliches Museum in Olmütz (erhaltene Stücke und die Fotografie der Uhr von 1863), Beschreibungen von 1746 und 1813, ein Aquarell von J. V. Fischer von 1805."],lib:["Prostor vykresluje knihovna three.js (licence MIT). Písmo na ciferníku vládců dnů je Yfrak od Yannise Haralambouse (licence SIL OFL 1.1).","The scene is drawn by the three.js library (MIT licence). The lettering on the dial of the rulers of the days is Yfrak by Yannis Haralambous (SIL OFL 1.1 licence).","Den Raum zeichnet die Bibliothek three.js (MIT-Lizenz). Die Schrift auf dem Zifferblatt der Tagesregenten ist Yfrak von Yannis Haralambous (Lizenz SIL OFL 1.1)."],hDrag:["Tažení","Dragging","Ziehen"],hDragT:["otáčí pohledem, dvěma prsty nebo pravým tlačítkem ho posunete","turns the view; two fingers or the right button move it","dreht die Ansicht, mit zwei Fingern oder der rechten Taste verschieben Sie sie"],hWheel:["Kolečko","Wheel","Mausrad"],hWheelT:["přiblíží a oddálí","zooms in and out","vergrößert und verkleinert"],hOver:["Najetí myší","Pointing","Zeigen"],hOverT:["po chvilce řekne, co část ukazuje nebo koho představuje, na telefonu klepněte","after a moment tells what a part shows or whom it represents; on a phone, tap","sagt nach einem Augenblick, was ein Teil zeigt oder wen er darstellt, auf dem Telefon tippen"],hSpace:["Mezerník","Space","Leertaste"],hSpaceT:["zastaví a pustí čas","stops and starts time","hält die Zeit an und startet sie"],hArrows:["předchozí a další zastávka","previous and next stop","vorige und nächste Station"],hO:["ovládání","controls","Steuerung"],hF:["celá obrazovka","full screen","Vollbild"],hP:["přepne podobu 1747 a 1811","switches between 1747 and 1811","wechselt zwischen 1747 und 1811"],done:["Zavřít","Close","Schließen"],aHour:["Hodina za minutu","An hour a minute","Eine Stunde pro Minute"],aStrike:["Na celou hodinu","To the full hour","Zur vollen Stunde"],aMidnight:["Ukázat půlnoc","Show midnight","Mitternacht zeigen"],aDay:["Den za minutu","A day a minute","Ein Tag pro Minute"],aMonth:["O 30 dnů dál","30 days on","30 Tage weiter"],aMoon:["Den za sekundu","A day a second","Ein Tag pro Sekunde"],aWall:["Protější stěna","Opposite wall","Gegenüberliegende Wand"],aNow:["Dnešní den a hodina","Today and now","Heute und jetzt"]};var Vg="back over loading failed controls close parts theme full help tour stops prev next nth pause start speed perday tabTime tabModel when date m30 m1 p1 p30 today shows whatis moves credits hDrag hDragT hWheel hWheelT hOver hOverT hSpace hSpaceT hArrows hO hF done aHour aDay aMoon aMonth aNow".split(" "),yh={...Object.fromEntries(Vg.map((e)=>[e,vh[e]])),hour:["Hodina","Time","Uhrzeit"],hideNotice:["Skrýt upozornění","Hide the notice","Hinweis ausblenden"],lib:["Prostor vykresluje knihovna three.js (licence MIT).","The scene is drawn by the three.js library (MIT licence).","Den Raum zeichnet die Bibliothek three.js (MIT-Lizenz)."]};var Oo=Math.PI/180;var Ut=(e,t)=>(e%t+t)%t;var en=(e,t,n,i=0)=>(Date.UTC(2000,t-1,n)+(Date.UTC(e,t-1,n)-Date.UTC(2000,t-1,n))-Date.UTC(2000,0,1))/86400000+i/24,Cr=(e)=>new Date(Date.UTC(2000,0,1)+Math.floor(e)*86400000);var Xg=async(e)=>new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer());async function bh(e){let t=await fetch(e);if(!t.ok)throw Error(e+" "+t.status);let n=await Xg(t),i=new DataView(n.buffer).getUint32(0,!0);return[JSON.parse(new TextDecoder().decode(n.subarray(4,4+i))),n.subarray(4+i)]}function Sh(e,t,n){let i=0;for(let s of e){let r=3*s.t,o=s.v,a=new Uint32Array(r),l=new Float32Array(3*o),c=new Int8Array(4*o),h=(d,m=0)=>{let y=0;for(let v=0;v<o;v++)y=y+(t[i+v]|t[i+o+v]<<8)&65535,d(v,y+m);i+=2*o};for(let d=0,m=0;d<r;d++){let y=t[i+d]|t[i+r+d]<<8|t[i+2*r+d]<<16;if(a[d]=m-y,!y)m++}i+=3*r,h((d,m)=>l[3*d]=s.lo[0]+m*s.st),h((d,m)=>l[3*d+2]=-(s.lo[1]+m*s.st)),h((d,m)=>l[3*d+1]=s.lo[2]+m*s.st);for(let d=0,m=0,y=0;d<o;d++){m=m+t[i+d]&255,y=y+t[i+o+d]&255;let v=m/127-1,f=y/127-1,p=1-Math.abs(v)-Math.abs(f);if(p<0){let x=v;v=(1-Math.abs(f))*(x<0?-1:1),f=(1-Math.abs(x))*(f<0?-1:1)}let A=127/Math.hypot(v,f,p);c[4*d]=Math.round(v*A),c[4*d+1]=Math.round(p*A),c[4*d+2]=Math.round(-f*A)}i+=2*o;let u=null;if(s.uv)u=new Float32Array(2*o),h((d,m)=>u[2*d]=(m+s.uv[0])/8192),h((d,m)=>u[2*d+1]=(m+s.uv[1])/8192);n.push({I:a,P:l,N:c,U:u,v:o})}return i}var xh={nater:(e)=>({tone:[-0.1,0.08],mid:0.035,flow:0.09+0.14*e,fc:"#4b4236",dust:0.22+0.3*e,dc:"#948a78",bare:[0.885-0.115*e,0.8],bc:"#a28b6d",dirt:0.34+0.3*e,rough:[0.4,0.56,0.25]}),malba:(e)=>({tone:[-0.1,0.08],mid:0.035,flow:0.08+0.12*e,fc:"#4b4236",dust:0.22+0.3*e,dc:"#948a78",bare:[0.91-0.115*e,0.14],bc:"#a28b6d",dirt:0.34+0.3*e,rough:[0.62,0.78,0.25]}),freska:(e)=>({tone:[-0.1,0.07],mid:0.05,flow:0.07+0.12*e,fc:"#6f6452",dust:0.1,dc:"#d9d3c3",bare:[0.88-0.11*e,0.2],bc:"#cfc6b1",dirt:0.45,rough:[0.88,0.94,0]}),omitka:(e)=>({tone:[-0.13,0.08],mid:0.05,flow:0.09+0.12*e,fc:"#7d7260",dust:0.45,dc:"#7d7668",bare:[0.84-0.05*e,0.5],bc:"#a99a80",dirt:0.45,rough:[0.87,0.93,0]}),zlato:(e)=>({tone:[-0.12,0.1],mid:0.02,flow:0,fc:"#000000",dust:0.2,dc:"#857a66",bare:[0.86-0.08*e,0.55],bc:"#7a3b22",dirt:0.55,rough:[0.24,0.42,0.2]}),zelezo:(e)=>({tone:[-0.12,0.1],mid:0.05,flow:0,fc:"#000000",dust:0.2,dc:"#857a66",bare:[0.74-0.03*e,0.6],bc:"#6d4630",dirt:0.55,rough:[0.55,0.74,0.1]}),socha:(e)=>({tone:[-0.03,0.03],mid:0.05,flow:0,fc:"#000000",dust:0.1+0.22*e,dc:"#948a78",bare:[0.9-0.08*e,0.5],bc:"#b0a188",dirt:0.4+0.25*e,rough:null}),tma:()=>({tone:[0,0],mid:0,flow:0,fc:"#000000",dust:0,dc:"#000000",bare:[2,0],bc:"#000000",dirt:0,rough:[0.95,0.95,0]}),sklo:()=>({tone:[0,0],mid:0,flow:0,fc:"#000000",dust:0,dc:"#000000",bare:[2,0],bc:"#000000",dirt:0,rough:[0.08,0.08,0]})};xh.dlazba=xh.omitka;function Mh(e,t,n){let i=e**3,s=new Uint8Array(4*i).fill(255);for(let o=0;o<3;o++,n+=i)for(let a=0,l=0;a<i;a++)s[4*a+o]=l=l+t[n+a]&255;let r=new hs(s,e,e,e);return r.format=jt,r.minFilter=r.magFilter=gn,r.unpackAlignment=1,r.needsUpdate=!0,r}function wh(e){let t=new Float32Array(32768);for(let i=0;i<64;i++)for(let s=0;s<128;s++)t.set([...e[128*i+(s+32)%128],1],4*(128*i+s));let n=new fr(t,128,64,jt,_n);return n.mapping=ki,n.magFilter=n.minFilter=gn,n.needsUpdate=!0,n}var Th=(e)=>Number(e).toFixed(4);function jg(e,t,n){return e.onBeforeCompile=(i)=>{if(Object.assign(i.uniforms,t),n)i.uniforms.podle={value:n.light},i.uniforms.stred={value:n.at};i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSky; ${n?"uniform vec3 podle[16], stred;":"attribute vec3 svetlo; uniform float jas;"}`).replace("#include <color_vertex>",`#include <color_vertex>
#ifdef USE_COLOR_ALPHA
vColor.rgb *= vColor.rgb;
#endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(n?"{ vec3 n = normalize(mat3(modelMatrix) * normal), p = (modelMatrix * vec4(position, 1.)).xyz - stred; vSky = max(podle[0] + podle[1] * n.x + podle[2] * n.y + podle[3] * n.z + podle[4] * n.x * n.y + podle[5] * n.y * n.z + podle[6] * n.x * n.z + podle[7] * (n.x * n.x - n.z * n.z) + podle[8] * (3. * n.y * n.y - 1.) + podle[9] * p.x + podle[10] * p.y + podle[11] * p.z + podle[12] * p.x * p.x + podle[13] * p.z * p.z + podle[14] * p.z * n.z + podle[15] * p.x * n.x, vec3(.002)); }":"{ float l = svetlo.x * svetlo.x * jas, r = svetlo.y * 255. / 31.5, b = svetlo.z * 255. / 31.5; vSky = l * vec3(r, (1. - .2126 * r - .0722 * b) / .7152, b); }"));let s=t.prevod.value.image.width;i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform highp sampler3D prevod; varying vec3 vSky;`).replace("#include <lights_fragment_maps>",`#if defined(USE_ENVMAP) && defined(RE_IndirectSpecular)
radiance += getIBLRadiance(geometryViewDir, geometryNormal, material.roughness);
#endif`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= vSky; reflectedLight.indirectSpecular *= mix(.06, 1., clamp(vSky.g * 1.8, 0., 1.));").replace("#include <tonemapping_fragment>",`gl_FragColor.rgb = texture(prevod, clamp((log2(max(gl_FragColor.rgb, 1e-5)) + 8.) / 14., 0., 1.) * ${Th((s-1)/s)} + ${Th(0.5/s)}).rgb;`).replace("#include <colorspace_fragment>","")},e.customProgramCacheKey=()=>n?"toci":"stoji",e}async function Eh(e,t){let[n,i]=await bh(e),s=[],r=Sh(n.g,i,s),o={prevod:{value:Mh(n.cube,i,r)},jas:{value:n.light}};r+=3*n.cube**3;let a=new pn,l={},c=new Map,h=[];n.rows.forEach(([d,m,y,v,f,p],A)=>{let x=s[A],T={s:x,col:m,other:p||m,name:n.names[d],L:null};if(!f){T.L=new Uint8Array(3*x.v);for(let E=0;E<3;E++,r+=x.v)for(let P=0,H=0;P<x.v;P++)T.L[3*P+E]=H=H+i[r+P]&255}let L=[f,y,v].join("|");if(!c.has(L))c.set(L,[]);c.get(L).push(T)});for(let d in n.turn){let m=l[d]=new pn,y=n.turn[d];m.matrixAutoUpdate=!1,m.userData={at:new U(...y.at),axis:new U(...y.axis),light:Array.from({length:16},(v,f)=>new U(...y.light.slice(3*f,3*f+3)))},a.add(m)}for(let[d,m]of c){let[y,v,f]=d.split("|"),p=m.reduce((z,q)=>z+q.s.v,0),A=m.reduce((z,q)=>z+q.s.I.length,0),x=new Float32Array(3*p),T=new Int8Array(4*p),L=new Uint8Array(4*p),E=new Uint8Array(4*p),P=y?null:new Uint8Array(3*p),H=new Uint32Array(A),S=[],b=0,I=0;for(let z of m){if(x.set(z.s.P,3*b),T.set(z.s.N,4*b),P)P.set(z.L,3*b);for(let[q,V]of[[L,z.col],[E,z.other]]){let Q=[...V.map((R)=>Math.round(255*Math.sqrt(R))),255];for(let R=0;R<z.s.v;R++)q.set(Q,4*(b+R))}for(let q=0;q<z.s.I.length;q++)H[I+q]=z.s.I[q]+b;S.push([I,z.s.I.length,t(z.name)]),b+=z.s.v,I+=z.s.I.length}let G=new qt;if(G.setAttribute("position",new pt(x,3)),G.setAttribute("normal",new pt(T,4,!0)),G.setAttribute("color",new pt(L,4,!0)),P)G.setAttribute("svetlo",new pt(P,3,!0));G.setIndex(new pt(H,1));let X=new Tt(G,jg(new ms({metalness:+f,roughness:+v,side:Lt,vertexColors:!0}),o,y&&l[y].userData));X.userData.parts=Fo(S,x,H),(y?l[y]:a).add(X),h.push([X,new pt(E,4,!0),G.attributes.color,+f])}return{root:a,turn:l,colours:(d)=>{for(let[m,y,v,f]of h)m.geometry.setAttribute("color",d?y:v),m.material.metalness=d?0:f},mirror:wh(n.okoli),tri:s.reduce((d,m)=>d+m.I.length/3,0)}}var qg=en(1955,5,9,12),Ah=()=>{let e=Object.fromEntries(new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Prague",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"}).formatToParts(new Date).map((t)=>[t.type,+t.value]));return en(e.year,e.month,e.day,e.hour+e.minute/60+e.second/3600)},Ho={merkur:[87.969,252.251],venuse:[224.701,181.98],zeme:[365.257,100.466],mars:[686.96,355.433],jupiter:[4332.59,34.352],saturn:[10757.7,50.077]},Zg=Object.fromEntries("merkur venuse zeme mars jupiter saturn".split(" ").map((e,t)=>[e,360*(0.08+t*0.171)])),Yg=(e,t)=>Ut(270-Ho[e][1]-360/Ho[e][0]*(t-0.5),360),Ir=(e)=>{let t=(Ut(e,1)-0.5)*1440;return t>=-0.000001&&t<6?Math.max(0,t):null},xs=(e,t,n)=>Math.min(1,Math.max(0,(e-t)/(n-t))),Kg=(e)=>e===null?{l:0,p:0}:{l:0.5*xs(e,2.5,3)+0.5*xs(e,4,5),p:0.5*xs(e,2,2.5)+xs(e,3,4)+0.5*xs(e,4,5)},Jg=[["kováři odbíjejí poledne","the smiths strike noon","die Schmiede schlagen Mittag"],["varhanová pastorále","an organ pastorale","eine Orgelpastorale"],["Za Náměšťó na kopečko, krátce pravá točna, pak levá","the song Za Náměšťó na kopečko, first the right turntable, then the left","das Lied Za Náměšťó na kopečko, erst die rechte Drehscheibe, dann die linke"],["Daleká, šeroká je cesta po Holomóc, pravá točna","the song Daleká, šeroká je cesta po Holomóc, the right turntable","das Lied Daleká, šeroká je cesta po Holomóc, die rechte Drehscheibe"],["Vrbe se nám zelenajó, obě točny proti sobě","the song Vrbe se nám zelenajó, both turntables against each other","das Lied Vrbe se nám zelenajó, beide Drehscheiben gegeneinander"],["kohout zakokrhá","the cock crows","der Hahn kräht"]],Rh=["Polední hra","The noon play","Das Mittagsspiel"],Bo=(e)=>new Date(Date.UTC(2000,0,1)+Math.floor(e)*86400000).getUTCFullYear(),$g={hands:["Délka a tvar ručky jsou domněnka, oběžná doba ne.","The length and shape of the hand are conjecture, its period is not.","Länge und Form des Zeigers sind eine Vermutung, die Umlaufzeit nicht."]},Xi=(e,t,n)=>["r",e,t,n],bs={id:"1955",fov:20,speeds:[1,10,60,1440,86400],name:["Dnešní orloj, 1955","Today’s clock, 1955","Die heutige Uhr, 1955"],notice:["Mozaiku, figury a kresby na ciferníkách model záměrně nezobrazuje, protože dílo Karla Svolinského a Marie Svolinské je chráněné autorským právem. Místo nich jsou jen jednobarevné plochy a jednoduché tvary.","The model deliberately leaves out the mosaic, the figures and the drawings on the dials, because the work of Karel Svolinský and Marie Svolinská is protected by copyright. In their place there are only plain surfaces and simple shapes.","Mosaik, Figuren und Zeichnungen auf den Zifferblättern zeigt das Modell absichtlich nicht, weil das Werk von Karel Svolinský und Marie Svolinská urheberrechtlich geschützt ist. An ihrer Stelle stehen nur einfarbige Flächen und einfache Formen."],about:["Líc orloje, který stojí na olomoucké radnici a byl odhalen 9. května 1955. Navrhl ho Karel Svolinský, sochařské předlohy figur vytvořila Marie Svolinská, hodinářem byl Konrád Schuster. Míry stavby a ciferníků jsou odečtené z fotografií, portál je zatím zjednodušený. Jednobarevná stěna a jednoduché tvary nejsou podoba orloje.","The front of the clock that stands on the Olomouc town hall and was unveiled on 9 May 1955. It was designed by Karel Svolinský, Marie Svolinská made the sculptor’s models for the figures, and the clockmaker was Konrád Schuster. The measurements of the building and the dials are read from photographs; the portal is simplified for now. The plain wall and the simple shapes are not what the clock looks like.","Die Schauseite der Uhr, die am Olmützer Rathaus steht und am 9. Mai 1955 enthüllt wurde. Entworfen hat sie Karel Svolinský, die bildhauerischen Modelle der Figuren schuf Marie Svolinská, Uhrmacher war Konrád Schuster. Die Maße des Baus und der Zifferblätter sind aus Fotografien abgelesen, das Portal ist vorerst vereinfacht. Die einfarbige Wand und die einfachen Formen sind nicht das Aussehen der Uhr."],moves:["Hodinová a minutová ručka ukazují nastavený čas, letopočet se přepne o silvestrovské půlnoci. Ručky planet obíhají proti směru hodin skutečnými oběžnými dobami a rovnoměrně, jejich postavení je dnešní výpočet. Od polohy na obloze se proto mohou lišit, nejvíc Merkur, asi o 20°. V poledne se otáčejí točny s figurami: pořadí a směr odpovídají orloji, rychlost a stejná délka částí jsou zvolené.","The hour and minute hands show the time that is set; the year changes at midnight on New Year’s Eve. The hands of the planets run counterclockwise with the true orbital periods and at a uniform speed; their positions are computed today. They may therefore differ from the real places of the planets, Mercury the most, by about 20°. At noon the turntables with the figures revolve: the order and the direction are those of the clock, the speed and the equal length of the parts are chosen.","Stunden- und Minutenzeiger zeigen die eingestellte Zeit, die Jahreszahl springt in der Silvesternacht um. Die Planetenzeiger laufen gegen den Uhrzeigersinn mit den wahren Umlaufzeiten und gleichmäßig, ihre Stellung ist heute berechnet. Von den wirklichen Örtern können sie deshalb abweichen, am meisten Merkur, um etwa 20°. Mittags drehen sich die Scheiben mit den Figuren: Reihenfolge und Drehsinn entsprechen der Uhr, Geschwindigkeit und gleiche Länge der Teile sind gewählt."],stands:["Čtyřiadvacetihodinová ručka, hvězdná mapa, kalendář s malými ciferníky a měsíční koule stojí, protože nevíme, jaký převod nebo krok je pohání. Kováři, hudebníci a kohout stojí také, model jejich podobu nezobrazuje.","The twenty-four-hour hand, the star map, the calendar with its small dials and the Moon ball stand still, because we do not know what gearing or step drives them. The smiths, the musicians and the cock stand still too; the model does not show what they look like.","Der Vierundzwanzigstundenzeiger, die Sternkarte, der Kalender mit seinen kleinen Zifferblättern und die Mondkugel stehen still, weil wir nicht wissen, welche Übersetzung oder welcher Schritt sie antreibt. Auch Schmiede, Musiker und Hahn stehen still, ihr Aussehen zeigt das Modell nicht."],credits:["Autoři orloje: Karel Svolinský, Marie Svolinská, hodinář Konrád Schuster; stojí na olomoucké radnici. Model © 2026 David Knespl. Prameny: A. Drábek, Olomoucký orloj, 1957; P. Zatloukal, Olomoucký orloj Karla Svolinského, 2001; D. Knespl, Chyba planetního číselníku olomouckého orloje, 2021.","Authors of the clock: Karel Svolinský, Marie Svolinská, clockmaker Konrád Schuster; it stands on the Olomouc town hall. Model © 2026 David Knespl. Sources: A. Drábek, Olomoucký orloj, 1957; P. Zatloukal, Olomoucký orloj Karla Svolinského, 2001; D. Knespl, Chyba planetního číselníku olomouckého orloje, 2021.","Urheber der Uhr: Karel Svolinský, Marie Svolinská, Uhrmacher Konrád Schuster; sie steht am Olmützer Rathaus. Modell © 2026 David Knespl. Quellen: A. Drábek, Olomoucký orloj, 1957; P. Zatloukal, Olomoucký orloj Karla Svolinského, 2001; D. Knespl, Chyba planetního číselníku olomouckého orloje, 2021."],status:["Postavení planet je dnešní výpočet.","The positions of the planets are computed today.","Die Stellung der Planeten ist heute berechnet."],TX:{aNoon:["Pustit polední hru","Start the noon play","Mittagsspiel starten"],aYear:["Ukázat Nový rok","Show New Year","Neujahr zeigen"]},time:{low:en(1955,5,9),high:en(2101,1,1)-0.000001,own:qg,now:Ah,start:Ah,ownName:["Odhalení 9. 5. 1955","Unveiling, 9 May 1955","Enthüllung 9. 5. 1955"],explain:["Po otevření ukazuje orloj dnešní datum a středoevropský čas.","When opened, the clock shows today’s date and Central European time.","Beim Öffnen zeigt die Uhr das heutige Datum und die mitteleuropäische Zeit."]},acts:(e)=>({aNoon:()=>{e.go(Math.floor(e.D)+0.5),e.speeds(10),e.play(!0)},aYear:()=>{let t=Bo(e.D);e.go(en(t+1,1,1)-0.00003472222222222222),e.speeds(1),e.play(!0)}}),side:{1955:{turn:1.25,far:90,ground:0.25,box:[[-5,0.3,-1],[5,20,3]]}},pose(e){let t=Ut(e,1)*1440,n=Kg(Ir(e)),i=String(Bo(e)),s={minuty:t*6-297/Math.PI,hodiny:t/2-570.6/Math.PI,tocna_l:360*n.l,tocna_p:-360*n.p};for(let r in Ho)s[r]=Yg(r,e)-Zg[r];return{turn:s,hide:(r)=>r.startsWith("rok")&&r[4]!==i[r[3]]}},caption:(e)=>{let t=Ir(e);return t===null?null:[0,1,2].map((n)=>`${Rh[n]} ${Math.floor(t)+1}/6: ${Jg[Math.floor(t)][n]}`)},shows:(e,{say:t,hm:n,day:i})=>[[t(["Hodiny a minuty","Hours and minutes","Stunden und Minuten"]),n],[t(["Datum na ručce Země","Date on the Earth hand","Datum am Erdzeiger"]),i({day:"numeric",month:"long"})],[t(["Letopočet","Year","Jahreszahl"]),String(Bo(e))],[t(Rh),Ir(e)===null?t(["ve 12 hodin","at 12 o’clock","um 12 Uhr"]):`${Math.floor(Ir(e))+1}/6`]],stops:{celek:{b:["Čelně","Front","Vorn"],h:["Dnešní orloj","Today’s clock","Die heutige Uhr"],view:[[0,6.9,0],[6.6,14.6],[0,0,1]],act:"aNoon",t:["Orloj Karla Svolinského ukazuje čas, postavení planet, kalendář a hvězdnou oblohu. V poledne hraje šest minut a v otvorech se objevují postavy řemesel a povolání.","Karel Svolinský’s clock shows the time, the positions of the planets, a calendar and the starry sky. At noon it plays for six minutes, and figures of trades and professions appear in the openings.","Die Uhr von Karel Svolinský zeigt die Zeit, die Stellung der Planeten, einen Kalender und den Sternenhimmel. Mittags spielt sie sechs Minuten lang, und in den Öffnungen erscheinen Figuren von Handwerken und Berufen."]},portal:{b:["Portál","Portal","Portal"],h:["Portál na radnici","The portal on the town hall","Das Portal am Rathaus"],view:[[0,10.1,1],[8.4,21],[-0.05,-0.08,1]],t:["Starý portál se zbořil a na jeho místě vznikla po roce 1950 kopie, postavená hlavně podle fotografií. V modelu je zatím zjednodušený: chybí drobné ozdoby i okolní radnice.","The old portal was pulled down, and after 1950 a copy was built in its place, mainly from photographs. In the model it is simplified for now: the small ornaments and the surrounding town hall are missing.","Das alte Portal wurde abgetragen, an seiner Stelle entstand nach 1950 eine Kopie, gebaut vor allem nach Fotografien. Im Modell ist es vorerst vereinfacht: Kleine Verzierungen und das umgebende Rathaus fehlen."]},cas:{b:["Hodiny a minuty","Hours and minutes","Stunden und Minuten"],h:["Levé ciferníky","The left dials","Die linken Zifferblätter"],view:[[-1.82,4.93,0],[1.6,2.6],[0.1,-0.05,1]],act:"aHour",t:["Nahoře minuty, dole hodiny, každé na vlastním ciferníku. Tak to má olomoucký orloj už od baroka.","Minutes above, hours below, each on a dial of its own. The Olomouc clock has been arranged this way since the Baroque.","Oben die Minuten, unten die Stunden, jeweils auf einem eigenen Zifferblatt. So hält es die Olmützer Uhr seit dem Barock."]},vpravo:{b:["24 hodin a hvězdy","24 hours and stars","24 Stunden und Sterne"],h:["Pravé ciferníky","The right dials","Die rechten Zifferblätter"],view:[[1.82,4.93,0],[1.6,2.6],[-0.1,-0.05,1]],t:["Nahoře ciferník s 24 hodinami, dole otočná mapa hvězd s drátěným obzorem. Oba stojí: nevíme, jestli horní ukazuje občanský, nebo hvězdný čas ani jakým převodem se mapa otáčí.","Above, a dial with 24 hours; below, a revolving map of the stars with a wire horizon. Both stand still: we do not know whether the upper one shows civil or sidereal time, nor what gearing turns the map.","Oben ein Zifferblatt mit 24 Stunden, unten eine drehbare Sternkarte mit einem Horizont aus Draht. Beide stehen still: Wir wissen nicht, ob das obere bürgerliche Zeit oder Sternzeit zeigt und mit welcher Übersetzung sich die Karte dreht."]},planety:{b:["Planety","Planets","Planeten"],h:["Planetární ciferník","The planetary dial","Das Planetenzifferblatt"],view:[[0,4.93,0],[2.5,2.5],[0.08,-0.05,1]],act:"aMoon",t:["Ve středu je Slunce a kolem něj obíhá šest ruček od Merkuru po Saturn. Datum ukazuje protizávaží ručky Země. Na skutečné desce jsou znamení zvěrokruhu proti kalendáři posunutá o jedno pole.","The Sun is in the centre, and six hands from Mercury to Saturn move around it. The counterweight of the Earth hand shows the date. On the real plate the signs of the zodiac are one field out of step with the calendar.","In der Mitte steht die Sonne, um sie laufen sechs Zeiger von Merkur bis Saturn. Das Datum zeigt das Gegengewicht des Erdzeigers. Auf der wirklichen Tafel sind die Tierkreiszeichen gegenüber dem Kalender um ein Feld verschoben."]},kalendar:{b:["Kalendář","Calendar","Kalender"],h:["Kalendář a letopočet","Calendar and year","Kalender und Jahreszahl"],view:[[-0.02,2.25,0],[2.6,2.9],[-0.06,0.03,1]],act:"aYear",t:["Deska má 365 polí a den na ní ukazuje pevná šipka vlevo. Uvnitř je den v týdnu, měsíc, den v měsíci a měsíční koule. Pod kalendářem je letopočet, který se přepíná na Nový rok.","The plate has 365 fields, and a fixed arrow on the left points to the day. Inside are the day of the week, the month, the day of the month and the Moon ball. Below the calendar is the year, which changes on New Year’s Day.","Die Tafel hat 365 Felder, den Tag zeigt ein fester Pfeil links. Innen stehen Wochentag, Monat, Monatstag und die Mondkugel. Unter dem Kalender steht die Jahreszahl, die zu Neujahr umspringt."]},figury:{b:["Figury","Figures","Figuren"],h:["Figury a kohout","The figures and the cock","Die Figuren und der Hahn"],view:[[0,6.95,0],[5.3,2.5],[0,-0.06,1]],act:"aNoon",t:["Nahoře stojí dva kováři a dva hudebníci, dole se na dvou točnách střídá dvanáct postav, uprostřed je kohout. V modelu jsou místo nich jen jednoduché tvary.","Above stand two smiths and two musicians; below, twelve figures take turns on two turntables, with a cock in the middle. In the model there are only simple shapes in their place.","Oben stehen zwei Schmiede und zwei Musiker, unten wechseln sich auf zwei Drehscheiben zwölf Gestalten ab, in der Mitte ist der Hahn. Im Modell stehen an ihrer Stelle nur einfache Formen."]},mozaika:{b:["Mozaika","Mosaic","Mosaik"],h:["Stěna bez mozaiky","The wall without the mosaic","Die Wand ohne Mosaik"],view:[[-1.2,6.9,0.3],[5.6,14.4],[0.62,-0.02,1]],t:["Skutečnou stěnu pokrývá skleněná mozaika s hanáckými zvyky, na bocích jsou v medailonech měsíce roku. Model ukazuje jen jejich místa: dělicí čáry a obrysy medailonů.","The real wall is covered with a glass mosaic of folk customs of the Haná region; on the sides, medallions hold the months of the year. The model shows only their places: the dividing lines and the outlines of the medallions.","Die wirkliche Wand bedeckt ein Glasmosaik mit Volksbräuchen der Hanna, an den Seiten stehen in Medaillons die Monate des Jahres. Das Modell zeigt nur ihre Plätze: die Trennlinien und die Umrisse der Medaillons."]}},sure:{r:$g.hands,o:["Míry odečtené z fotografií.","Measurements read from photographs.","Maße aus Fotografien abgelesen."],d:["Rozměr je doložený.","The size is documented.","Die Größe ist belegt."],h:["Tvar a poloha jsou domněnka.","Its shape and place are conjecture.","Form und Lage sind eine Vermutung."],n:["Dnešní doplněk.","A present-day addition.","Heutige Ergänzung."],x:["Zástupný tvar, skutečnou podobu model záměrně nezobrazuje.","A placeholder; the model deliberately does not show the real look.","Ein Platzhalter; das wirkliche Aussehen zeigt das Modell absichtlich nicht."]},wide:new Set(["stena","boky","dlazba","portal"]),keys:[[/^Rucka_minuty|^(Deska|Lem|Kruznice|Deleni|Cislice)_minuty/,"minuty"],[/^Rucka_hodiny|^(Deska|Lem|Kruznice|Deleni|Cislice)_hodiny/,"hodiny"],[/_24_O$|_24_D$/,"h24"],[/hvezd/,"hvezdy"],[/^Rucka_Merkur/,"merkur"],[/^Rucka_Venuse/,"venuse"],[/^Rucka_Zeme/,"zeme"],[/^Rucka_Mars/,"mars"],[/^Rucka_Jupiter/,"jupiter"],[/^Rucka_Saturn/,"saturn"],[/^Slunce/,"slunce"],[/^Dvanact/,"pole"],[/^Deska_planetaria/,"deska"],[/planetaria/,"ram"],[/den_v_tydnu/,"tyden"],[/mesic_v_roce/,"mesic"],[/den_v_mesici/,"den"],[/^Mesicni_koule/,"koule"],[/^Pevna_sipka/,"sipka"],[/^(Ram|Zaves)_kalendare/,"ram"],[/^(Deska_kalendare|Deleni_365|Vnitrni_kruh)/,"kalendar"],[/^Ukazatel_roku|^Cislice_letopoctu/,"rok"],[/^Kovar_|^Kovadlina/,"kovari"],[/^Klarinet|^Trubac|^Pult/,"hudebnici"],[/^Kolotoc_L_[A-Z]/,"tocna"],[/^Kolotoc_P_[A-Z]/,"tocna"],...["tkadlena","reznik","bednar","matka","urednik","diskar","rolnice","kovar","zahradnik","hazenkarka","kopac","zednik"].map((e)=>[new RegExp(`^Kolotoc_._\\d_${e}`),e]),[/^Komora_kohouta|^Mriz_kohouta/,"mrizkohouta"],[/^Kohout/,"kohout"],[/^Komora/,"komora"],[/^Mriz_bez/,"mriz"],[/^Zadni_stena/,"stena"],[/^Bocni_steny/,"boky"],[/^Delici/,"cary"],[/^Obrys_medailonu/,"medailon"],[/^Dlazba/,"dlazba"],[/^Podlaha/,"podlaha"],[/^Oval_ve_stitu/,"ovalstit"],[/^Oval_na/,"oval"],[/^(Celni|Lem_oblouku|Pilir|Rimsa|Pilastr|Hlavni|Stit)/,"portal"]],help:{minuty:["d",["Minuty","Ručka oběhne ciferník jednou za hodinu, stupnice má po pěti minutách číslice 5 až 60."],["Minutes","The hand goes round once an hour; the scale is numbered every five minutes from 5 to 60."],["Minuten","Der Zeiger läuft einmal in der Stunde um, die Skala trägt alle fünf Minuten die Ziffern 5 bis 60."]],hodiny:["d",["Hodiny","Ručka oběhne dvanáct hodin dvakrát za den."],["Hours","The hand goes round the twelve hours twice a day."],["Stunden","Der Zeiger umläuft die zwölf Stunden zweimal am Tag."]],h24:["d",["Ciferník s 24 hodinami","Ručka tu stojí: nevíme, jestli ukazuje občanský, nebo hvězdný čas."],["Dial with 24 hours","The hand stands still here: we do not know whether it shows civil or sidereal time."],["Zifferblatt mit 24 Stunden","Der Zeiger steht hier still: Wir wissen nicht, ob er bürgerliche Zeit oder Sternzeit zeigt."]],hvezdy:["x",["Hvězdná mapa","Otočná deska s oblohou, zlacený drát vyznačuje obzor. Převod neznáme, proto stojí."],["Star map","A revolving plate with the sky; a gilt wire marks the horizon. We do not know its gearing, so it stands still."],["Sternkarte","Eine drehbare Tafel mit dem Himmel, ein vergoldeter Draht bezeichnet den Horizont. Die Übersetzung kennen wir nicht, daher steht sie still."]],merkur:Xi(["Ručka Merkuru","Oběhne Slunce za 88 dní."],["Mercury hand","It goes round the Sun in 88 days."],["Merkurzeiger","Er umläuft die Sonne in 88 Tagen."]),venuse:Xi(["Ručka Venuše","Oběhne Slunce za 225 dní."],["Venus hand","It goes round the Sun in 225 days."],["Venuszeiger","Er umläuft die Sonne in 225 Tagen."]),zeme:Xi(["Ručka Země","Oběhne Slunce za rok. Na orloji nese glóbus s Měsícem a její protizávaží ukazuje datum."],["Earth hand","It goes round the Sun in a year. On the clock it carries a globe with the Moon, and its counterweight shows the date."],["Erdzeiger","Er umläuft die Sonne in einem Jahr. An der Uhr trägt er einen Globus mit dem Mond, sein Gegengewicht zeigt das Datum."]),mars:Xi(["Ručka Marsu","Oběhne Slunce za 687 dní."],["Mars hand","It goes round the Sun in 687 days."],["Marszeiger","Er umläuft die Sonne in 687 Tagen."]),jupiter:Xi(["Ručka Jupiteru","Oběhne Slunce za necelých dvanáct let."],["Jupiter hand","It goes round the Sun in just under twelve years."],["Jupiterzeiger","Er umläuft die Sonne in knapp zwölf Jahren."]),saturn:Xi(["Ručka Saturnu","Oběhne Slunce za dvacet devět a půl roku."],["Saturn hand","It goes round the Sun in twenty-nine and a half years."],["Saturnzeiger","Er umläuft die Sonne in neunundzwanzigeinhalb Jahren."]),slunce:["h",["Slunce","Stojí ve středu planetárního ciferníku."],["The Sun","It stands in the centre of the planetary dial."],["Die Sonne","Sie steht in der Mitte des Planetenzifferblatts."]],pole:["x",["Dvanáct polí zvěrokruhu","Na orloji jsou v nich znamení. Proti kalendáři jsou posunutá o jedno pole."],["Twelve fields of the zodiac","On the clock they hold the signs, which are one field out of step with the calendar."],["Zwölf Felder des Tierkreises","An der Uhr stehen darin die Zeichen. Gegenüber dem Kalender sind sie um ein Feld verschoben."]],deska:["x",["Deska planetárního ciferníku","Na orloji ji pokrývá malba s ročními dobami a prstencem měsíců."],["Plate of the planetary dial","On the clock it carries a painting with the seasons and a ring of the months."],["Tafel des Planetenzifferblatts","An der Uhr trägt sie eine Malerei mit den Jahreszeiten und einen Ring der Monate."]],ram:["o",["Rám velkého ciferníku","Rám z tombaku se sklem je nahoře zavěšený na pantu."],["Frame of the large dial","The tombac frame with its glass hangs on a hinge at the top."],["Rahmen des großen Zifferblatts","Der Tombakrahmen mit dem Glas hängt oben an einem Scharnier."]],kalendar:["x",["Kalendářní deska","Má 365 polí, den ukazuje pevná šipka vlevo. Smysl otáčení neznáme, proto deska stojí."],["Calendar plate","It has 365 fields; the fixed arrow on the left points to the day. We do not know which way it turns, so it stands still."],["Kalendertafel","Sie hat 365 Felder, den Tag zeigt der feste Pfeil links. Den Drehsinn kennen wir nicht, daher steht sie still."]],sipka:["h",["Pevná šipka","Ukazuje na kalendářní desce dnešní den."],["Fixed arrow","It points to the current day on the calendar plate."],["Fester Pfeil","Er zeigt auf der Kalendertafel den heutigen Tag."]],tyden:["h",["Den v týdnu","Malý ciferník se sedmi poli. Stojí, protože uspořádání neznáme."],["Day of the week","A small dial with seven fields. It stands still because we do not know its arrangement."],["Wochentag","Ein kleines Zifferblatt mit sieben Feldern. Es steht still, weil wir die Anordnung nicht kennen."]],mesic:["h",["Měsíc v roce","Malý ciferník s dvanácti poli. Stojí, protože uspořádání neznáme."],["Month","A small dial with twelve fields. It stands still because we do not know its arrangement."],["Monat","Ein kleines Zifferblatt mit zwölf Feldern. Es steht still, weil wir die Anordnung nicht kennen."]],den:["h",["Den v měsíci","Malý ciferník s 31 poli. Stojí, protože uspořádání neznáme."],["Day of the month","A small dial with 31 fields. It stands still because we do not know its arrangement."],["Monatstag","Ein kleines Zifferblatt mit 31 Feldern. Es steht still, weil wir die Anordnung nicht kennen."]],koule:["o",["Měsíční koule","Otáčením ukazuje, jak Měsíc dorůstá a ubývá. V modelu stojí."],["Moon ball","By turning it shows how the Moon waxes and wanes. In the model it stands still."],["Mondkugel","Durch ihre Drehung zeigt sie, wie der Mond zu- und abnimmt. Im Modell steht sie still."]],rok:["o",["Letopočet","Čtyři prstence s číslicemi se přepnou o půlnoci na Nový rok."],["Year","Four rings with figures change at midnight on New Year’s Day."],["Jahreszahl","Vier Ringe mit Ziffern springen zu Neujahr um Mitternacht um."]],kovari:["x",["Kováři u kovadliny","Odbíjejí čtvrti a celé hodiny."],["Smiths at the anvil","They strike the quarters and the hours."],["Schmiede am Amboss","Sie schlagen die Viertel und die vollen Stunden."]],hudebnici:["x",["Klarinetista a trumpetista","V poledne zvednou nástroje, když hraje pastorále."],["Clarinettist and trumpeter","At noon they raise their instruments while the pastorale plays."],["Klarinettist und Trompeter","Mittags heben sie die Instrumente, während die Pastorale spielt."]],tocna:["h",["Točna","V poledne na ní před otvory projíždí šest postav, levá zleva doprava, pravá zprava doleva."],["Turntable","At noon it carries six figures past the openings, the left one from left to right, the right one from right to left."],["Drehscheibe","Mittags trägt sie sechs Gestalten an den Öffnungen vorbei, die linke von links nach rechts, die rechte von rechts nach links."]],kohout:["x",["Kohout","Polední hru ukončí zakokrháním a mávnutím křídel."],["The cock","It ends the noon play by crowing and flapping its wings."],["Der Hahn","Er beendet das Mittagsspiel mit Krähen und Flügelschlag."]],mrizkohouta:["o",["Kruhová mříž","Za mříží stojí kohout."],["Round grille","Behind the grille stands the cock."],["Rundes Gitter","Hinter dem Gitter steht der Hahn."]],komora:["h",["Otvor s figurami","Komora ve zdi, ve které stojí postavy."],["Opening with figures","A chamber in the wall where the figures stand."],["Öffnung mit Figuren","Eine Kammer in der Wand, in der die Figuren stehen."]],mriz:["o",["Mříž před orlojem","Nízká kovaná mříž s brankou uprostřed. Její ozdoby model nemá."],["Railing before the clock","A low wrought-iron railing with a gate in the middle. The model leaves out its ornaments."],["Gitter vor der Uhr","Ein niedriges Schmiedegitter mit einer Pforte in der Mitte. Seine Verzierungen lässt das Modell weg."]],stena:["x",["Zadní stěna","Na orloji ji celou pokrývá skleněná mozaika."],["Back wall","On the clock a glass mosaic covers all of it."],["Rückwand","An der Uhr bedeckt sie ganz ein Glasmosaik."]],boky:["x",["Boky a klenba výklenku","I tady je na orloji mozaika."],["Sides and vault of the niche","On the clock the mosaic continues here."],["Seiten und Gewölbe der Nische","Auch hier trägt die Uhr das Mosaik."]],cary:["o",["Dělicí čára mozaiky","Odděluje pásy obrazů nad sebou."],["Dividing line of the mosaic","It separates the bands of pictures."],["Trennlinie des Mosaiks","Sie trennt die übereinanderliegenden Bildstreifen."]],medailon:["x",["Obrys medailonu","V medailonech na bocích jsou na orloji měsíce roku."],["Outline of a medallion","On the clock the medallions on the sides hold the months of the year."],["Umriss eines Medaillons","In den Medaillons an den Seiten stehen an der Uhr die Monate des Jahres."]],ovalstit:["x",["Ovál ve štítu","Na radnici je v něm orlice."],["Oval in the gable","On the town hall it holds an eagle."],["Oval im Giebel","Am Rathaus steht darin ein Adler."]],oval:["o",["Ovál na pilíři","Kamenný rám na líci pilíře."],["Oval on the pier","A stone frame on the face of the pier."],["Oval am Pfeiler","Ein steinerner Rahmen an der Stirn des Pfeilers."]],portal:["o",["Portál","Kopie starého portálu, postavená po roce 1950. V modelu je zjednodušená."],["Portal","A copy of the old portal, built after 1950. It is simplified in the model."],["Portal","Eine nach 1950 gebaute Kopie des alten Portals. Im Modell ist sie vereinfacht."]],podlaha:["o",["Podlaha výklenku","Nízký stupeň, na kterém stojí mříž."],["Floor of the niche","A low step on which the railing stands."],["Boden der Nische","Eine niedrige Stufe, auf der das Gitter steht."]],dlazba:["n",["Dlažba","Jen kulisa pod modelem."],["Paving","Only a backdrop under the model."],["Pflaster","Nur Kulisse unter dem Modell."]],...Object.fromEntries(Object.entries({tkadlena:["Tkadlena","Weaver","Weberin"],reznik:["Řezník","Butcher","Fleischer"],bednar:["Bednář","Cooper","Böttcher"],matka:["Matka s dítětem","Mother with a child","Mutter mit Kind"],urednik:["Úředník","Clerk","Beamter"],diskar:["Diskař","Discus thrower","Diskuswerfer"],rolnice:["Selka","Farmer’s wife","Bäuerin"],kovar:["Kovář","Smith","Schmied"],zahradnik:["Zahradník","Gardener","Gärtner"],hazenkarka:["Házenkářka","Handball player","Handballspielerin"],kopac:["Kopáč","Digger","Erdarbeiter"],zednik:["Zedník","Bricklayer","Maurer"]}).map(([e,t])=>[e,["x",[t[0],"V poledne projíždí na točně před otvory."],[t[1],"At noon the figure passes the openings on the turntable."],[t[2],"Mittags fährt die Gestalt auf der Drehscheibe an den Öffnungen vorbei."]]]))}};var Dr=en(1866,6,10,12),kr=-0.671875,Dh=-kr*17/10,Ch=-Dh*16/11,Lh={A:1,W:kr,EF:Dh,GM:Ch,T:-kr*247/331,S:-kr*256/344,M:-Ch*148/509},Ms=(e)=>2*Lh[e],Uh=Dr-0.5,Nh=Ut(280.46+0.9856474*Uh,360),Qg=Ut(218.316+13.176396*Uh,360),Wo=(e,t)=>(n)=>Ut(t+360*Ms(e)*(n-Dr),360),Ih=Wo("S",0),e_=Wo("T",Nh),Ph=Wo("M",Ut(Nh-Qg,360)),Go={slunce:258,mesic:195,zverokruh:207.3},kh={hodiny:304,minuty:48},t_=["Rozměr i poloha jsou odhad.","Its size and place are an estimate.","Größe und Lage sind geschätzt."],n_="1866",Pr="1866-soukoli",Ss="1866-stroj",i_=(e,t)=>t(e,4).replace(/0+$/,"").replace(/[.,]$/,""),zh={id:"1866",fov:20,speeds:[1,60,600,3600,86400],name:["První Holubův projekt, 1866","Holub’s first project, 1866","Holubs erstes Projekt, 1866"],notice:["Tento orloj nikdy nestál. Barvy, hloubka výklenku i ciferník ve štítu jsou odhad a sokl je o 0,90 m vyšší, než je nakreslený. Sochy a baldachýny jsou jen naznačené.","This clock was never built. The colours, the depth of the niche and the dial in the gable are estimates, and the plinth is 0.90 m higher than drawn. The statues and canopies are only hinted at.","Diese Uhr wurde nie gebaut. Farben, Tiefe der Nische und das Zifferblatt im Giebel sind geschätzt, der Sockel ist 0,90 m höher als gezeichnet. Figuren und Baldachine sind nur angedeutet."],about:["Rekonstrukce neprovedeného návrhu na základě textových a obrazových pramenů. Stroj navrhl Jan Holub, astronomické soukolí spočítal Gustav Schmidt a líc nakreslil malíř Bedřich Wachsmann. Rozměry líce jsou odečtené z výkresu asi na 5 cm, soukolí má Schmidtovy počty zubů. Hlavní stroj, měsíční koule a převody kalendáře v modelu nejsou, protože se jejich popis nedochoval. Výšky líce a soukolí spolu nesouhlasí a prameny neříkají, kde měly stroje stát, proto jsou oba stroje zvlášť.","A reconstruction of an unrealised design, based on written and pictorial sources. Jan Holub designed the movement, Gustav Schmidt calculated the astronomical gearing and the painter Bedřich Wachsmann drew the front. The measurements of the front are read from the drawing to within about 5 cm; the gearing has Schmidt’s numbers of teeth. The main movement, the Moon ball and the gearing of the calendar are missing from the model, because no description of them survives. The heights of the front and the gearing do not agree, and the sources do not say where the movements were to stand, so both are shown separately.","Eine Rekonstruktion eines nicht ausgeführten Entwurfs auf der Grundlage schriftlicher und bildlicher Quellen. Das Uhrwerk entwarf Jan Holub, das astronomische Räderwerk berechnete Gustav Schmidt, die Schauseite zeichnete der Maler Bedřich Wachsmann. Die Maße der Schauseite sind auf etwa 5 cm genau aus der Zeichnung abgelesen, das Räderwerk hat Schmidts Zähnezahlen. Hauptwerk, Mondkugel und Kalendergetriebe fehlen im Modell, weil ihre Beschreibung nicht erhalten ist. Die Höhen von Schauseite und Räderwerk passen nicht zusammen, und die Quellen sagen nicht, wo die Werke stehen sollten; deshalb sind beide für sich gezeigt."],moves:["Hodiny ve štítu ukazují nastavený čas. Sluneční ručka astrolábu oběhne jednou za den, měsíční 0,9661krát a zvěrokruh 1,0027krát, přesně podle počtů zubů ve Schmidtově soukolí. Postavení ručky a zvěrokruhu na začátku je dnešní výpočet, uspořádání podle pražského vzoru je předpoklad. U normálního stroje se točí jen jicí soukolí: poměr otáček určují počty zubů, rychlost je zvolená.","The clock in the gable shows the time that is set. The Sun hand of the astrolabe goes round once a day, the Moon hand 0.9661 times and the zodiac 1.0027 times, exactly as the numbers of teeth in Schmidt’s gearing require. The starting position of the hands and the zodiac is computed today; the arrangement on the Prague model is an assumption. In the normal movement only the going train turns: the ratio of the turns follows from the numbers of teeth, the speed is chosen.","Die Uhr im Giebel zeigt die eingestellte Zeit. Der Sonnenzeiger des Astrolabiums läuft einmal am Tag um, der Mondzeiger 0,9661-mal und der Tierkreis 1,0027-mal, genau nach den Zähnezahlen in Schmidts Räderwerk. Die Ausgangsstellung von Zeigern und Tierkreis ist heute berechnet, die Anordnung nach Prager Vorbild ist eine Annahme. Im Normaluhrwerk dreht sich nur das Gehwerk: Das Verhältnis der Drehungen folgt aus den Zähnezahlen, die Geschwindigkeit ist gewählt."],stands:["Kalendář stojí, protože jeho popis se nedochoval. U normálního stroje stojí obě bicí soukolí, stavěcí kotouč, krok i kyvadlo: jak na sebe navazovaly, z popisu nevíme a model ověřuje jen záběr kol.","The calendar stands still because its description is lost. In the normal movement both striking trains, the setting disc, the escapement and the pendulum stand still: the description does not tell us how they worked together, and the model checks only that the wheels mesh.","Der Kalender steht still, weil seine Beschreibung verloren ist. Im Normaluhrwerk stehen beide Schlagwerke, die Stellscheibe, die Hemmung und das Pendel still: Wie sie zusammenwirkten, geht aus der Beschreibung nicht hervor, und das Modell prüft nur den Eingriff der Räder."],credits:["Model © 2026 David Knespl. Prameny: J. Holub, nabídka z 10. června 1866, a snímek Wachsmannova výkresu, oboje Archiv města Olomouce, inv. č. 675; G. Schmidt, Ueber astronomische Uhren, 1868.","Model © 2026 David Knespl. Sources: J. Holub, offer of 10 June 1866, and a photograph of Wachsmann’s drawing, both in the Olomouc city archives, inv. no. 675; G. Schmidt, Ueber astronomische Uhren, 1868.","Modell © 2026 David Knespl. Quellen: J. Holub, Angebot vom 10. Juni 1866, und eine Aufnahme von Wachsmanns Zeichnung, beide im Stadtarchiv Olmütz, Inv.-Nr. 675; G. Schmidt, Ueber astronomische Uhren, 1868."],status:["Neprovedený návrh, rekonstrukce.","An unrealised design, a reconstruction.","Nicht ausgeführter Entwurf, Rekonstruktion."],TX:{aWork:["Pustit jicí soukolí","Start the going train","Gehwerk starten"],aSky:["Pustit den za minutu","Run a day in a minute","Einen Tag pro Minute laufen lassen"]},acts:(e)=>({aWork:()=>{e.speeds(60),e.play(!0)},aSky:()=>{e.speeds(1440),e.play(!0)}}),time:{low:en(1866,1,1),high:en(2101,1,1)-0.000001,own:Dr,now:bs.time.now,start:bs.time.now,ownName:["Nabídka 10. 6. 1866","The offer, 10 June 1866","Angebot, 10. 6. 1866"],explain:["Po otevření ukazují hodiny dnešní datum a středoevropský čas.","When opened, the clock shows today’s date and Central European time.","Beim Öffnen zeigt die Uhr das heutige Datum und die mitteleuropäische Zeit."]},side:{[n_]:{turn:1.25,far:75,ground:0.3,box:[[-24,0.3,-2],[30,34,4]]},[Pr]:{far:14},[Ss]:{far:16}},pose(e,t,n=0){if(t===Pr)return{turn:Object.fromEntries(Object.keys(Lh).map((s)=>[s,360*Ms(s)*(e-Dr)]))};if(t===Ss){let s=n*360/5760;return{turn:{J_a:-s,J_b:12*s,J_c:-144*s}}}let i=Ut(e,1)*1440;return{turn:{hodiny:i/2-kh.hodiny,minuty:6*i-kh.minuty,slunce:Ih(e)-Go.slunce,mesic:Ph(e)-Go.mesic,zverokruh:e_(e)-90-Go.zverokruh}}},shows:(e,{say:t,nr:n,hm:i,scene:s})=>s===Ss?[[t(["Hlavní kolo","Great wheel","Bodenrad"]),"1"],[t(["Střední kolo","Centre wheel","Mittelrad"]),"12"],[t(["Krokové kolo","Escape wheel","Steigrad"]),"144"]]:s===Pr?[["A",2],["S",Ms("S")],["T",Ms("T")],["M",Ms("M")]].map(([r,o])=>[t({A:["Hodinová ručka","Hour hand","Stundenzeiger"],S:["Slunce","Sun","Sonne"],T:["Zvěrokruh","Zodiac","Tierkreis"],M:["Měsíc","Moon","Mond"]}[r]),t(["{}× za den","{}× a day","{}× am Tag"]).replace("{}",i_(o,n))]):[[t(["Hodiny ve štítu","Clock in the gable","Uhr im Giebel"]),i],[t(["Stáří Měsíce na astrolábu","Age of the Moon on the astrolabe","Mondalter am Astrolabium"]),t(["{} dne","{} days","{} Tage"]).replace("{}",n(Ut(Ih(e)-Ph(e),360)/360*29.5306))]],stops:{celek:{b:["Čelně","Front","Vorn"],h:["První Holubův projekt","Holub’s first project","Holubs erstes Projekt"],view:[[0,9.6,0],[8.6,20.2],[0,0,1]],t:["Novogotická skříň měla v obnoveném výklenku nést jen astroláb a kalendář, podle vzoru pražského orloje. Provedení překazila válka s Pruskem v létě 1866.","A neo-Gothic case in the restored niche was to carry only an astrolabe and a calendar, on the model of the Prague clock. The war with Prussia in the summer of 1866 prevented its construction.","Ein neugotisches Gehäuse in der erneuerten Nische sollte nur Astrolabium und Kalender tragen, nach dem Vorbild der Prager Uhr. Der Krieg mit Preußen im Sommer 1866 verhinderte die Ausführung."]},skrin:{b:["Skříň","Case","Gehäuse"],h:["Wachsmannova skříň","Wachsmann’s case","Wachsmanns Gehäuse"],view:[[0,6,0],[6,10.6],[-0.42,0.02,1]],t:["Malíř Bedřich Wachsmann nakreslil dvě skříně nad sebou, po stranách fiály a křídla s lomenými okny. Vlevo je starec s holí, vpravo anděl. Místo soch jsou v modelu jen hrubé tvary.","The painter Bedřich Wachsmann drew two cases one above the other, with pinnacles and wings with pointed windows at the sides. On the left is an old man with a staff, on the right an angel. In the model there are only rough shapes in place of the statues.","Der Maler Bedřich Wachsmann zeichnete zwei Gehäuse übereinander, an den Seiten Fialen und Flügel mit Spitzbogenfenstern. Links steht ein Greis mit Stab, rechts ein Engel. An der Stelle der Figuren hat das Modell nur grobe Formen."]},astrolab:{b:["Astroláb","Astrolabe","Astrolabium"],h:["Astroláb","The astrolabe","Das Astrolabium"],view:[[0,7.63,0],[2.9,2.9],[0.12,-0.04,1]],act:"aSky",t:["Na kruhu se 24 dílky ukazují ručky Slunce a Měsíce, mezi nimi obíhá výstředný kruh zvěrokruhu. Tvar ruček je odhad, jejich otáčky vycházejí ze Schmidtova soukolí.","The hands of the Sun and the Moon point to a circle with 24 divisions, and the eccentric ring of the zodiac moves between them. The shape of the hands is an estimate; their turns follow from Schmidt’s gearing.","Die Zeiger von Sonne und Mond weisen auf einen Kreis mit 24 Teilen, dazwischen läuft der exzentrische Ring des Tierkreises um. Die Form der Zeiger ist geschätzt, ihre Drehungen folgen aus Schmidts Räderwerk."]},kalendar:{b:["Kalendář","Calendar","Kalender"],h:["Kalendář","The calendar","Der Kalender"],view:[[0,4.87,0],[3,3],[-0.12,0.03,1]],t:["Dolní deska měla být kalendář s medailony. Holub ho v nabídce chválil jako nový a původní, jeho popis se ale nedochoval. V modelu proto stojí a medailony jsou jen naznačené.","The lower plate was to be a calendar with medallions. In his offer Holub praised it as new and original, but its description is lost. In the model it therefore stands still, and the medallions are only hinted at.","Die untere Tafel sollte ein Kalender mit Medaillons sein. Holub lobte ihn in seinem Angebot als neu und originell, doch die Beschreibung ist verloren. Im Modell steht er deshalb still, die Medaillons sind nur angedeutet."]},stit:{b:["Hodiny ve štítu","Clock in the gable","Uhr im Giebel"],h:["Normální hodiny","The normal clock","Die Normaluhr"],view:[[0,16.9,1.4],[6.4,6.2],[0.1,-0.22,1]],act:"aHour",t:["Komise v červnu 1866 zapsala, že na štít přijdou normální hodiny pro město s průsvitným ciferníkem. Jejich přesné místo, velikost a římské číslice jsou odhad.","In June 1866 the commission recorded that a normal clock for the town, with a translucent dial, would be placed on the gable. Its exact position, its size and the Roman numerals are an estimate.","Im Juni 1866 hielt die Kommission fest, dass am Giebel eine Normaluhr für die Stadt mit transparentem Zifferblatt angebracht werde. Ihre genaue Lage, die Größe und die römischen Ziffern sind geschätzt."]},radnice:{b:["Radnice","Town hall","Rathaus"],h:["Radnice kolem roku 1866","The town hall around 1866","Das Rathaus um 1866"],view:[[4,11.5,0],[50,27],[-0.22,-0.09,1]],t:["Výklenek s portálem stál na severní straně radnice mezi krámky. Radnice a portál jsou postavené podle fotografií z šedesátých let 19. století, stejně jako u dalších podob orloje.","The niche with its portal stood on the north side of the town hall between the shops. The town hall and the portal are built from photographs of the 1860s, as in the other versions of the clock.","Die Nische mit ihrem Portal stand an der Nordseite des Rathauses zwischen den Läden. Rathaus und Portal sind nach Fotografien der 1860er Jahre gebaut, wie bei den anderen Fassungen der Uhr."]},soukoli:{scene:Pr,b:["Astronomické soukolí","Astronomical gearing","Astronomisches Räderwerk"],h:["Schmidtovo soukolí","Schmidt’s gearing","Schmidts Räderwerk"],view:[[0,0.5,0.25],[1.9,2.5],[-0.42,0.2,1]],act:"aSky",notice:["Soukolí je ukázané zvlášť: prameny neříkají, kde mělo za lícem stát. Počty zubů a poloměry velkých kol jsou z pramene, rám a hřídele jsou odhad.","The gearing is shown on its own: the sources do not say where behind the front it was to stand. The numbers of teeth and the radii of the large wheels come from the source; the frame and the arbors are an estimate.","Das Räderwerk ist für sich gezeigt: Die Quellen sagen nicht, wo es hinter der Schauseite stehen sollte. Zähnezahlen und Radien der großen Räder stammen aus der Quelle, Rahmen und Wellen sind geschätzt."],status:["Rychlost kol vychází z nastaveného času a počtů zubů.","The speed of the wheels follows from the time that is set and the numbers of teeth.","Die Geschwindigkeit der Räder folgt aus der eingestellten Zeit und den Zähnezahlen."],t:["Profesor Gustav Schmidt spočítal pro Slunce, Měsíc a zvěrokruh tři velká kola s 344, 509 a 331 zuby. Podle jeho výpočtu by se postavení Slunce muselo opravit až za 1 100 let a Měsíce za 18 000 let.","Professor Gustav Schmidt calculated three large wheels with 344, 509 and 331 teeth for the Sun, the Moon and the zodiac. By his reckoning the position of the Sun would need correcting only after 1,100 years, that of the Moon after 18,000 years.","Professor Gustav Schmidt berechnete für Sonne, Mond und Tierkreis drei große Räder mit 344, 509 und 331 Zähnen. Nach seiner Rechnung müsste die Stellung der Sonne erst nach 1100 Jahren berichtigt werden, die des Mondes nach 18 000 Jahren."]},stroj:{scene:Ss,b:["Normální stroj","Normal movement","Normaluhrwerk"],h:["Holubův normální stroj","Holub’s normal movement","Holubs Normaluhrwerk"],view:[[0,-0.55,0.1],[1.7,3],[-0.4,0.12,1]],act:"aWork",notice:["Pozor, všechny rozměry a polohy tohoto stroje jsou odhad. Holub v nabídce vyjmenoval díly a počty zubů, výkresy Tab. I a II se ale nedochovaly. Prameny neříkají ani to, kde měl stroj stát.","Please note: all sizes and positions in this movement are an estimate. In his offer Holub listed the parts and the numbers of teeth, but the drawings, plates I and II, are lost. Nor do the sources say where the movement was to stand.","Achtung: Alle Maße und Lagen dieses Werks sind geschätzt. Holub nannte in seinem Angebot die Teile und die Zähnezahlen, die Zeichnungen, Tafel I und II, sind aber verloren. Auch wo das Werk stehen sollte, sagen die Quellen nicht."],status:["Rozměry a polohy jsou odhad, rychlost kol je zvolená.","Sizes and positions are an estimate, the speed of the wheels is chosen.","Maße und Lagen sind geschätzt, die Geschwindigkeit der Räder ist gewählt."],t:["Stroj s kyvadlem měl pohánět hodiny pro město a nejspíš řídit i celý orloj. Vlevo jsou čtvrti, uprostřed jicí soukolí a vpravo hodinové bití. Točí se jen jicí soukolí: na jednu otáčku hlavního kola připadá 144 otáček krokového.","This movement with a pendulum was to drive the clock for the town and probably also to control the whole astronomical clock. On the left are the quarters, in the middle the going train, on the right the hour striking. Only the going train turns: the escape wheel makes 144 turns to one of the great wheel.","Dieses Werk mit Pendel sollte die Uhr für die Stadt antreiben und wahrscheinlich auch die ganze Kunstuhr steuern. Links ist das Viertelschlagwerk, in der Mitte das Gehwerk, rechts das Stundenschlagwerk. Es dreht sich nur das Gehwerk: Auf eine Umdrehung des Bodenrads kommen 144 des Steigrads."]},jici:{scene:Ss,b:["Jicí soukolí","Going train","Gehwerk"],h:["Jicí soukolí","The going train","Das Gehwerk"],view:[[0,-0.05,0.1],[0.62,0.8],[-0.3,0.16,1]],act:"aWork",notice:["Pozor, všechny rozměry a polohy tohoto stroje jsou odhad. Holub v nabídce vyjmenoval díly a počty zubů, výkresy Tab. I a II se ale nedochovaly.","Please note: all sizes and positions in this movement are an estimate. In his offer Holub listed the parts and the numbers of teeth, but the drawings, plates I and II, are lost.","Achtung: Alle Maße und Lagen dieses Werks sind geschätzt. Holub nannte in seinem Angebot die Teile und die Zähnezahlen, die Zeichnungen, Tafel I und II, sind aber verloren."],status:["Rozměry a polohy jsou odhad, rychlost kol je zvolená.","Sizes and positions are an estimate, the speed of the wheels is chosen.","Maße und Lagen sind geschätzt, die Geschwindigkeit der Räder ist gewählt."],t:["Dvě kola se 120 zuby zabírají do pastorků s deseti zuby, krokové kolo má zubů dvacet. Holub krok popsal jako svůj vynález, volný kotvový krok poháněný závažím. Jeho tvar neznáme, proto kotva stojí.","Two wheels with 120 teeth drive pinions of ten; the escape wheel has twenty. Holub described the escapement as his own invention, a free anchor escapement driven by a weight. We do not know its shape, so the anchor stands still.","Zwei Räder mit 120 Zähnen greifen in Triebe mit zehn Zähnen, das Steigrad hat zwanzig. Holub beschrieb die Hemmung als seine Erfindung, eine freie Ankerhemmung mit Gewichtsantrieb. Ihre Form kennen wir nicht, daher steht der Anker still."]}},sure:{d:["Rozměr je odečtený z výkresu.","The size is read from the drawing.","Die Größe ist aus der Zeichnung abgelesen."],o:t_,v:["Počet zubů uvádí pramen.","The number of teeth is given in the source.","Die Zähnezahl steht in der Quelle."],j:["Díl jmenuje Holub, rozměr a poloha jsou odhad.","Holub names this part; its size and place are an estimate.","Holub nennt dieses Teil, Größe und Lage sind geschätzt."],z:["Počet zubů uvádí Holub, rozměr a poloha jsou odhad.","Holub gives the number of teeth; the size and place are an estimate.","Holub nennt die Zähnezahl, Größe und Lage sind geschätzt."],x:["Jen naznačený tvar.","Only a hint of the shape.","Nur angedeutete Form."],q:["Tvar je doplněný, pramen ho nepopisuje.","The shape is added; the source does not describe it.","Die Form ist ergänzt, die Quelle beschreibt sie nicht."],f:["Podle fotografií z 19. století.","After photographs of the 19th century.","Nach Fotografien des 19. Jahrhunderts."]},wide:new Set(["stena","boky","radnice","namesti","strecha","kram","okno","vez","portal","stitu","podlaha"]),keys:[[/^normalni_hodiny_rucka/,"ruckahodin"],[/^normalni_hodiny/,"hodiny"],[/^w_astrolab_rucka_slunce/,"slunce"],[/^w_astrolab_rucka_mesice/,"mesic"],[/^w_astrolab_ekliptika/,"zverokruh"],[/^w_astrolab_(hodinovy|znacky)/,"kruh24"],[/^w_astrolab_obratniky/,"obratniky"],[/^w_astrolab_(deska|ram)/,"deska"],[/^w_kalendar_medailon_/,"rohy"],[/^w_kalendar_(medailony|kotouc)/,"medailony"],[/^w_kalendar_mesice/,"mesice"],[/^w_kalendar_ukazatel/,"ukazatel"],[/^w_kalendar_(deska|venec)/,"kalendar"],[/^w_(astrolab|kalendar)_skrin|^w_rimsa_mezi/,"skrin"],[/^w_(osli|vrchol)/,"osli"],[/^w_galerie/,"galerie"],[/^w_fiala/,"fiala"],[/^w_socha_starec/,"starec"],[/^w_socha_andel/,"andel"],[/^w_(konzola|baldachyn)/,"baldachyn"],[/^w_erb/,"erb"],[/^w_kridlo/,"kridlo"],[/^w_sokl/,"sokl"],[/^w_podstavec/,"podstavec"],[/^w_oblouk/,"vlys"],[/^w_vyklenek/,"pas"],[/^zadni_stena/,"stena"],[/^(bok_v|klenba)/,"boky"],[/^(zidka|deska_zidky|dno)/,"podlaha"],[/^rad_(cifernik)/,"veznihodiny"],[/^rad_(vezicka|zvonicka|helma|krajka|ochoz|okno_veze|chrlic)/,"vez"],[/^rad_(kram|napis|pilir|bok_kramu|okenice|poprsen|terasa|orel)/,"kram"],[/^rad_(okno|okenka|sklo|vikyr)/,"okno"],[/^rad_(tasky|hreben|uzlabi|vetrak|bedneni|podbiti|zlab)/,"strecha"],[/^rad_zem|^zem_/,"namesti"],[/^rad_/,"radnice"],[/^(stit|svitek|fronton|jehlan|podstavec_|koule_|vaza|krytina_f|lem_stitu|lista_stitu|pas_stitu|pata_stitu|rimsa_frontonu|telo_rimsy_stitu)/,"stitu"],[/^(bedneni|hlava|kapka|kartus|krakorec|lista|nos|odstupek|oval|pas_pilire|patni|pilir|ram_|rimsa|stena_nad|tasky|telo)/,"portal"],[/^A_/,"A"],[/^B_/,"B"],[/^C_kolo_64/,"C"],[/^W_/,"W"],[/^T_pastorek/,"Tp"],[/^S_pastorek/,"Sp"],[/^M_pastorek|^GM_/,"Mp"],[/^[DEFG]F?_/,"D"],[/^T_kolo/,"Tk"],[/^S_kolo/,"Sk"],[/^M_kolo/,"Mk"],[/^(T_hridel|S_trubka|M_trubka)/,"trubky"],[/^(deska_zadni|deska_predni|sloupek_[lp]|podstavec$|lozisko)/,"ram"],[/^(deska_a|sloupek_\d)/,"ramA"],[/^kamenny/,"nosnik"],[/^zavesny/,"zaves"],[/^kyvadlo/,"kyvadlo"],[/^[CJH]_(valec|sroubovy|rohatka|hridel_a)/,"valec"],[/^[CJH]_(drat_zavazi|kladka|zavazi)/,"zavazi"],[/^J_kolo_a/,"Ja"],[/^J_(kolo_b|pastorek_b|hridel_b)/,"Jb"],[/^J_(krokove|pastorek_10|hridel_c)/,"Jc"],[/^J_vetrnik/,"Jv"],[/^J_(kotva|hridel_kotvy|vidlice)/,"kotva"],[/^J_(remont|cep)/,"remontoar"],[/^f_/,"f"],[/^tyc_/,"tyc"],[/^C_(kolo|pastorek|hridel_b|hridel_vetrnik|vetrnik|zdvihaci)/,"ctvrti"],[/^H_(pastorek_d|zapadaci|cep)/,"pocitadlo"],[/^H_(kolo|pastorek|hridel_b|hridel_vetrnik|vetrnik|zdvihaci)/,"hodinybici"],[/_(zdvih_kladiva|hridel_kladiva|drat_ke)/,"kladivo"],[/^[CH]_/,"paky"]],help:{ruckahodin:["o",["Ručky normálních hodin","Ukazují nastavený čas."],["Hands of the normal clock","They show the time that is set."],["Zeiger der Normaluhr","Sie zeigen die eingestellte Zeit."]],hodiny:["o",["Normální hodiny ve štítu","Průsvitný ciferník na štítu dokládá zpráva komise z června 1866, jeho vzhled ne."],["Normal clock in the gable","The commission’s report of June 1866 records a translucent dial on the gable, but not what it looked like."],["Normaluhr im Giebel","Ein transparentes Zifferblatt am Giebel belegt der Kommissionsbericht vom Juni 1866, sein Aussehen nicht."]],slunce:["o",["Sluneční ručka","Oběhne jednou za den. Slunce je v modelu na ručce pevně."],["Sun hand","It goes round once a day. In the model the Sun is fixed on the hand."],["Sonnenzeiger","Er läuft einmal am Tag um. Im Modell sitzt die Sonne fest auf dem Zeiger."]],mesic:["o",["Měsíční ručka","Oběhne za 24 hodin a 50 minut. Koule na ní měla ukazovat i fázi, v modelu se neotáčí."],["Moon hand","It goes round in 24 hours and 50 minutes. Its ball was also to show the phase; in the model it does not turn."],["Mondzeiger","Er läuft in 24 Stunden und 50 Minuten um. Die Kugel sollte auch die Phase zeigen, im Modell dreht sie sich nicht."]],zverokruh:["d",["Zvěrokruh","Výstředný kruh oběhne za 23 hodin a 56 minut. Znamení na něm model nemá."],["Zodiac","The eccentric ring goes round in 23 hours and 56 minutes. The model leaves out its signs."],["Tierkreis","Der exzentrische Ring läuft in 23 Stunden und 56 Minuten um. Seine Zeichen fehlen im Modell."]],kruh24:["d",["Hodinový kruh","Má 24 dílků, poledne je nahoře. Číslice model nemá."],["Hour circle","It has 24 divisions, with noon at the top. The model has no numerals."],["Stundenkreis","Er hat 24 Teile, Mittag ist oben. Ziffern hat das Modell nicht."]],obratniky:["d",["Kruhy na desce astrolábu","Na astrolábu značí rovník a oba obratníky."],["Circles on the plate of the astrolabe","On an astrolabe they mark the equator and the two tropics."],["Kreise auf der Tafel des Astrolabiums","Auf einem Astrolabium bezeichnen sie den Äquator und die beiden Wendekreise."]],deska:["d",["Deska a rám astrolábu","Průměr vnějšího věnce je 2,36 m."],["Plate and frame of the astrolabe","The outer ring is 2.36 m across."],["Tafel und Rahmen des Astrolabiums","Der äußere Ring misst 2,36 m im Durchmesser."]],rohy:["x",["Medailon v rohu","Čtyři kruhové medailony lemují kalendář."],["Medallion in the corner","Four round medallions surround the calendar."],["Medaillon in der Ecke","Vier runde Medaillons umgeben den Kalender."]],medailony:["x",["Kalendářní kotouč s medailony","Co na nich mělo být, z výkresu nepoznáme."],["Calendar disc with medallions","The drawing does not reveal what they were to show."],["Kalenderscheibe mit Medaillons","Was sie zeigen sollten, lässt die Zeichnung nicht erkennen."]],mesice:["d",["Prstenec kalendáře","Obklopuje tmavý kotouč. Stupnici model nemá, protože ji žádný pramen nepopisuje."],["Ring of the calendar","It surrounds the dark disc. The model has no scale, because no source describes one."],["Ring des Kalenders","Er umgibt die dunkle Scheibe. Eine Skala hat das Modell nicht, weil keine Quelle sie beschreibt."]],ukazatel:["o",["Ukazatel kalendáře","Stojí, pohon kalendáře neznáme."],["Pointer of the calendar","It stands still; we do not know what drove the calendar."],["Zeiger des Kalenders","Er steht still, den Antrieb des Kalenders kennen wir nicht."]],kalendar:["d",["Deska a věnec kalendáře","Průměr věnce je 2,49 m."],["Plate and rim of the calendar","The rim is 2.49 m across."],["Tafel und Kranz des Kalenders","Der Kranz misst 2,49 m im Durchmesser."]],skrin:["d",["Skříň","Dvě skříně nad sebou jsou široké 2,70 m, nahoře je astroláb a dole kalendář."],["Case","The two cases, one above the other, are 2.70 m wide: the astrolabe above, the calendar below."],["Gehäuse","Die beiden Gehäuse übereinander sind 2,70 m breit, oben das Astrolabium, unten der Kalender."]],osli:["d",["Oslí oblouk s křížkem","Prohnutý oblouk nad astrolábem končí kamenným křížkem."],["Ogee arch with a cross","The curved arch above the astrolabe ends in a stone cross."],["Eselsrücken mit Kreuz","Der geschweifte Bogen über dem Astrolabium endet in einem steinernen Kreuz."]],galerie:["d",["Galerie","Řada sedmi lomených oblouků nad skříní."],["Gallery","A row of seven pointed arches above the case."],["Galerie","Eine Reihe von sieben Spitzbogen über dem Gehäuse."]],fiala:["d",["Fiála","Štíhlá gotická věžička s kraby."],["Pinnacle","A slender Gothic turret with crockets."],["Fiale","Ein schlankes gotisches Türmchen mit Krabben."]],starec:["x",["Stařec s holí","Koho představuje, z výkresu nevíme."],["Old man with a staff","The drawing does not tell us whom he represents."],["Greis mit Stab","Wen er darstellt, geht aus der Zeichnung nicht hervor."]],andel:["x",["Anděl","Protějšek starce na levé straně."],["Angel","The counterpart of the old man on the left."],["Engel","Das Gegenstück zum Greis auf der linken Seite."]],baldachyn:["x",["Konzola a baldachýn","Nesou a kryjí sochu."],["Console and canopy","They support and shelter the statue."],["Konsole und Baldachin","Sie tragen und bedecken die Figur."]],erb:["d",["Erb","Štít na zadní stěně výklenku, znamení na něm model nemá."],["Coat of arms","A shield on the back wall of the niche; the model leaves out its charge."],["Wappen","Ein Schild an der Rückwand der Nische, sein Bild fehlt im Modell."]],kridlo:["d",["Boční křídlo","Dvě lomená okna s mříží vyplňují místo mezi skříní a stěnou."],["Side wing","Two pointed windows with lattices fill the space between the case and the wall."],["Seitenflügel","Zwei Spitzbogenfenster mit Gitter füllen den Raum zwischen Gehäuse und Wand."]],podstavec:["d",["Podstavec skříně","Hladký podstavec s římsou."],["Base of the case","A plain base with a cornice."],["Unterbau des Gehäuses","Ein glatter Unterbau mit Gesims."]],sokl:["",["Zvýšený sokl","Tuto část Wachsmann nekreslí. Výkres počítá s nižším výklenkem, model proto stojí o 0,90 m výš."],["Raised plinth","Wachsmann does not draw this part. The drawing assumes a lower niche, so the model stands 0.90 m higher."],["Erhöhter Sockel","Diesen Teil zeichnet Wachsmann nicht. Die Zeichnung rechnet mit einer niedrigeren Nische, daher steht das Modell 0,90 m höher."]],vlys:["d",["Vlys pod obloukem","Zdobí hranu výklenku. Jeho drobné tvary jsou jen naznačené."],["Frieze under the arch","It decorates the edge of the niche. Its small forms are only hinted at."],["Fries unter dem Bogen","Er schmückt die Kante der Nische. Seine kleinen Formen sind nur angedeutet."]],pas:["d",["Římsa na zadní stěně","Vodorovný pás po obou stranách skříně."],["Cornice on the back wall","A horizontal band on both sides of the case."],["Gesims an der Rückwand","Ein waagerechtes Band zu beiden Seiten des Gehäuses."]],stena:["f",["Zadní stěna výklenku","Hladká stěna za skříní."],["Back wall of the niche","The plain wall behind the case."],["Rückwand der Nische","Die glatte Wand hinter dem Gehäuse."]],boky:["f",["Boky a klenba výklenku","Šířka výklenku je 5,78 m, hloubka je odhad."],["Sides and vault of the niche","The niche is 5.78 m wide; its depth is an estimate."],["Seiten und Gewölbe der Nische","Die Nische ist 5,78 m breit, ihre Tiefe ist geschätzt."]],podlaha:["f",["Zídka a podlaha výklenku","Zídka uzavírá výklenek nad dlažbou."],["Low wall and floor of the niche","The low wall closes the niche above the paving."],["Brüstung und Boden der Nische","Die niedrige Mauer schließt die Nische über dem Pflaster ab."]],portal:["f",["Portál výklenku","Pilíře, oblouk a římsa kolem výklenku, tak jak stály v šedesátých letech 19. století."],["Portal of the niche","The piers, arch and cornice around the niche as they stood in the 1860s."],["Portal der Nische","Pfeiler, Bogen und Gesims um die Nische, wie sie in den 1860er Jahren standen."]],stitu:["f",["Štít portálu","Nese hodiny pro město. Ovál, který v něm byl, model nahrazuje ciferníkem."],["Gable of the portal","It carries the clock for the town. In the model the dial replaces the oval that was there."],["Giebel des Portals","Er trägt die Uhr für die Stadt. Das Oval, das dort war, ersetzt im Modell das Zifferblatt."]],vez:["f",["Radniční věž a zvonička","Věž stojí vlevo od výklenku, vížka na bloku za štítem."],["Town hall tower and bell turret","The tower stands to the left of the niche, the turret on the block behind the gable."],["Rathausturm und Glockentürmchen","Der Turm steht links von der Nische, das Türmchen auf dem Block hinter dem Giebel."]],veznihodiny:["f",["Věžní hodiny","Ciferník na radniční věži, k orloji nepatří."],["Tower clock","A dial on the town hall tower; it does not belong to the astronomical clock."],["Turmuhr","Ein Zifferblatt am Rathausturm, es gehört nicht zur Kunstuhr."]],kram:["f",["Krámky","Řada obchodů s terasou před přízemím radnice. Vývěsky a zboží jsou jen kulisa."],["Shops","A row of shops with a terrace in front of the ground floor of the town hall. Signs and goods are only a backdrop."],["Läden","Eine Reihe von Läden mit Terrasse vor dem Erdgeschoss des Rathauses. Schilder und Waren sind nur Kulisse."]],okno:["f",["Okno radnice","Nad krámky jsou dvě řady oken."],["Window of the town hall","Above the shops are two rows of windows."],["Fenster des Rathauses","Über den Läden liegen zwei Fensterreihen."]],strecha:["f",["Střecha radnice","Za štítem portálu je nízká, výš začíná blok s vlastním štítem."],["Roof of the town hall","Behind the gable of the portal it is low; higher up begins a block with a gable of its own."],["Dach des Rathauses","Hinter dem Giebel des Portals ist es niedrig, darüber beginnt ein Block mit eigenem Giebel."]],radnice:["f",["Radnice","Severní průčelí do náměstí."],["Town hall","The north front facing the square."],["Rathaus","Die Nordfront zum Platz."]],namesti:["",["Náměstí","Jen kulisa pod modelem."],["The square","Only a backdrop under the model."],["Der Platz","Nur Kulisse unter dem Modell."]],A:["o",["Hřídel hodinové ručky A","Dvě otáčky za den, odtud se pohání celý astroláb. Co ho točí, se nedochovalo."],["Arbor A of the hour hand","Two turns a day; it drives the whole astrolabe. What turned it is not recorded."],["Welle A des Stundenzeigers","Zwei Umdrehungen am Tag, von hier wird das ganze Astrolabium angetrieben. Was sie dreht, ist nicht überliefert."]],B:["v",["Kolo B, 43 zubů","Předává pohyb kolu se 64 zuby."],["Wheel B, 43 teeth","It passes the motion to the wheel with 64 teeth."],["Rad B, 43 Zähne","Es gibt die Bewegung an das Rad mit 64 Zähnen weiter."]],C:["v",["Kolo C, 64 zubů","Točí hřídelí W, která nese pastorky všech tří velkých kol."],["Wheel C, 64 teeth","It turns the arbor W, which carries the pinions of all three large wheels."],["Rad C, 64 Zähne","Es dreht die Welle W, die die Triebe aller drei großen Räder trägt."]],W:["o",["Hřídel W","Udělá 43 otáček za 32 dní."],["Arbor W","It makes 43 turns in 32 days."],["Welle W","Sie macht 43 Umdrehungen in 32 Tagen."]],Tp:["v",["Pastorek T, 247 zubů","Pohání kolo zvěrokruhu."],["Pinion T, 247 teeth","It drives the wheel of the zodiac."],["Trieb T, 247 Zähne","Er treibt das Rad des Tierkreises."]],Sp:["v",["Pastorek S, 256 zubů","Pohání sluneční kolo."],["Pinion S, 256 teeth","It drives the Sun wheel."],["Trieb S, 256 Zähne","Er treibt das Sonnenrad."]],Mp:["v",["Pastorek M, 148 zubů","Pohání měsíční kolo a sám se točí přes předlohu."],["Pinion M, 148 teeth","It drives the Moon wheel and is itself driven through the intermediate gearing."],["Trieb M, 148 Zähne","Er treibt das Mondrad und wird selbst über das Vorgelege gedreht."]],D:["v",["Předloha 17 : 10 a 16 : 11","Čtyři malá kola D, E, F a G upravují rychlost Měsíce."],["Intermediate gearing 17 : 10 and 16 : 11","The four small wheels D, E, F and G adjust the speed of the Moon."],["Vorgelege 17 : 10 und 16 : 11","Die vier kleinen Räder D, E, F und G stellen die Geschwindigkeit des Mondes ein."]],Tk:["v",["Kolo zvěrokruhu, 331 zubů","Jedna otáčka za hvězdný den."],["Zodiac wheel, 331 teeth","One turn in a sidereal day."],["Tierkreisrad, 331 Zähne","Eine Umdrehung in einem Sterntag."]],Sk:["v",["Sluneční kolo, 344 zubů","Jedna otáčka za den."],["Sun wheel, 344 teeth","One turn a day."],["Sonnenrad, 344 Zähne","Eine Umdrehung am Tag."]],Mk:["v",["Měsíční kolo, 509 zubů","Průměr má 1,35 m. V Praze mělo 379 zubů."],["Moon wheel, 509 teeth","It is 1.35 m across. In Prague it had 379 teeth."],["Mondrad, 509 Zähne","Es misst 1,35 m im Durchmesser. In Prag hatte es 379 Zähne."]],trubky:["o",["Trubky k ručkám","Do sebe zasunuté trubky a hřídel vedou k ciferníku: uvnitř zvěrokruh, pak Slunce, vně Měsíc."],["Tubes to the hands","Nested tubes and an arbor lead to the dial: the zodiac inside, then the Sun, the Moon outermost."],["Rohre zu den Zeigern","Ineinandersteckende Rohre und eine Welle führen zum Zifferblatt: innen der Tierkreis, dann die Sonne, außen der Mond."]],ram:["o",["Rám soukolí","Dvě desky se sloupky na podstavci. Jejich vzdálenost je ze Schmidtova náčrtu."],["Frame of the gearing","Two plates with pillars on a base. The distance between them comes from Schmidt’s sketch."],["Rahmen des Räderwerks","Zwei Platinen mit Pfeilern auf einem Sockel. Ihr Abstand stammt aus Schmidts Skizze."]],ramA:["j",["Rám stroje","Dvě litinové desky spojené sloupky."],["Frame of the movement","Two cast-iron plates joined by pillars."],["Rahmen des Werks","Zwei gusseiserne Platinen, durch Pfeiler verbunden."]],nosnik:["j",["Kamenný nosník","Dva nosníky zazděné ve stěně nesou celý stroj."],["Stone corbel","Two corbels built into the wall carry the whole movement."],["Steinerner Träger","Zwei in die Mauer eingelassene Träger tragen das ganze Werk."]],zaves:["j",["Kloben pro závěs kyvadla","Je na zadní desce rámu."],["Cock for the pendulum suspension","It is on the rear plate of the frame."],["Kloben für die Pendelaufhängung","Er sitzt an der hinteren Platine."]],kyvadlo:["o",["Kyvadlo","Sekundová délka je zvolená, Holub ji neuvádí. Protože krok neznáme, kyvadlo stojí."],["Pendulum","The seconds length is chosen; Holub does not state it. As the escapement is unknown, the pendulum stands still."],["Pendel","Die Sekundenlänge ist gewählt, Holub nennt sie nicht. Weil die Hemmung unbekannt ist, steht das Pendel still."]],valec:["j",["Válec na šňůru","Tři stejné válce mají šroubový chod, do kterého se ukládá drátěná šňůra."],["Cord barrel","The three equal barrels have a screw groove in which the wire cord lies."],["Schnurwalze","Die drei gleichen Walzen haben einen Schraubengang, in den sich die Drahtschnur legt."]],zavazi:["j",["Závaží na kladce","Každé soukolí má vlastní litinové závaží. V modelu visí stále stejně vysoko."],["Weight on a pulley","Each train has its own cast-iron weight. In the model it always hangs at the same height."],["Gewicht an der Rolle","Jedes Werk hat ein eigenes gusseisernes Gewicht. Im Modell hängt es immer gleich hoch."]],Ja:["z",["Hlavní kolo, 120 zubů","Sedí na válci, který točí závaží."],["Great wheel, 120 teeth","It sits on the barrel turned by the weight."],["Bodenrad, 120 Zähne","Es sitzt auf der Walze, die das Gewicht dreht."]],Jb:["z",["Střední kolo, 120 zubů","S pastorkem o deseti zubech se točí dvanáctkrát rychleji než hlavní kolo."],["Centre wheel, 120 teeth","With its pinion of ten it turns twelve times as fast as the great wheel."],["Mittelrad, 120 Zähne","Mit seinem Trieb von zehn Zähnen dreht es sich zwölfmal so schnell wie das Bodenrad."]],Jc:["z",["Krokové kolo, 20 zubů","Udělá 144 otáček za jednu otáčku hlavního kola. V modelu se točí plynule."],["Escape wheel, 20 teeth","It makes 144 turns for one turn of the great wheel. In the model it turns smoothly."],["Steigrad, 20 Zähne","Es macht 144 Umdrehungen auf eine des Bodenrads. Im Modell dreht es sich gleichmäßig."]],Jv:["j",["Větrník jicího soukolí","Je na hřídeli krokového kola. Nejspíš brzdil soukolí při zvedání malého závaží kroku."],["Fly of the going train","It is on the arbor of the escape wheel. It probably slowed the train while the small weight of the escapement was being lifted."],["Windfang des Gehwerks","Er sitzt auf der Welle des Steigrads. Wahrscheinlich bremste er das Werk, während das kleine Gewicht der Hemmung gehoben wurde."]],kotva:["q",["Kotva","Holub ji jen jmenuje. Protože tvar kroku neznáme, stojí."],["Anchor","Holub only names it. As we do not know the shape of the escapement, it stands still."],["Anker","Holub nennt ihn nur. Weil wir die Form der Hemmung nicht kennen, steht er still."]],remontoar:["q",["Remontoár","Malé závaží, které mělo pohánět krok a které soukolí pravidelně zvedalo. Holub jmenuje závaží, páka je doplněná."],["Remontoire","A small weight that was to drive the escapement and was regularly lifted by the train. Holub names the weight; the lever is added."],["Remontoir","Ein kleines Gewicht, das die Hemmung antreiben sollte und vom Werk regelmäßig gehoben wurde. Holub nennt das Gewicht, der Hebel ist ergänzt."]],f:["z",["Stavěcí kotouč, 120 zářezů","Sloužil k nastavení ruček a jeho osm kolíků vypouštělo bití. Jak se točil, popis neříká, proto stojí."],["Setting disc, 120 notches","It served to set the hands, and its eight pins released the striking. The description does not say how it was turned, so it stands still."],["Zeigerstellscheibe, 120 Kerben","Sie diente zum Stellen der Zeiger, ihre acht Stifte lösten das Schlagwerk aus. Wie sie gedreht wurde, sagt die Beschreibung nicht, daher steht sie still."]],tyc:["j",["Svislá tyč k ručkám","Měla přenášet pohyb k ciferníku, nejspíš do štítu."],["Vertical rod to the hands","It was to carry the motion to the dial, probably in the gable."],["Senkrechte Stange zu den Zeigern","Sie sollte die Bewegung zum Zifferblatt übertragen, wahrscheinlich in den Giebel."]],ctvrti:["z",["Čtvrťové bití","Dvacet kolíků na hlavním kole zvedá kladiva. V modelu stojí."],["Quarter striking","Twenty pins on the great wheel lift the hammers. In the model it stands still."],["Viertelschlagwerk","Zwanzig Stifte am Bodenrad heben die Hämmer. Im Modell steht es still."]],hodinybici:["z",["Hodinové bití","Dvanáct kolíků na hlavním kole zvedá kladivo. V modelu stojí."],["Hour striking","Twelve pins on the great wheel lift the hammer. In the model it stands still."],["Stundenschlagwerk","Zwölf Stifte am Bodenrad heben den Hammer. Im Modell steht es still."]],pocitadlo:["z",["Počítací kolo, 78 zubů","Jeho zářezy určují počet úderů: od jedné do dvanácti je jich dohromady 78."],["Count wheel, 78 teeth","Its notches determine the number of strokes: from one to twelve they add up to 78."],["Schlossrad, 78 Zähne","Seine Einschnitte bestimmen die Zahl der Schläge: Von eins bis zwölf sind es zusammen 78."]],kladivo:["q",["Zdvih kladiva","Páka na hřídeli táhne drátem za kladivo u zvonu."],["Hammer lift","A lever on the arbor pulls the hammer at the bell by a wire."],["Hammerzug","Ein Hebel auf der Welle zieht mit einem Draht am Hammer der Glocke."]],paky:["q",["Páky a kotouče bití","Vypouštějí a zastavují bicí soukolí."],["Levers and discs of the striking","They release and stop the striking trains."],["Hebel und Scheiben des Schlagwerks","Sie lösen das Schlagwerk aus und halten es an."]]}};var{base:s_,version:r_}=window.MODEL,Me=(e)=>document.querySelector(e),Zt=(e)=>[...document.querySelectorAll(e)],qo=(e,t,n)=>Math.min(n,Math.max(t,e)),Ee={1866:zh,1955:bs}[document.documentElement.dataset.model],Vh={cs:0,en:1,de:2},Xo={cs:"cs-CZ",en:"en-GB",de:"de-DE"},a_=Math.min(screen.width,screen.height)<700,zt="cs",Zo=(e)=>zt==="cs"?e.replace(/(^|[\s(„])([kosuvzaiKOSUVZAI]) /g,"$1$2 "):e,Nt=(e)=>Zo(e[Vh[zt]]),Dn=(e,...t)=>Nt(Ee.TX&&Ee.TX[e]||yh[e]).replace(/\{(\d)\}/g,(n,i)=>t[i]),Fh=(e,t=1)=>e.toFixed(t).replace(".",zt==="en"?".":","),xn=new Do({antialias:!0,alpha:!0});xn.setPixelRatio(Math.min(devicePixelRatio,a_?1.75:2));xn.toneMapping=ln;Me("#scena").prepend(xn.domElement);var ws=new dr,mt=new kt(Ee.fov||22,1,0.1,200),dt=new No(mt,xn.domElement);dt.enableDamping=!0;dt.dampingFactor=0.12;dt.minDistance=0.3;dt.maxPolarAngle=2.7;var o_=new ys(xn);ws.add(new vr(16777215,Math.PI));var Yo=Ee.time.low,Ts=Ee.time.high,Ct=Ee.time.start?Ee.time.start():Ee.time.own,ui=!matchMedia("(prefers-reduced-motion: reduce)").matches,jo=1,Xh=0,Rt=!0,Es=!1,tn={},Vn=Object.keys(Ee.stops),un=Vn[0],jn=Ee.stops[un].scene||Ee.id,l_=(e)=>(Ee.keys.find(([n])=>n.test(e))||[])[1]||e,qn=_h({ren:xn,cam:mt,orb:dt,roots:[],tip:Me("#nazev"),wide:(e)=>Ee.wide.has(e),redraw:()=>Rt=!0,text:(e)=>{let t=Ee.help[e];return t&&[...t[1+Vh[zt]],t[0]&&Nt(Ee.sure[t[0]])].filter(Boolean).map(Zo)}});Zt(".ikona, #predchozi, #dalsi, #jazyk button, #pozor button").forEach(qn.button);var Oh=new rt;function Ko(){let e=tn[jn];if(!e)return;let{turn:t={},hide:n}=Ee.pose(Ct,jn,Xh);for(let i in e.turn){let s=e.turn[i],{at:r,axis:o}=s.userData,a=Ut(t[i]||0,360),l=!n?.(i);if(s.visible!==l)s.visible=l,Rt=!0;if(s.userData.w===a)continue;s.userData.w=a,s.matrix.makeTranslation(r).multiply(Oh.makeRotationAxis(o,a*Oo)).multiply(Oh.makeTranslation(-r.x,-r.y,-r.z)),s.matrixWorldNeedsUpdate=!0,Rt=!0}}var Vo=0;async function jh(e){jn=e;let t=++Vo,n=Me("#nacitam");qn.hide();for(let i in tn)tn[i].root.visible=!1;if(Rt=!0,!tn[e]){n.hidden=!1,n.textContent=Dn("loading");let i;try{i=await Eh(`${s_}${e}.bin?v=${r_[e]}`,l_)}catch(s){if(console.error(s),t===Vo)n.textContent=Dn("failed");return}i.root.visible=!1,ws.add(i.root),i.light=o_.fromEquirectangular(i.mirror).texture,i.mirror.dispose(),i.colours(Es),tn[e]=i}if(t!==Vo)return;n.hidden=!0,ws.environment=tn[e].light,tn[e].root.visible=!0,qn.roots([tn[e].root]),Ko(),Rt=!0}var Bt=null,Jo=!0,qh=(e)=>e.width<800?0:Math.min(Me("#nahore").getBoundingClientRect().right-e.left,0.45*e.width);function Zh(e,t){let n=Ee.stops[e],[i,[s,r],o]=n.view,a=Me("#scena").getBoundingClientRect(),l=Math.tan(mt.fov/2*Oo),c=(a.width-qh(a))/a.height,h=new U(...i),u=new U(...o).normalize(),d=a.width<800?0.2:0,m=Math.max(r/(1-d),s/c)/(2*l)*1.05,y=Ee.side?.[n.scene||Ee.id]||{};h.y+=m*l*d;let v=h.clone().addScaledVector(u,m);dt.minAzimuthAngle=-(y.turn||1/0),dt.maxAzimuthAngle=y.turn||1/0,dt.maxDistance=y.far||40;let f=t||matchMedia("(prefers-reduced-motion: reduce)").matches;if(Bt=f?null:{a:mt.position.clone(),b:v,ta:dt.target.clone(),tb:h,u:0},f)mt.position.copy(v),dt.target.copy(h),dt.update();Rt=!0}var Yh=!1;function $o(){let e=Ee.stops[un],t=Vn.indexOf(un),n=Me("#zast-akce"),i=Me("#zastavky"),s=Me(`#zastavky [data-view=${un}]`),r=Me("#pozor");if(Me("#zast-poradi").textContent=Dn("nth",t+1,Vn.length),Me("#zast-nazev").textContent=Nt(e.h),Me("#zast-text").textContent=Nt(e.t),n.hidden=!e.act,e.act)n.textContent=Dn(e.act);r.hidden=Yh===(e.notice||Ee.notice),r.querySelector("p").textContent=Nt(e.notice||Ee.notice);for(let o of Zt("#zastavky button"))o.setAttribute("aria-pressed",o.dataset.view===un),o.textContent=Nt(Ee.stops[o.dataset.view].b);Me("#predchozi").disabled=!t,Me("#dalsi").disabled=t===Vn.length-1,i.scrollTo({left:s.offsetLeft-(i.clientWidth-s.offsetWidth)/2})}function Qo(e,t){qn.hide(),un=e;let n=Ee.stops[e].scene||Ee.id,i=n!==jn;if(i)jh(n);$o(),Zh(e,t||i),Nr(!0)}var Ur=(e)=>Qo(Vn[qo(Vn.indexOf(un)+e,0,Vn.length-1)]);for(let e of Vn){let t=document.createElement("button");t.dataset.view=e,t.onclick=()=>Qo(e),Me("#zastavky").append(t)}Me("#predchozi").onclick=()=>Ur(-1);Me("#dalsi").onclick=()=>Ur(1);Me("#pozor button").onclick=()=>{Yh=Ee.stops[un].notice||Ee.notice,$o()};var hn=(e)=>{ui=e,Me("#hrat").textContent=Dn(ui?"pause":"start")},kn=(e)=>{jo=e;for(let t of Zt("[data-speed]"))t.setAttribute("aria-pressed",+t.dataset.speed===e)};for(let e of Ee.speeds){let t=document.createElement("button");t.dataset.speed=e,t.onclick=()=>{kn(e),hn(!0)},Me("#rychlost").append(t)}var Xn=(e)=>{Ct=qo(e,Yo,Ts),Ko(),Nr(!0)},Kh={aNow:()=>{Xn(Ee.time.now()),kn(1),hn(!0)},aHour:()=>{kn(60),hn(!0)},aDay:()=>{kn(1440),hn(!0)},aMoon:()=>{kn(86400),hn(!0)},aMonth:()=>Xn(Ct+30),...Ee.acts?.({go:Xn,speeds:kn,play:hn,get D(){return Ct}})};Me("#zast-akce").onclick=()=>Kh[Ee.stops[un].act]?.();Me("#hrat").onclick=()=>hn(!ui);Me("#dnes").onclick=Kh.aNow;Me("#puvodni").onclick=()=>{Xn(Ee.time.own),kn(1)};Zt("[data-add]").forEach((e)=>e.onclick=()=>Xn(Ct+ +e.dataset.add));Me("#kdy").hidden=!!Ee.time.plain;Me("#datum").min=Cr(Yo).toISOString().slice(0,10);Me("#datum").max=Cr(Ts-1).toISOString().slice(0,10);Me("#datum").oninput=(e)=>{let[t,n,i]=e.target.value.split("-").map(Number),s=n&&i?en(t,n,i):NaN;if(s>=Math.floor(Yo)&&s<Ts)Xn(s+Ut(Ct,1))};Me("#hodiny").oninput=(e)=>{let[t,n]=e.target.value.split(":").map(Number);if(n>=0)Xn(Math.floor(Ct)+(t*60+n)/1440)};var Bh=0;function Nr(e){let t=performance.now();if(!e&&t-Bh<120)return;Bh=t;let n=Cr(Ct),i=Math.floor(Ut(Ct,1)*86400+0.001),s=(h)=>String(h).padStart(2,"0"),r=(h,u)=>{if(h.textContent!==u)h.textContent=u},o=(h)=>n.toLocaleDateString(Xo[zt],{...h,timeZone:"UTC"}),a=`${Math.floor(i/3600)}:${s(Math.floor(i/60)%60)}`;if(Ee.time.plain)r(Me("#cas"),Ee.time.plain(Ct,{nr:Fh,say:Nt}));else{if(r(Me("#h-datum"),o({weekday:"long",day:"numeric",month:"long",year:"numeric"})),r(Me("#cas"),`${a}:${s(i%60)}`),document.activeElement!==Me("#datum"))Me("#datum").value=n.toISOString().slice(0,10);if(document.activeElement!==Me("#hodiny"))Me("#hodiny").value=`${s(Math.floor(i/3600))}:${s(Math.floor(i/60)%60)}`}let l=Ee.shows(Ct,{say:Nt,nr:Fh,hm:a,day:o,scene:jn}),c=Me("#udaje");if(c.children.length!==2*l.length)c.replaceChildren(...l.flatMap(()=>[document.createElement("dt"),document.createElement("dd")]));l.forEach(([h,u],d)=>{r(c.children[2*d],Zo(h)),r(c.children[2*d+1],u)}),r(Me("#stav"),Nt(Ee.caption?.(Ct)||Ee.stops[un].status||Ee.status))}function zr(){document.documentElement.lang=zt,document.title=Nt(Ee.name)+" – "+Dn("over"),Me("#jmeno").textContent=Nt(Ee.name);for(let e of Zt("[data-t]"))e.textContent=Dn(e.dataset.t);for(let e of Zt("[data-l]"))e.setAttribute("aria-label",Dn(e.dataset.l));for(let e of Zt("[data-speed]"))e.textContent=+e.dataset.speed===86400?Dn("perday"):e.dataset.speed+"×";for(let[e,t]of[["zverejneni",Ee.about],["hyba",Ee.moves],["stoji",Ee.stands],["autor",Ee.credits],["puvodni",Ee.time.ownName],["vysvetleni",Ee.time.explain]])if(t)Me("#"+e).textContent=Nt(t);if(Ee.colours)Me("#podle").hidden=!1,Me("#barvy-nadpis").textContent=Nt(Ee.colours.h),Zt("#barvy button").forEach((e,t)=>{e.textContent=Nt(Ee.colours.b[t]),e.setAttribute("aria-pressed",!!t===Es)}),Me("#legenda").hidden=!Es,Me("#legenda").replaceChildren(...Ee.colours.list.map(([e,t])=>{let n=document.createElement("li"),i=document.createElement("i");return i.style.background=e,n.append(i,Nt(t)),n}));Me("#zpet").href="../"+(zt==="cs"?"":zt+"/")+"#v"+Ee.id;for(let e of Zt("#jazyk button"))e.setAttribute("aria-pressed",e.lang===zt);hn(ui),$o(),Nr(!0)}Zt("#barvy button").forEach((e,t)=>e.onclick=()=>{Es=!!t;for(let n in tn)tn[n].colours(Es);Rt=!0,zr()});var ji=Me("#panel-btn"),Hh=Zt("[data-tab]"),Jh=matchMedia("(max-width: 800px)"),$h=()=>{if(Jh.matches)Me("#prohlidka").prepend(Me("#pozor"));else Me("#nahore").append(Me("#pozor"))};$h();Jh.addEventListener("change",$h);ji.onclick=()=>{let e=document.body.classList.toggle("bez-panelu");ji.setAttribute("aria-expanded",!e)};Me("#lab-zavrit").onclick=()=>{ji.click(),ji.focus()};Hh.forEach((e)=>e.onclick=()=>{for(let t of Hh)t.setAttribute("aria-selected",t===e);for(let t of Zt("[data-panel]"))t.hidden=t.dataset.panel!==e.dataset.tab});Me("#vzhled").onclick=()=>{let e=document.documentElement.dataset.vzhled==="tmavy"?"svetly":"tmavy";document.documentElement.dataset.vzhled=e;try{localStorage.vzhled=e}catch{}};Me("#cela").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();Me("#napoveda-btn").onclick=()=>Me("#napoveda").showModal();addEventListener("keydown",(e)=>{if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)||Me("#napoveda").open)return;let t=e.key.toLowerCase();if(e.code==="Space"&&document.activeElement.tagName!=="BUTTON")hn(!ui);else if(e.key==="ArrowRight")Ur(1);else if(e.key==="ArrowLeft")Ur(-1);else if(t==="o")ji.click();else if(t==="f")Me("#cela").click();else return;e.preventDefault()});var Qh=()=>{let e=location.hash.slice(1);try{if(!Xo[e])e=localStorage.jazyk}catch{}return Xo[e]?e:"cs"};Zt("#jazyk button").forEach((e)=>e.onclick=()=>{qn.hide(),zt=e.lang,zr(),history.replaceState(null,"",zt==="cs"?location.pathname+location.search:"#"+zt);try{localStorage.jazyk=zt}catch{}});addEventListener("hashchange",()=>{qn.hide(),zt=Qh(),zr()});function eu(){let e=Me("#scena").getBoundingClientRect();if(!e.width||!e.height)return;xn.setSize(e.width,e.height),mt.aspect=e.width/e.height;let t=qh(e);if(t)mt.setViewOffset(e.width,e.height,-t/2,0,e.width,e.height);else mt.clearViewOffset();if(mt.updateProjectionMatrix(),Jo)Zh(un,!0);Rt=!0}if(innerWidth<1100)ji.click();zt=Qh();kn(1);zr();new ResizeObserver(eu).observe(Me("#scena"));eu();dt.addEventListener("start",()=>{Jo=!1,Bt=null});jh(jn);var Gh=performance.now(),Lr=new In,Wh=new U;xn.setAnimationLoop((e)=>{let t=Math.min(1,(e-Gh)/1000),n=Ee.side?.[jn]||{};if(Gh=e,ui){if(Ct+=t*jo/86400,Xh+=t*(jo>1?6:1),Ct>Ts)Ct=Ts,hn(!1);Ko()}if(Bt){Jo=!1,qn.hide(),Bt.u=Math.min(1,Bt.u+t/0.7);let i=Bt.u*Bt.u*(3-2*Bt.u);if(mt.position.lerpVectors(Bt.a,Bt.b,i),dt.target.lerpVectors(Bt.ta,Bt.tb,i),Bt.u===1)Bt=null;Rt=!0}else if(n.box){if(Lr.min.set(...n.box[0]),Lr.max.set(...n.box[1]),!Lr.containsPoint(dt.target))Wh.copy(dt.target),Lr.clampPoint(dt.target,dt.target),mt.position.add(dt.target).sub(Wh),Rt=!0}if(dt.update())Rt=!0;if(n.ground!==void 0&&mt.position.y<n.ground)mt.position.y=n.ground,Rt=!0;{let i=qo(mt.position.distanceTo(dt.target)*0.05,0.03,1);if(Math.abs(i-mt.near)>0.1*mt.near)mt.near=i,mt.updateProjectionMatrix(),Rt=!0}if(Rt&&tn[jn])xn.render(ws,mt),Rt=!1;if(ui)Nr()});window.__model={C:Ee,help:qn,M:tn,ren:xn,cam:mt,orb:dt,sc:ws,view:Qo,go:Xn,play:hn,speeds:kn,get D(){return Ct},draw:()=>{Rt=!0}};
