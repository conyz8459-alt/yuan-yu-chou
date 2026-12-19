/*! The MIT License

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
(()=>{var Pi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Di={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},gu=0,Jl=1,_u=2;var Zl=1,ea=2,Yn=3,Pn=0,Gt=1,ot=2,di=0,ri=1,fi=2,Ql=3,ec=4,xu=5,Ei=100,vu=101,yu=102,Mu=103,bu=104,Su=200,Tu=201,Au=202,Eu=203,No=204,Bo=205,wu=206,Ru=207,Cu=208,Pu=209,Du=210,Lu=211,Iu=212,Fu=213,Nu=214,ta=0,na=1,ia=2,Xi=3,sa=4,ra=5,oa=6,aa=7,tc=0,Bu=1,Ou=2,pi=0,zu=1,ku=2,Hu=3,Vu=4,Gu=5,Xu=6,la=7,zl="attached",Wu="detached",nc=300,Qi=301,es=302,ca=303,ha=304,Wr=306,wi=1e3,Bn=1001,Rs=1002,Ht=1003,ua=1004;var ts=1005;var en=1006,Ys=1007;var Ln=1008;var fn=1009,ic=1010,sc=1011,$s=1012,da=1013,$n=1014,vn=1015,In=1016,fa=1017,pa=1018,js=1020,rc=35902,oc=35899,ac=1021,lc=1022,pn=1023,Cs=1026,Ks=1027,Ua=1028,ma=1029,cc=1030,ga=1031;var _a=1033,qr=33776,Yr=33777,$r=33778,jr=33779,xa=35840,va=35841,ya=35842,Ma=35843,ba=36196,Sa=37492,Ta=37496,Aa=37808,Ea=37809,wa=37810,Ra=37811,Ca=37812,Pa=37813,Da=37814,La=37815,Ia=37816,Fa=37817,Na=37818,Ba=37819,Oa=37820,za=37821,ka=36492,Ha=36494,Va=36495,Ga=36283,Xa=36284,Wa=36285,qa=36286;var Wi=2300,qi=2301,Fo=2302,kl=2400,Hl=2401,Vl=2402,qu=2500;var hc=0,Kr=1,Js=2,Yu=3200,$u=3201;var uc=0,ju=1,Ui="",Mt="srgb",Vt="srgb-linear",yr="linear",ct="srgb";var Gi=7680;var Gl=519,Ku=512,Ju=513,Zu=514,dc=515,Qu=516,ed=517,td=518,nd=519,Oo=35044,fc=35048;var pc="300 es",Rn=2e3,Mr=2001;var zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lh=1234567,xr=Math.PI/180,Yi=180/Math.PI;function Cn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[s&255]+Xt[s>>8&255]+Xt[s>>16&255]+Xt[s>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function $e(s,e,t){return Math.max(e,Math.min(t,s))}function Uc(s,e){return(s%e+e)%e}function Af(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Ef(s,e,t){return s!==e?(t-s)/(e-s):0}function vr(s,e,t){return(1-t)*s+t*e}function wf(s,e,t,n){return vr(s,e,1-Math.exp(-t*n))}function Rf(s,e=1){return e-Math.abs(Uc(s,e*2)-e)}function Cf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Pf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Df(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Lf(s,e){return s+Math.random()*(e-s)}function If(s){return s*(.5-Math.random())}function Ff(s){s!==void 0&&(Lh=s);let e=Lh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Nf(s){return s*xr}function Bf(s){return s*Yi}function Of(s){return(s&s-1)===0&&s!==0}function zf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function kf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Hf(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*m,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*m,a*c);break;case"ZYZ":s.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function wn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function lt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var je={DEG2RAD:xr,RAD2DEG:Yi,generateUUID:Cn,clamp:$e,euclideanModulo:Uc,mapLinear:Af,inverseLerp:Ef,lerp:vr,damp:wf,pingpong:Rf,smoothstep:Cf,smootherstep:Pf,randInt:Df,randFloat:Lf,randFloatSpread:If,seededRandom:Ff,degToRad:Nf,radToDeg:Bf,isPowerOfTwo:Of,ceilPowerOfTwo:zf,floorPowerOfTwo:kf,setQuaternionFromProperEuler:Hf,normalize:lt,denormalize:wn},Fe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==m){let U=1-a,p=l*d+c*f+h*m+u*_,M=p>=0?1:-1,g=1-p*p;if(g>Number.EPSILON){let S=Math.sqrt(g),E=Math.atan2(S,p*M);U=Math.sin(U*E)/S,a=Math.sin(a*E)/S}let v=a*M;if(l=l*U+d*v,c=c*U+f*v,h=h*U+m*v,u=u*U+_*v,U===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-a*f,e[t+2]=c*m+h*f+a*d-l*u,e[t+3]=h*m-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ih.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ih.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cl.copy(this).projectOnVector(e),this.sub(cl)}reflect(e){return this.sub(cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cl=new L,Ih=new gt,We=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=i[0],U=i[3],p=i[6],M=i[1],g=i[4],v=i[7],S=i[2],E=i[5],w=i[8];return r[0]=o*_+a*M+l*S,r[3]=o*U+a*g+l*E,r[6]=o*p+a*v+l*w,r[1]=c*_+h*M+u*S,r[4]=c*U+h*g+u*E,r[7]=c*p+h*v+u*w,r[2]=d*_+f*M+m*S,r[5]=d*U+f*g+m*E,r[8]=d*p+f*v+m*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=t*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(a*n-i*o)*_,e[3]=d*_,e[4]=(h*t-i*l)*_,e[5]=(i*r-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(hl.makeScale(e,t)),this}rotate(e){return this.premultiply(hl.makeRotation(-e)),this}translate(e,t){return this.premultiply(hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hl=new We;function mc(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ps(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function id(){let s=Ps("canvas");return s.style.display="block",s}var Fh={};function Ds(s){s in Fh||(Fh[s]=!0,console.warn(s))}function sd(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Nh=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bh=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vf(){let s={enabled:!0,workingColorSpace:Vt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ct&&(i.r=si(i.r),i.g=si(i.g),i.b=si(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ct&&(i.r=ws(i.r),i.g=ws(i.g),i.b=ws(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ui?yr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ds("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ds("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Vt]:{primaries:e,whitePoint:n,transfer:yr,toXYZ:Nh,fromXYZ:Bh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:Nh,fromXYZ:Bh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}}),s}var tt=Vf();function si(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ws(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ps,zo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ps===void 0&&(ps=Ps("canvas")),ps.width=e.width,ps.height=e.height;let i=ps.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ps}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Ps("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=si(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(si(t[n]/255)*255):t[n]=si(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gf=0,Ls=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=Cn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ul(i[o].image)):r.push(ul(i[o]))}else r=ul(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function ul(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?zo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xf=0,dl=new L,Pt=class s extends zn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Bn,i=Bn,r=en,o=Ln,a=pn,l=fn,c=s.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Cn(),this.name="",this.source=new Ls(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(dl).x}get height(){return this.source.getSize(dl).y}get depth(){return this.source.getSize(dl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wi:e.x=e.x-Math.floor(e.x);break;case Bn:e.x=e.x<0?0:1;break;case Rs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wi:e.y=e.y-Math.floor(e.y);break;case Bn:e.y=e.y<0?0:1;break;case Rs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=nc;Pt.DEFAULT_ANISOTROPY=1;var Ze=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],U=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-U)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+U)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(c+1)/2,v=(f+1)/2,S=(p+1)/2,E=(h+d)/4,w=(u+_)/4,C=(m+U)/4;return g>v&&g>S?g<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(g),i=E/n,r=w/n):v>S?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=E/i,r=C/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=w/r,i=C/r),this.set(n,i,r,t),this}let M=Math.sqrt((U-m)*(U-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(U-m)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ko=class extends zn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Pt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ls(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends ko{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},br=class extends Pt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ho=class extends Pt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Tn):Tn.fromBufferAttribute(r,o),Tn.applyMatrix4(e.matrixWorld),this.expandByPoint(Tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),co.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),co.copy(n.boundingBox)),co.applyMatrix4(e.matrixWorld),this.union(co)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Tn),Tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ur),ho.subVectors(this.max,ur),Us.subVectors(e.a,ur),ms.subVectors(e.b,ur),gs.subVectors(e.c,ur),vi.subVectors(ms,Us),yi.subVectors(gs,ms),zi.subVectors(Us,gs);let t=[0,-vi.z,vi.y,0,-yi.z,yi.y,0,-zi.z,zi.y,vi.z,0,-vi.x,yi.z,0,-yi.x,zi.z,0,-zi.x,-vi.y,vi.x,0,-yi.y,yi.x,0,-zi.y,zi.x,0];return!fl(t,Us,ms,gs,ho)||(t=[1,0,0,0,1,0,0,0,1],!fl(t,Us,ms,gs,ho))?!1:(uo.crossVectors(vi,yi),t=[uo.x,uo.y,uo.z],fl(t,Us,ms,gs,ho))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zn=[new L,new L,new L,new L,new L,new L,new L,new L],Tn=new L,co=new dn,Us=new L,ms=new L,gs=new L,vi=new L,yi=new L,zi=new L,ur=new L,ho=new L,uo=new L,ki=new L;function fl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ki.fromArray(s,r);let a=i.x*Math.abs(ki.x)+i.y*Math.abs(ki.y)+i.z*Math.abs(ki.z),l=e.dot(ki),c=t.dot(ki),h=n.dot(ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Wf=new dn,dr=new L,pl=new L,qt=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Wf.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dr.subVectors(e,this.center);let t=dr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(dr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dr.copy(e.center).add(pl)),this.expandByPoint(dr.copy(e.center).sub(pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Qn=new L,Ul=new L,fo=new L,Mi=new L,ml=new L,po=new L,gl=new L,kn=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qn.copy(this.origin).addScaledVector(this.direction,t),Qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ul.copy(e).add(t).multiplyScalar(.5),fo.copy(t).sub(e).normalize(),Mi.copy(this.origin).sub(Ul);let r=e.distanceTo(t)*.5,o=-this.direction.dot(fo),a=Mi.dot(this.direction),l=-Mi.dot(fo),c=Mi.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ul).addScaledVector(fo,d),f}intersectSphere(e,t){Qn.subVectors(e.center,this.origin);let n=Qn.dot(this.direction),i=Qn.dot(Qn)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Qn)!==null}intersectTriangle(e,t,n,i,r){ml.subVectors(t,e),po.subVectors(n,e),gl.crossVectors(ml,po);let o=this.direction.dot(gl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mi.subVectors(this.origin,e);let l=a*this.direction.dot(po.crossVectors(Mi,po));if(l<0)return null;let c=a*this.direction.dot(ml.cross(Mi));if(c<0||l+c>o)return null;let h=-a*Mi.dot(gl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class s{constructor(e,t,n,i,r,o,a,l,c,h,u,d,f,m,_,U){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,d,f,m,_,U)}set(e,t,n,i,r,o,a,l,c,h,u,d,f,m,_,U){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=U,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/_s.setFromMatrixColumn(e,0).length(),r=1/_s.setFromMatrixColumn(e,1).length(),o=1/_s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,_=c*u;t[0]=d+_*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,_=a*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,f=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qf,e,Yf)}lookAt(e,t,n){let i=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),bi.crossVectors(n,hn),bi.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),bi.crossVectors(n,hn)),bi.normalize(),Uo.crossVectors(hn,bi),i[0]=bi.x,i[4]=Uo.x,i[8]=hn.x,i[1]=bi.y,i[5]=Uo.y,i[9]=hn.y,i[2]=bi.z,i[6]=Uo.z,i[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],U=n[10],p=n[14],M=n[3],g=n[7],v=n[11],S=n[15],E=i[0],w=i[4],C=i[8],b=i[12],y=i[1],P=i[5],F=i[9],O=i[13],G=i[2],z=i[6],V=i[10],J=i[14],H=i[3],ee=i[7],se=i[11],ae=i[15];return r[0]=o*E+a*y+l*G+c*H,r[4]=o*w+a*P+l*z+c*ee,r[8]=o*C+a*F+l*V+c*se,r[12]=o*b+a*O+l*J+c*ae,r[1]=h*E+u*y+d*G+f*H,r[5]=h*w+u*P+d*z+f*ee,r[9]=h*C+u*F+d*V+f*se,r[13]=h*b+u*O+d*J+f*ae,r[2]=m*E+_*y+U*G+p*H,r[6]=m*w+_*P+U*z+p*ee,r[10]=m*C+_*F+U*V+p*se,r[14]=m*b+_*O+U*J+p*ae,r[3]=M*E+g*y+v*G+S*H,r[7]=M*w+g*P+v*z+S*ee,r[11]=M*C+g*F+v*V+S*se,r[15]=M*b+g*O+v*J+S*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],_=e[7],U=e[11],p=e[15];return m*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+_*(+t*l*f-t*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+U*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-i*a*h-t*l*u+t*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],_=e[13],U=e[14],p=e[15],M=u*U*c-_*d*c+_*l*f-a*U*f-u*l*p+a*d*p,g=m*d*c-h*U*c-m*l*f+o*U*f+h*l*p-o*d*p,v=h*_*c-m*u*c+m*a*f-o*_*f-h*a*p+o*u*p,S=m*u*l-h*_*l-m*a*d+o*_*d+h*a*U-o*u*U,E=t*M+n*g+i*v+r*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/E;return e[0]=M*w,e[1]=(_*d*r-u*U*r-_*i*f+n*U*f+u*i*p-n*d*p)*w,e[2]=(a*U*r-_*l*r+_*i*c-n*U*c-a*i*p+n*l*p)*w,e[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*w,e[4]=g*w,e[5]=(h*U*r-m*d*r+m*i*f-t*U*f-h*i*p+t*d*p)*w,e[6]=(m*l*r-o*U*r-m*i*c+t*U*c+o*i*p-t*l*p)*w,e[7]=(o*d*r-h*l*r+h*i*c-t*d*c-o*i*f+t*l*f)*w,e[8]=v*w,e[9]=(m*u*r-h*_*r-m*n*f+t*_*f+h*n*p-t*u*p)*w,e[10]=(o*_*r-m*a*r+m*n*c-t*_*c-o*n*p+t*a*p)*w,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*w,e[12]=S*w,e[13]=(h*_*i-m*u*i+m*n*d-t*_*d-h*n*U+t*u*U)*w,e[14]=(m*a*i-o*_*i-m*n*l+t*_*l+o*n*U-t*a*U)*w,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*d+t*a*d)*w,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,_=o*h,U=o*u,p=a*u,M=l*c,g=l*h,v=l*u,S=n.x,E=n.y,w=n.z;return i[0]=(1-(_+p))*S,i[1]=(f+v)*S,i[2]=(m-g)*S,i[3]=0,i[4]=(f-v)*E,i[5]=(1-(d+p))*E,i[6]=(U+M)*E,i[7]=0,i[8]=(m+g)*w,i[9]=(U-M)*w,i[10]=(1-(d+_))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=_s.set(i[0],i[1],i[2]).length(),o=_s.set(i[4],i[5],i[6]).length(),a=_s.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],An.copy(this);let c=1/r,h=1/o,u=1/a;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=u,An.elements[9]*=u,An.elements[10]*=u,t.setFromRotationMatrix(An),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Rn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===Rn)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Mr)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Rn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===Rn)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===Mr)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_s=new L,An=new Pe,qf=new L(0,0,0),Yf=new L(1,1,1),bi=new L,Uo=new L,hn=new L,Oh=new Pe,zh=new gt,Yt=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Oh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Oh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zh.setFromEuler(this),this.setFromQuaternion(zh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yt.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$f=0,kh=new L,xs=new gt,ei=new Pe,mo=new L,fr=new L,jf=new L,Kf=new gt,Hh=new L(1,0,0),Vh=new L(0,1,0),Gh=new L(0,0,1),Xh={type:"added"},Jf={type:"removed"},vs={type:"childadded",child:null},_l={type:"childremoved",child:null},_t=class s extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new Yt,n=new gt,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Pe},normalMatrix:{value:new We}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(Hh,e)}rotateY(e){return this.rotateOnAxis(Vh,e)}rotateZ(e){return this.rotateOnAxis(Gh,e)}translateOnAxis(e,t){return kh.copy(e).applyQuaternion(this.quaternion),this.position.add(kh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hh,e)}translateY(e){return this.translateOnAxis(Vh,e)}translateZ(e){return this.translateOnAxis(Gh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mo.copy(e):mo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(fr,mo,this.up):ei.lookAt(mo,fr,this.up),this.quaternion.setFromRotationMatrix(ei),i&&(ei.extractRotation(i.matrixWorld),xs.setFromRotationMatrix(ei),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xh),vs.child=e,this.dispatchEvent(vs),vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jf),_l.child=e,this.dispatchEvent(_l),_l.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xh),vs.child=e,this.dispatchEvent(vs),vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,e,jf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,Kf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};_t.DEFAULT_UP=new L(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=new L,ti=new L,xl=new L,ni=new L,ys=new L,Ms=new L,Wh=new L,vl=new L,yl=new L,Ml=new L,bl=new Ze,Sl=new Ze,Tl=new Ze,Ai=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),En.subVectors(e,t),i.cross(En);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){En.subVectors(i,t),ti.subVectors(n,t),xl.subVectors(e,t);let o=En.dot(En),a=En.dot(ti),l=En.dot(xl),c=ti.dot(ti),h=ti.dot(xl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(o,ni.y),l.addScaledVector(a,ni.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return bl.setScalar(0),Sl.setScalar(0),Tl.setScalar(0),bl.fromBufferAttribute(e,t),Sl.fromBufferAttribute(e,n),Tl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(bl,r.x),o.addScaledVector(Sl,r.y),o.addScaledVector(Tl,r.z),o}static isFrontFacing(e,t,n,i){return En.subVectors(n,t),ti.subVectors(e,t),En.cross(ti).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),En.cross(ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;ys.subVectors(i,n),Ms.subVectors(r,n),vl.subVectors(e,n);let l=ys.dot(vl),c=Ms.dot(vl);if(l<=0&&c<=0)return t.copy(n);yl.subVectors(e,i);let h=ys.dot(yl),u=Ms.dot(yl);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(ys,o);Ml.subVectors(e,r);let f=ys.dot(Ml),m=Ms.dot(Ml);if(m>=0&&f<=m)return t.copy(r);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Ms,a);let U=h*m-f*u;if(U<=0&&u-h>=0&&f-m>=0)return Wh.subVectors(r,i),a=(u-h)/(u-h+(f-m)),t.copy(i).addScaledVector(Wh,a);let p=1/(U+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(ys,o).addScaledVector(Ms,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},go={h:0,s:0,l:0};function Al(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=tt.workingColorSpace){if(e=Uc(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Al(o,r,e+1/3),this.g=Al(o,r,e),this.b=Al(o,r,e-1/3)}return tt.colorSpaceToWorking(this,i),this}setStyle(e,t=Mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let n=rd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=si(e.r),this.g=si(e.g),this.b=si(e.b),this}copyLinearToSRGB(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return tt.workingToColorSpace(Wt.copy(this),e),Math.round($e(Wt.r*255,0,255))*65536+Math.round($e(Wt.g*255,0,255))*256+Math.round($e(Wt.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Wt.copy(this),t);let n=Wt.r,i=Wt.g,r=Wt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=Mt){tt.workingToColorSpace(Wt.copy(this),e);let t=Wt.r,n=Wt.g,i=Wt.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(go);let n=vr(Si.h,go.h,t),i=vr(Si.s,go.s,t),r=vr(Si.l,go.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new Le;Le.NAMES=rd;var Zf=0,rn=class extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=Cn(),this.name="",this.type="Material",this.blending=ri,this.side=Pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=No,this.blendDst=Bo,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ri&&(n.blending=this.blending),this.side!==Pn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==No&&(n.blendSrc=this.blendSrc),this.blendDst!==Bo&&(n.blendDst=this.blendDst),this.blendEquation!==Ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Dt=class extends rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.combine=tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var At=new L,_o=new Fe,Qf=0,Et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Oo,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.applyMatrix3(e),this.setXY(t,_o.x,_o.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array),r=lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Oo&&(e.usage=this.usage),e}};var Sr=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Tr=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Tt=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},ep=0,_n=new Pe,El=new _t,bs=new L,un=new dn,pr=new dn,Ot=new L,$t=class s extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Cn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mc(e)?Tr:Sr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return El.lookAt(e),El.updateMatrix(),this.applyMatrix4(El.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Tt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];pr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ot.addVectors(un.min,pr.min),un.expandByPoint(Ot),Ot.addVectors(un.max,pr.max),un.expandByPoint(Ot)):(un.expandByPoint(pr.min),un.expandByPoint(pr.max))}un.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Ot.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ot));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ot.fromBufferAttribute(a,c),l&&(bs.fromBufferAttribute(e,c),Ot.add(bs)),i=Math.max(i,n.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Et(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new L,l[C]=new L;let c=new L,h=new L,u=new L,d=new Fe,f=new Fe,m=new Fe,_=new L,U=new L;function p(C,b,y){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,b),m.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(P),U.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(P),a[C].add(_),a[b].add(_),a[y].add(_),l[C].add(U),l[b].add(U),l[y].add(U))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,b=M.length;C<b;++C){let y=M[C],P=y.start,F=y.count;for(let O=P,G=P+F;O<G;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let g=new L,v=new L,S=new L,E=new L;function w(C){S.fromBufferAttribute(i,C),E.copy(S);let b=a[C];g.copy(b),g.sub(S.multiplyScalar(S.dot(b))).normalize(),v.crossVectors(E,b);let P=v.dot(l[C])<0?-1:1;o.setXYZW(C,g.x,g.y,g.z,P)}for(let C=0,b=M.length;C<b;++C){let y=M[C],P=y.start,F=y.count;for(let O=P,G=P+F;O<G;O+=3)w(e.getX(O+0)),w(e.getX(O+1)),w(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),_=e.getX(d+1),U=e.getX(d+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,U),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,U),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(U,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let _=0,U=l.length;_<U;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new Et(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qh=new Pe,Hi=new kn,xo=new qt,Yh=new L,vo=new L,yo=new L,Mo=new L,wl=new L,bo=new L,$h=new L,So=new L,Je=class extends _t{constructor(e=new $t,t=new Dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){bo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(wl.fromBufferAttribute(u,e),o?bo.addScaledVector(wl,h):bo.addScaledVector(wl.sub(t),h))}t.add(bo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(r),Hi.copy(e.ray).recast(e.near),!(xo.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(xo,Yh)===null||Hi.origin.distanceToSquared(Yh)>(e.far-e.near)**2))&&(qh.copy(r).invert(),Hi.copy(e.ray).applyMatrix4(qh),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let U=d[m],p=o[U.materialIndex],M=Math.max(U.start,f.start),g=Math.min(a.count,Math.min(U.start+U.count,f.start+f.count));for(let v=M,S=g;v<S;v+=3){let E=a.getX(v),w=a.getX(v+1),C=a.getX(v+2);i=To(this,p,e,n,c,h,u,E,w,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=U.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let U=m,p=_;U<p;U+=3){let M=a.getX(U),g=a.getX(U+1),v=a.getX(U+2);i=To(this,o,e,n,c,h,u,M,g,v),i&&(i.faceIndex=Math.floor(U/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let U=d[m],p=o[U.materialIndex],M=Math.max(U.start,f.start),g=Math.min(l.count,Math.min(U.start+U.count,f.start+f.count));for(let v=M,S=g;v<S;v+=3){let E=v,w=v+1,C=v+2;i=To(this,p,e,n,c,h,u,E,w,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=U.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let U=m,p=_;U<p;U+=3){let M=U,g=U+1,v=U+2;i=To(this,o,e,n,c,h,u,M,g,v),i&&(i.faceIndex=Math.floor(U/3),t.push(i))}}}};function tp(s,e,t,n,i,r,o,a){let l;if(e.side===Gt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Pn,a),l===null)return null;So.copy(a),So.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(So);return c<t.near||c>t.far?null:{distance:c,point:So.clone(),object:s}}function To(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,vo),s.getVertexPosition(l,yo),s.getVertexPosition(c,Mo);let h=tp(s,e,t,n,vo,yo,Mo,$h);if(h){let u=new L;Ai.getBarycoord($h,vo,yo,Mo,u),i&&(h.uv=Ai.getInterpolatedAttribute(i,a,l,c,u,new Fe)),r&&(h.uv1=Ai.getInterpolatedAttribute(r,a,l,c,u,new Fe)),o&&(h.normal=Ai.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};Ai.getNormal(vo,yo,Mo,d.normal),h.face=d,h.barycoord=u}return h}var Hn=class s extends $t{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(u,2));function m(_,U,p,M,g,v,S,E,w,C,b){let y=v/w,P=S/C,F=v/2,O=S/2,G=E/2,z=w+1,V=C+1,J=0,H=0,ee=new L;for(let se=0;se<V;se++){let ae=se*P-O;for(let me=0;me<z;me++){let He=me*y-F;ee[_]=He*M,ee[U]=ae*g,ee[p]=G,c.push(ee.x,ee.y,ee.z),ee[_]=0,ee[U]=0,ee[p]=E>0?1:-1,h.push(ee.x,ee.y,ee.z),u.push(me/w),u.push(1-se/C),J+=1}}for(let se=0;se<C;se++)for(let ae=0;ae<w;ae++){let me=d+ae+z*se,He=d+ae+z*(se+1),Ne=d+(ae+1)+z*(se+1),Ie=d+(ae+1)+z*se;l.push(me,He,Ie),l.push(He,Ne,Ie),H+=6}a.addGroup(f,H,b),f+=H,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ns(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Kt(s){let e={};for(let t=0;t<s.length;t++){let n=ns(s[t]);for(let i in n)e[i]=n[i]}return e}function np(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function gc(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Ya={clone:ns,merge:Kt},ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,it=class extends rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ip,this.fragmentShader=sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ns(e.uniforms),this.uniformsGroups=np(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ar=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ti=new L,jh=new Fe,Kh=new Fe,St=class extends Ar{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Yi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yi*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,t){return this.getViewBounds(e,jh,Kh),t.subVectors(Kh,jh)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ss=-90,Ts=1,Fs=class extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new St(Ss,Ts,e,t);i.layers=this.layers,this.add(i);let r=new St(Ss,Ts,e,t);r.layers=this.layers,this.add(r);let o=new St(Ss,Ts,e,t);o.layers=this.layers,this.add(o);let a=new St(Ss,Ts,e,t);a.layers=this.layers,this.add(a);let l=new St(Ss,Ts,e,t);l.layers=this.layers,this.add(l);let c=new St(Ss,Ts,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Er=class extends Pt{constructor(e=[],t=Qi,n,i,r,o,a,l,c,h){super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ns=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Er(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Hn(5,5,5),r=new it({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:di});r.uniforms.tEquirect.value=t;let o=new Je(i,r),a=t.minFilter;return t.minFilter===Ln&&(t.minFilter=en),new Fs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},zt=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}},rp={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let U=t.getJointPose(_,n),p=this._getHandJoint(c,_);U!==null&&(p.matrix.fromArray(U.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=U.radius),p.visible=U!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var oi=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yt,this.environmentIntensity=1,this.environmentRotation=new Yt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Os=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Oo,this.updateRanges=[],this.version=0,this.uuid=Cn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Qt=new L,zs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=wn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array),r=lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Et(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Jh=new L,Zh=new Ze,Qh=new Ze,op=new L,eu=new Pe,Ao=new L,Rl=new qt,tu=new Pe,Cl=new kn,wr=class extends Je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zl,this.bindMatrix=new Pe,this.bindMatrixInverse=new Pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new dn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ao),this.boundingBox.expandByPoint(Ao)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ao),this.boundingSphere.expandByPoint(Ao)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rl.copy(this.boundingSphere),Rl.applyMatrix4(i),e.ray.intersectsSphere(Rl)!==!1&&(tu.copy(i).invert(),Cl.copy(e.ray).applyMatrix4(tu),!(this.boundingBox!==null&&Cl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Cl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ze,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===zl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Zh.fromBufferAttribute(i.attributes.skinIndex,e),Qh.fromBufferAttribute(i.attributes.skinWeight,e),Jh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Qh.getComponent(r);if(o!==0){let a=Zh.getComponent(r);eu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(op.copy(Jh).applyMatrix4(eu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ks=class extends _t{constructor(){super(),this.isBone=!0,this.type="Bone"}},Rr=class extends Pt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Ht,h=Ht,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nu=new Pe,ap=new Pe,Cr=class s{constructor(e=[],t=[]){this.uuid=Cn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Pe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Pe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:ap;nu.multiplyMatrices(a,t[r]),nu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Rr(t,e,e,pn,vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ks),this.bones.push(o),this.boneInverses.push(new Pe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},wt=class extends Et{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},As=new Pe,iu=new Pe,Eo=[],su=new dn,lp=new Pe,Ur=new Je,mr=new qt,Ri=class extends Je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wt(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,lp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,As),su.copy(e.boundingBox).applyMatrix4(As),this.boundingBox.union(su)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,As),mr.copy(e.boundingSphere).applyMatrix4(As),this.boundingSphere.union(mr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(n),e.ray.intersectsSphere(mr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,As),iu.multiplyMatrices(n,As),Ur.matrixWorld=iu,Ur.raycast(e,Eo);for(let o=0,a=Eo.length;o<a;o++){let l=Eo[o];l.instanceId=r,l.object=this,t.push(l)}Eo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new wt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rr(new Float32Array(i*this.count),i,this.count,Ua,vn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Pl=new L,cp=new L,hp=new We,nn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Pl.subVectors(n,t).cross(cp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Pl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hp.getNormalMatrix(e),i=this.coplanarPoint(Pl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vi=new qt,up=new Fe(.5,.5),wo=new L,Hs=class{constructor(e=new nn,t=new nn,n=new nn,i=new nn,r=new nn,o=new nn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Rn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],_=r[9],U=r[10],p=r[11],M=r[12],g=r[13],v=r[14],S=r[15];if(i[0].setComponents(c-o,f-h,p-m,S-M).normalize(),i[1].setComponents(c+o,f+h,p+m,S+M).normalize(),i[2].setComponents(c+a,f+u,p+_,S+g).normalize(),i[3].setComponents(c-a,f-u,p-_,S-g).normalize(),n)i[4].setComponents(l,d,U,v).normalize(),i[5].setComponents(c-l,f-d,p-U,S-v).normalize();else if(i[4].setComponents(c-l,f-d,p-U,S-v).normalize(),t===Rn)i[5].setComponents(c+l,f+d,p+U,S+v).normalize();else if(t===Mr)i[5].setComponents(l,d,U,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(e){Vi.center.set(0,0,0);let t=up.distanceTo(e.center);return Vi.radius=.7071067811865476+t,Vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(wo.x=i.normal.x>0?e.max.x:e.min.x,wo.y=i.normal.y>0?e.max.y:e.min.y,wo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(wo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Vs=class extends rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vo=new L,Go=new L,ru=new Pe,gr=new kn,Ro=new qt,Dl=new L,ou=new L,$i=class extends _t{constructor(e=new $t,t=new Vs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Vo.fromBufferAttribute(t,i-1),Go.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Vo.distanceTo(Go);e.setAttribute("lineDistance",new Tt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(i),Ro.radius+=r,e.ray.intersectsSphere(Ro)===!1)return;ru.copy(i).invert(),gr.copy(e.ray).applyMatrix4(ru);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=f,U=m-1;_<U;_+=c){let p=h.getX(_),M=h.getX(_+1),g=Co(this,e,gr,l,p,M,_);g&&t.push(g)}if(this.isLineLoop){let _=h.getX(m-1),U=h.getX(f),p=Co(this,e,gr,l,_,U,m-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=f,U=m-1;_<U;_+=c){let p=Co(this,e,gr,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=Co(this,e,gr,l,m-1,f,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Co(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Vo.fromBufferAttribute(a,i),Go.fromBufferAttribute(a,r),t.distanceSqToSegment(Vo,Go,Dl,ou)>n)return;Dl.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Dl);if(!(c<e.near||c>e.far))return{distance:c,point:ou.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var au=new L,lu=new L,Pr=class extends $i{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)au.fromBufferAttribute(t,i),lu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+au.distanceTo(lu);e.setAttribute("lineDistance",new Tt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Dr=class extends $i{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Gs=class extends rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cu=new Pe,Xl=new kn,Po=new qt,Do=new L,Lr=class extends _t{constructor(e=new $t,t=new Gs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(i),Po.radius+=r,e.ray.intersectsSphere(Po)===!1)return;cu.copy(i).invert(),Xl.copy(e.ray).applyMatrix4(cu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,_=f;m<_;m++){let U=c.getX(m);Do.fromBufferAttribute(u,U),hu(Do,U,l,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,_=f;m<_;m++)Do.fromBufferAttribute(u,m),hu(Do,m,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function hu(s,e,t,n,i,r,o){let a=Xl.distanceSqToPoint(s);if(a<t){let l=new L;Xl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ir=class extends Pt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ji=class extends Pt{constructor(e,t,n=$n,i,r,o,a=Ht,l=Ht,c,h=Cs,u=1){if(h!==Cs&&h!==Ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ls(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Fr=class extends Pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Nr=class s extends $t{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,_=[],U=n/2,p=0;M(),o===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new Tt(u,3)),this.setAttribute("normal",new Tt(d,3)),this.setAttribute("uv",new Tt(f,2));function M(){let v=new L,S=new L,E=0,w=(t-e)/n;for(let C=0;C<=r;C++){let b=[],y=C/r,P=y*(t-e)+e;for(let F=0;F<=i;F++){let O=F/i,G=O*l+a,z=Math.sin(G),V=Math.cos(G);S.x=P*z,S.y=-y*n+U,S.z=P*V,u.push(S.x,S.y,S.z),v.set(z,w,V).normalize(),d.push(v.x,v.y,v.z),f.push(O,1-y),b.push(m++)}_.push(b)}for(let C=0;C<i;C++)for(let b=0;b<r;b++){let y=_[b][C],P=_[b+1][C],F=_[b+1][C+1],O=_[b][C+1];(e>0||b!==0)&&(h.push(y,P,O),E+=3),(t>0||b!==r-1)&&(h.push(P,F,O),E+=3)}c.addGroup(p,E,0),p+=E}function g(v){let S=m,E=new Fe,w=new L,C=0,b=v===!0?e:t,y=v===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,U*y,0),d.push(0,y,0),f.push(.5,.5),m++;let P=m;for(let F=0;F<=i;F++){let G=F/i*l+a,z=Math.cos(G),V=Math.sin(G);w.x=b*V,w.y=U*y,w.z=b*z,u.push(w.x,w.y,w.z),d.push(0,y,0),E.x=z*.5+.5,E.y=V*.5*y+.5,f.push(E.x,E.y),m++}for(let F=0;F<i;F++){let O=S+F,G=P+F;v===!0?h.push(G,G+1,O):h.push(G+1,G,O),C+=3}c.addGroup(p,C,v===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Xo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new Fe:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,i=[],r=[],o=[],a=new L,l=new Pe;for(let f=0;f<=e;f++){let m=f/e;i[f]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos($e(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos($e(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function _c(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Lo=new L,Ll=new _c,Il=new _c,Fl=new _c,Br=class extends Xo{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Lo.subVectors(i[0],i[1]).add(i[0]),c=Lo);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Lo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Lo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),U=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),U<1e-4&&(U=_),Ll.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,_,U),Il.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,_,U),Fl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,_,U)}else this.curveType==="catmullrom"&&(Ll.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Il.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Fl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ll.calc(l),Il.calc(l),Fl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var mt=class s extends $t{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],m=[],_=[],U=[];for(let p=0;p<h;p++){let M=p*d-o;for(let g=0;g<c;g++){let v=g*u-r;m.push(v,-M,0),_.push(0,0,1),U.push(g/a),U.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let g=M+c*p,v=M+c*(p+1),S=M+1+c*(p+1),E=M+1+c*p;f.push(g,v,E),f.push(v,S,E)}this.setIndex(f),this.setAttribute("position",new Tt(m,3)),this.setAttribute("normal",new Tt(_,3)),this.setAttribute("uv",new Tt(U,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ki=class s extends $t{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,d=new L,f=[],m=[],_=[],U=[];for(let p=0;p<=n;p++){let M=[],g=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let E=S/t;u.x=-e*Math.cos(i+E*r)*Math.sin(o+g*a),u.y=e*Math.cos(o+g*a),u.z=e*Math.sin(i+E*r)*Math.sin(o+g*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),U.push(E+v,1-g),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let g=h[p][M+1],v=h[p][M],S=h[p+1][M],E=h[p+1][M+1];(p!==0||o>0)&&f.push(g,v,E),(p!==n-1||l<Math.PI)&&f.push(v,S,E)}this.setIndex(f),this.setAttribute("position",new Tt(m,3)),this.setAttribute("normal",new Tt(_,3)),this.setAttribute("uv",new Tt(U,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var xn=class extends rn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uc,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jt=class extends xn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Wo=class extends rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qo=class extends rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Io(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function dp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function fp(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function uu(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function od(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var ai=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yo=class extends ai{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kl,endingEnd:kl}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hl:r=e,a=2*t-n;break;case Vl:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hl:o=e,l=2*n-t;break;case Vl:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),_=m*m,U=_*m,p=-d*U+2*d*_-d*m,M=(1+d)*U+(-1.5-2*d)*_+(-.5+d)*m+1,g=(-1-f)*U+(1.5+f)*_+.5*m,v=f*U-f*_;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+M*o[c+S]+g*o[l+S]+v*o[u+S];return r}},$o=class extends ai{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},jo=class extends ai{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},on=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Io(t,this.TimeBufferType),this.values=Io(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Io(e.times,Array),values:Io(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Wi:t=this.InterpolantFactoryMethodDiscrete;break;case qi:t=this.InterpolantFactoryMethodLinear;break;case Fo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wi;case this.InterpolantFactoryMethodLinear:return qi;case this.InterpolantFactoryMethodSmooth:return Fo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&dp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Fo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let _=t[u+m];if(_!==t[d+m]||_!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=qi;var li=class extends on{constructor(e,t,n){super(e,t,n)}};li.prototype.ValueTypeName="bool";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=Wi;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var Or=class extends on{constructor(e,t,n,i){super(e,t,n,i)}};Or.prototype.ValueTypeName="color";var Vn=class extends on{constructor(e,t,n,i){super(e,t,n,i)}};Vn.prototype.ValueTypeName="number";var Ko=class extends ai{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)gt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Gn=class extends on{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ko(this.times,this.values,this.getValueSize(),e)}};Gn.prototype.ValueTypeName="quaternion";Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var ci=class extends on{constructor(e,t,n){super(e,t,n)}};ci.prototype.ValueTypeName="string";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=Wi;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Xn=class extends on{constructor(e,t,n,i){super(e,t,n,i)}};Xn.prototype.ValueTypeName="vector";var zr=class{constructor(e="",t=-1,n=[],i=qu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Cn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Up(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(on.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=fp(l);l=uu(l,1,h),c=uu(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Vn(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,m,_){if(f.length!==0){let U=[],p=[];od(f,U,p,m),U.length!==0&&_.push(new u(d,U,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let _=0;_<d[m].morphTargets.length;_++)f[d[m].morphTargets[_]]=-1;for(let _ in f){let U=[],p=[];for(let M=0;M!==d[m].morphTargets.length;++M){let g=d[m];U.push(g.time),p.push(g.morphTarget===_?1:0)}i.push(new Vn(".morphTargetInfluence["+_+"]",U,p))}l=f.length*o}else{let f=".bones["+t[u].name+"]";n(Xn,f+".position",d,"pos",i),n(Gn,f+".quaternion",d,"rot",i),n(Xn,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function pp(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Vn;case"vector":case"vector2":case"vector3":case"vector4":return Xn;case"color":return Or;case"quaternion":return Gn;case"bool":case"boolean":return li;case"string":return ci}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Up(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=pp(s.type);if(s.times===void 0){let t=[],n=[];od(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var On={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Jo=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ad=new Jo,Wn=class{constructor(e){this.manager=e!==void 0?e:ad,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Wn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ii={},Wl=class extends Error{constructor(e,t){super(e),this.response=t}},Xs=class extends Wn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=On.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ii[e]!==void 0){ii[e].push({onLoad:t,onProgress:n,onError:i});return}ii[e]=[],ii[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let h=ii[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,_=0,U=new ReadableStream({start(p){M();function M(){u.read().then(({done:g,value:v})=>{if(g)p.close();else{_+=v.byteLength;let S=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:f});for(let E=0,w=h.length;E<w;E++){let C=h[E];C.onProgress&&C.onProgress(S)}p.enqueue(v),M()}},g=>{p.error(g)})}}});return new Response(U)}else throw new Wl(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{On.add(`file:${e}`,c);let h=ii[e];delete ii[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=ii[e];if(h===void 0)throw this.manager.itemError(e),c;delete ii[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Es=new WeakMap,Zo=class extends Wn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=On.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Es.get(o);u===void 0&&(u=[],Es.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=Ps("img");function l(){h(),t&&t(this);let u=Es.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Es.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),On.remove(`image:${e}`);let d=Es.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}Es.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),On.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var hi=class extends Wn{constructor(e){super(e)}load(e,t,n,i){let r=new Pt,o=new Zo(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Ji=class extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ws=class extends Ji{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Nl=new Pe,du=new L,fu=new L,kr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hs,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;du.setFromMatrixPosition(e.matrixWorld),t.position.copy(du),fu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fu),t.updateMatrixWorld(),Nl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Nl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ql=class extends kr{constructor(){super(new St(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Yi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Hr=class extends Ji{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ql}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},pu=new Pe,_r=new L,Bl=new L,Yl=class extends kr{constructor(){super(new St(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Fe(4,2),this._viewportCount=6,this._viewports=[new Ze(2,1,1,1),new Ze(0,1,1,1),new Ze(3,1,1,1),new Ze(1,1,1,1),new Ze(3,0,1,1),new Ze(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),_r.setFromMatrixPosition(e.matrixWorld),n.position.copy(_r),Bl.copy(n.position),Bl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Bl),n.updateMatrixWorld(),i.makeTranslation(-_r.x,-_r.y,-_r.z),pu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pu,n.coordinateSystem,n.reversedDepth)}},Ci=class extends Ji{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Yl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Dn=class extends Ar{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$l=class extends kr{constructor(){super(new Dn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zi=class extends Ji{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new $l}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ui=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},qn=class extends $t{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ol=new WeakMap,Vr=class extends Wn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=On.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Ol.has(o)===!0)i&&i(Ol.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return On.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Ol.set(l,c),On.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});On.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Qo=class extends St{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var xc="\\[\\]\\.:\\/",mp=new RegExp("["+xc+"]","g"),vc="[^"+xc+"]",gp="[^"+xc.replace("\\.","")+"]",_p=/((?:WC+[\/:])*)/.source.replace("WC",vc),xp=/(WCOD+)?/.source.replace("WCOD",gp),vp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vc),yp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vc),Mp=new RegExp("^"+_p+xp+vp+yp+"$"),bp=["material","materials","bones","map"],jl=class{constructor(e,t,n){let i=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ft=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mp,"")}static parseTrackName(e){let t=Mp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);bp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=jl;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cx=new Float32Array(1);var Uu=new Pe,Gr=class{constructor(e,t,n=0,i=1/0){this.ray=new kn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Uu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uu),this}intersectObject(e,t=!0,n=[]){return Kl(e,this,n,t),n.sort(mu),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Kl(e[i],this,n,t);return n.sort(mu),n}};function mu(s,e){return s.distance-e.distance}function Kl(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Kl(r[o],e,t,!0)}}var qs=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=$e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos($e(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Xr=class extends zn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function yc(s,e,t,n){let i=Sp(n);switch(t){case ac:return s*e;case Ua:return s*e/i.components*i.byteLength;case ma:return s*e/i.components*i.byteLength;case cc:return s*e*2/i.components*i.byteLength;case ga:return s*e*2/i.components*i.byteLength;case lc:return s*e*3/i.components*i.byteLength;case pn:return s*e*4/i.components*i.byteLength;case _a:return s*e*4/i.components*i.byteLength;case qr:case Yr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case $r:case jr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case va:case Ma:return Math.max(s,16)*Math.max(e,8)/4;case xa:case ya:return Math.max(s,8)*Math.max(e,8)/2;case ba:case Sa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ta:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Aa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ea:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case wa:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ra:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Pa:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Da:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case La:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ia:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Na:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ba:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Oa:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case za:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ka:case Ha:case Va:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ga:case Xa:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Wa:case qa:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sp(s){switch(s){case fn:case ic:return{byteLength:1,components:1};case $s:case sc:case In:return{byteLength:2,components:1};case fa:case pa:return{byteLength:2,components:4};case $n:case da:case vn:return{byteLength:4,components:1};case rc:case oc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Pd(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Ap(s){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let _=u[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Ep=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wp=`#ifdef USE_ALPHAHASH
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
#endif`,Rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lp=`#ifdef USE_AOMAP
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
#endif`,Ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fp=`#ifdef USE_BATCHING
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
#endif`,Np=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Op=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kp=`#ifdef USE_IRIDESCENCE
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
#endif`,Hp=`#ifdef USE_BUMPMAP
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
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Kp=`#define PI 3.141592653589793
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
} // validated`,Jp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zp=`vec3 transformedNormal = objectNormal;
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
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,eU=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tU=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nU=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,iU="gl_FragColor = linearToOutputTexel( gl_FragColor );",sU=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rU=`#ifdef USE_ENVMAP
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
#endif`,oU=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,aU=`#ifdef USE_ENVMAP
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
#endif`,lU=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cU=`#ifdef USE_ENVMAP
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
#endif`,hU=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uU=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dU=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fU=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pU=`#ifdef USE_GRADIENTMAP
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
}`,UU=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mU=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gU=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_U=`uniform bool receiveShadow;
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
#endif`,xU=`#ifdef USE_ENVMAP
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
#endif`,vU=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yU=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,MU=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bU=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,SU=`PhysicalMaterial material;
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
#endif`,TU=`struct PhysicalMaterial {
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
}`,AU=`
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
#endif`,EU=`#if defined( RE_IndirectDiffuse )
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
#endif`,wU=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,RU=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,CU=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,PU=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,DU=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,LU=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,IU=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,FU=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,NU=`#if defined( USE_POINTS_UV )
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
#endif`,BU=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,OU=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zU=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kU=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,HU=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,VU=`#ifdef USE_MORPHTARGETS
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
#endif`,GU=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,XU=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,WU=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qU=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,YU=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$U=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jU=`#ifdef USE_NORMALMAP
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
#endif`,KU=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,JU=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ZU=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,QU=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,im=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,om=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,am=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,um=`float getShadowMask() {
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
}`,dm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fm=`#ifdef USE_SKINNING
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
#endif`,pm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Um=`#ifdef USE_SKINNING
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
#endif`,mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vm=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#ifdef USE_TRANSMISSION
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Am=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Em=`uniform sampler2D t2D;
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
}`,Rm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`#include <common>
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
}`,Lm=`#if DEPTH_PACKING == 3200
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
}`,Im=`#define DISTANCE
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
}`,Fm=`#define DISTANCE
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Om=`uniform float scale;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Vm=`#define LAMBERT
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
}`,Gm=`#define LAMBERT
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
}`,Xm=`#define MATCAP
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
}`,Wm=`#define MATCAP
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
}`,qm=`#define NORMAL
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
}`,Ym=`#define NORMAL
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
}`,$m=`#define PHONG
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
}`,jm=`#define PHONG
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
}`,Km=`#define STANDARD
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
}`,Jm=`#define STANDARD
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
}`,Zm=`#define TOON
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
}`,Qm=`#define TOON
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
}`,eg=`uniform float size;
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
}`,tg=`uniform vec3 diffuse;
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
}`,ng=`#include <common>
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
}`,ig=`uniform vec3 color;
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
}`,sg=`uniform float rotation;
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
}`,rg=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Ep,alphahash_pars_fragment:wp,alphamap_fragment:Rp,alphamap_pars_fragment:Cp,alphatest_fragment:Pp,alphatest_pars_fragment:Dp,aomap_fragment:Lp,aomap_pars_fragment:Ip,batching_pars_vertex:Fp,batching_vertex:Np,begin_vertex:Bp,beginnormal_vertex:Op,bsdfs:zp,iridescence_fragment:kp,bumpmap_pars_fragment:Hp,clipping_planes_fragment:Vp,clipping_planes_pars_fragment:Gp,clipping_planes_pars_vertex:Xp,clipping_planes_vertex:Wp,color_fragment:qp,color_pars_fragment:Yp,color_pars_vertex:$p,color_vertex:jp,common:Kp,cube_uv_reflection_fragment:Jp,defaultnormal_vertex:Zp,displacementmap_pars_vertex:Qp,displacementmap_vertex:eU,emissivemap_fragment:tU,emissivemap_pars_fragment:nU,colorspace_fragment:iU,colorspace_pars_fragment:sU,envmap_fragment:rU,envmap_common_pars_fragment:oU,envmap_pars_fragment:aU,envmap_pars_vertex:lU,envmap_physical_pars_fragment:xU,envmap_vertex:cU,fog_vertex:hU,fog_pars_vertex:uU,fog_fragment:dU,fog_pars_fragment:fU,gradientmap_pars_fragment:pU,lightmap_pars_fragment:UU,lights_lambert_fragment:mU,lights_lambert_pars_fragment:gU,lights_pars_begin:_U,lights_toon_fragment:vU,lights_toon_pars_fragment:yU,lights_phong_fragment:MU,lights_phong_pars_fragment:bU,lights_physical_fragment:SU,lights_physical_pars_fragment:TU,lights_fragment_begin:AU,lights_fragment_maps:EU,lights_fragment_end:wU,logdepthbuf_fragment:RU,logdepthbuf_pars_fragment:CU,logdepthbuf_pars_vertex:PU,logdepthbuf_vertex:DU,map_fragment:LU,map_pars_fragment:IU,map_particle_fragment:FU,map_particle_pars_fragment:NU,metalnessmap_fragment:BU,metalnessmap_pars_fragment:OU,morphinstance_vertex:zU,morphcolor_vertex:kU,morphnormal_vertex:HU,morphtarget_pars_vertex:VU,morphtarget_vertex:GU,normal_fragment_begin:XU,normal_fragment_maps:WU,normal_pars_fragment:qU,normal_pars_vertex:YU,normal_vertex:$U,normalmap_pars_fragment:jU,clearcoat_normal_fragment_begin:KU,clearcoat_normal_fragment_maps:JU,clearcoat_pars_fragment:ZU,iridescence_pars_fragment:QU,opaque_fragment:em,packing:tm,premultiplied_alpha_fragment:nm,project_vertex:im,dithering_fragment:sm,dithering_pars_fragment:rm,roughnessmap_fragment:om,roughnessmap_pars_fragment:am,shadowmap_pars_fragment:lm,shadowmap_pars_vertex:cm,shadowmap_vertex:hm,shadowmask_pars_fragment:um,skinbase_vertex:dm,skinning_pars_vertex:fm,skinning_vertex:pm,skinnormal_vertex:Um,specularmap_fragment:mm,specularmap_pars_fragment:gm,tonemapping_fragment:_m,tonemapping_pars_fragment:xm,transmission_fragment:vm,transmission_pars_fragment:ym,uv_pars_fragment:Mm,uv_pars_vertex:bm,uv_vertex:Sm,worldpos_vertex:Tm,background_vert:Am,background_frag:Em,backgroundCube_vert:wm,backgroundCube_frag:Rm,cube_vert:Cm,cube_frag:Pm,depth_vert:Dm,depth_frag:Lm,distanceRGBA_vert:Im,distanceRGBA_frag:Fm,equirect_vert:Nm,equirect_frag:Bm,linedashed_vert:Om,linedashed_frag:zm,meshbasic_vert:km,meshbasic_frag:Hm,meshlambert_vert:Vm,meshlambert_frag:Gm,meshmatcap_vert:Xm,meshmatcap_frag:Wm,meshnormal_vert:qm,meshnormal_frag:Ym,meshphong_vert:$m,meshphong_frag:jm,meshphysical_vert:Km,meshphysical_frag:Jm,meshtoon_vert:Zm,meshtoon_frag:Qm,points_vert:eg,points_frag:tg,shadow_vert:ng,shadow_frag:ig,sprite_vert:sg,sprite_frag:rg},Me={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},jn={basic:{uniforms:Kt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Kt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Kt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Kt([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Kt([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Kt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Kt([Me.points,Me.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Kt([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Kt([Me.common,Me.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Kt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Kt([Me.sprite,Me.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:Kt([Me.common,Me.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:Kt([Me.lights,Me.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};jn.physical={uniforms:Kt([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var $a={r:0,b:0,g:0},is=new Yt,og=new Pe;function ag(s,e,t,n,i,r,o){let a=new Le(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(g){let v=g.isScene===!0?g.background:null;return v&&v.isTexture&&(v=(g.backgroundBlurriness>0?t:e).get(v)),v}function _(g){let v=!1,S=m(g);S===null?p(a,l):S&&S.isColor&&(p(S,1),v=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function U(g,v){let S=m(v);S&&(S.isCubeTexture||S.mapping===Wr)?(h===void 0&&(h=new Je(new Hn(1,1,1),new it({name:"BackgroundCubeMaterial",uniforms:ns(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),is.copy(v.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(og.makeRotationFromEuler(is)),h.material.toneMapped=tt.getTransfer(S.colorSpace)!==ct,(u!==S||d!==S.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,f=s.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Je(new mt(2,2),new it({name:"BackgroundMaterial",uniforms:ns(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=tt.getTransfer(S.colorSpace)!==ct,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,f=s.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function p(g,v){g.getRGB($a,gc(s)),n.buffers.color.setClear($a.r,$a.g,$a.b,v,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(g,v=1){a.set(g),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,p(a,l)},render:_,addToRenderList:U,dispose:M}}function lg(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(y,P,F,O,G){let z=!1,V=u(O,F,P);r!==V&&(r=V,c(r.object)),z=f(y,O,F,G),z&&m(y,O,F,G),G!==null&&e.update(G,s.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,v(y,P,F,O),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,P,F){let O=F.wireframe===!0,G=n[y.id];G===void 0&&(G={},n[y.id]=G);let z=G[P.id];z===void 0&&(z={},G[P.id]=z);let V=z[O];return V===void 0&&(V=d(l()),z[O]=V),V}function d(y){let P=[],F=[],O=[];for(let G=0;G<t;G++)P[G]=0,F[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:O,object:y,attributes:{},index:null}}function f(y,P,F,O){let G=r.attributes,z=P.attributes,V=0,J=F.getAttributes();for(let H in J)if(J[H].location>=0){let se=G[H],ae=z[H];if(ae===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(ae=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(ae=y.instanceColor)),se===void 0||se.attribute!==ae||ae&&se.data!==ae.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function m(y,P,F,O){let G={},z=P.attributes,V=0,J=F.getAttributes();for(let H in J)if(J[H].location>=0){let se=z[H];se===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(se=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(se=y.instanceColor));let ae={};ae.attribute=se,se&&se.data&&(ae.data=se.data),G[H]=ae,V++}r.attributes=G,r.attributesNum=V,r.index=O}function _(){let y=r.newAttributes;for(let P=0,F=y.length;P<F;P++)y[P]=0}function U(y){p(y,0)}function p(y,P){let F=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;F[y]=1,O[y]===0&&(s.enableVertexAttribArray(y),O[y]=1),G[y]!==P&&(s.vertexAttribDivisor(y,P),G[y]=P)}function M(){let y=r.newAttributes,P=r.enabledAttributes;for(let F=0,O=P.length;F<O;F++)P[F]!==y[F]&&(s.disableVertexAttribArray(F),P[F]=0)}function g(y,P,F,O,G,z,V){V===!0?s.vertexAttribIPointer(y,P,F,G,z):s.vertexAttribPointer(y,P,F,O,G,z)}function v(y,P,F,O){_();let G=O.attributes,z=F.getAttributes(),V=P.defaultAttributeValues;for(let J in z){let H=z[J];if(H.location>=0){let ee=G[J];if(ee===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(ee=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(ee=y.instanceColor)),ee!==void 0){let se=ee.normalized,ae=ee.itemSize,me=e.get(ee);if(me===void 0)continue;let He=me.buffer,Ne=me.type,Ie=me.bytesPerElement,B=Ne===s.INT||Ne===s.UNSIGNED_INT||ee.gpuType===da;if(ee.isInterleavedBufferAttribute){let $=ee.data,D=$.stride,K=ee.offset;if($.isInstancedInterleavedBuffer){for(let te=0;te<H.locationSize;te++)p(H.location+te,$.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let te=0;te<H.locationSize;te++)U(H.location+te);s.bindBuffer(s.ARRAY_BUFFER,He);for(let te=0;te<H.locationSize;te++)g(H.location+te,ae/H.locationSize,Ne,se,D*Ie,(K+ae/H.locationSize*te)*Ie,B)}else{if(ee.isInstancedBufferAttribute){for(let $=0;$<H.locationSize;$++)p(H.location+$,ee.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let $=0;$<H.locationSize;$++)U(H.location+$);s.bindBuffer(s.ARRAY_BUFFER,He);for(let $=0;$<H.locationSize;$++)g(H.location+$,ae/H.locationSize,Ne,se,ae*Ie,ae/H.locationSize*$*Ie,B)}}else if(V!==void 0){let se=V[J];if(se!==void 0)switch(se.length){case 2:s.vertexAttrib2fv(H.location,se);break;case 3:s.vertexAttrib3fv(H.location,se);break;case 4:s.vertexAttrib4fv(H.location,se);break;default:s.vertexAttrib1fv(H.location,se)}}}}M()}function S(){C();for(let y in n){let P=n[y];for(let F in P){let O=P[F];for(let G in O)h(O[G].object),delete O[G];delete P[F]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;let P=n[y.id];for(let F in P){let O=P[F];for(let G in O)h(O[G].object),delete O[G];delete P[F]}delete n[y.id]}function w(y){for(let P in n){let F=n[P];if(F[y.id]===void 0)continue;let O=F[y.id];for(let G in O)h(O[G].object),delete O[G];delete F[y.id]}}function C(){b(),o=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:U,disableUnusedAttributes:M}}function cg(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function hg(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==pn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let C=w===In&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==fn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==vn&&!C)}function l(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),U=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),g=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:U,maxAttributes:p,maxVertexUniforms:M,maxVaryings:g,maxFragmentUniforms:v,vertexTextures:S,maxSamples:E}}function ug(s){let e=this,t=null,n=0,i=!1,r=!1,o=new nn,a=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,_=u.clipIntersection,U=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!U)r?h(null):c();else{let M=r?0:n,g=M*4,v=p.clippingState||null;l.value=v,v=h(m,d,g,f);for(let S=0;S!==g;++S)v[S]=t[S];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let _=u!==null?u.length:0,U=null;if(_!==0){if(U=l.value,m!==!0||U===null){let p=f+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(U===null||U.length<p)&&(U=new Float32Array(p));for(let g=0,v=f;g!==_;++g,v+=4)o.copy(u[g]).applyMatrix4(M,a),o.normal.toArray(U,v),U[v+3]=o.constant}l.value=U,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,U}}function dg(s){let e=new WeakMap;function t(o,a){return a===ca?o.mapping=Qi:a===ha&&(o.mapping=es),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ca||a===ha)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ns(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Qs=4,ld=[.125,.215,.35,.446,.526,.582],os=20,Mc=new Dn,cd=new Le,bc=null,Sc=0,Tc=0,Ac=!1,rs=(1+Math.sqrt(5))/2,Zs=1/rs,hd=[new L(-rs,Zs,0),new L(rs,Zs,0),new L(-Zs,0,rs),new L(Zs,0,rs),new L(0,rs,-Zs),new L(0,rs,Zs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],fg=new L,Ja=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=fg}=r;bc=this._renderer.getRenderTarget(),Sc=this._renderer.getActiveCubeFace(),Tc=this._renderer.getActiveMipmapLevel(),Ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bc,Sc,Tc),this._renderer.xr.enabled=Ac,e.scissorTest=!1,ja(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qi||e.mapping===es?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bc=this._renderer.getRenderTarget(),Sc=this._renderer.getActiveCubeFace(),Tc=this._renderer.getActiveMipmapLevel(),Ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:In,format:pn,colorSpace:Vt,depthBuffer:!1},i=ud(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ud(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pg(r)),this._blurMaterial=Ug(r,e,t)}return i}_compileMaterial(e){let t=new Je(this._lodPlanes[0],e);this._renderer.compile(t,Mc)}_sceneToCubeUV(e,t,n,i,r){let l=new St(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(cd),u.toneMapping=pi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let _=new Dt({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),U=new Je(new Hn,_),p=!1,M=e.background;M?M.isColor&&(_.color.copy(M),e.background=null,p=!0):(_.color.copy(cd),p=!0);for(let g=0;g<6;g++){let v=g%3;v===0?(l.up.set(0,c[g],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[g],r.y,r.z)):v===1?(l.up.set(0,0,c[g]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[g],r.z)):(l.up.set(0,c[g],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[g]));let S=this._cubeSize;ja(i,v*S,g>2?S:0,S,S),u.setRenderTarget(i),p&&u.render(U,l),u.render(e,l)}U.geometry.dispose(),U.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Qi||e.mapping===es;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=fd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dd());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;ja(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Mc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=hd[(i-r-1)%hd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Je(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*os-1),_=r/m,U=isFinite(r)?1+Math.floor(h*_):os;U>os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${U} samples when the maximum is set to ${os}`);let p=[],M=0;for(let w=0;w<os;++w){let C=w/_,b=Math.exp(-C*C/2);p.push(b),w===0?M+=b:w<U&&(M+=2*b)}for(let w=0;w<p.length;w++)p[w]=p[w]/M;d.envMap.value=e.texture,d.samples.value=U,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:g}=this;d.dTheta.value=m,d.mipInt.value=g-n;let v=this._sizeLods[i],S=3*v*(i>g-Qs?i-g+Qs:0),E=4*(this._cubeSize-v);ja(t,S,E,3*v,2*v),l.setRenderTarget(t),l.render(u,Mc)}};function pg(s){let e=[],t=[],n=[],i=s,r=s-Qs+1+ld.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-Qs?l=ld[o-s+Qs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,U=2,p=1,M=new Float32Array(_*m*f),g=new Float32Array(U*m*f),v=new Float32Array(p*m*f);for(let E=0;E<f;E++){let w=E%3*2/3-1,C=E>2?0:-1,b=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];M.set(b,_*m*E),g.set(d,U*m*E);let y=[E,E,E,E,E,E];v.set(y,p*m*E)}let S=new $t;S.setAttribute("position",new Et(M,_)),S.setAttribute("uv",new Et(g,U)),S.setAttribute("faceIndex",new Et(v,p)),e.push(S),i>Qs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ud(s,e,t){let n=new sn(s,e,t);return n.texture.mapping=Wr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ja(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Ug(s,e,t){let n=new Float32Array(os),i=new L(0,1,0);return new it({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function dd(){return new it({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function fd(){return new it({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Nc(){return`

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
	`}function mg(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ca||l===ha,h=l===Qi||l===es;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ja(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Ja(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function gg(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ds("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function _g(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],s.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,m=u.attributes.position,_=0;if(f!==null){let M=f.array;_=f.version;for(let g=0,v=M.length;g<v;g+=3){let S=M[g+0],E=M[g+1],w=M[g+2];d.push(S,E,E,w,w,S)}}else if(m!==void 0){let M=m.array;_=m.version;for(let g=0,v=M.length/3-1;g<v;g+=3){let S=g+0,E=g+1,w=g+2;d.push(S,E,E,w,w,S)}}else return;let U=new(mc(d)?Tr:Sr)(d,1);U.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,U)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function xg(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let U=0;for(let p=0;p<m;p++)U+=f[p];t.update(U,n,1)}function u(d,f,m,_){if(m===0)return;let U=e.get("WEBGL_multi_draw");if(U===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{U.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,m);let p=0;for(let M=0;M<m;M++)p+=f[M]*_[M];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function vg(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function yg(s,e,t){let n=new WeakMap,i=new Ze;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let b=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,U=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],g=0;f===!0&&(g=1),m===!0&&(g=2),_===!0&&(g=3);let v=a.attributes.position.count*g,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*S*4*u),w=new br(E,v,S,u);w.type=vn,w.needsUpdate=!0;let C=g*4;for(let y=0;y<u;y++){let P=U[y],F=p[y],O=M[y],G=v*S*4*y;for(let z=0;z<P.count;z++){let V=z*C;f===!0&&(i.fromBufferAttribute(P,z),E[G+V+0]=i.x,E[G+V+1]=i.y,E[G+V+2]=i.z,E[G+V+3]=0),m===!0&&(i.fromBufferAttribute(F,z),E[G+V+4]=i.x,E[G+V+5]=i.y,E[G+V+6]=i.z,E[G+V+7]=0),_===!0&&(i.fromBufferAttribute(O,z),E[G+V+8]=i.x,E[G+V+9]=i.y,E[G+V+10]=i.z,E[G+V+11]=O.itemSize===4?i.w:1)}}d={count:u,texture:w,size:new Fe(v,S)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Mg(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Dd=new Pt,pd=new ji(1,1),Ld=new br,Id=new Ho,Fd=new Er,Ud=[],md=[],gd=new Float32Array(16),_d=new Float32Array(9),xd=new Float32Array(4);function nr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Ud[i];if(r===void 0&&(r=new Float32Array(i),Ud[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Lt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function It(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Za(s,e){let t=md[e];t===void 0&&(t=new Int32Array(e),md[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function bg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Sg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;s.uniform2fv(this.addr,e),It(t,e)}}function Tg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;s.uniform3fv(this.addr,e),It(t,e)}}function Ag(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;s.uniform4fv(this.addr,e),It(t,e)}}function Eg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,n))return;xd.set(n),s.uniformMatrix2fv(this.addr,!1,xd),It(t,n)}}function wg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,n))return;_d.set(n),s.uniformMatrix3fv(this.addr,!1,_d),It(t,n)}}function Rg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,n))return;gd.set(n),s.uniformMatrix4fv(this.addr,!1,gd),It(t,n)}}function Cg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Pg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;s.uniform2iv(this.addr,e),It(t,e)}}function Dg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;s.uniform3iv(this.addr,e),It(t,e)}}function Lg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;s.uniform4iv(this.addr,e),It(t,e)}}function Ig(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Fg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;s.uniform2uiv(this.addr,e),It(t,e)}}function Ng(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;s.uniform3uiv(this.addr,e),It(t,e)}}function Bg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;s.uniform4uiv(this.addr,e),It(t,e)}}function Og(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(pd.compareFunction=dc,r=pd):r=Dd,t.setTexture2D(e||r,i)}function zg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Id,i)}function kg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Fd,i)}function Hg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ld,i)}function Vg(s){switch(s){case 5126:return bg;case 35664:return Sg;case 35665:return Tg;case 35666:return Ag;case 35674:return Eg;case 35675:return wg;case 35676:return Rg;case 5124:case 35670:return Cg;case 35667:case 35671:return Pg;case 35668:case 35672:return Dg;case 35669:case 35673:return Lg;case 5125:return Ig;case 36294:return Fg;case 36295:return Ng;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return Hg}}function Gg(s,e){s.uniform1fv(this.addr,e)}function Xg(s,e){let t=nr(e,this.size,2);s.uniform2fv(this.addr,t)}function Wg(s,e){let t=nr(e,this.size,3);s.uniform3fv(this.addr,t)}function qg(s,e){let t=nr(e,this.size,4);s.uniform4fv(this.addr,t)}function Yg(s,e){let t=nr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function $g(s,e){let t=nr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function jg(s,e){let t=nr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Kg(s,e){s.uniform1iv(this.addr,e)}function Jg(s,e){s.uniform2iv(this.addr,e)}function Zg(s,e){s.uniform3iv(this.addr,e)}function Qg(s,e){s.uniform4iv(this.addr,e)}function e0(s,e){s.uniform1uiv(this.addr,e)}function t0(s,e){s.uniform2uiv(this.addr,e)}function n0(s,e){s.uniform3uiv(this.addr,e)}function i0(s,e){s.uniform4uiv(this.addr,e)}function s0(s,e,t){let n=this.cache,i=e.length,r=Za(t,i);Lt(n,r)||(s.uniform1iv(this.addr,r),It(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Dd,r[o])}function r0(s,e,t){let n=this.cache,i=e.length,r=Za(t,i);Lt(n,r)||(s.uniform1iv(this.addr,r),It(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Id,r[o])}function o0(s,e,t){let n=this.cache,i=e.length,r=Za(t,i);Lt(n,r)||(s.uniform1iv(this.addr,r),It(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Fd,r[o])}function a0(s,e,t){let n=this.cache,i=e.length,r=Za(t,i);Lt(n,r)||(s.uniform1iv(this.addr,r),It(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Ld,r[o])}function l0(s){switch(s){case 5126:return Gg;case 35664:return Xg;case 35665:return Wg;case 35666:return qg;case 35674:return Yg;case 35675:return $g;case 35676:return jg;case 5124:case 35670:return Kg;case 35667:case 35671:return Jg;case 35668:case 35672:return Zg;case 35669:case 35673:return Qg;case 5125:return e0;case 36294:return t0;case 36295:return n0;case 36296:return i0;case 35678:case 36198:case 36298:case 36306:case 35682:return s0;case 35679:case 36299:case 36307:return r0;case 35680:case 36300:case 36308:case 36293:return o0;case 36289:case 36303:case 36311:case 36292:return a0}}var wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vg(t.type)}},Rc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=l0(t.type)}},Cc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Ec=/(\w+)(\])?(\[|\.)?/g;function vd(s,e){s.seq.push(e),s.map[e.id]=e}function c0(s,e,t){let n=s.name,i=n.length;for(Ec.lastIndex=0;;){let r=Ec.exec(n),o=Ec.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){vd(t,c===void 0?new wc(a,s,e):new Rc(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Cc(a),vd(t,u)),t=u}}}var er=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);c0(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function yd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var h0=37297,u0=0;function d0(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Md=new We;function f0(s){tt._getMatrix(Md,tt.workingColorSpace,s);let e=`mat3( ${Md.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(s)){case yr:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function bd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+d0(s.getShaderSource(e),a)}else return r}function p0(s,e){let t=f0(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function U0(s,e){let t;switch(e){case zu:t="Linear";break;case ku:t="Reinhard";break;case Hu:t="Cineon";break;case Vu:t="ACESFilmic";break;case Xu:t="AgX";break;case la:t="Neutral";break;case Gu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ka=new L;function m0(){tt.getLuminanceCoefficients(Ka);let s=Ka.x.toFixed(4),e=Ka.y.toFixed(4),t=Ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jr).join(`
`)}function _0(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function x0(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Jr(s){return s!==""}function Sd(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Td(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var v0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pc(s){return s.replace(v0,M0)}var y0=new Map;function M0(s,e){let t=Ke[e];if(t===void 0){let n=y0.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Pc(t)}var b0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ad(s){return s.replace(b0,S0)}function S0(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ed(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function T0(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Zl?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ea?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Yn&&(e="SHADOWMAP_TYPE_VSM"),e}function A0(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Qi:case es:e="ENVMAP_TYPE_CUBE";break;case Wr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function E0(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===es&&(e="ENVMAP_MODE_REFRACTION"),e}function w0(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case tc:e="ENVMAP_BLENDING_MULTIPLY";break;case Bu:e="ENVMAP_BLENDING_MIX";break;case Ou:e="ENVMAP_BLENDING_ADD";break}return e}function R0(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function C0(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=T0(t),c=A0(t),h=E0(t),u=w0(t),d=R0(t),f=g0(t),m=_0(r),_=i.createProgram(),U,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(U=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Jr).join(`
`),U.length>0&&(U+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Jr).join(`
`),p.length>0&&(p+=`
`)):(U=[Ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jr).join(`
`),p=[Ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==pi?U0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,p0("linearToOutputTexel",t.outputColorSpace),m0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Jr).join(`
`)),o=Pc(o),o=Sd(o,t),o=Td(o,t),a=Pc(a),a=Sd(a,t),a=Td(a,t),o=Ad(o),a=Ad(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,U=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+U,p=["#define varying in",t.glslVersion===pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let g=M+U+o,v=M+p+a,S=yd(i,i.VERTEX_SHADER,g),E=yd(i,i.FRAGMENT_SHADER,v);i.attachShader(_,S),i.attachShader(_,E),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function w(P){if(s.debug.checkShaderErrors){let F=i.getProgramInfoLog(_)||"",O=i.getShaderInfoLog(S)||"",G=i.getShaderInfoLog(E)||"",z=F.trim(),V=O.trim(),J=G.trim(),H=!0,ee=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,S,E);else{let se=bd(i,S,"vertex"),ae=bd(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+se+`
`+ae)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(V===""||J==="")&&(ee=!1);ee&&(P.diagnostics={runnable:H,programLog:z,vertexShader:{log:V,prefix:U},fragmentShader:{log:J,prefix:p}})}i.deleteShader(S),i.deleteShader(E),C=new er(i,_),b=x0(i,_)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,h0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=u0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=E,this}var P0=0,Dc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lc(e),t.set(e,n)),n}},Lc=class{constructor(e){this.id=P0++,this.code=e,this.usedTimes=0}};function D0(s,e,t,n,i,r,o){let a=new Is,l=new Dc,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function U(b,y,P,F,O){let G=F.fog,z=O.geometry,V=b.isMeshStandardMaterial?F.environment:null,J=(b.isMeshStandardMaterial?t:e).get(b.envMap||V),H=J&&J.mapping===Wr?J.image.height:null,ee=m[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let se=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ae=se!==void 0?se.length:0,me=0;z.morphAttributes.position!==void 0&&(me=1),z.morphAttributes.normal!==void 0&&(me=2),z.morphAttributes.color!==void 0&&(me=3);let He,Ne,Ie,B;if(ee){let Xe=jn[ee];He=Xe.vertexShader,Ne=Xe.fragmentShader}else He=b.vertexShader,Ne=b.fragmentShader,l.update(b),Ie=l.getVertexShaderID(b),B=l.getFragmentShaderID(b);let $=s.getRenderTarget(),D=s.state.buffers.depth.getReversed(),K=O.isInstancedMesh===!0,te=O.isBatchedMesh===!0,le=!!b.map,Se=!!b.matcap,A=!!J,De=!!b.aoMap,Te=!!b.lightMap,ge=!!b.bumpMap,pe=!!b.normalMap,Oe=!!b.displacementMap,ye=!!b.emissiveMap,ze=!!b.metalnessMap,st=!!b.roughnessMap,nt=b.anisotropy>0,R=b.clearcoat>0,x=b.dispersion>0,N=b.iridescence>0,X=b.sheen>0,j=b.transmission>0,Y=nt&&!!b.anisotropyMap,re=R&&!!b.clearcoatMap,ne=R&&!!b.clearcoatNormalMap,de=R&&!!b.clearcoatRoughnessMap,Ue=N&&!!b.iridescenceMap,oe=N&&!!b.iridescenceThicknessMap,fe=X&&!!b.sheenColorMap,Ee=X&&!!b.sheenRoughnessMap,we=!!b.specularMap,ve=!!b.specularColorMap,qe=!!b.specularIntensityMap,k=j&&!!b.transmissionMap,ce=j&&!!b.thicknessMap,_e=!!b.gradientMap,Ae=!!b.alphaMap,he=b.alphaTest>0,I=!!b.alphaHash,ie=!!b.extensions,xe=pi;b.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(xe=s.toneMapping);let Ye={shaderID:ee,shaderType:b.type,shaderName:b.name,vertexShader:He,fragmentShader:Ne,defines:b.defines,customVertexShaderID:Ie,customFragmentShaderID:B,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:te,batchingColor:te&&O._colorsTexture!==null,instancing:K,instancingColor:K&&O.instanceColor!==null,instancingMorph:K&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?s.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Vt,alphaToCoverage:!!b.alphaToCoverage,map:le,matcap:Se,envMap:A,envMapMode:A&&J.mapping,envMapCubeUVHeight:H,aoMap:De,lightMap:Te,bumpMap:ge,normalMap:pe,displacementMap:d&&Oe,emissiveMap:ye,normalMapObjectSpace:pe&&b.normalMapType===ju,normalMapTangentSpace:pe&&b.normalMapType===uc,metalnessMap:ze,roughnessMap:st,anisotropy:nt,anisotropyMap:Y,clearcoat:R,clearcoatMap:re,clearcoatNormalMap:ne,clearcoatRoughnessMap:de,dispersion:x,iridescence:N,iridescenceMap:Ue,iridescenceThicknessMap:oe,sheen:X,sheenColorMap:fe,sheenRoughnessMap:Ee,specularMap:we,specularColorMap:ve,specularIntensityMap:qe,transmission:j,transmissionMap:k,thicknessMap:ce,gradientMap:_e,opaque:b.transparent===!1&&b.blending===ri&&b.alphaToCoverage===!1,alphaMap:Ae,alphaTest:he,alphaHash:I,combine:b.combine,mapUv:le&&_(b.map.channel),aoMapUv:De&&_(b.aoMap.channel),lightMapUv:Te&&_(b.lightMap.channel),bumpMapUv:ge&&_(b.bumpMap.channel),normalMapUv:pe&&_(b.normalMap.channel),displacementMapUv:Oe&&_(b.displacementMap.channel),emissiveMapUv:ye&&_(b.emissiveMap.channel),metalnessMapUv:ze&&_(b.metalnessMap.channel),roughnessMapUv:st&&_(b.roughnessMap.channel),anisotropyMapUv:Y&&_(b.anisotropyMap.channel),clearcoatMapUv:re&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:ne&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&_(b.sheenRoughnessMap.channel),specularMapUv:we&&_(b.specularMap.channel),specularColorMapUv:ve&&_(b.specularColorMap.channel),specularIntensityMapUv:qe&&_(b.specularIntensityMap.channel),transmissionMapUv:k&&_(b.transmissionMap.channel),thicknessMapUv:ce&&_(b.thicknessMap.channel),alphaMapUv:Ae&&_(b.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(pe||nt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!z.attributes.uv&&(le||Ae),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:D,skinning:O.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:me,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:xe,decodeVideoTexture:le&&b.map.isVideoTexture===!0&&tt.getTransfer(b.map.colorSpace)===ct,decodeVideoTextureEmissive:ye&&b.emissiveMap.isVideoTexture===!0&&tt.getTransfer(b.emissiveMap.colorSpace)===ct,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ot,flipSided:b.side===Gt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ie&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&b.extensions.multiDraw===!0||te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ye.vertexUv1s=c.has(1),Ye.vertexUv2s=c.has(2),Ye.vertexUv3s=c.has(3),c.clear(),Ye}function p(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)y.push(P),y.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(M(y,b),g(y,b),y.push(s.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function M(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function g(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let y=m[b.type],P;if(y){let F=jn[y];P=Ya.clone(F.uniforms)}else P=b.uniforms;return P}function S(b,y){let P;for(let F=0,O=h.length;F<O;F++){let G=h[F];if(G.cacheKey===y){P=G,++P.usedTimes;break}}return P===void 0&&(P=new C0(s,y,b,r),h.push(P)),P}function E(b){if(--b.usedTimes===0){let y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function w(b){l.remove(b)}function C(){l.dispose()}return{getParameters:U,getProgramCacheKey:p,getUniforms:v,acquireProgram:S,releaseProgram:E,releaseShaderCache:w,programs:h,dispose:C}}function L0(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function I0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function wd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Rd(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,m,_,U){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:U},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=U),e++,p}function a(u,d,f,m,_,U){let p=o(u,d,f,m,_,U);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(u,d,f,m,_,U){let p=o(u,d,f,m,_,U);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||I0),n.length>1&&n.sort(d||wd),i.length>1&&i.sort(d||wd)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function F0(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Rd,s.set(n,[o])):i>=r.length?(o=new Rd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function N0(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Le};break;case"SpotLight":t={position:new L,direction:new L,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function B0(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var O0=0;function z0(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function k0(s){let e=new N0,t=B0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let i=new L,r=new Pe,o=new Pe;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,m=0,_=0,U=0,p=0,M=0,g=0,v=0,S=0,E=0,w=0;c.sort(z0);for(let b=0,y=c.length;b<y;b++){let P=c[b],F=P.color,O=P.intensity,G=P.distance,z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=F.r*O,u+=F.g*O,d+=F.b*O;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],O);w++}else if(P.isDirectionalLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let J=P.shadow,H=t.get(P);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=P.shadow.matrix,M++}n.directional[f]=V,f++}else if(P.isSpotLight){let V=e.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(F).multiplyScalar(O),V.distance=G,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[_]=V;let J=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,J.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[_]=J.matrix,P.castShadow){let H=t.get(P);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=z,v++}_++}else if(P.isRectAreaLight){let V=e.get(P);V.color.copy(F).multiplyScalar(O),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[U]=V,U++}else if(P.isPointLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let J=P.shadow,H=t.get(P);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,H.shadowCameraNear=J.camera.near,H.shadowCameraFar=J.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=P.shadow.matrix,g++}n.point[m]=V,m++}else if(P.isHemisphereLight){let V=e.get(P);V.skyColor.copy(P.color).multiplyScalar(O),V.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[p]=V,p++}}U>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==f||C.pointLength!==m||C.spotLength!==_||C.rectAreaLength!==U||C.hemiLength!==p||C.numDirectionalShadows!==M||C.numPointShadows!==g||C.numSpotShadows!==v||C.numSpotMaps!==S||C.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=U,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=v+S-E,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=w,C.directionalLength=f,C.pointLength=m,C.spotLength=_,C.rectAreaLength=U,C.hemiLength=p,C.numDirectionalShadows=M,C.numPointShadows=g,C.numSpotShadows=v,C.numSpotMaps=S,C.numLightProbes=w,n.version=O0++)}function l(c,h){let u=0,d=0,f=0,m=0,_=0,U=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let g=c[p];if(g.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(g.matrixWorld),i.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(U),u++}else if(g.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(U),v.direction.setFromMatrixPosition(g.matrixWorld),i.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(U),f++}else if(g.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(U),o.identity(),r.copy(g.matrixWorld),r.premultiply(U),o.extractRotation(r),v.halfWidth.set(g.width*.5,0,0),v.halfHeight.set(0,g.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(g.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(U),d++}else if(g.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(g.matrixWorld),v.direction.transformDirection(U),_++}}}return{setup:a,setupView:l,state:n}}function Cd(s){let e=new k0(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function H0(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Cd(s),e.set(i,[a])):r>=o.length?(a=new Cd(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var V0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,G0=`uniform sampler2D shadow_pass;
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
}`;function X0(s,e,t){let n=new Hs,i=new Fe,r=new Fe,o=new Ze,a=new Wo({depthPacking:$u}),l=new qo,c={},h=t.maxTextureSize,u={[Pn]:Gt,[Gt]:Pn,[ot]:ot},d=new it({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:V0,fragmentShader:G0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new $t;m.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Je(m,d),U=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zl;let p=this.type;this.render=function(E,w,C){if(U.enabled===!1||U.autoUpdate===!1&&U.needsUpdate===!1||E.length===0)return;let b=s.getRenderTarget(),y=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),F=s.state;F.setBlending(di),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let O=p!==Yn&&this.type===Yn,G=p===Yn&&this.type!==Yn;for(let z=0,V=E.length;z<V;z++){let J=E[z],H=J.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let ee=H.getFrameExtents();if(i.multiply(ee),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ee.x),i.x=r.x*ee.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ee.y),i.y=r.y*ee.y,H.mapSize.y=r.y)),H.map===null||O===!0||G===!0){let ae=this.type!==Yn?{minFilter:Ht,magFilter:Ht}:{};H.map!==null&&H.map.dispose(),H.map=new sn(i.x,i.y,ae),H.map.texture.name=J.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();let se=H.getViewportCount();for(let ae=0;ae<se;ae++){let me=H.getViewport(ae);o.set(r.x*me.x,r.y*me.y,r.x*me.z,r.y*me.w),F.viewport(o),H.updateMatrices(J,ae),n=H.getFrustum(),v(w,C,H.camera,J,this.type)}H.isPointLightShadow!==!0&&this.type===Yn&&M(H,C),H.needsUpdate=!1}p=this.type,U.needsUpdate=!1,s.setRenderTarget(b,y,P)};function M(E,w){let C=e.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new sn(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(w,null,C,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(w,null,C,f,_,null)}function g(E,w,C,b){let y=null,P=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)y=P;else if(y=C.isPointLight===!0?l:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let F=y.uuid,O=w.uuid,G=c[F];G===void 0&&(G={},c[F]=G);let z=G[O];z===void 0&&(z=y.clone(),G[O]=z,w.addEventListener("dispose",S)),y=z}if(y.visible=w.visible,y.wireframe=w.wireframe,b===Yn?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:u[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let F=s.properties.get(y);F.light=C}return y}function v(E,w,C,b,y){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===Yn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let O=e.update(E),G=E.material;if(Array.isArray(G)){let z=O.groups;for(let V=0,J=z.length;V<J;V++){let H=z[V],ee=G[H.materialIndex];if(ee&&ee.visible){let se=g(E,ee,b,y);E.onBeforeShadow(s,E,w,C,O,se,H),s.renderBufferDirect(C,null,O,se,E,H),E.onAfterShadow(s,E,w,C,O,se,H)}}}else if(G.visible){let z=g(E,G,b,y);E.onBeforeShadow(s,E,w,C,O,z,null),s.renderBufferDirect(C,null,O,z,E,null),E.onAfterShadow(s,E,w,C,O,z,null)}}let F=E.children;for(let O=0,G=F.length;O<G;O++)v(F[O],w,C,b,y)}function S(E){E.target.removeEventListener("dispose",S);for(let C in c){let b=c[C],y=E.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var W0={[ta]:na,[ia]:oa,[sa]:aa,[Xi]:ra,[na]:ta,[oa]:ia,[aa]:sa,[ra]:Xi};function q0(s,e){function t(){let k=!1,ce=new Ze,_e=null,Ae=new Ze(0,0,0,0);return{setMask:function(he){_e!==he&&!k&&(s.colorMask(he,he,he,he),_e=he)},setLocked:function(he){k=he},setClear:function(he,I,ie,xe,Ye){Ye===!0&&(he*=xe,I*=xe,ie*=xe),ce.set(he,I,ie,xe),Ae.equals(ce)===!1&&(s.clearColor(he,I,ie,xe),Ae.copy(ce))},reset:function(){k=!1,_e=null,Ae.set(-1,0,0,0)}}}function n(){let k=!1,ce=!1,_e=null,Ae=null,he=null;return{setReversed:function(I){if(ce!==I){let ie=e.get("EXT_clip_control");I?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),ce=I;let xe=he;he=null,this.setClear(xe)}},getReversed:function(){return ce},setTest:function(I){I?$(s.DEPTH_TEST):D(s.DEPTH_TEST)},setMask:function(I){_e!==I&&!k&&(s.depthMask(I),_e=I)},setFunc:function(I){if(ce&&(I=W0[I]),Ae!==I){switch(I){case ta:s.depthFunc(s.NEVER);break;case na:s.depthFunc(s.ALWAYS);break;case ia:s.depthFunc(s.LESS);break;case Xi:s.depthFunc(s.LEQUAL);break;case sa:s.depthFunc(s.EQUAL);break;case ra:s.depthFunc(s.GEQUAL);break;case oa:s.depthFunc(s.GREATER);break;case aa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ae=I}},setLocked:function(I){k=I},setClear:function(I){he!==I&&(ce&&(I=1-I),s.clearDepth(I),he=I)},reset:function(){k=!1,_e=null,Ae=null,he=null,ce=!1}}}function i(){let k=!1,ce=null,_e=null,Ae=null,he=null,I=null,ie=null,xe=null,Ye=null;return{setTest:function(Xe){k||(Xe?$(s.STENCIL_TEST):D(s.STENCIL_TEST))},setMask:function(Xe){ce!==Xe&&!k&&(s.stencilMask(Xe),ce=Xe)},setFunc:function(Xe,Ct,pt){(_e!==Xe||Ae!==Ct||he!==pt)&&(s.stencilFunc(Xe,Ct,pt),_e=Xe,Ae=Ct,he=pt)},setOp:function(Xe,Ct,pt){(I!==Xe||ie!==Ct||xe!==pt)&&(s.stencilOp(Xe,Ct,pt),I=Xe,ie=Ct,xe=pt)},setLocked:function(Xe){k=Xe},setClear:function(Xe){Ye!==Xe&&(s.clearStencil(Xe),Ye=Xe)},reset:function(){k=!1,ce=null,_e=null,Ae=null,he=null,I=null,ie=null,xe=null,Ye=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,_=!1,U=null,p=null,M=null,g=null,v=null,S=null,E=null,w=new Le(0,0,0),C=0,b=!1,y=null,P=null,F=null,O=null,G=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,J=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=J>=1):H.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=J>=2);let ee=null,se={},ae=s.getParameter(s.SCISSOR_BOX),me=s.getParameter(s.VIEWPORT),He=new Ze().fromArray(ae),Ne=new Ze().fromArray(me);function Ie(k,ce,_e,Ae){let he=new Uint8Array(4),I=s.createTexture();s.bindTexture(k,I),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ie=0;ie<_e;ie++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(ce,0,s.RGBA,1,1,Ae,0,s.RGBA,s.UNSIGNED_BYTE,he):s.texImage2D(ce+ie,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,he);return I}let B={};B[s.TEXTURE_2D]=Ie(s.TEXTURE_2D,s.TEXTURE_2D,1),B[s.TEXTURE_CUBE_MAP]=Ie(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[s.TEXTURE_2D_ARRAY]=Ie(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),B[s.TEXTURE_3D]=Ie(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(s.DEPTH_TEST),o.setFunc(Xi),ge(!1),pe(Jl),$(s.CULL_FACE),De(di);function $(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function D(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function K(k,ce){return u[k]!==ce?(s.bindFramebuffer(k,ce),u[k]=ce,k===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ce),k===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ce),!0):!1}function te(k,ce){let _e=f,Ae=!1;if(k){_e=d.get(ce),_e===void 0&&(_e=[],d.set(ce,_e));let he=k.textures;if(_e.length!==he.length||_e[0]!==s.COLOR_ATTACHMENT0){for(let I=0,ie=he.length;I<ie;I++)_e[I]=s.COLOR_ATTACHMENT0+I;_e.length=he.length,Ae=!0}}else _e[0]!==s.BACK&&(_e[0]=s.BACK,Ae=!0);Ae&&s.drawBuffers(_e)}function le(k){return m!==k?(s.useProgram(k),m=k,!0):!1}let Se={[Ei]:s.FUNC_ADD,[vu]:s.FUNC_SUBTRACT,[yu]:s.FUNC_REVERSE_SUBTRACT};Se[Mu]=s.MIN,Se[bu]=s.MAX;let A={[Su]:s.ZERO,[Tu]:s.ONE,[Au]:s.SRC_COLOR,[No]:s.SRC_ALPHA,[Du]:s.SRC_ALPHA_SATURATE,[Cu]:s.DST_COLOR,[wu]:s.DST_ALPHA,[Eu]:s.ONE_MINUS_SRC_COLOR,[Bo]:s.ONE_MINUS_SRC_ALPHA,[Pu]:s.ONE_MINUS_DST_COLOR,[Ru]:s.ONE_MINUS_DST_ALPHA,[Lu]:s.CONSTANT_COLOR,[Iu]:s.ONE_MINUS_CONSTANT_COLOR,[Fu]:s.CONSTANT_ALPHA,[Nu]:s.ONE_MINUS_CONSTANT_ALPHA};function De(k,ce,_e,Ae,he,I,ie,xe,Ye,Xe){if(k===di){_===!0&&(D(s.BLEND),_=!1);return}if(_===!1&&($(s.BLEND),_=!0),k!==xu){if(k!==U||Xe!==b){if((p!==Ei||v!==Ei)&&(s.blendEquation(s.FUNC_ADD),p=Ei,v=Ei),Xe)switch(k){case ri:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fi:s.blendFunc(s.ONE,s.ONE);break;case Ql:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ec:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ri:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ql:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ec:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}M=null,g=null,S=null,E=null,w.set(0,0,0),C=0,U=k,b=Xe}return}he=he||ce,I=I||_e,ie=ie||Ae,(ce!==p||he!==v)&&(s.blendEquationSeparate(Se[ce],Se[he]),p=ce,v=he),(_e!==M||Ae!==g||I!==S||ie!==E)&&(s.blendFuncSeparate(A[_e],A[Ae],A[I],A[ie]),M=_e,g=Ae,S=I,E=ie),(xe.equals(w)===!1||Ye!==C)&&(s.blendColor(xe.r,xe.g,xe.b,Ye),w.copy(xe),C=Ye),U=k,b=!1}function Te(k,ce){k.side===ot?D(s.CULL_FACE):$(s.CULL_FACE);let _e=k.side===Gt;ce&&(_e=!_e),ge(_e),k.blending===ri&&k.transparent===!1?De(di):De(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Ae=k.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ye(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?$(s.SAMPLE_ALPHA_TO_COVERAGE):D(s.SAMPLE_ALPHA_TO_COVERAGE)}function ge(k){y!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),y=k)}function pe(k){k!==gu?($(s.CULL_FACE),k!==P&&(k===Jl?s.cullFace(s.BACK):k===_u?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):D(s.CULL_FACE),P=k}function Oe(k){k!==F&&(V&&s.lineWidth(k),F=k)}function ye(k,ce,_e){k?($(s.POLYGON_OFFSET_FILL),(O!==ce||G!==_e)&&(s.polygonOffset(ce,_e),O=ce,G=_e)):D(s.POLYGON_OFFSET_FILL)}function ze(k){k?$(s.SCISSOR_TEST):D(s.SCISSOR_TEST)}function st(k){k===void 0&&(k=s.TEXTURE0+z-1),ee!==k&&(s.activeTexture(k),ee=k)}function nt(k,ce,_e){_e===void 0&&(ee===null?_e=s.TEXTURE0+z-1:_e=ee);let Ae=se[_e];Ae===void 0&&(Ae={type:void 0,texture:void 0},se[_e]=Ae),(Ae.type!==k||Ae.texture!==ce)&&(ee!==_e&&(s.activeTexture(_e),ee=_e),s.bindTexture(k,ce||B[k]),Ae.type=k,Ae.texture=ce)}function R(){let k=se[ee];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function x(){try{s.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function N(){try{s.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function X(){try{s.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function j(){try{s.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Y(){try{s.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function re(){try{s.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(){try{s.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function de(){try{s.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ue(){try{s.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{s.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function fe(k){He.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),He.copy(k))}function Ee(k){Ne.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),Ne.copy(k))}function we(k,ce){let _e=c.get(ce);_e===void 0&&(_e=new WeakMap,c.set(ce,_e));let Ae=_e.get(k);Ae===void 0&&(Ae=s.getUniformBlockIndex(ce,k.name),_e.set(k,Ae))}function ve(k,ce){let Ae=c.get(ce).get(k);l.get(ce)!==Ae&&(s.uniformBlockBinding(ce,Ae,k.__bindingPointIndex),l.set(ce,Ae))}function qe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ee=null,se={},u={},d=new WeakMap,f=[],m=null,_=!1,U=null,p=null,M=null,g=null,v=null,S=null,E=null,w=new Le(0,0,0),C=0,b=!1,y=null,P=null,F=null,O=null,G=null,He.set(0,0,s.canvas.width,s.canvas.height),Ne.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:D,bindFramebuffer:K,drawBuffers:te,useProgram:le,setBlending:De,setMaterial:Te,setFlipSided:ge,setCullFace:pe,setLineWidth:Oe,setPolygonOffset:ye,setScissorTest:ze,activeTexture:st,bindTexture:nt,unbindTexture:R,compressedTexImage2D:x,compressedTexImage3D:N,texImage2D:Ue,texImage3D:oe,updateUBOMapping:we,uniformBlockBinding:ve,texStorage2D:ne,texStorage3D:de,texSubImage2D:X,texSubImage3D:j,compressedTexSubImage2D:Y,compressedTexSubImage3D:re,scissor:fe,viewport:Ee,reset:qe}}function Y0(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,x){return f?new OffscreenCanvas(R,x):Ps("canvas")}function _(R,x,N){let X=1,j=nt(R);if((j.width>N||j.height>N)&&(X=N/Math.max(j.width,j.height)),X<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let Y=Math.floor(X*j.width),re=Math.floor(X*j.height);u===void 0&&(u=m(Y,re));let ne=x?m(Y,re):u;return ne.width=Y,ne.height=re,ne.getContext("2d").drawImage(R,0,0,Y,re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Y+"x"+re+")."),ne}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function U(R){return R.generateMipmaps}function p(R){s.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function g(R,x,N,X,j=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Y=x;if(x===s.RED&&(N===s.FLOAT&&(Y=s.R32F),N===s.HALF_FLOAT&&(Y=s.R16F),N===s.UNSIGNED_BYTE&&(Y=s.R8)),x===s.RED_INTEGER&&(N===s.UNSIGNED_BYTE&&(Y=s.R8UI),N===s.UNSIGNED_SHORT&&(Y=s.R16UI),N===s.UNSIGNED_INT&&(Y=s.R32UI),N===s.BYTE&&(Y=s.R8I),N===s.SHORT&&(Y=s.R16I),N===s.INT&&(Y=s.R32I)),x===s.RG&&(N===s.FLOAT&&(Y=s.RG32F),N===s.HALF_FLOAT&&(Y=s.RG16F),N===s.UNSIGNED_BYTE&&(Y=s.RG8)),x===s.RG_INTEGER&&(N===s.UNSIGNED_BYTE&&(Y=s.RG8UI),N===s.UNSIGNED_SHORT&&(Y=s.RG16UI),N===s.UNSIGNED_INT&&(Y=s.RG32UI),N===s.BYTE&&(Y=s.RG8I),N===s.SHORT&&(Y=s.RG16I),N===s.INT&&(Y=s.RG32I)),x===s.RGB_INTEGER&&(N===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),N===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),N===s.UNSIGNED_INT&&(Y=s.RGB32UI),N===s.BYTE&&(Y=s.RGB8I),N===s.SHORT&&(Y=s.RGB16I),N===s.INT&&(Y=s.RGB32I)),x===s.RGBA_INTEGER&&(N===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),N===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),N===s.UNSIGNED_INT&&(Y=s.RGBA32UI),N===s.BYTE&&(Y=s.RGBA8I),N===s.SHORT&&(Y=s.RGBA16I),N===s.INT&&(Y=s.RGBA32I)),x===s.RGB&&(N===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),N===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),x===s.RGBA){let re=j?yr:tt.getTransfer(X);N===s.FLOAT&&(Y=s.RGBA32F),N===s.HALF_FLOAT&&(Y=s.RGBA16F),N===s.UNSIGNED_BYTE&&(Y=re===ct?s.SRGB8_ALPHA8:s.RGBA8),N===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),N===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function v(R,x){let N;return R?x===null||x===$n||x===js?N=s.DEPTH24_STENCIL8:x===vn?N=s.DEPTH32F_STENCIL8:x===$s&&(N=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===$n||x===js?N=s.DEPTH_COMPONENT24:x===vn?N=s.DEPTH_COMPONENT32F:x===$s&&(N=s.DEPTH_COMPONENT16),N}function S(R,x){return U(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ht&&R.minFilter!==en?Math.log2(Math.max(x.width,x.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?x.mipmaps.length:1}function E(R){let x=R.target;x.removeEventListener("dispose",E),C(x),x.isVideoTexture&&h.delete(x)}function w(R){let x=R.target;x.removeEventListener("dispose",w),y(x)}function C(R){let x=n.get(R);if(x.__webglInit===void 0)return;let N=R.source,X=d.get(N);if(X){let j=X[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&b(R),Object.keys(X).length===0&&d.delete(N)}n.remove(R)}function b(R){let x=n.get(R);s.deleteTexture(x.__webglTexture);let N=R.source,X=d.get(N);delete X[x.__cacheKey],o.memory.textures--}function y(R){let x=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(x.__webglFramebuffer[X]))for(let j=0;j<x.__webglFramebuffer[X].length;j++)s.deleteFramebuffer(x.__webglFramebuffer[X][j]);else s.deleteFramebuffer(x.__webglFramebuffer[X]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[X])}else{if(Array.isArray(x.__webglFramebuffer))for(let X=0;X<x.__webglFramebuffer.length;X++)s.deleteFramebuffer(x.__webglFramebuffer[X]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let X=0;X<x.__webglColorRenderbuffer.length;X++)x.__webglColorRenderbuffer[X]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[X]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let N=R.textures;for(let X=0,j=N.length;X<j;X++){let Y=n.get(N[X]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(N[X])}n.remove(R)}let P=0;function F(){P=0}function O(){let R=P;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),P+=1,R}function G(R){let x=[];return x.push(R.wrapS),x.push(R.wrapT),x.push(R.wrapR||0),x.push(R.magFilter),x.push(R.minFilter),x.push(R.anisotropy),x.push(R.internalFormat),x.push(R.format),x.push(R.type),x.push(R.generateMipmaps),x.push(R.premultiplyAlpha),x.push(R.flipY),x.push(R.unpackAlignment),x.push(R.colorSpace),x.join()}function z(R,x){let N=n.get(R);if(R.isVideoTexture&&ze(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&N.__version!==R.version){let X=R.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(N,R,x);return}}else R.isExternalTexture&&(N.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,N.__webglTexture,s.TEXTURE0+x)}function V(R,x){let N=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&N.__version!==R.version){B(N,R,x);return}t.bindTexture(s.TEXTURE_2D_ARRAY,N.__webglTexture,s.TEXTURE0+x)}function J(R,x){let N=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&N.__version!==R.version){B(N,R,x);return}t.bindTexture(s.TEXTURE_3D,N.__webglTexture,s.TEXTURE0+x)}function H(R,x){let N=n.get(R);if(R.version>0&&N.__version!==R.version){$(N,R,x);return}t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+x)}let ee={[wi]:s.REPEAT,[Bn]:s.CLAMP_TO_EDGE,[Rs]:s.MIRRORED_REPEAT},se={[Ht]:s.NEAREST,[ua]:s.NEAREST_MIPMAP_NEAREST,[ts]:s.NEAREST_MIPMAP_LINEAR,[en]:s.LINEAR,[Ys]:s.LINEAR_MIPMAP_NEAREST,[Ln]:s.LINEAR_MIPMAP_LINEAR},ae={[Ku]:s.NEVER,[nd]:s.ALWAYS,[Ju]:s.LESS,[dc]:s.LEQUAL,[Zu]:s.EQUAL,[td]:s.GEQUAL,[Qu]:s.GREATER,[ed]:s.NOTEQUAL};function me(R,x){if(x.type===vn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===en||x.magFilter===Ys||x.magFilter===ts||x.magFilter===Ln||x.minFilter===en||x.minFilter===Ys||x.minFilter===ts||x.minFilter===Ln)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,ee[x.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,ee[x.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,ee[x.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,se[x.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,se[x.minFilter]),x.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,ae[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ht||x.minFilter!==ts&&x.minFilter!==Ln||x.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function He(R,x){let N=!1;R.__webglInit===void 0&&(R.__webglInit=!0,x.addEventListener("dispose",E));let X=x.source,j=d.get(X);j===void 0&&(j={},d.set(X,j));let Y=G(x);if(Y!==R.__cacheKey){j[Y]===void 0&&(j[Y]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,N=!0),j[Y].usedTimes++;let re=j[R.__cacheKey];re!==void 0&&(j[R.__cacheKey].usedTimes--,re.usedTimes===0&&b(x)),R.__cacheKey=Y,R.__webglTexture=j[Y].texture}return N}function Ne(R,x,N){return Math.floor(Math.floor(R/N)/x)}function Ie(R,x,N,X){let Y=R.updateRanges;if(Y.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,x.width,x.height,N,X,x.data);else{Y.sort((oe,fe)=>oe.start-fe.start);let re=0;for(let oe=1;oe<Y.length;oe++){let fe=Y[re],Ee=Y[oe],we=fe.start+fe.count,ve=Ne(Ee.start,x.width,4),qe=Ne(fe.start,x.width,4);Ee.start<=we+1&&ve===qe&&Ne(Ee.start+Ee.count-1,x.width,4)===ve?fe.count=Math.max(fe.count,Ee.start+Ee.count-fe.start):(++re,Y[re]=Ee)}Y.length=re+1;let ne=s.getParameter(s.UNPACK_ROW_LENGTH),de=s.getParameter(s.UNPACK_SKIP_PIXELS),Ue=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,x.width);for(let oe=0,fe=Y.length;oe<fe;oe++){let Ee=Y[oe],we=Math.floor(Ee.start/4),ve=Math.ceil(Ee.count/4),qe=we%x.width,k=Math.floor(we/x.width),ce=ve,_e=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,qe),s.pixelStorei(s.UNPACK_SKIP_ROWS,k),t.texSubImage2D(s.TEXTURE_2D,0,qe,k,ce,_e,N,X,x.data)}R.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ne),s.pixelStorei(s.UNPACK_SKIP_PIXELS,de),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ue)}}function B(R,x,N){let X=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(X=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(X=s.TEXTURE_3D);let j=He(R,x),Y=x.source;t.bindTexture(X,R.__webglTexture,s.TEXTURE0+N);let re=n.get(Y);if(Y.version!==re.__version||j===!0){t.activeTexture(s.TEXTURE0+N);let ne=tt.getPrimaries(tt.workingColorSpace),de=x.colorSpace===Ui?null:tt.getPrimaries(x.colorSpace),Ue=x.colorSpace===Ui||ne===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let oe=_(x.image,!1,i.maxTextureSize);oe=st(x,oe);let fe=r.convert(x.format,x.colorSpace),Ee=r.convert(x.type),we=g(x.internalFormat,fe,Ee,x.colorSpace,x.isVideoTexture);me(X,x);let ve,qe=x.mipmaps,k=x.isVideoTexture!==!0,ce=re.__version===void 0||j===!0,_e=Y.dataReady,Ae=S(x,oe);if(x.isDepthTexture)we=v(x.format===Ks,x.type),ce&&(k?t.texStorage2D(s.TEXTURE_2D,1,we,oe.width,oe.height):t.texImage2D(s.TEXTURE_2D,0,we,oe.width,oe.height,0,fe,Ee,null));else if(x.isDataTexture)if(qe.length>0){k&&ce&&t.texStorage2D(s.TEXTURE_2D,Ae,we,qe[0].width,qe[0].height);for(let he=0,I=qe.length;he<I;he++)ve=qe[he],k?_e&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,ve.width,ve.height,fe,Ee,ve.data):t.texImage2D(s.TEXTURE_2D,he,we,ve.width,ve.height,0,fe,Ee,ve.data);x.generateMipmaps=!1}else k?(ce&&t.texStorage2D(s.TEXTURE_2D,Ae,we,oe.width,oe.height),_e&&Ie(x,oe,fe,Ee)):t.texImage2D(s.TEXTURE_2D,0,we,oe.width,oe.height,0,fe,Ee,oe.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){k&&ce&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ae,we,qe[0].width,qe[0].height,oe.depth);for(let he=0,I=qe.length;he<I;he++)if(ve=qe[he],x.format!==pn)if(fe!==null)if(k){if(_e)if(x.layerUpdates.size>0){let ie=yc(ve.width,ve.height,x.format,x.type);for(let xe of x.layerUpdates){let Ye=ve.data.subarray(xe*ie/ve.data.BYTES_PER_ELEMENT,(xe+1)*ie/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,xe,ve.width,ve.height,1,fe,Ye)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,ve.width,ve.height,oe.depth,fe,ve.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,he,we,ve.width,ve.height,oe.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?_e&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,ve.width,ve.height,oe.depth,fe,Ee,ve.data):t.texImage3D(s.TEXTURE_2D_ARRAY,he,we,ve.width,ve.height,oe.depth,0,fe,Ee,ve.data)}else{k&&ce&&t.texStorage2D(s.TEXTURE_2D,Ae,we,qe[0].width,qe[0].height);for(let he=0,I=qe.length;he<I;he++)ve=qe[he],x.format!==pn?fe!==null?k?_e&&t.compressedTexSubImage2D(s.TEXTURE_2D,he,0,0,ve.width,ve.height,fe,ve.data):t.compressedTexImage2D(s.TEXTURE_2D,he,we,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?_e&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,ve.width,ve.height,fe,Ee,ve.data):t.texImage2D(s.TEXTURE_2D,he,we,ve.width,ve.height,0,fe,Ee,ve.data)}else if(x.isDataArrayTexture)if(k){if(ce&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ae,we,oe.width,oe.height,oe.depth),_e)if(x.layerUpdates.size>0){let he=yc(oe.width,oe.height,x.format,x.type);for(let I of x.layerUpdates){let ie=oe.data.subarray(I*he/oe.data.BYTES_PER_ELEMENT,(I+1)*he/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,I,oe.width,oe.height,1,fe,Ee,ie)}x.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,fe,Ee,oe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,we,oe.width,oe.height,oe.depth,0,fe,Ee,oe.data);else if(x.isData3DTexture)k?(ce&&t.texStorage3D(s.TEXTURE_3D,Ae,we,oe.width,oe.height,oe.depth),_e&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,fe,Ee,oe.data)):t.texImage3D(s.TEXTURE_3D,0,we,oe.width,oe.height,oe.depth,0,fe,Ee,oe.data);else if(x.isFramebufferTexture){if(ce)if(k)t.texStorage2D(s.TEXTURE_2D,Ae,we,oe.width,oe.height);else{let he=oe.width,I=oe.height;for(let ie=0;ie<Ae;ie++)t.texImage2D(s.TEXTURE_2D,ie,we,he,I,0,fe,Ee,null),he>>=1,I>>=1}}else if(qe.length>0){if(k&&ce){let he=nt(qe[0]);t.texStorage2D(s.TEXTURE_2D,Ae,we,he.width,he.height)}for(let he=0,I=qe.length;he<I;he++)ve=qe[he],k?_e&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,fe,Ee,ve):t.texImage2D(s.TEXTURE_2D,he,we,fe,Ee,ve);x.generateMipmaps=!1}else if(k){if(ce){let he=nt(oe);t.texStorage2D(s.TEXTURE_2D,Ae,we,he.width,he.height)}_e&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,fe,Ee,oe)}else t.texImage2D(s.TEXTURE_2D,0,we,fe,Ee,oe);U(x)&&p(X),re.__version=Y.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function $(R,x,N){if(x.image.length!==6)return;let X=He(R,x),j=x.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+N);let Y=n.get(j);if(j.version!==Y.__version||X===!0){t.activeTexture(s.TEXTURE0+N);let re=tt.getPrimaries(tt.workingColorSpace),ne=x.colorSpace===Ui?null:tt.getPrimaries(x.colorSpace),de=x.colorSpace===Ui||re===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Ue=x.isCompressedTexture||x.image[0].isCompressedTexture,oe=x.image[0]&&x.image[0].isDataTexture,fe=[];for(let I=0;I<6;I++)!Ue&&!oe?fe[I]=_(x.image[I],!0,i.maxCubemapSize):fe[I]=oe?x.image[I].image:x.image[I],fe[I]=st(x,fe[I]);let Ee=fe[0],we=r.convert(x.format,x.colorSpace),ve=r.convert(x.type),qe=g(x.internalFormat,we,ve,x.colorSpace),k=x.isVideoTexture!==!0,ce=Y.__version===void 0||X===!0,_e=j.dataReady,Ae=S(x,Ee);me(s.TEXTURE_CUBE_MAP,x);let he;if(Ue){k&&ce&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ae,qe,Ee.width,Ee.height);for(let I=0;I<6;I++){he=fe[I].mipmaps;for(let ie=0;ie<he.length;ie++){let xe=he[ie];x.format!==pn?we!==null?k?_e&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+I,ie,0,0,xe.width,xe.height,we,xe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+I,ie,qe,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+I,ie,0,0,xe.width,xe.height,we,ve,xe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+I,ie,qe,xe.width,xe.height,0,we,ve,xe.data)}}}else{if(he=x.mipmaps,k&&ce){he.length>0&&Ae++;let I=nt(fe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ae,qe,I.width,I.height)}for(let I=0;I<6;I++)if(oe){k?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,0,0,fe[I].width,fe[I].height,we,ve,fe[I].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,qe,fe[I].width,fe[I].height,0,we,ve,fe[I].data);for(let ie=0;ie<he.length;ie++){let Ye=he[ie].image[I].image;k?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+I,ie+1,0,0,Ye.width,Ye.height,we,ve,Ye.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+I,ie+1,qe,Ye.width,Ye.height,0,we,ve,Ye.data)}}else{k?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,0,0,we,ve,fe[I]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,qe,we,ve,fe[I]);for(let ie=0;ie<he.length;ie++){let xe=he[ie];k?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+I,ie+1,0,0,we,ve,xe.image[I]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+I,ie+1,qe,we,ve,xe.image[I])}}}U(x)&&p(s.TEXTURE_CUBE_MAP),Y.__version=j.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function D(R,x,N,X,j,Y){let re=r.convert(N.format,N.colorSpace),ne=r.convert(N.type),de=g(N.internalFormat,re,ne,N.colorSpace),Ue=n.get(x),oe=n.get(N);if(oe.__renderTarget=x,!Ue.__hasExternalTextures){let fe=Math.max(1,x.width>>Y),Ee=Math.max(1,x.height>>Y);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?t.texImage3D(j,Y,de,fe,Ee,x.depth,0,re,ne,null):t.texImage2D(j,Y,de,fe,Ee,0,re,ne,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),ye(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,X,j,oe.__webglTexture,0,Oe(x)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,X,j,oe.__webglTexture,Y),t.bindFramebuffer(s.FRAMEBUFFER,null)}function K(R,x,N){if(s.bindRenderbuffer(s.RENDERBUFFER,R),x.depthBuffer){let X=x.depthTexture,j=X&&X.isDepthTexture?X.type:null,Y=v(x.stencilBuffer,j),re=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=Oe(x);ye(x)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ne,Y,x.width,x.height):N?s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,Y,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,Y,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,R)}else{let X=x.textures;for(let j=0;j<X.length;j++){let Y=X[j],re=r.convert(Y.format,Y.colorSpace),ne=r.convert(Y.type),de=g(Y.internalFormat,re,ne,Y.colorSpace),Ue=Oe(x);N&&ye(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ue,de,x.width,x.height):ye(x)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ue,de,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,de,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function te(R,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(x.depthTexture);X.__renderTarget=x,(!X.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),z(x.depthTexture,0);let j=X.__webglTexture,Y=Oe(x);if(x.depthTexture.format===Cs)ye(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0);else if(x.depthTexture.format===Ks)ye(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function le(R){let x=n.get(R),N=R.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==R.depthTexture){let X=R.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),X){let j=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,X.removeEventListener("dispose",j)};X.addEventListener("dispose",j),x.__depthDisposeCallback=j}x.__boundDepthTexture=X}if(R.depthTexture&&!x.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");let X=R.texture.mipmaps;X&&X.length>0?te(x.__webglFramebuffer[0],R):te(x.__webglFramebuffer,R)}else if(N){x.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[X]),x.__webglDepthbuffer[X]===void 0)x.__webglDepthbuffer[X]=s.createRenderbuffer(),K(x.__webglDepthbuffer[X],R,!1);else{let j=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[X];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,Y)}}else{let X=R.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),K(x.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,Y)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Se(R,x,N){let X=n.get(R);x!==void 0&&D(X.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),N!==void 0&&le(R)}function A(R){let x=R.texture,N=n.get(R),X=n.get(x);R.addEventListener("dispose",w);let j=R.textures,Y=R.isWebGLCubeRenderTarget===!0,re=j.length>1;if(re||(X.__webglTexture===void 0&&(X.__webglTexture=s.createTexture()),X.__version=x.version,o.memory.textures++),Y){N.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer[ne]=[];for(let de=0;de<x.mipmaps.length;de++)N.__webglFramebuffer[ne][de]=s.createFramebuffer()}else N.__webglFramebuffer[ne]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer=[];for(let ne=0;ne<x.mipmaps.length;ne++)N.__webglFramebuffer[ne]=s.createFramebuffer()}else N.__webglFramebuffer=s.createFramebuffer();if(re)for(let ne=0,de=j.length;ne<de;ne++){let Ue=n.get(j[ne]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&ye(R)===!1){N.__webglMultisampledFramebuffer=s.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ne=0;ne<j.length;ne++){let de=j[ne];N.__webglColorRenderbuffer[ne]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,N.__webglColorRenderbuffer[ne]);let Ue=r.convert(de.format,de.colorSpace),oe=r.convert(de.type),fe=g(de.internalFormat,Ue,oe,de.colorSpace,R.isXRRenderTarget===!0),Ee=Oe(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ee,fe,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ne,s.RENDERBUFFER,N.__webglColorRenderbuffer[ne])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(N.__webglDepthRenderbuffer=s.createRenderbuffer(),K(N.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture),me(s.TEXTURE_CUBE_MAP,x);for(let ne=0;ne<6;ne++)if(x.mipmaps&&x.mipmaps.length>0)for(let de=0;de<x.mipmaps.length;de++)D(N.__webglFramebuffer[ne][de],R,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,de);else D(N.__webglFramebuffer[ne],R,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);U(x)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(re){for(let ne=0,de=j.length;ne<de;ne++){let Ue=j[ne],oe=n.get(Ue),fe=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(fe=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(fe,oe.__webglTexture),me(fe,Ue),D(N.__webglFramebuffer,R,Ue,s.COLOR_ATTACHMENT0+ne,fe,0),U(Ue)&&p(fe)}t.unbindTexture()}else{let ne=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ne=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ne,X.__webglTexture),me(ne,x),x.mipmaps&&x.mipmaps.length>0)for(let de=0;de<x.mipmaps.length;de++)D(N.__webglFramebuffer[de],R,x,s.COLOR_ATTACHMENT0,ne,de);else D(N.__webglFramebuffer,R,x,s.COLOR_ATTACHMENT0,ne,0);U(x)&&p(ne),t.unbindTexture()}R.depthBuffer&&le(R)}function De(R){let x=R.textures;for(let N=0,X=x.length;N<X;N++){let j=x[N];if(U(j)){let Y=M(R),re=n.get(j).__webglTexture;t.bindTexture(Y,re),p(Y),t.unbindTexture()}}}let Te=[],ge=[];function pe(R){if(R.samples>0){if(ye(R)===!1){let x=R.textures,N=R.width,X=R.height,j=s.COLOR_BUFFER_BIT,Y=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=n.get(R),ne=x.length>1;if(ne)for(let Ue=0;Ue<x.length;Ue++)t.bindFramebuffer(s.FRAMEBUFFER,re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer);let de=R.texture.mipmaps;de&&de.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let Ue=0;Ue<x.length;Ue++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),ne){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,re.__webglColorRenderbuffer[Ue]);let oe=n.get(x[Ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,oe,0)}s.blitFramebuffer(0,0,N,X,0,0,N,X,j,s.NEAREST),l===!0&&(Te.length=0,ge.length=0,Te.push(s.COLOR_ATTACHMENT0+Ue),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Te.push(Y),ge.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ge)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ne)for(let Ue=0;Ue<x.length;Ue++){t.bindFramebuffer(s.FRAMEBUFFER,re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,re.__webglColorRenderbuffer[Ue]);let oe=n.get(x[Ue]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,oe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let x=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function Oe(R){return Math.min(i.maxSamples,R.samples)}function ye(R){let x=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ze(R){let x=o.render.frame;h.get(R)!==x&&(h.set(R,x),R.update())}function st(R,x){let N=R.colorSpace,X=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||N!==Vt&&N!==Ui&&(tt.getTransfer(N)===ct?(X!==pn||j!==fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),x}function nt(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=F,this.setTexture2D=z,this.setTexture2DArray=V,this.setTexture3D=J,this.setTextureCube=H,this.rebindTextures=Se,this.setupRenderTarget=A,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=D,this.useMultisampledRTT=ye}function $0(s,e){function t(n,i=Ui){let r,o=tt.getTransfer(i);if(n===fn)return s.UNSIGNED_BYTE;if(n===fa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===pa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===rc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===oc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===ic)return s.BYTE;if(n===sc)return s.SHORT;if(n===$s)return s.UNSIGNED_SHORT;if(n===da)return s.INT;if(n===$n)return s.UNSIGNED_INT;if(n===vn)return s.FLOAT;if(n===In)return s.HALF_FLOAT;if(n===ac)return s.ALPHA;if(n===lc)return s.RGB;if(n===pn)return s.RGBA;if(n===Cs)return s.DEPTH_COMPONENT;if(n===Ks)return s.DEPTH_STENCIL;if(n===Ua)return s.RED;if(n===ma)return s.RED_INTEGER;if(n===cc)return s.RG;if(n===ga)return s.RG_INTEGER;if(n===_a)return s.RGBA_INTEGER;if(n===qr||n===Yr||n===$r||n===jr)if(o===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xa||n===va||n===ya||n===Ma)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ma)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ba||n===Sa||n===Ta)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ba||n===Sa)return o===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ta)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Aa||n===Ea||n===wa||n===Ra||n===Ca||n===Pa||n===Da||n===La||n===Ia||n===Fa||n===Na||n===Ba||n===Oa||n===za)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Aa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ea)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ra)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ca)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Da)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===La)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ia)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Na)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ba)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===za)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ka||n===Ha||n===Va)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ka)return o===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ha)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Va)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ga||n===Xa||n===Wa||n===qa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ga)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var j0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K0=`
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

}`,Ic=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new it({vertexShader:j0,fragmentShader:K0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new mt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fc=class extends zn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,_=typeof XRWebGLBinding!="undefined",U=new Ic,p={},M=t.getContextAttributes(),g=null,v=null,S=[],E=[],w=new Fe,C=null,b=new St;b.viewport=new Ze;let y=new St;y.viewport=new Ze;let P=[b,y],F=new Qo,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let $=S[B];return $===void 0&&($=new Bs,S[B]=$),$.getTargetRaySpace()},this.getControllerGrip=function(B){let $=S[B];return $===void 0&&($=new Bs,S[B]=$),$.getGripSpace()},this.getHand=function(B){let $=S[B];return $===void 0&&($=new Bs,S[B]=$),$.getHandSpace()};function z(B){let $=E.indexOf(B.inputSource);if($===-1)return;let D=S[$];D!==void 0&&(D.update(B.inputSource,B.frame,c||o),D.dispatchEvent({type:B.type,data:B.inputSource}))}function V(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",J);for(let B=0;B<S.length;B++){let $=E[B];$!==null&&(E[B]=null,S[B].disconnect($))}O=null,G=null,U.reset();for(let B in p)delete p[B];e.setRenderTarget(g),f=null,d=null,u=null,i=null,v=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(g=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",V),i.addEventListener("inputsourceschange",J),M.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let D=null,K=null,te=null;M.depth&&(te=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,D=M.stencil?Ks:Cs,K=M.stencil?js:$n);let le={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(le),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new sn(d.textureWidth,d.textureHeight,{format:pn,type:fn,depthTexture:new ji(d.textureWidth,d.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,D),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let D={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,D),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new sn(f.framebufferWidth,f.framebufferHeight,{format:pn,type:fn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ie.setContext(i),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return U.getDepthTexture()};function J(B){for(let $=0;$<B.removed.length;$++){let D=B.removed[$],K=E.indexOf(D);K>=0&&(E[K]=null,S[K].disconnect(D))}for(let $=0;$<B.added.length;$++){let D=B.added[$],K=E.indexOf(D);if(K===-1){for(let le=0;le<S.length;le++)if(le>=E.length){E.push(D),K=le;break}else if(E[le]===null){E[le]=D,K=le;break}if(K===-1)break}let te=S[K];te&&te.connect(D)}}let H=new L,ee=new L;function se(B,$,D){H.setFromMatrixPosition($.matrixWorld),ee.setFromMatrixPosition(D.matrixWorld);let K=H.distanceTo(ee),te=$.projectionMatrix.elements,le=D.projectionMatrix.elements,Se=te[14]/(te[10]-1),A=te[14]/(te[10]+1),De=(te[9]+1)/te[5],Te=(te[9]-1)/te[5],ge=(te[8]-1)/te[0],pe=(le[8]+1)/le[0],Oe=Se*ge,ye=Se*pe,ze=K/(-ge+pe),st=ze*-ge;if($.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(st),B.translateZ(ze),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),te[10]===-1)B.projectionMatrix.copy($.projectionMatrix),B.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let nt=Se+ze,R=A+ze,x=Oe-st,N=ye+(K-st),X=De*A/R*nt,j=Te*A/R*nt;B.projectionMatrix.makePerspective(x,N,X,j,nt,R),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function ae(B,$){$===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices($.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;let $=B.near,D=B.far;U.texture!==null&&(U.depthNear>0&&($=U.depthNear),U.depthFar>0&&(D=U.depthFar)),F.near=y.near=b.near=$,F.far=y.far=b.far=D,(O!==F.near||G!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),O=F.near,G=F.far),F.layers.mask=B.layers.mask|6,b.layers.mask=F.layers.mask&3,y.layers.mask=F.layers.mask&5;let K=B.parent,te=F.cameras;ae(F,K);for(let le=0;le<te.length;le++)ae(te[le],K);te.length===2?se(F,b,y):F.projectionMatrix.copy(b.projectionMatrix),me(B,F,K)};function me(B,$,D){D===null?B.matrix.copy($.matrixWorld):(B.matrix.copy(D.matrixWorld),B.matrix.invert(),B.matrix.multiply($.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy($.projectionMatrix),B.projectionMatrixInverse.copy($.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Yi*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(B){l=B,d!==null&&(d.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return U.texture!==null},this.getDepthSensingMesh=function(){return U.getMesh(F)},this.getCameraTexture=function(B){return p[B]};let He=null;function Ne(B,$){if(h=$.getViewerPose(c||o),m=$,h!==null){let D=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let K=!1;D.length!==F.cameras.length&&(F.cameras.length=0,K=!0);for(let A=0;A<D.length;A++){let De=D[A],Te=null;if(f!==null)Te=f.getViewport(De);else{let pe=u.getViewSubImage(d,De);Te=pe.viewport,A===0&&(e.setRenderTargetTextures(v,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(v))}let ge=P[A];ge===void 0&&(ge=new St,ge.layers.enable(A),ge.viewport=new Ze,P[A]=ge),ge.matrix.fromArray(De.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(De.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(Te.x,Te.y,Te.width,Te.height),A===0&&(F.matrix.copy(ge.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),K===!0&&F.cameras.push(ge)}let te=i.enabledFeatures;if(te&&te.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let A=u.getDepthInformation(D[0]);A&&A.isValid&&A.texture&&U.init(A,i.renderState)}if(te&&te.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let A=0;A<D.length;A++){let De=D[A].camera;if(De){let Te=p[De];Te||(Te=new Fr,p[De]=Te);let ge=u.getCameraImage(De);Te.sourceTexture=ge}}}}for(let D=0;D<S.length;D++){let K=E[D],te=S[D];K!==null&&te!==void 0&&te.update(K,$,c||o)}He&&He(B,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),m=null}let Ie=new Pd;Ie.setAnimationLoop(Ne),this.setAnimationLoop=function(B){He=B},this.dispose=function(){}}},ss=new Yt,J0=new Pe;function Z0(s,e){function t(U,p){U.matrixAutoUpdate===!0&&U.updateMatrix(),p.value.copy(U.matrix)}function n(U,p){p.color.getRGB(U.fogColor.value,gc(s)),p.isFog?(U.fogNear.value=p.near,U.fogFar.value=p.far):p.isFogExp2&&(U.fogDensity.value=p.density)}function i(U,p,M,g,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(U,p):p.isMeshToonMaterial?(r(U,p),u(U,p)):p.isMeshPhongMaterial?(r(U,p),h(U,p)):p.isMeshStandardMaterial?(r(U,p),d(U,p),p.isMeshPhysicalMaterial&&f(U,p,v)):p.isMeshMatcapMaterial?(r(U,p),m(U,p)):p.isMeshDepthMaterial?r(U,p):p.isMeshDistanceMaterial?(r(U,p),_(U,p)):p.isMeshNormalMaterial?r(U,p):p.isLineBasicMaterial?(o(U,p),p.isLineDashedMaterial&&a(U,p)):p.isPointsMaterial?l(U,p,M,g):p.isSpriteMaterial?c(U,p):p.isShadowMaterial?(U.color.value.copy(p.color),U.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(U,p){U.opacity.value=p.opacity,p.color&&U.diffuse.value.copy(p.color),p.emissive&&U.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(U.map.value=p.map,t(p.map,U.mapTransform)),p.alphaMap&&(U.alphaMap.value=p.alphaMap,t(p.alphaMap,U.alphaMapTransform)),p.bumpMap&&(U.bumpMap.value=p.bumpMap,t(p.bumpMap,U.bumpMapTransform),U.bumpScale.value=p.bumpScale,p.side===Gt&&(U.bumpScale.value*=-1)),p.normalMap&&(U.normalMap.value=p.normalMap,t(p.normalMap,U.normalMapTransform),U.normalScale.value.copy(p.normalScale),p.side===Gt&&U.normalScale.value.negate()),p.displacementMap&&(U.displacementMap.value=p.displacementMap,t(p.displacementMap,U.displacementMapTransform),U.displacementScale.value=p.displacementScale,U.displacementBias.value=p.displacementBias),p.emissiveMap&&(U.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,U.emissiveMapTransform)),p.specularMap&&(U.specularMap.value=p.specularMap,t(p.specularMap,U.specularMapTransform)),p.alphaTest>0&&(U.alphaTest.value=p.alphaTest);let M=e.get(p),g=M.envMap,v=M.envMapRotation;g&&(U.envMap.value=g,ss.copy(v),ss.x*=-1,ss.y*=-1,ss.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),U.envMapRotation.value.setFromMatrix4(J0.makeRotationFromEuler(ss)),U.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,U.reflectivity.value=p.reflectivity,U.ior.value=p.ior,U.refractionRatio.value=p.refractionRatio),p.lightMap&&(U.lightMap.value=p.lightMap,U.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,U.lightMapTransform)),p.aoMap&&(U.aoMap.value=p.aoMap,U.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,U.aoMapTransform))}function o(U,p){U.diffuse.value.copy(p.color),U.opacity.value=p.opacity,p.map&&(U.map.value=p.map,t(p.map,U.mapTransform))}function a(U,p){U.dashSize.value=p.dashSize,U.totalSize.value=p.dashSize+p.gapSize,U.scale.value=p.scale}function l(U,p,M,g){U.diffuse.value.copy(p.color),U.opacity.value=p.opacity,U.size.value=p.size*M,U.scale.value=g*.5,p.map&&(U.map.value=p.map,t(p.map,U.uvTransform)),p.alphaMap&&(U.alphaMap.value=p.alphaMap,t(p.alphaMap,U.alphaMapTransform)),p.alphaTest>0&&(U.alphaTest.value=p.alphaTest)}function c(U,p){U.diffuse.value.copy(p.color),U.opacity.value=p.opacity,U.rotation.value=p.rotation,p.map&&(U.map.value=p.map,t(p.map,U.mapTransform)),p.alphaMap&&(U.alphaMap.value=p.alphaMap,t(p.alphaMap,U.alphaMapTransform)),p.alphaTest>0&&(U.alphaTest.value=p.alphaTest)}function h(U,p){U.specular.value.copy(p.specular),U.shininess.value=Math.max(p.shininess,1e-4)}function u(U,p){p.gradientMap&&(U.gradientMap.value=p.gradientMap)}function d(U,p){U.metalness.value=p.metalness,p.metalnessMap&&(U.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,U.metalnessMapTransform)),U.roughness.value=p.roughness,p.roughnessMap&&(U.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,U.roughnessMapTransform)),p.envMap&&(U.envMapIntensity.value=p.envMapIntensity)}function f(U,p,M){U.ior.value=p.ior,p.sheen>0&&(U.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),U.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(U.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,U.sheenColorMapTransform)),p.sheenRoughnessMap&&(U.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,U.sheenRoughnessMapTransform))),p.clearcoat>0&&(U.clearcoat.value=p.clearcoat,U.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(U.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,U.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(U.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,U.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(U.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,U.clearcoatNormalMapTransform),U.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Gt&&U.clearcoatNormalScale.value.negate())),p.dispersion>0&&(U.dispersion.value=p.dispersion),p.iridescence>0&&(U.iridescence.value=p.iridescence,U.iridescenceIOR.value=p.iridescenceIOR,U.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],U.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(U.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,U.iridescenceMapTransform)),p.iridescenceThicknessMap&&(U.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,U.iridescenceThicknessMapTransform))),p.transmission>0&&(U.transmission.value=p.transmission,U.transmissionSamplerMap.value=M.texture,U.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(U.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,U.transmissionMapTransform)),U.thickness.value=p.thickness,p.thicknessMap&&(U.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,U.thicknessMapTransform)),U.attenuationDistance.value=p.attenuationDistance,U.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(U.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(U.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,U.anisotropyMapTransform))),U.specularIntensity.value=p.specularIntensity,U.specularColor.value.copy(p.specularColor),p.specularColorMap&&(U.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,U.specularColorMapTransform)),p.specularIntensityMap&&(U.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,U.specularIntensityMapTransform))}function m(U,p){p.matcap&&(U.matcap.value=p.matcap)}function _(U,p){let M=e.get(p).light;U.referencePosition.value.setFromMatrixPosition(M.matrixWorld),U.nearDistance.value=M.shadow.camera.near,U.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Q0(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,g){let v=g.program;n.uniformBlockBinding(M,v)}function c(M,g){let v=i[M.id];v===void 0&&(m(M),v=h(M),i[M.id]=v,M.addEventListener("dispose",U));let S=g.program;n.updateUBOMapping(M,S);let E=e.render.frame;r[M.id]!==E&&(d(M),r[M.id]=E)}function h(M){let g=u();M.__bindingPointIndex=g;let v=s.createBuffer(),S=M.__size,E=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,S,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,g,v),v}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let g=i[M.id],v=M.uniforms,S=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,g);for(let E=0,w=v.length;E<w;E++){let C=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,y=C.length;b<y;b++){let P=C[b];if(f(P,E,b,S)===!0){let F=P.__offset,O=Array.isArray(P.value)?P.value:[P.value],G=0;for(let z=0;z<O.length;z++){let V=O[z],J=_(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,F+G,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,G),G+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(M,g,v,S){let E=M.value,w=g+"_"+v;if(S[w]===void 0)return typeof E=="number"||typeof E=="boolean"?S[w]=E:S[w]=E.clone(),!0;{let C=S[w];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return S[w]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function m(M){let g=M.uniforms,v=0,S=16;for(let w=0,C=g.length;w<C;w++){let b=Array.isArray(g[w])?g[w]:[g[w]];for(let y=0,P=b.length;y<P;y++){let F=b[y],O=Array.isArray(F.value)?F.value:[F.value];for(let G=0,z=O.length;G<z;G++){let V=O[G],J=_(V),H=v%S,ee=H%J.boundary,se=H+ee;v+=ee,se!==0&&S-se<J.storage&&(v+=S-se),F.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=J.storage}}}let E=v%S;return E>0&&(v+=S-E),M.__size=v,M.__cache={},this}function _(M){let g={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(g.boundary=4,g.storage=4):M.isVector2?(g.boundary=8,g.storage=8):M.isVector3||M.isColor?(g.boundary=16,g.storage=12):M.isVector4?(g.boundary=16,g.storage=16):M.isMatrix3?(g.boundary=48,g.storage=48):M.isMatrix4?(g.boundary=64,g.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),g}function U(M){let g=M.target;g.removeEventListener("dispose",U);let v=o.indexOf(g.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[g.id]),delete i[g.id],delete r[g.id]}function p(){for(let M in i)s.deleteBuffer(i[M]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var tr=class{constructor(e={}){let{canvas:t=id(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),_=new Int32Array(4),U=null,p=null,M=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,S=!1;this._outputColorSpace=Mt;let E=0,w=0,C=null,b=-1,y=null,P=new Ze,F=new Ze,O=null,G=new Le(0),z=0,V=t.width,J=t.height,H=1,ee=null,se=null,ae=new Ze(0,0,V,J),me=new Ze(0,0,V,J),He=!1,Ne=new Hs,Ie=!1,B=!1,$=new Pe,D=new L,K=new Ze,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function Se(){return C===null?H:1}let A=n;function De(T,W){return t.getContext(T,W)}try{let T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",he,!1),A===null){let W="webgl2";if(A=De(W,T),A===null)throw De(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Te,ge,pe,Oe,ye,ze,st,nt,R,x,N,X,j,Y,re,ne,de,Ue,oe,fe,Ee,we,ve,qe;function k(){Te=new gg(A),Te.init(),we=new $0(A,Te),ge=new hg(A,Te,e,we),pe=new q0(A,Te),ge.reversedDepthBuffer&&d&&pe.buffers.depth.setReversed(!0),Oe=new vg(A),ye=new L0,ze=new Y0(A,Te,pe,ye,ge,we,Oe),st=new dg(v),nt=new mg(v),R=new Ap(A),ve=new lg(A,R),x=new _g(A,R,Oe,ve),N=new Mg(A,x,R,Oe),oe=new yg(A,ge,ze),ne=new ug(ye),X=new D0(v,st,nt,Te,ge,ve,ne),j=new Z0(v,ye),Y=new F0,re=new H0(Te),Ue=new ag(v,st,nt,pe,N,f,l),de=new X0(v,N,ge),qe=new Q0(A,Oe,ge,pe),fe=new cg(A,Te,Oe),Ee=new xg(A,Te,Oe),Oe.programs=X.programs,v.capabilities=ge,v.extensions=Te,v.properties=ye,v.renderLists=Y,v.shadowMap=de,v.state=pe,v.info=Oe}k();let ce=new Fc(v,A);this.xr=ce,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let T=Te.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Te.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(T){T!==void 0&&(H=T,this.setSize(V,J,!1))},this.getSize=function(T){return T.set(V,J)},this.setSize=function(T,W,Z=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,J=W,t.width=Math.floor(T*H),t.height=Math.floor(W*H),Z===!0&&(t.style.width=T+"px",t.style.height=W+"px"),this.setViewport(0,0,T,W)},this.getDrawingBufferSize=function(T){return T.set(V*H,J*H).floor()},this.setDrawingBufferSize=function(T,W,Z){V=T,J=W,H=Z,t.width=Math.floor(T*Z),t.height=Math.floor(W*Z),this.setViewport(0,0,T,W)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(ae)},this.setViewport=function(T,W,Z,Q){T.isVector4?ae.set(T.x,T.y,T.z,T.w):ae.set(T,W,Z,Q),pe.viewport(P.copy(ae).multiplyScalar(H).round())},this.getScissor=function(T){return T.copy(me)},this.setScissor=function(T,W,Z,Q){T.isVector4?me.set(T.x,T.y,T.z,T.w):me.set(T,W,Z,Q),pe.scissor(F.copy(me).multiplyScalar(H).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(T){pe.setScissorTest(He=T)},this.setOpaqueSort=function(T){ee=T},this.setTransparentSort=function(T){se=T},this.getClearColor=function(T){return T.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(T=!0,W=!0,Z=!0){let Q=0;if(T){let q=!1;if(C!==null){let ue=C.texture.format;q=ue===_a||ue===ga||ue===ma}if(q){let ue=C.texture.type,be=ue===fn||ue===$n||ue===$s||ue===js||ue===fa||ue===pa,Ce=Ue.getClearColor(),Re=Ue.getClearAlpha(),Ve=Ce.r,Ge=Ce.g,Be=Ce.b;be?(m[0]=Ve,m[1]=Ge,m[2]=Be,m[3]=Re,A.clearBufferuiv(A.COLOR,0,m)):(_[0]=Ve,_[1]=Ge,_[2]=Be,_[3]=Re,A.clearBufferiv(A.COLOR,0,_))}else Q|=A.COLOR_BUFFER_BIT}W&&(Q|=A.DEPTH_BUFFER_BIT),Z&&(Q|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Ue.dispose(),Y.dispose(),re.dispose(),ye.dispose(),st.dispose(),nt.dispose(),N.dispose(),ve.dispose(),qe.dispose(),X.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",pt),ce.removeEventListener("sessionend",Sn),xt.stop()};function _e(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let T=Oe.autoReset,W=de.enabled,Z=de.autoUpdate,Q=de.needsUpdate,q=de.type;k(),Oe.autoReset=T,de.enabled=W,de.autoUpdate=Z,de.needsUpdate=Q,de.type=q}function he(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function I(T){let W=T.target;W.removeEventListener("dispose",I),ie(W)}function ie(T){xe(T),ye.remove(T)}function xe(T){let W=ye.get(T).programs;W!==void 0&&(W.forEach(function(Z){X.releaseProgram(Z)}),T.isShaderMaterial&&X.releaseShaderCache(T))}this.renderBufferDirect=function(T,W,Z,Q,q,ue){W===null&&(W=te);let be=q.isMesh&&q.matrixWorld.determinant()<0,Ce=vf(T,W,Z,Q,q);pe.setMaterial(Q,be);let Re=Z.index,Ve=1;if(Q.wireframe===!0){if(Re=x.getWireframeAttribute(Z),Re===void 0)return;Ve=2}let Ge=Z.drawRange,Be=Z.attributes.position,et=Ge.start*Ve,ht=(Ge.start+Ge.count)*Ve;ue!==null&&(et=Math.max(et,ue.start*Ve),ht=Math.min(ht,(ue.start+ue.count)*Ve)),Re!==null?(et=Math.max(et,0),ht=Math.min(ht,Re.count)):Be!=null&&(et=Math.max(et,0),ht=Math.min(ht,Be.count));let bt=ht-et;if(bt<0||bt===1/0)return;ve.setup(q,Q,Ce,Z,Re);let Ut,dt=fe;if(Re!==null&&(Ut=R.get(Re),dt=Ee,dt.setIndex(Ut)),q.isMesh)Q.wireframe===!0?(pe.setLineWidth(Q.wireframeLinewidth*Se()),dt.setMode(A.LINES)):dt.setMode(A.TRIANGLES);else if(q.isLine){let ke=Q.linewidth;ke===void 0&&(ke=1),pe.setLineWidth(ke*Se()),q.isLineSegments?dt.setMode(A.LINES):q.isLineLoop?dt.setMode(A.LINE_LOOP):dt.setMode(A.LINE_STRIP)}else q.isPoints?dt.setMode(A.POINTS):q.isSprite&&dt.setMode(A.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Ds("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Te.get("WEBGL_multi_draw"))dt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let ke=q._multiDrawStarts,vt=q._multiDrawCounts,rt=q._multiDrawCount,ln=Re?R.get(Re).bytesPerElement:1,fs=ye.get(Q).currentProgram.getUniforms();for(let cn=0;cn<rt;cn++)fs.setValue(A,"_gl_DrawID",cn),dt.render(ke[cn]/ln,vt[cn])}else if(q.isInstancedMesh)dt.renderInstances(et,bt,q.count);else if(Z.isInstancedBufferGeometry){let ke=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,vt=Math.min(Z.instanceCount,ke);dt.renderInstances(et,bt,vt)}else dt.render(et,bt)};function Ye(T,W,Z){T.transparent===!0&&T.side===ot&&T.forceSinglePass===!1?(T.side=Gt,T.needsUpdate=!0,lo(T,W,Z),T.side=Pn,T.needsUpdate=!0,lo(T,W,Z),T.side=ot):lo(T,W,Z)}this.compile=function(T,W,Z=null){Z===null&&(Z=T),p=re.get(Z),p.init(W),g.push(p),Z.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),T!==Z&&T.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let Q=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ue=q.material;if(ue)if(Array.isArray(ue))for(let be=0;be<ue.length;be++){let Ce=ue[be];Ye(Ce,Z,q),Q.add(Ce)}else Ye(ue,Z,q),Q.add(ue)}),p=g.pop(),Q},this.compileAsync=function(T,W,Z=null){let Q=this.compile(T,W,Z);return new Promise(q=>{function ue(){if(Q.forEach(function(be){ye.get(be).currentProgram.isReady()&&Q.delete(be)}),Q.size===0){q(T);return}setTimeout(ue,10)}Te.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Xe=null;function Ct(T){Xe&&Xe(T)}function pt(){xt.stop()}function Sn(){xt.start()}let xt=new Pd;xt.setAnimationLoop(Ct),typeof self!="undefined"&&xt.setContext(self),this.setAnimationLoop=function(T){Xe=T,ce.setAnimationLoop(T),T===null?xt.stop():xt.start()},ce.addEventListener("sessionstart",pt),ce.addEventListener("sessionend",Sn),this.render=function(T,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(W),W=ce.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,W,C),p=re.get(T,g.length),p.init(W),g.push(p),$.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Ne.setFromProjectionMatrix($,Rn,W.reversedDepth),B=this.localClippingEnabled,Ie=ne.init(this.clippingPlanes,B),U=Y.get(T,M.length),U.init(),M.push(U),ce.enabled===!0&&ce.isPresenting===!0){let ue=v.xr.getDepthSensingMesh();ue!==null&&al(ue,W,-1/0,v.sortObjects)}al(T,W,0,v.sortObjects),U.finish(),v.sortObjects===!0&&U.sort(ee,se),le=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,le&&Ue.addToRenderList(U,T),this.info.render.frame++,Ie===!0&&ne.beginShadows();let Z=p.state.shadowsArray;de.render(Z,T,W),Ie===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=U.opaque,q=U.transmissive;if(p.setupLights(),W.isArrayCamera){let ue=W.cameras;if(q.length>0)for(let be=0,Ce=ue.length;be<Ce;be++){let Re=ue[be];Rh(Q,q,T,Re)}le&&Ue.render(T);for(let be=0,Ce=ue.length;be<Ce;be++){let Re=ue[be];wh(U,T,Re,Re.viewport)}}else q.length>0&&Rh(Q,q,T,W),le&&Ue.render(T),wh(U,T,W);C!==null&&w===0&&(ze.updateMultisampleRenderTarget(C),ze.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(v,T,W),ve.resetDefaultState(),b=-1,y=null,g.pop(),g.length>0?(p=g[g.length-1],Ie===!0&&ne.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?U=M[M.length-1]:U=null};function al(T,W,Z,Q){if(T.visible===!1)return;if(T.layers.test(W.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(W);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Ne.intersectsSprite(T)){Q&&K.setFromMatrixPosition(T.matrixWorld).applyMatrix4($);let be=N.update(T),Ce=T.material;Ce.visible&&U.push(T,be,Ce,Z,K.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Ne.intersectsObject(T))){let be=N.update(T),Ce=T.material;if(Q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),K.copy(T.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),K.copy(be.boundingSphere.center)),K.applyMatrix4(T.matrixWorld).applyMatrix4($)),Array.isArray(Ce)){let Re=be.groups;for(let Ve=0,Ge=Re.length;Ve<Ge;Ve++){let Be=Re[Ve],et=Ce[Be.materialIndex];et&&et.visible&&U.push(T,be,et,Z,K.z,Be)}}else Ce.visible&&U.push(T,be,Ce,Z,K.z,null)}}let ue=T.children;for(let be=0,Ce=ue.length;be<Ce;be++)al(ue[be],W,Z,Q)}function wh(T,W,Z,Q){let q=T.opaque,ue=T.transmissive,be=T.transparent;p.setupLightsView(Z),Ie===!0&&ne.setGlobalState(v.clippingPlanes,Z),Q&&pe.viewport(P.copy(Q)),q.length>0&&ao(q,W,Z),ue.length>0&&ao(ue,W,Z),be.length>0&&ao(be,W,Z),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Rh(T,W,Z,Q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new sn(1,1,{generateMipmaps:!0,type:Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float")?In:fn,minFilter:Ln,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let ue=p.state.transmissionRenderTarget[Q.id],be=Q.viewport||P;ue.setSize(be.z*v.transmissionResolutionScale,be.w*v.transmissionResolutionScale);let Ce=v.getRenderTarget(),Re=v.getActiveCubeFace(),Ve=v.getActiveMipmapLevel();v.setRenderTarget(ue),v.getClearColor(G),z=v.getClearAlpha(),z<1&&v.setClearColor(16777215,.5),v.clear(),le&&Ue.render(Z);let Ge=v.toneMapping;v.toneMapping=pi;let Be=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),Ie===!0&&ne.setGlobalState(v.clippingPlanes,Q),ao(T,Z,Q),ze.updateMultisampleRenderTarget(ue),ze.updateRenderTargetMipmap(ue),Te.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let ht=0,bt=W.length;ht<bt;ht++){let Ut=W[ht],dt=Ut.object,ke=Ut.geometry,vt=Ut.material,rt=Ut.group;if(vt.side===ot&&dt.layers.test(Q.layers)){let ln=vt.side;vt.side=Gt,vt.needsUpdate=!0,Ch(dt,Z,Q,ke,vt,rt),vt.side=ln,vt.needsUpdate=!0,et=!0}}et===!0&&(ze.updateMultisampleRenderTarget(ue),ze.updateRenderTargetMipmap(ue))}v.setRenderTarget(Ce,Re,Ve),v.setClearColor(G,z),Be!==void 0&&(Q.viewport=Be),v.toneMapping=Ge}function ao(T,W,Z){let Q=W.isScene===!0?W.overrideMaterial:null;for(let q=0,ue=T.length;q<ue;q++){let be=T[q],Ce=be.object,Re=be.geometry,Ve=be.group,Ge=be.material;Ge.allowOverride===!0&&Q!==null&&(Ge=Q),Ce.layers.test(Z.layers)&&Ch(Ce,W,Z,Re,Ge,Ve)}}function Ch(T,W,Z,Q,q,ue){T.onBeforeRender(v,W,Z,Q,q,ue),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(v,W,Z,Q,T,ue),q.transparent===!0&&q.side===ot&&q.forceSinglePass===!1?(q.side=Gt,q.needsUpdate=!0,v.renderBufferDirect(Z,W,Q,q,T,ue),q.side=Pn,q.needsUpdate=!0,v.renderBufferDirect(Z,W,Q,q,T,ue),q.side=ot):v.renderBufferDirect(Z,W,Q,q,T,ue),T.onAfterRender(v,W,Z,Q,q,ue)}function lo(T,W,Z){W.isScene!==!0&&(W=te);let Q=ye.get(T),q=p.state.lights,ue=p.state.shadowsArray,be=q.state.version,Ce=X.getParameters(T,q.state,ue,W,Z),Re=X.getProgramCacheKey(Ce),Ve=Q.programs;Q.environment=T.isMeshStandardMaterial?W.environment:null,Q.fog=W.fog,Q.envMap=(T.isMeshStandardMaterial?nt:st).get(T.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&T.envMap===null?W.environmentRotation:T.envMapRotation,Ve===void 0&&(T.addEventListener("dispose",I),Ve=new Map,Q.programs=Ve);let Ge=Ve.get(Re);if(Ge!==void 0){if(Q.currentProgram===Ge&&Q.lightsStateVersion===be)return Dh(T,Ce),Ge}else Ce.uniforms=X.getUniforms(T),T.onBeforeCompile(Ce,v),Ge=X.acquireProgram(Ce,Re),Ve.set(Re,Ge),Q.uniforms=Ce.uniforms;let Be=Q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Be.clippingPlanes=ne.uniform),Dh(T,Ce),Q.needsLights=Mf(T),Q.lightsStateVersion=be,Q.needsLights&&(Be.ambientLightColor.value=q.state.ambient,Be.lightProbe.value=q.state.probe,Be.directionalLights.value=q.state.directional,Be.directionalLightShadows.value=q.state.directionalShadow,Be.spotLights.value=q.state.spot,Be.spotLightShadows.value=q.state.spotShadow,Be.rectAreaLights.value=q.state.rectArea,Be.ltc_1.value=q.state.rectAreaLTC1,Be.ltc_2.value=q.state.rectAreaLTC2,Be.pointLights.value=q.state.point,Be.pointLightShadows.value=q.state.pointShadow,Be.hemisphereLights.value=q.state.hemi,Be.directionalShadowMap.value=q.state.directionalShadowMap,Be.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Be.spotShadowMap.value=q.state.spotShadowMap,Be.spotLightMatrix.value=q.state.spotLightMatrix,Be.spotLightMap.value=q.state.spotLightMap,Be.pointShadowMap.value=q.state.pointShadowMap,Be.pointShadowMatrix.value=q.state.pointShadowMatrix),Q.currentProgram=Ge,Q.uniformsList=null,Ge}function Ph(T){if(T.uniformsList===null){let W=T.currentProgram.getUniforms();T.uniformsList=er.seqWithValue(W.seq,T.uniforms)}return T.uniformsList}function Dh(T,W){let Z=ye.get(T);Z.outputColorSpace=W.outputColorSpace,Z.batching=W.batching,Z.batchingColor=W.batchingColor,Z.instancing=W.instancing,Z.instancingColor=W.instancingColor,Z.instancingMorph=W.instancingMorph,Z.skinning=W.skinning,Z.morphTargets=W.morphTargets,Z.morphNormals=W.morphNormals,Z.morphColors=W.morphColors,Z.morphTargetsCount=W.morphTargetsCount,Z.numClippingPlanes=W.numClippingPlanes,Z.numIntersection=W.numClipIntersection,Z.vertexAlphas=W.vertexAlphas,Z.vertexTangents=W.vertexTangents,Z.toneMapping=W.toneMapping}function vf(T,W,Z,Q,q){W.isScene!==!0&&(W=te),ze.resetTextureUnits();let ue=W.fog,be=Q.isMeshStandardMaterial?W.environment:null,Ce=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Vt,Re=(Q.isMeshStandardMaterial?nt:st).get(Q.envMap||be),Ve=Q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ge=!!Z.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Be=!!Z.morphAttributes.position,et=!!Z.morphAttributes.normal,ht=!!Z.morphAttributes.color,bt=pi;Q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(bt=v.toneMapping);let Ut=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,dt=Ut!==void 0?Ut.length:0,ke=ye.get(Q),vt=p.state.lights;if(Ie===!0&&(B===!0||T!==y)){let Zt=T===y&&Q.id===b;ne.setState(Q,T,Zt)}let rt=!1;Q.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==vt.state.version||ke.outputColorSpace!==Ce||q.isBatchedMesh&&ke.batching===!1||!q.isBatchedMesh&&ke.batching===!0||q.isBatchedMesh&&ke.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&ke.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&ke.instancing===!1||!q.isInstancedMesh&&ke.instancing===!0||q.isSkinnedMesh&&ke.skinning===!1||!q.isSkinnedMesh&&ke.skinning===!0||q.isInstancedMesh&&ke.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ke.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&ke.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&ke.instancingMorph===!1&&q.morphTexture!==null||ke.envMap!==Re||Q.fog===!0&&ke.fog!==ue||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ne.numPlanes||ke.numIntersection!==ne.numIntersection)||ke.vertexAlphas!==Ve||ke.vertexTangents!==Ge||ke.morphTargets!==Be||ke.morphNormals!==et||ke.morphColors!==ht||ke.toneMapping!==bt||ke.morphTargetsCount!==dt)&&(rt=!0):(rt=!0,ke.__version=Q.version);let ln=ke.currentProgram;rt===!0&&(ln=lo(Q,W,q));let fs=!1,cn=!1,hr=!1,yt=ln.getUniforms(),mn=ke.uniforms;if(pe.useProgram(ln.program)&&(fs=!0,cn=!0,hr=!0),Q.id!==b&&(b=Q.id,cn=!0),fs||y!==T){pe.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),yt.setValue(A,"projectionMatrix",T.projectionMatrix),yt.setValue(A,"viewMatrix",T.matrixWorldInverse);let tn=yt.map.cameraPosition;tn!==void 0&&tn.setValue(A,D.setFromMatrixPosition(T.matrixWorld)),ge.logarithmicDepthBuffer&&yt.setValue(A,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&yt.setValue(A,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,cn=!0,hr=!0)}if(q.isSkinnedMesh){yt.setOptional(A,q,"bindMatrix"),yt.setOptional(A,q,"bindMatrixInverse");let Zt=q.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),yt.setValue(A,"boneTexture",Zt.boneTexture,ze))}q.isBatchedMesh&&(yt.setOptional(A,q,"batchingTexture"),yt.setValue(A,"batchingTexture",q._matricesTexture,ze),yt.setOptional(A,q,"batchingIdTexture"),yt.setValue(A,"batchingIdTexture",q._indirectTexture,ze),yt.setOptional(A,q,"batchingColorTexture"),q._colorsTexture!==null&&yt.setValue(A,"batchingColorTexture",q._colorsTexture,ze));let gn=Z.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&oe.update(q,Z,ln),(cn||ke.receiveShadow!==q.receiveShadow)&&(ke.receiveShadow=q.receiveShadow,yt.setValue(A,"receiveShadow",q.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(mn.envMap.value=Re,mn.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&W.environment!==null&&(mn.envMapIntensity.value=W.environmentIntensity),cn&&(yt.setValue(A,"toneMappingExposure",v.toneMappingExposure),ke.needsLights&&yf(mn,hr),ue&&Q.fog===!0&&j.refreshFogUniforms(mn,ue),j.refreshMaterialUniforms(mn,Q,H,J,p.state.transmissionRenderTarget[T.id]),er.upload(A,Ph(ke),mn,ze)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(er.upload(A,Ph(ke),mn,ze),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&yt.setValue(A,"center",q.center),yt.setValue(A,"modelViewMatrix",q.modelViewMatrix),yt.setValue(A,"normalMatrix",q.normalMatrix),yt.setValue(A,"modelMatrix",q.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Zt=Q.uniformsGroups;for(let tn=0,ll=Zt.length;tn<ll;tn++){let Oi=Zt[tn];qe.update(Oi,ln),qe.bind(Oi,ln)}}return ln}function yf(T,W){T.ambientLightColor.needsUpdate=W,T.lightProbe.needsUpdate=W,T.directionalLights.needsUpdate=W,T.directionalLightShadows.needsUpdate=W,T.pointLights.needsUpdate=W,T.pointLightShadows.needsUpdate=W,T.spotLights.needsUpdate=W,T.spotLightShadows.needsUpdate=W,T.rectAreaLights.needsUpdate=W,T.hemisphereLights.needsUpdate=W}function Mf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,W,Z){let Q=ye.get(T);Q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ye.get(T.texture).__webglTexture=W,ye.get(T.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:Z,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,W){let Z=ye.get(T);Z.__webglFramebuffer=W,Z.__useDefaultFramebuffer=W===void 0};let bf=A.createFramebuffer();this.setRenderTarget=function(T,W=0,Z=0){C=T,E=W,w=Z;let Q=!0,q=null,ue=!1,be=!1;if(T){let Re=ye.get(T);if(Re.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(A.FRAMEBUFFER,null),Q=!1;else if(Re.__webglFramebuffer===void 0)ze.setupRenderTarget(T);else if(Re.__hasExternalTextures)ze.rebindTextures(T,ye.get(T.texture).__webglTexture,ye.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Be=T.depthTexture;if(Re.__boundDepthTexture!==Be){if(Be!==null&&ye.has(Be)&&(T.width!==Be.image.width||T.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(T)}}let Ve=T.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(be=!0);let Ge=ye.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ge[W])?q=Ge[W][Z]:q=Ge[W],ue=!0):T.samples>0&&ze.useMultisampledRTT(T)===!1?q=ye.get(T).__webglMultisampledFramebuffer:Array.isArray(Ge)?q=Ge[Z]:q=Ge,P.copy(T.viewport),F.copy(T.scissor),O=T.scissorTest}else P.copy(ae).multiplyScalar(H).floor(),F.copy(me).multiplyScalar(H).floor(),O=He;if(Z!==0&&(q=bf),pe.bindFramebuffer(A.FRAMEBUFFER,q)&&Q&&pe.drawBuffers(T,q),pe.viewport(P),pe.scissor(F),pe.setScissorTest(O),ue){let Re=ye.get(T.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+W,Re.__webglTexture,Z)}else if(be){let Re=W;for(let Ve=0;Ve<T.textures.length;Ve++){let Ge=ye.get(T.textures[Ve]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Ve,Ge.__webglTexture,Z,Re)}}else if(T!==null&&Z!==0){let Re=ye.get(T.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Re.__webglTexture,Z)}b=-1},this.readRenderTargetPixels=function(T,W,Z,Q,q,ue,be,Ce=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=ye.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&be!==void 0&&(Re=Re[be]),Re){pe.bindFramebuffer(A.FRAMEBUFFER,Re);try{let Ve=T.textures[Ce],Ge=Ve.format,Be=Ve.type;if(!ge.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ge.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=T.width-Q&&Z>=0&&Z<=T.height-q&&(T.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Ce),A.readPixels(W,Z,Q,q,we.convert(Ge),we.convert(Be),ue))}finally{let Ve=C!==null?ye.get(C).__webglFramebuffer:null;pe.bindFramebuffer(A.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(T,W,Z,Q,q,ue,be,Ce=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=ye.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&be!==void 0&&(Re=Re[be]),Re)if(W>=0&&W<=T.width-Q&&Z>=0&&Z<=T.height-q){pe.bindFramebuffer(A.FRAMEBUFFER,Re);let Ve=T.textures[Ce],Ge=Ve.format,Be=Ve.type;if(!ge.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ge.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,et),A.bufferData(A.PIXEL_PACK_BUFFER,ue.byteLength,A.STREAM_READ),T.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Ce),A.readPixels(W,Z,Q,q,we.convert(Ge),we.convert(Be),0);let ht=C!==null?ye.get(C).__webglFramebuffer:null;pe.bindFramebuffer(A.FRAMEBUFFER,ht);let bt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await sd(A,bt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,et),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ue),A.deleteBuffer(et),A.deleteSync(bt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,W=null,Z=0){let Q=Math.pow(2,-Z),q=Math.floor(T.image.width*Q),ue=Math.floor(T.image.height*Q),be=W!==null?W.x:0,Ce=W!==null?W.y:0;ze.setTexture2D(T,0),A.copyTexSubImage2D(A.TEXTURE_2D,Z,0,0,be,Ce,q,ue),pe.unbindTexture()};let Sf=A.createFramebuffer(),Tf=A.createFramebuffer();this.copyTextureToTexture=function(T,W,Z=null,Q=null,q=0,ue=null){ue===null&&(q!==0?(Ds("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=q,q=0):ue=0);let be,Ce,Re,Ve,Ge,Be,et,ht,bt,Ut=T.isCompressedTexture?T.mipmaps[ue]:T.image;if(Z!==null)be=Z.max.x-Z.min.x,Ce=Z.max.y-Z.min.y,Re=Z.isBox3?Z.max.z-Z.min.z:1,Ve=Z.min.x,Ge=Z.min.y,Be=Z.isBox3?Z.min.z:0;else{let gn=Math.pow(2,-q);be=Math.floor(Ut.width*gn),Ce=Math.floor(Ut.height*gn),T.isDataArrayTexture?Re=Ut.depth:T.isData3DTexture?Re=Math.floor(Ut.depth*gn):Re=1,Ve=0,Ge=0,Be=0}Q!==null?(et=Q.x,ht=Q.y,bt=Q.z):(et=0,ht=0,bt=0);let dt=we.convert(W.format),ke=we.convert(W.type),vt;W.isData3DTexture?(ze.setTexture3D(W,0),vt=A.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ze.setTexture2DArray(W,0),vt=A.TEXTURE_2D_ARRAY):(ze.setTexture2D(W,0),vt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,W.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,W.unpackAlignment);let rt=A.getParameter(A.UNPACK_ROW_LENGTH),ln=A.getParameter(A.UNPACK_IMAGE_HEIGHT),fs=A.getParameter(A.UNPACK_SKIP_PIXELS),cn=A.getParameter(A.UNPACK_SKIP_ROWS),hr=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Ut.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ut.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ve),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ge),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Be);let yt=T.isDataArrayTexture||T.isData3DTexture,mn=W.isDataArrayTexture||W.isData3DTexture;if(T.isDepthTexture){let gn=ye.get(T),Zt=ye.get(W),tn=ye.get(gn.__renderTarget),ll=ye.get(Zt.__renderTarget);pe.bindFramebuffer(A.READ_FRAMEBUFFER,tn.__webglFramebuffer),pe.bindFramebuffer(A.DRAW_FRAMEBUFFER,ll.__webglFramebuffer);for(let Oi=0;Oi<Re;Oi++)yt&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ye.get(T).__webglTexture,q,Be+Oi),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ye.get(W).__webglTexture,ue,bt+Oi)),A.blitFramebuffer(Ve,Ge,be,Ce,et,ht,be,Ce,A.DEPTH_BUFFER_BIT,A.NEAREST);pe.bindFramebuffer(A.READ_FRAMEBUFFER,null),pe.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||ye.has(T)){let gn=ye.get(T),Zt=ye.get(W);pe.bindFramebuffer(A.READ_FRAMEBUFFER,Sf),pe.bindFramebuffer(A.DRAW_FRAMEBUFFER,Tf);for(let tn=0;tn<Re;tn++)yt?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,gn.__webglTexture,q,Be+tn):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,gn.__webglTexture,q),mn?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Zt.__webglTexture,ue,bt+tn):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Zt.__webglTexture,ue),q!==0?A.blitFramebuffer(Ve,Ge,be,Ce,et,ht,be,Ce,A.COLOR_BUFFER_BIT,A.NEAREST):mn?A.copyTexSubImage3D(vt,ue,et,ht,bt+tn,Ve,Ge,be,Ce):A.copyTexSubImage2D(vt,ue,et,ht,Ve,Ge,be,Ce);pe.bindFramebuffer(A.READ_FRAMEBUFFER,null),pe.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else mn?T.isDataTexture||T.isData3DTexture?A.texSubImage3D(vt,ue,et,ht,bt,be,Ce,Re,dt,ke,Ut.data):W.isCompressedArrayTexture?A.compressedTexSubImage3D(vt,ue,et,ht,bt,be,Ce,Re,dt,Ut.data):A.texSubImage3D(vt,ue,et,ht,bt,be,Ce,Re,dt,ke,Ut):T.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,ue,et,ht,be,Ce,dt,ke,Ut.data):T.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,ue,et,ht,Ut.width,Ut.height,dt,Ut.data):A.texSubImage2D(A.TEXTURE_2D,ue,et,ht,be,Ce,dt,ke,Ut);A.pixelStorei(A.UNPACK_ROW_LENGTH,rt),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ln),A.pixelStorei(A.UNPACK_SKIP_PIXELS,fs),A.pixelStorei(A.UNPACK_SKIP_ROWS,cn),A.pixelStorei(A.UNPACK_SKIP_IMAGES,hr),ue===0&&W.generateMipmaps&&A.generateMipmap(vt),pe.unbindTexture()},this.initRenderTarget=function(T){ye.get(T).__webglFramebuffer===void 0&&ze.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ze.setTextureCube(T,0):T.isData3DTexture?ze.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ze.setTexture2DArray(T,0):ze.setTexture2D(T,0),pe.unbindTexture()},this.resetState=function(){E=0,w=0,C=null,pe.reset(),ve.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var Zr=new L;function yn(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;Zr.copy(e),Zr[n]=0,Zr.normalize();let c=.5*o/(o+a),h=1-Zr.angleTo(s)/l;return Math.sign(Zr[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Qa=class s extends Hn{constructor(e=1,t=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new L,c=new L,h=new L(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,_=new L,U=.5/o;for(let p=0,M=0;p<u.length;p+=3,M+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*U,c.y-=Math.sign(c.y)*U,c.z-=Math.sign(c.z)*U,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:_.set(1,0,0),f[M+0]=yn(_,c,"z","y",r,n),f[M+1]=1-yn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),f[M+0]=1-yn(_,c,"z","y",r,n),f[M+1]=1-yn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),f[M+0]=1-yn(_,c,"x","z",r,e),f[M+1]=yn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[M+0]=1-yn(_,c,"x","z",r,e),f[M+1]=1-yn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[M+0]=1-yn(_,c,"x","y",r,e),f[M+1]=1-yn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),f[M+0]=yn(_,c,"x","y",r,e),f[M+1]=1-yn(_,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};var ir=.44;function Rt(s,e,t){return[Math.sin(s)*e,t,2+Math.cos(s)*e*1.14]}function Qr(s){return 40.9+.69*s}var Li=s=>4.42-1.48+.426*s;function Nd(){let s=Math.floor(4.02*Qr(2)/.55),e=(Math.ceil((ir+.041+2.01)*s/4.02-.5)+.5)*4.02/s-2.01;return Rt(e,Qr(2)+.33,Li(2)+1.225)}function e_(s){let e=s.getObjectByName("S07_Seat");if(e!=null&&e.geometry.index){let{index:n,attributes:{position:i}}=e.geometry,r=new L,o=new L,a=[];e.updateWorldMatrix(!0,!1);for(let l=0;l<n.count;l+=3){r.set(0,0,0);for(let u=0;u<3;u++)r.add(o.fromBufferAttribute(i,n.getX(l+u)));r.multiplyScalar(1/3).applyMatrix4(e.matrixWorld);let c=Math.atan2(r.x,(r.z-2)/1.14),h=Math.hypot(r.x,(r.z-2)/1.14);h>40.9&&h<46.42&&Math.abs(c-ir)<.146||a.push(n.getX(l),n.getX(l+1),n.getX(l+2))}e.geometry.setIndex(a)}let t=s.getObjectByName("S07_Balcony");t&&(t.material.fragmentShader=`
      varying vec3 p;
      void main(){
        vec2 plan=vec2(p.x,(p.z-2.)/1.14);
        float a=atan(plan.x,plan.y);
        float d=length(plan);
        float seam=pow(.5+.5*cos(a*118.),44.);
        float segment=pow(.5+.5*cos(a*32.),8.);
        float border=exp(-pow(abs((d-41.22)*3.4),2.));
        float arch=.28+.72*pow(abs(cos(20.*a)),24.);
        float gap=abs(mod(a+.11,.22)-.11);
        float transit=1.-smoothstep(.015,.028,gap);
        float stepLine=pow(.5+.5*cos((p.y-2.91)*14.75),14.);
        vec3 shade=mix(vec3(.005,.00043,.00117),vec3(.002,.0012,.0028),transit);
        shade+=vec3(.008,.004,.0024)*stepLine*transit;
        if(p.y>13.78){
          float pool=exp(-pow(abs((d-44.1)*.4),2.))*segment;
          shade=vec3(.0027,.0015,.0047)*(.52+.42*arch+.43*pool);
          shade+=vec3(.005,.0027,.007)*(seam*.56+border*(.46+.64*arch));
          shade+=vec3(.064,.029,.018)*border*pow(max(cos(a*72.),0.),64.);
          shade*=1.-.87*smoothstep(46.,54.,d);
        }
        gl_FragColor=vec4(shade,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,t.material.needsUpdate=!0)}function t_(s,e){let t=[],n=[],i=[],r=new L(0,1,0),o=new L,a=new L,l=new Pe,c=new Pe;function h(u,d,f,m,_,U){let p=c.makeRotationX(_).setPosition(d,f,m);u.push([l.clone().multiply(p),new Le(U)])}for(let u=0;u<8;u++){let d=Qr(u),f=Li(u),m=Math.floor(4.02*d/.55);for(let _=0;_<m;_++){let U=(_+.5)*4.02/m-2.01;if(!(Math.abs(U-ir)>.146||Math.abs(U-ir)<(u<4?.041:.016))){o.set(Math.cos(U),0,-Math.sin(U)*1.14).normalize(),a.crossVectors(o,r),l.makeBasis(o,r,a).setPosition(...Rt(U,d+.33,f)),h(t,0,.636,.178,.131,4595762),h(n,0,.41,-.044,-.074,4461863);for(let p of[-1,1]){h(i,p*.218,.57,-.03,.028,4400693);let M=Rt(U+p*.0044,d+.4,f),g=Rt(U+p*.0044,d+.475,f+.633);e(...M,...g,.024,3682105,!1,!0)}}}}for(let[u,d,f,m,_]of[[t,.441,.476,.088,.041],[n,.411,.091,.373,.038],[i,.038,.041,.315,.016]]){let U=new Ri(new Qa(d,f,m,1,_),new xn({roughness:.63,metalness:.062}),u.length);u.forEach(([p,M],g)=>{U.setMatrixAt(g,p),U.setColorAt(g,M)}),s.add(U)}}function Bd(s){e_(s);let e=[],t=[],n=[];function i(r,o,a,l,c,h,u,d,f=!1,m=!1){let _=new L(r,o,a),U=new L(l,c,h),p=U.clone().sub(_),M=new Pe().compose(_.lerp(U,.5),new gt().setFromUnitVectors(new L(0,1,0),p.clone().normalize()),new L(u,p.length(),u));(m?n:f?t:e).push([M,new Le(d)])}t_(s,i);for(let r=-8;r<=7;r++){let o=ir+r*.026,a=o+.026,l=Li(0)+1.236,c=40.28;i(...Rt(o,c,l),...Rt(a,c,l),.047,8611188,!1,!0),i(...Rt(o,c,l+.017),...Rt(a,c,l+.017),.009,11302014,!1,!0),i(...Rt(o,c,l-.37),...Rt(a,c,l-.37),.024,3681081,!1,!0),i(...Rt(o,c,l),...Rt(o,c,Li(0)-.2),.031,3942969,!1,!0),i(...Rt(o,c,Li(0)-.15),...Rt(a,c,Li(0)-.15),.13,2627875)}for(let r of[-1,1]){let o=ir+r*.023;for(let a=0;a<7;a++){let l=Qr(a),c=Qr(a+1),h=Li(a);i(...Rt(o,l,h),...Rt(o,l,h+.91),.04,4206659,!1,!0),i(...Rt(o,l,h+.91),...Rt(o,c,Li(a+1)+.91),.041,5981774,!1,!0),i(...Rt(o,l,h+.124),...Rt(o,l,h+.187),.046,7951445,!0)}}for(let r=-5;r<=5;r++){let o=r*3.8,a=Math.abs(r)<1?15:Math.abs(r)<3?12:10;if(i(o,-2.1,-14.65,o,a,-14.65,.19,3354686),r<5)for(let l=-2;l<a-2.8;l+=3)i(o,l,-14.62,o+3.8,l,-14.62,.11,4341834),i(o,l,-14.65,o+3.8,l+3,-14.65,.09,2565169),i(o,l+3,-14.65,o+3.8,l,-14.65,.09,2565169);i(o,-1.52,-14.88,o+.34,-1.52,-14.88,.045,9601677,!0)}for(let r=0;r<120;r++){let o=r*Math.PI/60,a=(r+1)*Math.PI/60,l=(c,h)=>[54*Math.sin(c),h,2+61*Math.cos(c)];i(...l(o,-4),...l(o,14),.26,1447458);for(let c of[2.4,10.9,14.7])i(...l(o,c),...l(a,c),.23,2170410);r%3===1&&i(...l(o,10.74),...l(o+.009,10.74),.063,5853284,!0)}for(let r of[e,t,n]){let o=new Ri(r===n?new Nr(.5,.5,1,12):new Hn,r===n?new xn({roughness:.39,metalness:.34}):new Dt,r.length);r.forEach(([a,l],c)=>{o.setMatrixAt(c,a),o.setColorAt(c,l)}),s.add(o)}}var{atan2:el,sin:eo,cos:Ii,hypot:Od,log:n_,exp:i_,PI:s_}=Math,{lerp:Oc,smoothstep:r_,degToRad:o_,radToDeg:a_}=je,Bc=s=>new L(...s),Un=(s,e,t,n)=>({eye:s,look:e,wide:t,tall:n}),Kn={audience:Un([0,1.53,21.25],[0,2.69,0],39.75,49.8),rest:Un([-3.24,1.74,1.61],[-.24,1.03,.095],42.5,66.5),back:Un([-1.86,1.63,-.92],[.43,1.42,4.44],50,73),stand:Un(Nd(),[.12,1.6,-4.46],34.5,56.4),front:Un([0,2.05,30.9],[0,3.12,-.47],40.5,78),keys:Un([-2.22,1.59,.44],[-.72,.89,.21],33,56),garden:Un([2.38,1.37,2.18],[.65,.78,.66],38,59),rose:Un([1.26,6.5,-1.11],[5.98,7.67,-11.21],32.3,57.8)};function or(s,e=1.65){let t=[-5.42,1.49,10.15],n=el(5.98-t[0],t[2]+11.21),i=o_(Oc(3.82,12.93,.5-.5*Ii(s_*s))),r=[eo(n)*Ii(i),eo(i),-Ii(n)*Ii(i)],o=t.map((a,l)=>a+11.46*r[l]);return Un(t,o,30.5,42.8)}Kn.piano=or(0);Kn.roses=or(1);var rr=[-.2,0,.12];function sr(s,e){let[t,n,i]=e.eye,r=Bc(e.look).sub(Bc(e.eye));return[s,n_(Od(t-rr[0],i-rr[2])),el(t-rr[0],i-rr[2]),n,el(r.x,-r.z),el(r.y,Od(r.x,r.z)),r.length(),e.wide,e.tall]}var as=[sr(0,Kn.audience),sr(2.25,Un([-3.36,1.91,9.56],[-.15,1.31,.05],40,55)),sr(4.78,Kn.rest),sr(6.27,Un([-2.79,1.73,.71],[-.31,1.02,.27],44.4,68.2)),sr(7.63,Un([-2.41,1.68,-.24],[-.28,1.14,1.46],47.4,71)),sr(9.65,Kn.back)];function zd(s,e){if(s===0||s===as.length-1)return 0;let[t,n,i]=as.slice(s-1,s+2),r=(n[e]-t[e])/(n[0]-t[0]),o=(i[e]-n[e])/(i[0]-n[0]);return r*o<=0?0:2*r*o/(r+o)}var zc=as.at(-1)[0];function kd(s){let e=je.clamp(s,0,1)*zc,t=0;for(;t<as.length-2&&as[t+1][0]<e;)t++;let n=as[t],i=as[t+1],r=i[0]-n[0],o=(e-n[0])/r,[,a,l,c,h,u,d,f,m]=n.map((M,g)=>Oc(M,i[g],o*o*(3-2*o))+r*o*(1-o)*((1-o)*zd(t,g)-o*zd(t+1,g))),_=i_(a),U=[rr[0]+_*eo(l),c,rr[2]+_*Ii(l)],p=Bc(U).addScaledVector(new L(eo(h)*Ii(u),eo(u),-Ii(h)*Ii(u)),d);return Un(U,p.toArray(),f,m)}function Hd(s,e){let t=1-r_(e,.48,1.62),n=Oc(s.wide,s.tall,t);return s===Kn.rose&&(n=Math.max(n,2*a_(Math.atan(.24/e)))),Math.min(91,n)}function l_(){let s=document.createElement("canvas");s.width=512,s.height=256;let e=s.getContext("2d");e.fillStyle="#fff",e.font='400 176px Georgia, "Times New Roman", serif',e.textAlign="left";let t=["S","U"],n=13,i=t.map(c=>e.measureText(c).width),o=(512-(i.reduce((c,h)=>c+h,0)+n))/2,a=e.measureText("S"),l=128+(a.actualBoundingBoxAscent-a.actualBoundingBoxDescent)/2;return t.forEach((c,h)=>{e.fillText(c,o,l),o+=i[h]+n}),new Ir(s)}function Vd(s,e,t,n){let i=s.getObjectByName("AudienceLights"),{centre:r,lamp:o}=i.geometry.attributes,a=i.material.uniforms.time,l=new mt(2,2),c=l_(),h=new L,u=new L,d=new Pe,f=[],m=[];for(let g=0;g<r.count;g++)o.getY(g)>.102&&f.push(g);function _(g,v){let S=o.getX(g)+a.value*(.72+o.getZ(g)*.62);return v.set(r.getX(g)+.046*Math.sin(S),r.getY(g)+.052*Math.sin(S*1.31),r.getZ(g)+.012*Math.cos(S)).applyMatrix4(i.matrixWorld)}function U(g,v,S=!1){e.updateMatrixWorld(),d.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);let E=null,w=S?1/0:Math.max(14,Math.min(23,innerHeight*.032))**2;for(let C of f){_(C,h);let b=u.copy(h).applyMatrix4(d);if(Math.abs(b.z)>1||Math.abs(b.x)>1||Math.abs(b.y)>1)continue;let y=(1+b.x)*innerWidth/2,P=(1-b.y)*innerHeight/2,F=(y-g)**2+(P-v)**2;F>=w||S&&(o.getW(C)<.62||y<38||P<70||P>innerHeight-70)||h.distanceToSquared(e.position)<12||(w=F,E={type:"light",i:C,x:y,y:P})}return E}function p(){let g=new it({uniforms:{glyph:{value:c},age:{value:0},quiet:{value:t}},transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 p;
        void main(){
          p=position.xy*vec2(1.47,1.76);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 p;
        uniform sampler2D glyph;
        uniform float age;
        uniform bool quiet;
        float bell(float x){return exp(-x*x);}
        void main(){
          float edge=max(abs(p.x),abs(p.y)*1.74);
          float core=1.-smoothstep(.78,1.11,edge);
          float glow=exp(-2.65*length(p));
          float x=p.x+.35*p.y;
          float sweep=mix(-1.42,1.42,smoothstep(.07,.52,age));
          float show=quiet?1.:smoothstep(-.25,.15,sweep-x);
          float shine=quiet?0.:bell((x-sweep)*4.8);
          float su=texture2D(glyph,clamp(p/vec2(1.96,.98)+.5,0.,1.)).a;
          vec3 col=vec3(.77,.001,.008)*(.88+.36*glow);
          col+=vec3(.86,.27,.23)*shine*core;
          col+=vec3(1.82,1.26,1.03)*su*show;
          float alpha=(core+.47*glow*(1.-core))*smoothstep(0.,.12,age)*(1.-smoothstep(.72,.96,age));
          gl_FragColor=vec4(col,alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),v=new Je(l,g);return v.name="LitAudienceCard",v.renderOrder=4,s.add(v),m.push(v),v}function M(g,v){let{i:S,x:E}=g,w=[67,69,71,74,76][Math.min(4,Math.floor(E/innerWidth*5))];n(w);let C=m.find(P=>P.visible&&P.userData.card===S)||m.find(P=>!P.visible);C||(C=m.length<4?p():m[0]);let b=v.findIndex(P=>P.mesh===C);b>=0&&v.splice(b,1),C.userData.card=S,m.push(m.splice(m.indexOf(C),1)[0]);let y=_(S,new L);v.push({tag:"light",mesh:C,len:t?6.6:2.96,run(P){if(C.visible=P<1,!C.visible)return;C.material.uniforms.age.value=P;let F=je.smoothstep,O=t?1:F(P,0,.2)*(1-F(P,.79,1)),G=C.position.copy(y).lerp(e.position,.73*O),z=-u.copy(G).applyMatrix4(e.matrixWorldInverse).z;if(z<=0){C.scale.setScalar(0);return}let V=2*z/(e.projectionMatrix.elements[5]*innerHeight),J=je.clamp(Math.min(innerHeight*.114,innerWidth*.208),58,126),H=je.lerp(.115,J*V*.5,O);C.quaternion.copy(e.quaternion);let ee=u.copy(G).project(e),se=Math.min(.8,1.07*J/innerWidth),ae=je.clamp(ee.x,-1+se,1-se)-ee.x;C.translateX(ae*innerWidth*.5*V*O),C.scale.set(1.47*H,1.76*H,1)}})}return{pick:U,press:M}}var{sin:Mn,cos:ls,exp:cs,min:to,max:kc,PI:no}=Math,{lerp:tl,clamp:gi,smoothstep:Fn}=je,Jt=30,nl=(s,e,t)=>new L(s,e,t);function Gd(s,e,t,n,i,r){let{scene:o,r:a,camera:l}=s,c=a.domElement,h=new zt;h.name="Silk",h.visible=!1,h.renderOrder=15,o.add(h),l.layers.enable(2);let u=4607,d=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,f=nl(),m=nl(),_=nl(),U=new Pe,p=new Pe,M=null,g=null,v="",S=0,E=0,w=null;function C(D){let K=new mt(1,1,Jt,2);K.attributes.position.setUsage(fc);let te=new it({transparent:!0,depthWrite:!1,depthTest:!1,side:ot,forceSinglePass:!0,uniforms:{fade:{value:0},grip:{value:0},phase:{value:D}},vertexShader:`
        varying vec2 v;
        varying vec3 n;
        void main(){
          n=normalMatrix*normal;v=uv;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 v;
        varying vec3 n;
        uniform float fade,grip,phase;
        void main(){
          vec3 normal=normalize(n);
          if(normal.z<0.)normal=-normal;
          float rim=smoothstep(.73,1.,abs(v.y*2.-1.));
          float weave=.95+.05*sin(39.*v.y);
          float diffuse=.36+.46*abs(dot(normal,normalize(vec3(-.38,.74,.58))));
          vec3 col=mix(vec3(.68,.72,.95),vec3(1.,.94,.83),.35+.32*normal.x+.28*grip);
          float shine=pow(max(0.,dot(normal,normalize(vec3(-.31,.42,.85)))),14.);
          float flash=pow(.5+.5*cos(8.*v.x+phase*2.),5.);
          col*=diffuse*weave+.18*rim+shine*.66;
          col+=vec3(1.,.43,.21)*grip*(.08+.55*flash+.18*rim);
          gl_FragColor=vec4(col,fade*(.82+.18*rim));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),le=new Je(K,te);return le.name="Silk"+D,le.frustumCulled=!1,le.layers.set(2),le.renderOrder=15+D,h.add(le),{mesh:le,i:D,spine:Array.from({length:Jt+1},()=>nl()),samples:Array.from({length:Jt+1},()=>new Fe)}}let b=[C(0),C(1),C(2)],y=e.children.find(D=>{var K,te;return((K=D.geometry)==null?void 0:K.attributes.motion)&&((te=D.material.uniforms)==null?void 0:te.time)}),P=y==null?void 0:y.geometry.attributes.start,F=y==null?void 0:y.geometry.attributes.motion,O=P==null?void 0:P.array.slice(),G=[C(3),C(4)],z=b.concat(G),V=()=>y.material.uniforms.time.value;function J(D){if(!y||!y.visible||!y.layers.test(l.layers)||l.position.length()>14||v==="keys"||v==="garden"||v==="rose"&&Math.abs(D.clientX/innerWidth-.5)<.33&&D.clientY<innerHeight*.69)return null;let K=V(),te=innerHeight/(2*Math.tan(l.fov*no/360)),le=new Pe().multiplyMatrices(l.matrixWorldInverse,y.matrixWorld),Se=1/0,A=-1,De;for(let ge=0;ge<P.count;ge++){let pe=P.getY(ge)-K*F.getX(ge)/8.4,Oe=8.4*(pe-Math.floor(pe));if(Oe<.16||Oe>8.15)continue;let ye=F.getY(ge)+K*(1.45+P.getW(ge)*1.54),ze=P.getZ(ge),st=Mn(.66*K+.42*Oe+.52*ze),nt=P.getX(ge)+.39*st+.22*Mn(ye),R=Oe+.12*ls(ye*1.34),x=(1-Fn(Oe,2.1,3.8))*(1-Fn(Math.abs(nt),1.79,2.52)),N=Math.sign(ze),X=ze+.28*Mn(.6*ye)+.17*st;X+=N*x*kc(0,1.48+.12*Mn(ye)-N*X),f.set(nt,R,X).applyMatrix4(le);let j=-f.z;if(j<.56||j>7.8)continue;let Y=innerWidth/2+f.x*te/j-D.clientX,re=innerHeight/2-f.y*te/j-D.clientY;if(Math.abs(Y)>50||Math.abs(re)>50)continue;let ne=.075-.185*Fn(kc(Math.abs(nt)-5,Math.abs(X)-3),0,.26)+.75*(1-Fn(Math.hypot((nt-.25)*.74,X),1.64,2.33)),de=Fn(Oe,0,.32)*Fn(R,ne,ne+.37)*(1-Fn(Oe,7.3,8.4)),Ue=F.getZ(ge)*de*Fn(j,.46,1.8)*te/j;if(Ue<to(8,innerHeight*.011))continue;let oe=Math.hypot(Y,re);oe>Ue*.39+(D.pointerType==="mouse"?5:11)||oe>=Se||(Se=oe,A=ge,De=Ue)}if(A<0)return null;let Te=G.find(ge=>!ge.live)||G.reduce((ge,pe)=>ge.glide>pe.glide?ge:pe);return H(Te,!0),Te.live=Te.mesh.visible=!0,Te.size=gi(De/gi(to(innerWidth,innerHeight)*.101,38,90),.38,1.22),P.setY(A,K*F.getX(A)/8.4%1),P.needsUpdate=!0,{s:Te,j:Jt/2}}function H(D,K=!1){let te=D.i,le=te===1?-1:1;D.x=innerWidth*(.5+le*(.19+d()*.19)),v==="back"&&K&&te===0&&(D.x=innerWidth*(.68+.07*d())),D.y=innerHeight*(K?[.265,.493,.039,.32,.32][te]:-.075),D.size=[1,.79,.66,.6,.6][te]*(.91+.18*d()),D.speed=.056+d()*.032,D.bias=le*(.22+d()*.38),D.phase=d()*2*no,D.vx=D.vy=D.tugX=D.tugY=D.pull=0,D.depth=.65+.48*d(),D.pin=.5,D.age=0,D.glide=-1,D.alpha=0,D.live=te<3,D.mesh.visible=D.live}let ee=()=>v!=="stand"&&v!=="front";function se(D){B(),w=M=null,c.removeAttribute("data-silk"),S=E=0,v=D;for(let K of G)K.mesh.visible=!1,K.live=!1;if(!D&&O&&(P.array.set(O),P.needsUpdate=!0),h.visible=t()&&ee(),h.visible)for(let K of b)H(K,!0)}function ae(D,K,te){let le=innerWidth,Se=innerHeight,A=(g==null?void 0:g.s)===D,De=D.pull,Te=A?1:w===D?.28:0,ge=te?1-cs(-K*(A?8:3.6)):1;D.pull=tl(De,Te,ge);let pe=D.phase,Oe=D.pull,ye=gi(to(le,Se)*.101,38,90),ze=ye*(D.size+Oe*1.43),st=ye*(.139*D.size+Oe*.12),nt=gi(.72*Mn(pe*.58)+D.bias,-1,1)*(1-.66*Oe),R=D.depth*(1-.24*Oe),x=2*R*Math.tan(l.fov*no/360)/Se,N=Math.round(D.pin*Jt),X=D.mesh.geometry.attributes.position,{spine:j}=D;j[0].set(0,0,0);for(let ne=1;ne<=Jt;ne++){let de=(ne-.5)/Jt,Ue=de-D.pin,oe=Oe*Math.atan(7*Ue)*.89,fe=nt+.56*Mn(5.54*de+pe)+.32*ls(7.3*de-pe*.67)+oe,Ee=.39*ls(5*de+pe*.87);m.set(ls(fe)*ls(Ee),Mn(fe)*ls(Ee),Mn(Ee)),m.x-=D.tugX*Ue*2.1,m.y-=D.tugY*Ue*2.1,j[ne].copy(j[ne-1]).addScaledVector(m.normalize(),ze/Jt)}let Y=j[N];for(let ne=0;ne<=Jt;ne++){let de=ne/Jt;m.subVectors(j[to(Jt,ne+1)],j[kc(0,ne-1)]).normalize();let Ue=1.16*Mn(de*4.46-pe*.78)+.58*ls(pe*1.31+.72*de);_.set(-m.y,m.x,0).normalize().applyAxisAngle(m,Ue);let oe=st*(.52+.046*Mn(pe+6*de)-.076*(2*de-1)**4);for(let fe=-1;fe<=1;fe++){f.subVectors(j[ne],Y).addScaledVector(_,fe*oe),f.z-=fe*fe*oe*.11;let Ee=(D.x-le/2+f.x)*x,we=(Se/2-D.y-f.y)*x,ve=f.z*x-R;X.setXYZ((fe+1)*(Jt+1)+ne,Ee,we,ve),fe===0&&D.samples[ne].set(le/2-Ee*R/ve/x,Se/2+we*R/ve/x)}}X.needsUpdate=!0,D.mesh.geometry.computeVertexNormals();let re=D.mesh.material.uniforms;re.fade.value=D.alpha,re.grip.value=Oe,re.phase.value=pe}function me(D,K,te,le){let Se=innerHeight,A=innerWidth,De=(g==null?void 0:g.s)===D;if(te&&(D.age+=K,D.phase+=K*(De?1.04:1.69+D.speed*5)),De)D.x=g.x,D.y=g.y,D.vx=g.vx,D.vy=g.vy,performance.now()-g.time>65&&(g.vx*=cs(-K*16),g.vy*=cs(-K*16));else{if(le){let Oe=2*Math.tan(E*no/360)/Se;f.set((D.x-A/2)*Oe,(Se/2-D.y)*Oe,-1).transformDirection(p);let ye=Se/(-2*f.z*Math.tan(l.fov*no/360));D.x=A/2+f.x*ye,D.y=Se/2-f.y*ye,(f.z>=0||D.x<-.13*A||D.x>1.13*A||D.y<-.18*Se||D.y>Se)&&H(D,!0)}if(te){let Oe=to(Se,A*1.25)*(.059*Mn(D.phase*.63)-.011);D.x+=K*(D.vx+Oe),D.y+=K*(D.vy+Se*(D.speed+.037*Mn(D.phase*1.12))),D.vx*=cs(-K*3.05),D.vy*=cs(-K*3.62),D.glide>=0&&(D.glide+=K),(D.glide>2.68||D.y>1.02*Se||D.x<-.14*A||D.x>A*1.14)&&H(D)}}let Te=te?1-cs(-K*7.6):1;D.tugX=tl(D.tugX,gi(D.vx/Se,-1,1),Te),D.tugY=tl(D.tugY,gi(D.vy/Se,-1,1),Te);let ge=1-Fn(D.y/Se,.72,.932),pe=D.glide<0?1:1-Fn(D.glide,.96,2.62);D.alpha=De?1:(te?Fn(D.age,0,.82):1)*ge*pe,ae(D,K,te)}function He(D,K){if(!t()||!ee())return h.visible=!1,!1;h.visible||se(v);let te=S?gi((D-S)*.001,0,.12):0;S=D,l.updateMatrixWorld(),h.position.copy(l.position),h.quaternion.copy(l.quaternion);let le=E&&(!U.equals(l.matrixWorld)||E!==l.fov);le&&p.multiplyMatrices(l.matrixWorldInverse,U);for(let Se of z)Se.live&&me(Se,te,K,le);return U.copy(l.matrixWorld),E=l.fov,!!g&&K}function Ne(D=!0){if(!h.visible||g)return null;let K=te=>te&&te.alpha>.45&&te.glide<0&&te.x>44&&te.x<innerWidth-44&&te.y>64&&te.y<Math.min(innerHeight*.66,innerHeight-(innerHeight<=560?105:155));if(!K(M)&&(M=null,D)){let te=le=>K(le)&&le.y<innerHeight*.47&&le.x>innerWidth*.19&&le.x<innerWidth*.81;M=b.find(te)||b.find(K)}return(M==null?void 0:M.samples[Jt/2])||null}function Ie(D){let K=D.pointerType==="mouse"?12:21,te=v==="back"&&Ne(!1);if(te&&Math.hypot(D.clientX-te.x,D.clientY-te.y)<30)return{s:M,j:Jt/2};let le=K*K,Se=null;for(let A of z)if(!(!A.live||A.alpha<.41))for(let De=0;De<=Jt;De++){let Te=A.samples[De],ge=(Te.x-D.clientX)**2+(Te.y-D.clientY)**2;ge<le&&(le=ge,Se={s:A,j:De})}return Se}function B(){if(g){let{id:D,s:K,vx:te,vy:le}=g;clearTimeout(g.ring),g=null,K.glide=0,K.vx=te*.67,K.vy=le*.67,c.hasPointerCapture(D)&&c.releasePointerCapture(D),c.removeAttribute("data-held"),n()}}function $(D){D.stopImmediatePropagation(),D.cancelable&&D.preventDefault()}c.addEventListener("pointerdown",D=>{if(!t()||!ee()||D.button!==0)return;if(g){$(D);return}if(!D.isPrimary)return;let K=Ie(D)||J(D);if(!K)return;$(D),c.setPointerCapture(D.pointerId);let{s:te,j:le}=K;te.pin=le/Jt,te.glide=-1,te.age=1,g={s:te,id:D.pointerId,x:D.clientX,y:D.clientY,time:D.timeStamp,vx:0,vy:0,start:D.timeStamp,fromX:D.clientX,fromY:D.clientY,moved:!1},c.setAttribute("data-held",""),c.removeAttribute("data-hit"),w=null,g.ring=setTimeout(()=>{g&&i()},145),n()},!0),c.addEventListener("pointermove",D=>{var le;if(!t()||!ee())return;if(!g){if(D.pointerType==="mouse"&&!D.buttons){let Se=((le=Ie(D))==null?void 0:le.s)||null;w!==Se&&(w=Se,c.toggleAttribute("data-silk",!!w),n())}return}if($(D),g.id!==D.pointerId)return;let K=gi((D.timeStamp-g.time)*.001,.008,.15),te=innerHeight*1.72;for(let[Se,A]of[["x",D.clientX],["y",D.clientY]]){let De=gi((A-g[Se])/K,-te,te);g["v"+Se]=tl(g["v"+Se],De,1-cs(-K*28)),g[Se]=A}Math.hypot(g.fromX-g.x,g.fromY-g.y)>7&&(g.moved=!0),g.time=D.timeStamp,n()},!0);for(let D of["pointerup","pointercancel","lostpointercapture"])c.addEventListener(D,K=>{K.pointerId===(g==null?void 0:g.id)&&($(K),K.timeStamp-g.time>120&&(g.vx=g.vy=0),g.s.x=g.x,g.s.y=g.y,D==="pointerup"&&K.timeStamp-g.start<145&&(g.moved||!r(K.clientX,K.clientY))&&i(),B())},!0);return c.addEventListener("wheel",D=>{g&&$(D)},{passive:!1,capture:!0}),c.addEventListener("pointerleave",()=>{w=null,c.removeAttribute("data-silk")}),window.addEventListener("blur",B),document.addEventListener("visibilitychange",()=>{document.hidden&&B()}),{reset:se,tick:He,cancel:B,guide:Ne}}var hs=je.clamp,Nn=(...s)=>new L(...s);function c_(s){let e=[],t=new mt(1,1,24,22),n=t.attributes.position;for(let r=0;r<n.count;r++){let o=n.getX(r)*2,a=n.getY(r)+.5,l=.51*Math.pow(Math.sin(a*Math.PI),.44)*(.73+.47*a);n.setXYZ(r,o*l,a-.44+.1*o*o*a-.046*Math.cos(o*6)*a*a,-.21*(1-o*o)*Math.sin(a*Math.PI)+.13*a*a*o+.046*Math.sin(a*5+o))}n.needsUpdate=!0,t.computeVertexNormals(),t.computeBoundingSphere();let i=new it({side:ot,vertexShader:`
     varying vec2 q;
     varying vec3 N;
     void main(){
       q=uv;N=normalMatrix*normal;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
     }`,fragmentShader:`
     varying vec2 q;
     varying vec3 N;
     void main(){
       vec3 n=normalize(N);
       if(n.z<0.)n=-n;
       float glint=pow(max(0.,dot(n,normalize(vec3(-.48,.55,.76)))),28.);
       float glaze=pow(1.-abs(n.z),2.6);
       float rim=smoothstep(.945,.998,abs(q.x*2.-1.));
       vec3 ruby=mix(vec3(.095,.0012,.005),vec3(.81,.007,.024),q.y*.55+.33*abs(n.y));
       ruby+=vec3(1.,.57,.32)*(.54*glint+.19*glaze+.11*rim);
       gl_FragColor=vec4(ruby,1.);
       #include <tonemapping_fragment>
       #include <colorspace_fragment>
     }`});for(let r=0;r<4;r++){let o=new Je(t,i);o.visible=!1,s.add(o),e.push(o)}return(r,o,a)=>{let l=r.point.clone(),c=o.position.clone().sub(l).normalize(),h=Nn(1,0,0).applyQuaternion(o.quaternion),u=r.face.normal.clone().transformDirection(r.object.matrixWorld),d=r.object.userData.screen.n===2&&r.uv.y>.548,f=hs(r.distance/12,.78,1.62)*(d?.42:1);for(let[m,_]of e.entries()){let U=[-1,1,1,-1][m],p=m*1.82,M=[.05,.16,.27,.34][m];a.push({tag:"bloom",len:3.62,run(g){let v=hs((g-M)/(.87-M*.56),0,1);if(_.visible=v>0&&v<1,!_.visible)return;let S=Math.sin(Math.PI*v),E=(.74+.31*m)*S-2.91*v*v-.57*v,w=U*((.92+.365*m)*(1-Math.exp(-5*v))+.55*v)+.31*S*Math.sin(v*7+p),C=(.74+.11*m)*v*v+.18*v;_.position.copy(l).addScaledVector(u,.05+.38*S),_.position.addScaledVector(c,Math.min(7,r.distance*.55)*C),_.position.addScaledVector(h,w*f),_.position.y+=E*f,_.rotation.set(.39+p+v*5.1,.74*Math.sin(7*v+p),U*v*4+p);let b=je.smoothstep(v,0,.17)*(1-je.smoothstep(v,.65,1));_.scale.setScalar(f*b*(.236+.081*Math.cos(1.5*m)))}})}}}function Xd(s,e,t,n,i,r,o,a,l,c,h){let u=l?null:c_(e),{camera:d,controls:f,r:m}=s,_=m.domElement,U=Vd(e,d,l,o),p=!1,M=!1,g=0,v=0,S=Gd(s,e,n,i,()=>{p=!0,B(),h()},nt);function E(x=860){clearTimeout(g),M=!1,!(O!=="back"||p||C.size)&&(g=setTimeout(()=>{O!=="back"||p||C.size||(M=!0,se=!0,me=!1,i())},x))}let w=new Gr,C=new Map,b=[],y=[],P=[],F=[],O="",G=null,z=0,V=0,J=0,H=0,ee=null,se=!0,ae=0,me=!1,He=e.getObjectByName("S02_Ivorykeys")||e.children.find(x=>{var N;return((N=x.material)==null?void 0:N.name)==="Ivory keys"}),Ne={value:Nn()},Ie={value:0};e.traverse(x=>{var X;if(!x.isMesh)return;let N=x.material.name;if(((X=x.userData.screen)==null?void 0:X.n)>0&&P.push(x),/^S02/.test(x.name)&&["Ivory keys","Ebony"].includes(N)&&b.push(x),/^S04/.test(x.name)&&/^(Silk|Leaf)/.test(N)){y.push(x);let j=x.material,Y=j.onBeforeCompile;j.onBeforeCompile=(re,ne)=>{Y(re,ne),Object.assign(re.uniforms,{gardenAt:Ne,gardenWind:Ie}),re.vertexShader=`uniform vec3 gardenAt; uniform float gardenWind;
`+re.vertexShader.replace("#include <project_vertex>",`
         float proximity=length(position-gardenAt);
         transformed.x+=gardenWind*exp(-proximity*proximity*4.)*.069*smoothstep(.14,.55,position.y);
         #include <project_vertex>`)}}});function B(){clearTimeout(ae),me=!0,t.hidden=!0,ee=null}function $(x){for(let N=F.length-1;N>=0;N--)F[N].tag===x&&(F[N].run(1),F.splice(N,1))}let D=[];if(!l){let x=new Ki(.028,12,7,0,2*Math.PI,0,1.12),N=new xn({color:11667746,emissive:4849668,side:ot,roughness:.44});for(let X=0;X<2;X++){let j=new Je(x,N);j.visible=!1,j.scale.set(1.15,.57,.87),e.add(j),D.push(j)}}let K=()=>["stand","back","rose"].includes(O);function te(x){B(),S.reset(x),O=x,me=!1,se=!0,C.clear(),G=null,x||(p=!1),v=0,E(),$("bloom"),$("garden"),$("light"),_.removeAttribute("data-hit"),f.enablePan=!1,d.userData.here=K(),f.enabled=n()&&!K();let N=d.getWorldDirection(Nn());z=Math.atan2(N.x,N.z),V=Math.asin(N.y),J=d.fov}function le(x,N,X=1){z+=x*d.fov*.022/innerHeight,V=hs(V+N*d.fov*.018/innerHeight,-1.42,1.37),d.fov=hs(d.fov*X,J*.52,Math.min(100,J*1.3)),d.updateProjectionMatrix();let j=Nn(Math.sin(z)*Math.cos(V),Math.sin(V),Math.cos(z)*Math.cos(V));f.target.copy(d.position).addScaledVector(j,5),d.lookAt(f.target),se=!0,i()}function Se(x,N,X){return w.setFromCamera({x:x/innerWidth*2-1,y:1-N/innerHeight*2},d),w.intersectObjects(X,!1)[0]}function A(x,N,X){let j=Se(N,X,x==="rose"?P:x==="keys"?b:y);if(!j)return null;let Y=j.object.worldToLocal(j.point.clone());if(x==="keys"&&(j.distance>5||Y.x<-1.19||Y.x>-.89||Y.y<.76||Math.abs(Y.z)>.645))return null;if(x==="rose"){let re=j.uv,ne=j.object.userData.screen.n;if(ne===1&&(re.y<.135||re.y>.86||re.x<.166||re.x>.78)||ne===2&&(re.y<.058||re.y>.94||re.x<.2||re.x>.85||re.y<.55&&re.x<.29))return null}return x==="garden"&&j.distance>10?null:{type:x,h:j,local:Y}}function De(x){let{type:N,h:X,local:j}=x;if(B(),N==="light"){U.press(x,F),i();return}if(N==="keys"){let Y=X.object.material.name==="Ebony",re=Math.round(j.z/.0247+25.5-(Y?.5:0)),ne=21+Math.floor(re/7)*12+[0,2,3,5,7,8,10][re%7]+(Y?1:0);o(ne);let de=X.object.geometry.attributes.position,Ue=(re-25.5+(Y?.5:0))*.0247,oe=[];for(let Ee=0;Ee<de.count;Ee++)Math.abs(de.getZ(Ee)-Ue)<(Y?.007:.0122)&&de.getX(Ee)<-.886&&de.getY(Ee)>.758&&oe.push(Ee);let fe=0;$("note"+ne),F.push({tag:"note"+ne,len:.5,run(Ee){let we=.01*Math.min(1,Ee*6)*(1-je.smoothstep(Ee,.4,1));for(let ve of oe)de.setY(ve,de.getY(ve)-we+fe);de.needsUpdate=!0,fe=we}})}else if(N==="rose"){$("bloom");let Y=Math.sign(X.point.x)*X.object.userData.screen.n;a.value.set(X.uv.x,X.uv.y,0,Y),u==null||u(X,d,F),c(),F.push({tag:"bloom",len:2.86,run(re){a.value.z=re}})}else{$("garden"),Ne.value.copy(j);for(let[Y,re]of D.entries()){let ne=X.point.clone();F.push({tag:"garden",len:2.3+Y*.32,run(de){let Ue=hs(de*1.16-Y*.16,0,1);re.visible=Ue>0&&Ue<1,re.position.copy(ne),re.position.x+=(Y?-1:1)*(.32*Ue+.044*Math.sin(Ue*8)),re.position.z+=.14*Ue,re.position.y+=.39*Ue-.25*Ue*Ue,re.rotation.set(Ue*7,Y*2+Ue*5,Ue*2);let oe=Math.min(1,Ue*12,(1-Ue)*5);re.scale.set(1.15*oe,.57*oe,.87*oe)}})}F.push({tag:"garden",len:2.25,run(Y){Ie.value=Math.sin(12*Y)*(1-Y)**2*1.95}})}i()}function Te(x,N,X){if(N<34||N>innerWidth-34||X<58||X>innerHeight-(x==="light"?66:innerHeight<=560?90:140)){t.hidden=!0;return}t.style.left=N+"px",t.style.top=X+"px",!(!t.hidden&&t.dataset.kind===x)&&(t.dataset.kind=x,t.firstElementChild.textContent=x==="silk"?"\u6293\u4E2A\u98D8\u5E26":"",t.setAttribute("aria-label",{light:"\u8F7B\u89E6\u7EA2\u8272\u706F\u724C",rose:"\u73AB\u7470",keys:"\u5F39\u594F\u94A2\u7434",garden:"\u8F7B\u89E6\u82B1\u4E1B",silk:"\u6293\u4E2A\u98D8\u5E26"}[x]),t.tabIndex=x==="silk"?-1:0,t.hidden=!1,clearTimeout(ae),ae=setTimeout(B,x==="silk"?5900:5650))}function ge(){if(!n()||me)return;if(O==="stand"){ee=U.pick(innerWidth*.265,innerHeight*(innerWidth<innerHeight?.67:.74),!0),ee?Te("light",ee.x,ee.y):t.hidden=!0;return}if(O==="back"){if(!M||C.size)return;let X=S.guide(!p);X?(Te("silk",X.x,X.y),!t.hidden&&!p&&(p=!0,v=performance.now())):p&&B();return}let x=O==="keys"||O==="garden"?O:"rose",N=x==="keys"?[He.localToWorld(Nn(-1.076,.792,.025))]:x==="garden"?[Nn(.89,1.06,.82),Nn(.88,.89,.82),Nn(1.29,.83,.7),Nn(.43,.72,1.16)]:[Nn(6.16,8.52,-11.18),Nn(-6.16,8.52,-11.18)];d.updateMatrixWorld(),ee=null;for(let X of N){let j=X.project(d);if(Math.abs(j.x)>.95||Math.abs(j.y)>.84||Math.abs(j.z)>1)continue;let Y=innerWidth*(j.x+1)/2,re=innerHeight*(1-j.y)/2;if(ee=A(x,Y,re),ee&&(Te(x,Y,re),!t.hidden))return}ee=null,t.hidden=!0}function pe(x,N){var Y;let X=S.tick(x,N);if(!n())return t.hidden=!0,se=!0,!1;(se||O==="back")&&(se=!1,ge());let j=performance.now();for(let re=F.length-1;re>=0;re--){let ne=F[re];(Y=ne.start)!=null||(ne.start=j);let de=hs((j-ne.start)/(ne.len*(l?266:1e3)),0,1);ne.run(de),de===1&&F.splice(re,1)}return X||!!F.length}let Oe=()=>{let[x,N]=C.values();return Math.hypot(x.x-N.x,x.y-N.y)};function ye(x){if(!n()||x.button!==0)return;let N={x:x.clientX,y:x.clientY};G=C.size?null:{...N},C.set(x.pointerId,N),O==="back"&&!p&&E(),C.size===2&&(H=Oe()),K()&&_.setPointerCapture(x.pointerId)}function ze(x){let N=C.get(x.pointerId);if(!n())return;if(!N){if(x.pointerType==="mouse"&&!x.buttons){let de=A(O==="keys"||O==="garden"?O:"rose",x.clientX,x.clientY)||O==="stand"&&U.pick(x.clientX,x.clientY);_.toggleAttribute("data-hit",!!de)}return}let X=x.clientX,j=x.clientY,Y=X-N.x,re=j-N.y;if(N.x=X,N.y=j,G&&Math.hypot(G.x-X,G.y-j)>6&&(G=null,O==="back"&&v&&performance.now()-v<2050&&(p=!1),r(O==="back"&&!p?5800:350),B()),!!K())if(C.size===2){let ne=Oe();Math.abs(ne-H)>2&&r(350),le(0,0,H/Math.max(ne,1)),H=ne}else le(Y,re)}function st(x){if(!C.delete(x.pointerId)||!n()||(O==="back"&&!p&&E(95),!G))return;let N=x.clientX,X=x.clientY;if(Math.hypot(G.x-N,G.y-X)>7){G=null;return}G=null,nt(N,X)}function nt(x,N){let j=Math.hypot(d.position.x,d.position.z)<9&&(O==="garden"&&A("garden",x,N)||A("keys",x,N)||A("garden",x,N))||A("rose",x,N)||O==="stand"&&U.pick(x,N);return j?(De(j),!0):ee&&!t.hidden&&Math.hypot(x-parseFloat(t.style.left),N-parseFloat(t.style.top))<30?(De(ee),!0):!1}_.addEventListener("pointerdown",ye),_.addEventListener("pointermove",ze),_.addEventListener("pointerup",st);let R=x=>{C.delete(x.pointerId)&&E(),G=null};return _.addEventListener("pointercancel",R),_.addEventListener("lostpointercapture",R),t.onclick=x=>{x.stopPropagation(),ee&&n()&&De(ee)},_.addEventListener("wheel",x=>{n()&&K()&&(x.preventDefault(),r(350),le(0,0,Math.exp(hs(x.deltaY*.001,-.25,.25))))},{passive:!1}),f.addEventListener("change",()=>se=!0),{reset:te,tick:pe,pinned:K,release:S.cancel,resize(){se=!0,J=d.fov,S.reset(O)},replay(){for(let x of F)x.run(1);F.length=0,te("")}}}var Wd="data:font/woff2;base64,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";var Kd=["M46 37C34 36 24 27 25 15Q29 16 33 15C34 6 44 4 50 8Q63 5 69 16L76 15C73 22 74 30 60 35Q54 38 46 37Z","M25 15C40 17 36 31 59 35M33 15C42 8 55 16 60 22M50 8C55 9 65 14 62 22M41 12C48 5 64 13 54 17M47 12C51 10 56 12 55 14","M34 19C47 19 55 30 63 19L69 16M39 22C48 31 59 27 68 19M76 15C63 25 66 33 54 35M26 16C30 29 43 35 50 36","M32 32Q43 33 47 40L54 39Q55 36 66 35M47 39C51 52 43 68 45 91M51 39C54 52 47 69 45 91","M50 62C56 47 65 52 77 41C74 55 66 63 50 62ZM50 62Q63 56 73 46M48 74C41 56 28 64 18 53C25 71 36 73 48 74ZM23 58Q31 65 46 72","M45 82L42 78M61 55L67 55M66 51L67 48M34 66L31 67M54 56L53 53"],Jd='LetterSerif,"Noto Serif SC","Songti SC",STSong,SimSun,serif',u_='"Kaiti SC",STKaiti,KaiTi,"Noto Serif SC",'+Jd,qd="#852b37",d_="#3c2d29",Yd="#d8c4b3",$d="wishes.letter.v1",Ft=s=>document.getElementById(s);function jd(s,e,t){let n=typeof Intl.Segmenter=="function"?new Intl.Segmenter("zh",{granularity:"grapheme"}):null,i=[];for(let r of e.split(/\r\n?|\n/)){let o=n?Array.from(n.segment(r),l=>l.segment):Array.from(r),a="";for(let l of o){if(a&&s.measureText(a+l).width>t){if(/^[。，、！；：？）》」』”’…,.!?:;]/u.test(l)&&s.measureText(a+l).width<=t+18){i.push(a+l),a="";continue}i.push(a),a=""}a+=l}(a||!o.length)&&i.push(a)}return i}function f_(s,e,t){let a=document.createElement("canvas"),l=a.getContext("2d"),c="17px "+u_;l.font=c;let h=jd(l,s,393),u=e.trim()?jd(l,e.trim(),406):[],d=137,f=h.map(y=>({text:y}));u.length&&f.push({space:!0},...u.map(y=>({text:y,sign:!0})));let m=Math.ceil(f.length/342),_=Math.ceil((f.length+(m-1)*Math.floor((d-54)/34))/m),U=t?86:60,p=Math.ceil(d+34*_+U),M=Math.ceil(Math.sqrt(m*p/504/3)),g=Math.min(M,m),v=Math.ceil(m/g),S=504*g,E=p*v,w=Math.min(2.25,Math.sqrt(125e5/(S*E)),15e3/E,15e3/S);a.width=Math.floor(S*w),a.height=Math.floor(E*w),l.scale(w,w),l.textBaseline="middle",l.fillStyle="#faf5ea",l.fillRect(0,0,S,E);function C(y,P,F){l.strokeStyle=Yd,l.lineWidth=.6,l.beginPath(),l.moveTo(y,F),l.lineTo(P,F),l.stroke()}let b=0;for(let y=0;y<m;y++){l.save(),l.translate(y%g*504,Math.floor(y/g)*p);let P=l.createLinearGradient(0,0,504,0);if(P.addColorStop(0,"#f6eddf"),P.addColorStop(.47,"#fffbf2"),P.addColorStop(1,"#f9f1e5"),l.fillStyle=P,l.fillRect(0,0,504,p),l.lineWidth=.75,l.strokeStyle=Yd,l.strokeRect(17,17,470,p-34),!y){l.save(),l.translate(209,38),l.scale(.86,.86),l.strokeStyle=qd,l.lineWidth=1.35,l.lineJoin="round",l.lineCap="round";for(let G of Kd)l.stroke(new Path2D(G));l.restore()}l.font=c;let F=y?54:d,O=Math.floor((p-U-F)/34);for(let G=0;G<O&&b<f.length;G++,b++){let z=f[b],V=F+G*34;z.space||(l.textAlign=z.sign?"right":"left",l.fillStyle=z.sign?qd:d_,z.sign||C(49,455,V+32),l.fillText(z.text,z.sign?455:49,V+16,411))}t&&y===m-1&&(l.textAlign="center",l.font="12px "+Jd,l.fillStyle="#886d5e",l.fillText("\u6295\u7A3F\u7F16\u53F7 "+t,252,p-42,406)),l.restore()}return new Promise((y,P)=>{a.toBlob(F=>{a.width=a.height=1,F?y(URL.createObjectURL(F)):P(Error("PNG unavailable"))},"image/png")})}function Hc(s,e,t){let n=Ft("paper"),i=Ft("notice"),r=n.querySelector("[type=submit]"),o=n.elements.namedItem("message"),a=n.elements.namedItem("author"),l=Ft("keepsake"),c=Ft("print"),h=Ft("download"),u=n.querySelector(".engraving");u.innerHTML='<svg viewBox="0 0 100 98" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">'+Kd.map(O=>'<path d="'+O+'"/>').join("")+"</svg>";let d,f,m=0;function _(){n.hidden=!1,l.hidden=!0,Ft("close").setAttribute("aria-label","\u56DE\u5230\u821E\u53F0"),d&&(URL.revokeObjectURL(d),d=null,c.removeAttribute("src"),h.removeAttribute("href"))}let U=Ft("send-confirm"),p=Ft("local-print"),M=Ft("another"),g=null,v=null,S=!1,E=!1;try{let O=JSON.parse(localStorage.getItem($d)||"{}");o.value=O.message||"",a.value=O.author||"",g=O.requestId||null,v=O.receipt||null,E=!0}catch{}function w(){try{localStorage.setItem($d,JSON.stringify({message:o.value,author:a.value,requestId:g,receipt:v})),E=!0}catch{E=!1}}function C(){return v?"\u5DF2\u5BC4\u51FA\u3002\u6295\u7A3F\u7F16\u53F7 "+v:g?"\u5C1A\u672A\u786E\u8BA4\u662F\u5426\u5BC4\u8FBE\u3002\u8BF7\u4FDD\u6301\u539F\u6587\u91CD\u8BD5\uFF0C\u540C\u4E00\u5C01\u4FE1\u53EA\u6536\u4E00\u6B21\u3002":E?"":"\u672C\u673A\u65E0\u6CD5\u4FDD\u5B58\u8349\u7A3F\uFF0C\u8BF7\u590D\u5236\u6587\u5B57\u7559\u5B58\u3002"}function b(O){S=O,o.readOnly=a.readOnly=S||!!v,r.hidden=!!v,M.hidden=!v,r.disabled=p.disabled=M.disabled=S,Ft("edit").textContent=v?"\u8FD4\u56DE\u4FE1\u7EB8":"\u7EE7\u7EED\u5199"}b(!1),(g||v||o.value||a.value)&&(i.textContent=C()),Ft("letter").onclick=()=>{if(!f){let O=new FontFace("LetterSerif","url("+Wd+")");document.fonts.add(O),f=O.load().catch(()=>null)}e(),_(),s.showModal(),n.scrollTop=0,Ft("close").focus({preventScroll:!0})};function y(){_(),p.focus({preventScroll:!0})}Ft("close").onclick=()=>l.hidden?s.close():y(),s.oncancel=O=>{l.hidden||(O.preventDefault(),y())},s.onclose=()=>{m++,U.close(),_(),t()},Ft("edit").onclick=()=>{_(),(v?M:o).focus()},M.onclick=()=>{!v||S||(o.value=a.value="",g=v=null,w(),b(!1),i.textContent=C(),o.focus())};for(let O of[o,a])O.oninput=()=>{m++,o.setCustomValidity(""),a.setCustomValidity(""),g=null,w(),i.textContent=C()};function P(){return o.setCustomValidity(o.value.trim()?"":"\u8BF7\u5148\u5199\u4E0B\u4F60\u7684\u6545\u4E8B\u3002"),a.setCustomValidity(a.value.trim()?"":"\u8BF7\u586B\u5199\u7F72\u540D\u3002"),n.reportValidity()}async function F(O){await f;let G=await f_(o.value,a.value,v);if(O!==m){URL.revokeObjectURL(G);return}d=G,c.src=h.href=G,n.hidden=!0,l.hidden=!1,l.scrollTop=0,Ft("close").setAttribute("aria-label","\u8FD4\u56DE\u4FE1\u7EB8"),Ft("saved").textContent=v?"":C(),Ft("edit").focus({preventScroll:!0}),h.click()}p.onclick=async()=>{if(!(S||!P())){w(),b(!0),i.textContent="\u6B63\u5728\u751F\u6210\u4FE1\u4EF6\u957F\u56FE\u2026";try{await F(++m),i.textContent=C()}catch{i.textContent=C()+" \u957F\u56FE\u751F\u6210\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002"}finally{b(!1)}}},n.onsubmit=O=>{O.preventDefault(),!(S||v||!P())&&U.showModal()},Ft("revise").onclick=()=>U.close(),Ft("consent").onclick=async()=>{if(!U.open||S||v||(U.close(),!P()))return;let O=++m;b(!0),i.textContent="\u6B63\u5728\u5BC4\u51FA\uFF0C\u8BF7\u7A0D\u5019\u2026";let G=new AbortController,z=setTimeout(()=>G.abort(),15e3);try{g=g||crypto.randomUUID(),w();let V=await fetch("https://egqkulfgsqfprscszhcz.supabase.co/rest/v1/rpc/yyc_submit_letter",{method:"POST",headers:{apikey:"sb_publishable_oOLmWOWgUqJEayaJXg0QBQ_Iqm6aFIb","Content-Type":"application/json"},signal:G.signal,credentials:"omit",referrerPolicy:"no-referrer",body:JSON.stringify({p_request_id:g,p_message:o.value,p_author:a.value.trim(),p_consent:!0})}),J=await V.json();if(!V.ok){let H=["PT400","PT409","PT429"].includes(J.code);i.textContent=(H?J.message:"\u6682\u65F6\u65E0\u6CD5\u786E\u8BA4\u5BC4\u8FBE\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002")+(E?" \u8349\u7A3F\u5DF2\u5B58\u672C\u673A\u3002":" \u8BF7\u590D\u5236\u6587\u5B57\u7559\u5B58\u3002");return}if(typeof(J==null?void 0:J.id)!="string"||!/^[0-9a-f-]{36}$/i.test(J.id))throw Error("No receipt");v=J.id,w(),i.textContent=C()}catch{i.textContent="\u672A\u786E\u8BA4\u5BC4\u8FBE\uFF0C\u8BF7\u4FDD\u6301\u539F\u6587\u91CD\u8BD5\u3002"+(E?"\u8349\u7A3F\u5DF2\u5B58\u672C\u673A\u3002":"\u8BF7\u590D\u5236\u6587\u5B57\u7559\u5B58\u3002");return}finally{clearTimeout(z),b(!1)}if(O===m){b(!0);try{await F(O)}catch{i.textContent=C()+" \u957F\u56FE\u751F\u6210\u5931\u8D25\uFF0C\u53EF\u5355\u72EC\u4FDD\u5B58\u957F\u56FE\u3002"}finally{b(!1)}}}}var Zd="./crowd.mp3";var Fi=!1;function U_(s,e){let t=(i,r,o=.44,a=2.35)=>e(i,r,o,a),n=(i,r,o=.54,a=2.8,l=.083)=>{i.forEach((c,h)=>t(c,r+h*l,o*(h===i.length-1?1.07:h===0?.93:.86),a))};switch(s){case"rose":t(76,.63,.42,3.2),t(71,1.63,.36),n([52,59,66],2.72,.43,3.3,.19),t(74,3.87,.41),t(78,5.01,.34),n([55,62,71,79],5.92,.41,3.7,.119),t(74,7.33,.35,2.9);break;case"wilt":n([52,59,66],.49,.44,3.5,.12),t(74,1.87,.37),t(71,3.22,.41),n([47,59,66],4.43,.41,3.2,.091),t(64,5.78,.39,3.7),t(52,7.68,.34,3.6);break;case"answer":break;case"dawn":if(Fi){n([43,55,62,67],.79,.49,3.56,.163),t(71,2.32,.43,1.8),n([48,55,64,72],3.08,.476,2.9,.092),t(71,4.23,.47),t(67,5.19,.44,3.45);break}t(79,.67,.38,.54),t(78,.746,.42,1.76),t(74,.83,.55,2.38),n([71,64,52],.91,.48,3.29,.07),t(74,2.99,.49,1.13),t(69,3.34,.39,1.56),t(74,3.83,.45,1.3),t(67,4.26,.37),t(74,4.77,.51,2.9),t(66,5.06,.45,3.27);break;case"lift":n([48,60,64,67,71],.26,.48,3.38,.092),t(72,1.59,.42),t(71,2.23,.39),t(67,2.93,.43),n([43,55,62,69,74],4.14,.47,3.6,.124),t(67,5.91,.38),t(66,7.22,.31,3.3);break;case"light":t(40,.18,.33,4.35),t(47,.44,.31,3.94),n([59,66,74],2.28,.595,2.56,.076),t(71,3.18,.54,2.24),n([40,52,59,67,76],4.01,.645,2.95,.061),t(74,4.92,.57,2.2),n([36,48,55,64,71,79],5.74,.689,2.81,.06),t(76,6.52,.605,1.83),n([38,50,57,62,69,78],7.31,.73,2.86,.053),t(74,8.17,.62,2.16),n([31,43,55,62,71,79],8.89,.79,4.31,.052),t(74,9.92,.54,3.58);break;case"snow":{if(Fi){t(71,1.32,.35,3.1);break}let i=[[.69,71],[.96,72],[1.19,71],[1.43,67],[1.71,64],[1.92,67],[2.16,71],[2.39,72],[2.64,66],[3.89,67],[4.12,69],[4.38,71],[4.86,74],[5.35,76]],r=[.514,.523,.487,.466,.427,.455,.487,.516,.502,.432,.453,.502,.516,.526];i.forEach(([o,a],l)=>{let c=l===8?1.01:l===13?2.78:i[l+1][0]-o+.024;t(a,o,r[l],c)}),n([48,55],.54,.38,1.93,.161),t(52,1.79,.286,.65),n([50,57],2.57,.385,1.61,.145),t(62,3.37,.31,.84),n([40,52,59],4.34,.394,2.71,.173),t(55,5.49,.3,1.98);break}case"stage":n([36,48,55,64,71],.48,Fi?.57:.495,4.07,.153),t(74,1.93,.53,3),n([43,55,62,67],2.61,.5,3.7,.106),t(71,3.81,.44),t(69,4.48,.42),n([38,50,57,66,74],5.58,.57,3.3,.091),t(79,6.68,.42),t(78,7.61,.42);break;case"passage":n([40,52,59,67],.16,.51,3.7,.126),t(71,1.75,.42),t(74,2.46,.45),t(76,3.13,.36),n([48,55,64],4.11,.47,3.35,.127),t(71,4.82,.44),t(67,5.63,.38),n([43,55,62],6.71,.43,3.5,.19),t(66,7.91,.38,2.9),t(69,8.41,.37,3.18);break;case"reverse":t(67,.53,.36),n([36,48,55,64,71],1.68,.54,4.14,.138),t(74,3.08,.47,3.25),t(76,3.84,.41),n([31,43,55,62,71,79],5.08,.55,4,.123),t(74,6.78,.38,3.1),t(67,7.64,.34,3.1);break}}var Vc=[[[43,55,62,71],[1.29,74],[2.16,71]],[[50,57,66],[.83,69],[1.77,67],[2.54,66]],[[40,52,59,67],[1.42,71],[2.11,74]],[[47,54,62],[1.03,66],[2.38,62]],[[48,55,64],[.86,67],[1.67,71],[2.5,72]],[[43,55,62,71],[1.24,67]],[[45,52,60],[.97,64],[1.78,71],[2.65,69]],[[38,50,57,64],[1.77,66]],[[43,55,62,67],[1.33,71],[2.24,74]],[[50,57,66],[.83,69],[1.63,74],[2.36,78]],[[40,52,59,67],[.89,76],[2.01,71]],[[47,54,62],[1.01,74],[2.08,71],[2.58,67]],[[48,55,64],[.91,67],[1.59,72],[2.35,71]],[[43,55,62],[1.27,69],[2.2,67]],[[45,52,60,64],[1.41,67],[2.36,64]],[[38,50,57,66],[1.52,62]]],Qd=3.28,Gc=[[0,.18],[.93,.25],[2.13,.53],[2.82,.277],[3.67,.585],[4.39,.238],[5.3,.56],[6.15,.2],[6.94,.476],[7.75,.22],[8.37,.39],[9.35,.197],[10.65,0]];function m_(s){for(let e=1;e<Gc.length;e++){let[t,n]=Gc[e-1],[i,r]=Gc[e];if(s<=i)return n+(r-n)*(.5-.5*Math.cos(Math.PI*(s-t)/(i-t)))}return 0}async function Xc(s,e,t){let n=typeof DecompressionStream=="function";for(let i=0;;i++){let r=n&&i===0;try{let o=await fetch(s+(r?".dat":""),{cache:i?"reload":"default"});if(!o.ok)throw Error(s+" "+o.status);let a=o.body;if(r&&(a=a.pipeThrough(new DecompressionStream("gzip"))),a&&t&&typeof TransformStream=="function"){let c=0;a=a.pipeThrough(new TransformStream({transform(h,u){c+=h.byteLength,t(c/e),u.enqueue(h)}}))}let l=await(a?new Response(a):o).arrayBuffer();if(l.byteLength!==e)throw Error("Incomplete "+s);return t==null||t(1),l}catch(o){if(r)continue;if(!t&&i>=2)throw o;await new Promise(a=>setTimeout(a,Math.min(8e3,1200*(i+1))))}}}async function g_(){let s=await Xc("piano.bin",6470796),e=new DataView(s),t=new Map;for(let n=0;n<s.byteLength;){let i=e.getUint32(n,!0),r=e.getUint32(n+4,!0),o=new AudioBuffer({length:r,sampleRate:24e3,numberOfChannels:1});o.copyToChannel(Float32Array.from(new Int16Array(s,n+8,r),a=>a/32768),0),t.set(i,o),n+=8+2*r}return t}function __(s){let e=s.createBuffer(2,Math.round(s.sampleRate*2.74),s.sampleRate),t=961110;for(let n=0;n<2;n++){let i=e.getChannelData(n),r=0;for(let o=0;o<i.length;o++){let a=o/s.sampleRate-.035;a<0||(t=Math.imul(t,1664525)+1013904223>>>0,r+=(t/2147483648-1-r)*.42,i[o]=r*(1-Math.exp(-a*42))*Math.exp(-a*2.72))}}return e}function x_(s,e,t){let n=s.createGain(),i=s.createGain(),r=s.createGain(),o=s.createConvolver(),a=s.createDynamicsCompressor(),l=s.createGain(),c=s.createGain();l.connect(i),c.connect(n),o.buffer=__(s),r.gain.value=.31,i.connect(o).connect(r).connect(n),i.connect(n),a.threshold.value=-14,a.knee.value=9,a.ratio.value=4,a.attack.value=.004,a.release.value=.24,n.gain.value=.97,n.connect(a).connect(s.destination);let h,u,d,f=0;function m(g,v=s.currentTime,S=.59,E=1.8,w=i,C=0,b=.24){let y=[...e.keys()].reduce((J,H)=>Math.abs(g-J)<=Math.abs(g-H)?J:H),P=e.get(y),F=2**((g-y)/12);if(C>E+.6||C*F>=P.duration)return;let O=s.createBufferSource(),G=s.createGain(),z=s.createStereoPanner();O.buffer=P,O.playbackRate.value=F;let V=.42*S*S*Math.exp(Math.min(0,E-C)/.24);G.gain.setValueAtTime(C?0:V,v),C&&G.gain.linearRampToValueAtTime(V,v+.03),G.gain.setTargetAtTime(1e-5,v+Math.max(.035,E-C),b),z.pan.value=Math.max(-.34,Math.min(.34,(g-64)*.009)),O.connect(G).connect(z).connect(w),O.start(v,C*F),O.stop(v+E-C+Math.max(.72,b*6.34))}function _(g,v,S,E){let w=Qd*Vc.length;function C(F){for(let[O,[G,...z]]of Vc.entries()){let V=F+O*Qd;if(V<v-.24)continue;let J=.371-.034*Math.cos(2*Math.PI*O/Vc.length);G.forEach((H,ee)=>m(H,V+ee*.132,J*(ee===0?.85:1),3.65,g)),z.forEach(([H,ee],se)=>m(ee,V+H,J*(se===0?1.16:1.045),2.86,g))}}let b=v+.74-S%w,y=b+w;if(C(b),s.startRendering){for(;y<s.length/s.sampleRate;)C(y),y+=w;return}function P(){if(h!==E)return;for(;y<s.currentTime+6;)C(y),y+=w;let F=s.createConstantSource();F.offset.value=0,F.connect(g),F.onended=()=>{F.disconnect(),P()},F.start(),F.stop(y-5.94)}P()}function U(g,v,S=0){u&&(v<u.end&&u.fade.gain.setTargetAtTime(0,v,.17),u=null);let E=!Fi&&g==="stage"&&f>0,w=E?Math.max(v,f):v;f=!Fi&&g==="snow"?v+6.56-S:0,h&&h.gain.setTargetAtTime(1e-5,w,g==="snow"?.41:E||g==="free"?.84:.32);let C=s.createGain();if(C.connect(l),h=C,d=null,g==="free"){let y=s.createGain();y.connect(C),d=y,_(y,v,S,C);return}let b=g==="light"?.96:1.09;if(U_(g,(y,P,F,O)=>m(y,w+Math.max(0,P-S),F*b,O,C,Math.max(0,S-P),g==="snow"&&O<.6?.105:.24)),g==="light"&&t&&S<t.duration){let y=s.createBufferSource(),P=s.createGain(),F=s.createGain();u={fade:F,end:v+t.duration-S},y.buffer=t;let O=t.duration-S,G=Float32Array.from({length:480},(z,V)=>{let J=O*V/479;return m_(S+J)*Math.min(1,J/.14)});P.gain.setValueCurveAtTime(G,v,O),y.connect(P).connect(F).connect(c),y.start(v,S)}}function p(g,v,S,E){if(d){let w=d.gain;w.cancelAndHoldAtTime?w.cancelAndHoldAtTime(v):w.cancelScheduledValues(v),w.setTargetAtTime(.41,v,.09),w.setTargetAtTime(1,v+1.13,.78)}m(g,v,S,E)}function M(g,v=!1){for(let{gain:S}of[l,c])v?S.value=g?1:0:S.setTargetAtTime(g?1:0,s.currentTime,.032)}return{play:p,scene:U,out:n,music:M}}function ef(s){let e,t=!0,n="",i=performance.now(),r=0;if(Fi){let p=document.getElementById("music-note");p.textContent="\u8FD9\u4E2A\u7248\u672C\u7684\u5168\u90E8\u914D\u4E50\u5747\u4E3A\u8FD9\u5EA7\u821E\u53F0\u5355\u72EC\u7F16\u5199\uFF0C\u7531\u94A2\u7434\u5206\u6BB5\u6F14\u594F\u3002"}function o(){s.querySelector("span").textContent="\u97F3\u6E90\u672A\u8F7D\u5165",s.disabled=!0,s.setAttribute("aria-pressed","false")}let a;try{a=new(window.AudioContext||window.webkitAudioContext)}catch{return o(),{cue(){},play(){},enabled:()=>!1}}function l(){document.hidden||a.state==="running"||a.state==="closed"||a.resume().catch(()=>{})}let c=new Promise(p=>{function M(){a.state==="running"&&(a.removeEventListener("statechange",M),p())}a.addEventListener("statechange",M),M()});for(let p of["pointerdown","pointerup","keydown","touchend","click"])document.addEventListener(p,l,{capture:!0,passive:!0});l();let h=Fi?null:fetch(Zd).then(p=>p.arrayBuffer()).then(p=>a.decodeAudioData(p)).catch(()=>null),u=Promise.all([g_(),h,c]).then(([p,M])=>{e=x_(a,p,M),e.music(t,!0);let g=document.hidden?r:performance.now();e.scene(n,a.currentTime,n==="free"?0:Math.max(0,(g-i)/1e3))}).catch(o);function d(p){n=p,i=performance.now(),e==null||e.scene(p,a.currentTime)}function f(p,M=0,g,v){l();let S=()=>{n==="free"&&(e==null||e.play(p,a.currentTime+M,g,v))};e?S():u.then(S)}function m(){t=!t,t&&l(),e==null||e.music(t),s.setAttribute("aria-pressed",t),s.querySelector("span").textContent=t?"\u914D\u4E50\u5F00":"\u914D\u4E50\u5173"}let _,U=-1/0;return s.addEventListener("pointerdown",p=>{_=p.pointerType==="touch"&&p.isPrimary?p:null}),s.addEventListener("pointercancel",()=>{_=null}),s.addEventListener("pointerup",p=>{let M=_;_=null,!(!M||p.pointerId!==M.pointerId)&&(Math.hypot(p.clientX-M.clientX,p.clientY-M.clientY)>10||(U=p.timeStamp,m()))}),s.onclick=p=>{p.detail&&p.timeStamp-U<650&&p.pointerType!=="mouse"||m()},document.addEventListener("visibilitychange",()=>{document.hidden?(r=performance.now(),a.suspend().catch(()=>{})):(r&&(i+=performance.now()-r),r=0,l())}),{cue:d,play:f,enabled:()=>t&&!s.disabled,phrase:!Fi}}var kt=(s=0,e=0,t=0)=>new L(s,e,t),Nt=je.smoothstep,{sin:at,cos:us,exp:tf,PI:_i}=Math,Wc=s=>new Br(s.map(e=>kt(...e)),!1,"centripetal"),io=s=>kt(s.x-302.5,326-s.y,s.z),qc=kt(278,234,0);async function nf(){let s=await new hi().loadAsync("bloom.webp");return s.colorSpace=Mt,s.anisotropy=4,s}var v_=[[[[231,126,-18],[242,52,-21],[253,35,-15],[271,25,-9],[266,39,-18],[273,76,-38],[301,119,-51]],[[235,135,0],[246,175,-18],[255,201,-21],[273,225,0],[285,208,-32],[307,165,-42],[305,125,-48]],-32],[[[289,109,-52],[323,71,-55],[350,34,-55],[376,47,-39],[416,69,-29],[424,150,-12]],[[271,177,-40],[286,224,-24],[328,214,-47],[373,185,-47],[404,167,-32],[423,152,-14]],-30],[[[265,99,-26],[308,59,-17],[343,49,-33],[376,45,-41],[405,57,-34],[430,54,-22],[426,62,-18],[430,96,-13],[422,142,1]],[[278,219,-18],[306,230,-26],[329,226,-32],[355,224,-27],[398,191,-24],[419,159,-16],[425,134,-11]],-31,[3.69,1,467,.55]],[[[249,124,-5],[270,72,1],[287,58,-4],[323,54,-14],[364,62,-13],[398,83,-3],[416,95,7],[404,155,13]],[[268,213,3],[276,230,-7],[305,231,-13],[365,215,-19],[393,183,-9],[400,150,9]],9],[[[263,113,3],[278,66,3],[302,55,6],[326,56,9],[368,75,11],[384,109,16],[366,130,20]],[[269,150,8],[283,176,7],[325,166,3],[347,148,10],[369,132,19]],16],[[[231,137,-7],[235,55,5],[246,61,16],[269,75,23],[295,107,25],[311,163,30],[300,227,20]],[[240,176,-2],[250,202,8],[262,219,5],[280,234,5],[297,230,18]],19],[[[285,224,-8],[318,162,7],[366,124,24],[390,94,22],[407,96,23],[431,124,12],[438,153,5]],[[289,233,-4],[313,233,-3],[350,223,1],[385,203,11],[418,182,14],[438,153,5]],22,[4.93,1,372,.35]],[[[243,89,19],[276,100,26],[304,115,33],[345,131,37],[394,118,40],[411,107,17],[399,161,32]],[[268,212,18],[281,235,11],[316,233,23],[366,218,24],[399,161,32]],29],[[[240,207,2],[202,163,10],[182,146,15],[182,107,15],[184,84,24],[181,73,25],[200,80,32],[226,88,40],[249,111,41]],[[246,213,4],[262,221,9],[278,233,6],[281,209,18],[262,164,27],[249,111,42]],18,[2.77,-1,164,-.61]],[[[297,239,-2],[351,214,13],[404,171,21],[435,128,25],[452,144,30]],[[301,243,-3],[345,249,7],[396,220,11],[429,170,20],[452,144,25]],20],[[[286,231,9],[329,219,27],[362,218,30],[407,208,25],[454,194,21],[451,202,19],[451,219,17]],[[286,231,9],[306,243,10],[345,253,14],[400,264,32],[428,220,24],[451,219,16]],-19,[.91,1,390,.74]],[[[292,226,31],[334,143,43],[399,135,47],[421,109,37],[441,115,52],[464,133,46],[486,147,40]],[[305,234,25],[371,215,35],[405,181,39],[423,171,58],[446,172,62],[469,154,45],[486,147,40]],24,[2.36,1,491,.83]],[[[251,150,52],[308,136,50],[351,151,59],[395,167,62],[436,169,55]],[[277,231,22],[315,242,25],[362,224,36],[401,209,51],[436,169,55]],24],[[[238,86,43],[263,99,52],[296,110,57],[321,125,68],[350,142,69],[384,161,65]],[[258,182,41],[282,232,19],[311,231,44],[335,196,66],[384,161,65]],22,[4.34,-1,219,-.94]],[[[225,110,28],[235,80,38],[243,104,45],[265,153,67],[289,186,84],[321,196,79],[360,201,77],[374,211,71]],[[225,110,28],[237,165,35],[243,201,20],[275,234,19],[317,248,24],[343,248,27],[361,234,50],[374,211,71]],27,[1.89,-1,282,-.68]]],y_=[[[[279,233,-6],[240,205,5],[199,189,16],[165,213,30],[132,236,31],[118,252,33]],[[279,233,-6],[261,249,19],[227,266,26],[210,250,31],[154,237,40],[118,252,33]],18,0],[[[278,233,16],[288,255,20],[257,287,34],[232,329,45],[210,347,49]],[[278,233,16],[321,282,33],[299,307,48],[251,327,53],[210,347,49]],22,1],[[[279,235,-7],[315,259,-9],[345,291,-10],[347,323,-4]],[[279,235,-7],[312,274,-3],[338,296,-1],[347,323,-4]],5,2],[[[246,493,-14],[298,447,-27],[357,406,-37],[374,370,-24],[389,377,-27],[412,364,-13]],[[246,493,-14],[311,459,-15],[363,457,-12],[384,436,-10],[393,394,-9],[412,364,-13]],17,3],[[[247,496,2],[291,455,13],[329,427,10],[375,448,12],[399,481,17],[407,497,15]],[[247,496,2],[274,473,17],[316,472,36],[372,475,31],[407,497,15]],19,4],[[[245,498,0],[282,464,14],[330,461,28],[378,475,22],[406,497,17]],[[245,498,0],[274,476,12],[318,472,26],[372,477,23],[406,497,17]],4,5]];function il(s,e,t,n,i,r){let o=Wc(s),a=Wc(e),l=46,c=16,h=new mt(1,1,l,c),{position:u,uv:d}=h.attributes,f=[];for(let m=0;m<=l;m++){let _=m/l,U=o.getPointAt(_),p=a.getPointAt(_);for(let M=0;M<=c;M++){let g=M/c,v=m+M*(l+1),S=U.clone().lerp(p,g),E=at(_i*_)**.64;S.z+=E*(t*at(g*_i)+5*(1-g)**2*at(_*12+r)),i>0&&(S.z+=E*8*tf(-((g-.55)**2)*95)),u.setXYZ(v,S.x-n.x,n.y-S.y,S.z-n.z),d.setXY(v,S.x/605.5,1-S.y/649.5),f[v*2]=_,f[v*2+1]=g}}return h.setAttribute("skin",new Tt(f,2)),h.computeVertexNormals(),h}function M_(s){let e=65*Math.pow(.83,s),t=s*2.39996,n=[],i=[];for(let r=0;r<=20;r++){let o=r/20,a=t+(o-.5)*4.15,l=.84+.135*at(o*_i)+.1*o,c=us(a)*e*l,h=at(a)*e*l,u=28-2*s+.54*h+at(o*_i)*6;n.push([344+c*.94-h*.18,106+h*.49+c*.28,u]),i.push([333+c*.65-h*.18,125+h*.33+c*.19,u-25])}return il(n,i,6,qc,0,s)}var b_=Wc([[279,631,-32],[255,570,-20],[241,486,0],[244,452,-7],[268,396,-17],[294,343,-21],[304,301,-19],[301,269,-8],[278,234,0]]),so=Array.from({length:85},(s,e)=>b_.getPointAt(e/84));function S_(s){let e=Nt(s,.38,7.26),t=[so[0].clone()];for(let n=1;n<so.length;n++){let i=so[n].clone().sub(so[n-1]),r=Nt(n/84,.57,.97),o=.33*e*r,a=i.x,l=i.y;i.x=a*us(o)-l*at(o),i.y=a*at(o)+l*us(o),t.push(i.add(t[n-1]))}return{out:t,tip:io(t.at(-1)),h:e}}function T_(){let s=new mt(1,1,16,84),{position:e,uv:t}=s.attributes,n=[],i=o=>8.83+1.55*at(o*.18)+1.9*Nt(o,78,84);function r(o,a){for(let[l,c]of o.entries()){let h=o[Math.min(84,l+1)].clone().sub(o[Math.max(0,l-1)]).normalize(),u=kt(-h.y,h.x,0).normalize(),d=u.clone().cross(h);for(let f=0;f<=16;f++){let m=l*17+f,_=f/8*_i,U=c.clone().addScaledVector(u,us(_)*i(l)).addScaledVector(d,at(_)*i(l));e.setXYZ(m,U.x-302.5,326-U.y,U.z),a&&(t.setXY(m,U.x/605.5,1-U.y/649.5),n.push(f/16,l/84))}}e.needsUpdate=!0,s.computeVertexNormals()}return r(so,!0),s.setAttribute("skin",new Tt(n,2)),{geo:s,place:r}}function sf(s,e){let t=new tr({antialias:!0,powerPreference:"default"});e.replaceChildren(t.domElement);let n=new oi,i=new Dn(-450,450,450,-450,.01,4e3);i.position.z=1200;let r={value:0},o={value:0},a={value:0},l={value:0},c=new zt,h=new zt;n.add(c),c.add(h);function u(z,V,J,H){let ee=new it({side:ot,uniforms:{art:{value:s},lit:o,dry:a,clock:r,glint:l,seed:{value:H},kind:{value:J},shed:{value:0},curl:{value:0},rest:{value:0}},vertexShader:`
        attribute vec2 skin;
        varying vec2 coord,st;
        varying vec3 normalV;
        uniform float seed,kind,curl,dry;
        void main(){
          coord=uv; st=skin;
          vec3 p=position;
          vec3 n=normal;
          if(kind<1.5){
            float tip=pow(1.-skin.y,2.);
            float falloff=kind<.5?smoothstep(7.,72.,length(p.xy)):skin.x;
            float ridge=(sin(skin.x*17.+seed)+.54*sin(skin.x*38.+seed));
            float roll=tip*falloff*curl;
            p.z+=roll*(22.+4.*ridge);
            p.y-=roll*(12.+2.9*ridge);
            p.x+=roll*6.*cos(seed);
            n=normalize(n+vec3(roll*.17*ridge,-roll*.32,0.));
          }
          normalV=normalMatrix*n;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        }`,fragmentShader:`
        varying vec2 coord,st;
        varying vec3 normalV;
        uniform sampler2D art;
        uniform float seed,kind,lit,dry,glint,shed,rest,clock;
        void main(){
          vec3 n=normalize(normalV);
          if(n.z<0.)n=-n;
          vec3 ref=texture2D(art,coord).rgb;
          float value=max(ref.r,max(ref.g,ref.b));
          float lip=1.-smoothstep(.0,.051,st.y);
          float fibre=.55+.22*sin(st.x*17.+seed)+.115*sin(st.x*97.+2.*st.y);
          float fres=pow(1.-abs(n.z),3.);
          float u=coord.x+.32*coord.y+.037*n.x;
          float sweep=exp(-pow(10.*abs(u-glint),2.));
          float pin=pow(max(0.,dot(n,normalize(vec3(-.4+.34*sin(clock*.62),.4,.8)))),33.);
          float shade=.56+.44*abs(n.z);
          vec3 col;
          if(kind<.5){
            // The underside is burgundy glass with a turned, bright rim.
            vec3 inside=vec3(.25,.003,.008)*(.34+fibre)*(.35+.65*abs(n.z));
            float pigment=smoothstep(.006,.082,ref.r);
            vec3 ruby=mix(inside*.24,ref,pigment);
            float wear=smoothstep(.0,.90,dry)*(.47+.43*st.y);
            float reverse=shed*(1.-.57*abs(n.z));
            col=mix(ruby,inside,clamp(reverse+wear*.65,0.,1.));
            float edge=lip*mix(.24,.75,shed)+.16*fres;
            col+=vec3(.86,.17,.13)*edge*(.08+pin*.45+sweep*.48+fibre*.097);
            col+=vec3(.74,.29,.21)*pin*(.027+sweep*.14);
            col*=mix(1.,shade,.31+.5*shed);
            col+=vec3(1.,.72,.57)*(.032+.7*value)*sweep*(.42+pin);
            col*=1.-.32*shed;
            col+=vec3(1.,.48,.35)*lip*shed*(.048+.11*fres)*fibre;
            col=mix(col,vec3(.32,.042,.023)*(.72*col.r+.18*value+.14*pin),dry*.77);
          }else{
            float stem=step(1.5,kind);
            col=mix(vec3(.014,.008,.006),ref,smoothstep(.0003,.028,value));
            if(stem>.5){
              col=mix(col,vec3(.104,.061,.023)*(.23+pow(abs(n.z),3.)),.45);
              col+=vec3(.82,.58,.29)*(.10*fres+.34*pin);
              col*=smoothstep(.006,.17,st.y);
            }else{
              col+=vec3(.50,.33,.20)*(.005+.34*pin+.084*fres)*(.5+.5*sweep);
            }
            col*=1.+sweep*.8;
          }
          col*=lit*(1.-dry*(kind<.5?.72-.20*shed:.86));
          // A grazing reflection along a folded lip is all that remains
          // visible on the far side of the unlit floor.
          float caught=lip*(.53+.47*sin(st.x*11.+seed));
          col*=1.-rest*(.78+.14*cos(4.*seed));
          col+=vec3(.065,.017,.009)*rest*caught*(.48+pin);
          gl_FragColor=vec4(col*1.105,1.);
          #include <colorspace_fragment>
        }`}),se=new Je(V,ee);return se.frustumCulled=!1,z.add(se),se}let d=T_();u(c,d.geo,2,11);let f=y_.map(([z,V,J,H])=>{let ee=kt(...z[0]),se=u(c,il(z,V,J,ee,1,H),1,H);return se.position.copy(io(ee)),{leaf:se,anchor:ee}}),m=new Je(new Ki(1,24,16),new Dt({color:4860184}));m.scale.set(18,17,18),m.position.set(4,4,-3),h.add(m);let _=[[kt(265,388),kt(251,391),kt(255,405)],[kt(243,551),kt(234,553),kt(247,566)]];for(let[z,V,J]of _){let H=kt(z.x+3,z.y,0);u(c,il([[z.x+4,z.y,-1],[z.x-3,z.y+3,1],V.toArray()],[J.toArray(),[J.x-2,J.y-6,1],V.toArray()],2,H,1,1),1,50).position.copy(io(H))}let U=v_.map(([z,V,J,H],ee)=>{let se=il(z,V,J,qc,0,ee);se.computeBoundingBox();let ae=se.boundingBox.getCenter(kt());se.translate(-ae.x,-ae.y,-ae.z);let me=u(h,se,0,ee+1);return me.position.copy(ae),{mesh:me,drift:H,origin:ae,id:ee}});for(let z=0;z<14;z++)u(h,M_(z),0,20+z);let p=0,M=0,g=null,v=0,S=-1,E=1.355,w=()=>{p=innerWidth,M=innerHeight,t.setPixelRatio(Math.min(matchMedia("(pointer:coarse)").matches?1.75:2.25,Math.max(1.2,devicePixelRatio),Math.sqrt(32e5/(p*M)))),t.setSize(p,M,!1);let z=p/M,V=Math.max(761,571/z);i.left=-V*z/2,i.right=-i.left,i.top=V/2,i.bottom=-i.top,i.updateProjectionMatrix()};function C(z,V){let{out:J,tip:H,h:ee}=S_(z),se=new gt().setFromEuler(new Yt(.13*at(.54*V)*(1-ee)+.34*ee,-.078*us(.72*V)*(1-ee)-.22*ee,.019*at(.76*V)*(1-ee)-.12*ee+.023*Nt(z,4.2,7.65),"ZXY"));return{out:J,tip:H,h:ee,q:se}}function b(z){return 1-.395*z}function y(z,V){return new gt().setFromEuler(new Yt(-.23*z,.16*V*z,-V*.18*z))}let P={2:[166,-98,.81],6:[98,-245,1.31],8:[-146,-107,-.75],10:[63,42,.24],11:[219,91,1.38],13:[-89,139,.59],14:[-19,-215,-.48]};function F({mesh:z,id:V}){let[J,H,ee]=P[V],se=z.geometry.attributes.position,ae=z.geometry.attributes.skin,me=[],He=kt(),Ne=.73+.38*at(V*5)+.53;for(let K=0;K<se.count;K++){let te=kt().fromBufferAttribute(se,K),le=ae.getX(K),A=(1-ae.getY(K))**2*Nt(Math.hypot(te.x,te.y),7,72)*Ne,De=at(le*17+V+1)+.54*at(le*38+V+1);te.addScaledVector(kt(6*us(V+1),-12-2.9*De,22+4*De),A),me.push(te),He.add(te)}He.divideScalar(se.count);let Ie=new We;Ie.elements.fill(0);for(let K of me){let te=K.clone().sub(He).toArray();for(let le=0;le<9;le++)Ie.elements[le]+=te[le%3]*te[Math.floor(le/3)]}Ie.invert();let B=kt(0,0,1);for(let K=0;K<7;K++)B.applyMatrix3(Ie).normalize();let $=new gt().setFromUnitVectors(B,kt(0,1,0));$.premultiply(new gt().setFromEuler(new Yt(.094,ee,.036*at(V*4),"XYZ")));let D=Math.min(...me.map(K=>K.applyQuaternion($).y));return{q:$,x:J,z:H,bottom:D}}function O(z,V,J,H,ee,se){var R;let{mesh:ae,origin:me,id:He}=z,Ne=C(J,v+J),Ie=Ne.q.multiply(y(1,H)),B=me.clone().multiplyScalar(b(Ne.h)).applyQuaternion(Ie).add(Ne.tip);ae.parent!==c&&c.add(ae);let $=b(Ne.h),D=V-J,K=(R=z.landing)!=null?R:z.landing=F(z),te=$*(.79+61e-5*K.z),le=-302-.128*K.z-K.bottom*te,Se=2.64+.26*at(He*9),A=Math.min(1,D/Se),De=Nt(A,.68,1),Te=je.lerp((A-.127*(1-tf(-A/.127)))/.87305,1-2.86*(1-A)**2,De);ae.scale.setScalar(je.lerp($,te,Nt(A,.31,1)));let ge=at(_i*A)*(1-De),pe=at(A*2*_i+se),Oe=H*ge*(43+30*pe)+23*ge*at(11*A+He);ae.position.set(je.lerp(B.x,K.x,Nt(A,0,1))+Oe+(ee-302.5-K.x)*ge*.38,je.lerp(B.y,le,Te)+ge*(10*pe+7*at(14*A)),je.lerp(B.z,K.z,Nt(A,.25,1))+ge*124);let ye=x=>new gt().setFromEuler(new Yt(x*(He===10?-1:1)*3.4+.52*at(_i*x)*at(8*x),H*1.25*at(5*x)*at(_i*x),se*x*2.6+.31*at(x*7))),ze=ye(1).multiply(Ie).invert().multiply(K.q),st=Math.max(0,(A-.66)/.34),nt=A+.34*st*st*(1-st);ae.quaternion.copy(ye(Math.min(1,nt))).multiply(Ie).multiply(new gt().slerp(ze,Nt(A,.55,1))),ae.material.uniforms.shed.value=Nt(A,0,.51),ae.material.uniforms.rest.value=Nt(A,.77,1)}function G(z,V){(innerWidth!==p||innerHeight!==M)&&w(),g===null&&(g=V);let J=V-g,H=Math.max(0,z-10);H===0&&(v=J);let ee=Nt(z,0,7.95),{out:se,tip:ae,h:me,q:He}=C(H,H>0?v+H:J);r.value=J,o.value=.012+.98*ee,a.value=Nt(H,.12,7.75),H||(E=z<10?.175+1.18*Nt(z,0,10):1.355-.49*(1-us(Math.max(0,J-6.5)*.64))),l.value=je.lerp(E,1.58,Nt(H,0,1.7)),m.material.color.setRGB(.055-.043*me,.019-.016*me,.009-.006*me);let Ne=1-Nt(p/M,.61,1.09);c.position.x=-28-35*Ne+(.5+Ne)*27*me,c.position.y=-10,c.rotation.z=.016*at(J*.79)*(1-me),h.position.copy(ae),h.quaternion.copy(He),h.scale.setScalar(b(me)),H!==S&&(d.place(se,!1),S=H);let Ie=io(qc);for(let[B,{leaf:$,anchor:D}]of f.entries()){let K=B<3,te=io(D);K&&te.sub(Ie).applyQuaternion(He).add(ae),$.position.copy(te),$.rotation.set(.07*at(J*.6+B)*(1-me),.08*at(J*.64+B)*(1-me),K?[.56,-.11,-.58][B]*me:-.84*Nt(H,.84+B*.38,7.2)),$.material.uniforms.curl.value=.55*me}for(let B of U){let{mesh:$,origin:D,drift:K,id:te}=B,le=$.material.uniforms;if(le.curl.value=(.73+.38*at(te*5))*me,!K)continue;let[Se,A]=K,De=Nt(H,Se-1.16,Se);le.curl.value+=De*.53,H<=Se?($.parent!==h&&h.add($),le.shed.value=le.rest.value=0,$.quaternion.copy(y(De,A)),$.position.copy(D).applyQuaternion($.quaternion),$.scale.setScalar(1)):O(B,H,...K)}t.render(n,i)}return{show:G,dispose(){n.traverse(z=>{z.isMesh&&(z.geometry.dispose(),z.material.dispose())}),s.dispose(),t.dispose(),t.forceContextLoss(),e.replaceChildren()}}}async function rf(){let s=new hi;return Promise.all(["window","arches","wings"].map(async e=>{let t=await s.loadAsync(e+".webp");return t.colorSpace=Mt,t.flipY=!1,t}))}function of(s,e,t,n,i,r,o){return s.updateMatrixWorld(),s.traverse(a=>{var h;let l=(h=a.material)==null?void 0:h.name;if(!(l!=null&&l.startsWith("LED_")))return;let c=Number(l.slice(-1));a.material.emissiveMap=e[c],a.userData.screen={n:c}}),()=>{s.traverse(a=>{if(!a.userData.screen)return;let l=a.userData.screen.n,c=a.material;c.needsUpdate=!0,Object.assign(c.uniforms,{age:t,loss:n,shineAt:i,entry:r,wind:o,panel:{value:l}}),c.vertexShader=`varying float worldX;
`+c.vertexShader.replace("v=uv;","v=uv;worldX=(modelMatrix*vec4(position,1.)).x;"),c.fragmentShader=`
        varying float worldX;
        uniform vec4 shineAt;
        uniform float age,loss,panel,entry,wind;
        float peak(float x){return exp(-x*x);}
        float smoothPulse(float x){return smoothstep(.0,.18,x)*(1.-smoothstep(.56,1.,x));}
      `+c.fragmentShader.replace("vec3 col=texture2D(plate,v).rgb;",`
          float side=sign(worldX);
          float phase=age*.76+side*1.3+panel*2.;
          bool small=panel>1.5&&v.y>.548;
          vec2 center=panel<1.5?vec2(.476,.330):small?vec2(v.x<.53?.358:.716,.744):vec2(.546,.221);
          vec2 spread=panel<1.5?vec2(.274,.17):small?vec2(.102,.089):vec2(.188,.155);
          vec2 local=(v-center)/spread;
          float rose=panel<.5?0.:(1.-smoothstep(.68,1.25,length(local)));
          float arch=panel<1.5?(1.-smoothstep(.206,.26,abs(v.x-.46)))*smoothstep(.14,.25,v.y):1.;
          float stem=arch*(1.-smoothstep(.1,.19,abs(v.x-center.x)))*(1.-smoothstep(.49,.94,v.y));
          float leaf=max(rose,stem);
          float close=step(abs(shineAt.w-side*panel),.1);
          float selected=close*(panel<1.5?1.:(1.-smoothstep(.19,.34,length(center-shineAt.xy))));
          float reply=shineAt.z-(1.-selected)*.25;
          float pulse=smoothPulse(reply*1.37)*mix(.22,1.,selected);
          // During the storm the plate stays perfectly registered to its
          // arch. Motion belongs to the air, paper and changing reflection.
          float drift=.016*pulse*sin(reply*9.1)*(small?.5:1.);
          vec2 q=v+vec2(drift*leaf,rose*(-.008*pulse)+.14*drift*leaf);
          // A bloom is picked out by the light travelling along its folds.
          vec3 col=texture2D(plate,q).rgb;
          float hue=dot(col,vec3(.26,.62,.12));
          float red=smoothstep(.009,.18,col.r-col.g);
          float moving=peak(3.35*(local.x-.53*local.y+.94*sin(.66*phase)));
          if(panel>.5){
            col*=1.+(.08+.22*moving)*rose;
            float facing=sign(shineAt.x-center.x+.0001);
            float stroke=local.x*facing+.51*local.y;
            float streak=peak((stroke-1.02+reply*3.36)*5.8);
            float start=peak(length((q-shineAt.xy)/spread)*3.4)*selected*peak((reply-.13)*9.);
            float high=texture2D(plate,q+vec2(.0021,-.0013)).r;
            float low=texture2D(plate,q-vec2(.0021,-.0013)).r;
            float cut=smoothstep(.029,.31,abs(high-low));
            float rim=1.46*cut+.071*red+.43*hue;
            float ascent=peak((q.y-.89+reply*1.72)*13.)*stem;
            float flint=pow(max(0.,cos(51.*v.x-84.*v.y+reply*26.)),15.);
            col+=vec3(1.,.68,.46)*pulse*rim*leaf*(.024+streak*(.31+flint*.77)+.50*ascent);
            col+=vec3(.15,.033,.012)*(start+streak*red*pulse);
            col*=1.+pulse*red*(.076+.15*streak);
            // Keep the brass window frame still, with just its own reflection.
            col+=vec3(1.,.66,.42)*pulse*(1.-leaf)*hue*peak((q.y-reply)*6.)*.83;
          }else{
            col*=1.+.068*sin(phase+floor(v.y*29.)*.73+floor(v.x*11.)*1.32)+.31*pulse;
          }

          // At the piano leave the upper stage in reserve. Lifting one's
          // gaze wakes the right arch; the other four wait for the whiteout.
          float hero=panel>.5&&panel<1.5&&side>0.?1.:0.;
          float shade=entry<1.?mix(.47,.98,smoothstep(.01,.91,entry)):1.;
          float focus=hero*shade+(1.-hero)*(.055+.77*(1.-shade));
          float height=1.-.24*smoothstep(.47,.96,q.y)*(1.-smoothstep(.17,.95,entry));
          col*=mix(focus*height,1.,smoothstep(1.01,1.99,entry));
          col*=1.-.92*loss*(1.-hero);
          col*=1.-.56*loss*(1.-rose);
          // Deep red survives in the heart while the frame loses its gold.
          float dusk=loss*(.27+.73*(1.-smoothstep(.09,.89,q.x-.41*q.y+.24)));
          vec3 shadow=col*vec3(.25,.138,.194)+hue*vec3(.019,.018,.049);
          col=mix(col,shadow,dusk);
          float edge=peak((local.x-.56*local.y-.61)*1.74);
          col+=vec3(.45,.61,1.)*wind*hue*edge*rose*hero*.83;
        `)})}}function af(s){let e=new zt;e.name="SnowInterlude",e.visible=!1,e.renderOrder=20,s.scene.add(e);let t={seconds:{value:0},aspect:{value:1}},n=(c,h,u,d,f=ri)=>{let m=new it({uniforms:t,transparent:!0,depthTest:!1,depthWrite:!1,side:ot,forceSinglePass:!0,blending:f,toneMapped:!1,vertexShader:h,fragmentShader:u}),_=new Je(c,m);_.layers.set(2),_.frustumCulled=!1,_.renderOrder=d,e.add(_)};s.camera.layers.enable(2),n(new mt(2,2),`
    varying vec2 v;
    void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}
  `,`
    varying vec2 v;
    uniform float seconds,aspect;
    float hash(vec2 p){return fract(sin(dot(p,vec2(43.13,67.61)))*4273.87);}
    float soft(vec2 p){
      vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
                 mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
    }
    float sq(float t){return t*t;}
    void main(){
      float t=seconds;
      vec2 p=(v-.5)*vec2(aspect,1.);
      float mist=.55*soft(p*3.1-vec2(.11,.094)*t)+.30*soft(p*6.2+vec2(.1,-.19)*t)+.15*soft(p*13.2-.15*t);
      float passing=1.-smoothstep(-.85,.78,v.x*.92+v.y*.72+mist*.56-2.52*smoothstep(.0,4.46,t)+.49);
      float low=1.-smoothstep(.11,1.14,v.x+v.y*.53+.24*mist);
      float hold=smoothstep(0.,3.8,t)*(1.-smoothstep(5.4,9.45,t));
      float dim=passing*(1.-smoothstep(4.55,8.62,t))*(.47+.38*low)+.28*hold*low;
      vec3 night=vec3(.002,.002,.008)+vec3(.006,.008,.026)*mist*hold;
      // Light grazes the rim of the upper arch and catches drifting folds
      // before the air itself goes white.
      vec2 beam=(p-vec2(.42*aspect,.77));
      float angle=atan(beam.x,-beam.y);
      float flow=.035*sin(.67*t);
      float cone=exp(-sq((angle+.45+flow)*4.2));
      float lane=exp(-sq((angle+.33+flow)*14.))+.42*exp(-sq((angle+.54+flow)*19.));
      float shafts=.47+.34*soft(vec2(angle*33.,t*.29))+.19*soft(vec2(angle*95.,t*.48));
      float scatter=(.22*cone+.32*lane)*shafts*(.48+mist)/(1.+1.67*dot(beam,beam));
      float onset=smoothstep(3.1,6.93,t);
      float bloom=smoothstep(7.77,10.76,t);
      float flare=exp(-dot(beam,beam)*2.35);
      float air=onset*(scatter+.184*flare)+bloom*(.19+mist*.64+.64*flare);
      float alpha=min(.996,dim+air);
      vec3 color=mix(night,vec3(.69,.78,1.),air/max(.001,dim+air));
      color=mix(color,vec3(1.,.97,.928),bloom*.71);
      gl_FragColor=vec4(color,alpha);
      #include <colorspace_fragment>
    }`,21);let i=3554,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,o=new qn().copy(new mt(1,1,6,3)),a=[],l=[];for(let c=0;c<1670;c++)a.push(r(),r(),r(),r()),l.push(r(),r(),r(),r());return a.splice(0,12,.7,.85,.76,0,.81,.81,.44,.014,.86,.94,.27,.033),o.setAttribute("start",new wt(new Float32Array(a),4)),o.setAttribute("beat",new wt(new Float32Array(l),4)),o.instanceCount=a.length/4,n(o,`
    uniform float seconds,aspect;
    attribute vec4 start,beat;
    varying vec2 v;
    varying vec3 light;
    varying float depth,alpha;
    mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
    void main(){
      float t=seconds;
      float born=3.29+5.38*pow(start.w,.59);
      float k=max(0.,t-born);
      float gust=smoothstep(5.1,8.76,t);
      float z=1.-pow(start.z,2.72);
      float d=.46+z*5.34;
      float s=beat.x*6.283+t*(1.41+beat.z*1.85);
      float wave=sin(s*.75+start.y*1.2);
      float breeze=.026*wave+.17*sin(t*1.32+start.y*2.1)*gust;
      float fall=k*(.33+beat.z*.36)+.07*(sin(s)*.6+wave);
      vec2 uv=vec2(start.x,start.y)+vec2(-k*(.15+.61*gust)+breeze,-fall+.095*sin(s*.71))*vec2(1./aspect,1.)/d;
      vec2 anchor=(fract(uv)-.5)*vec2(aspect,1.)*d;
      vec3 leaf=vec3(position.x,position.y*(.27+.51*beat.w),.226*cos(position.x*3.1416));
      leaf.y*=1.-.59*abs(position.x)+.16*sin(5.*position.x+6.*beat.x);
      leaf.z+=.19*sin(.8*s)*position.x;
      leaf.yz=rot(s)*leaf.yz;
      leaf.xz=rot(s*.735+beat.y)*leaf.xz;
      leaf.xy=rot(s*.34+6.2*beat.y+wave*.48)*leaf.xy;
      float size=(.021+.054*beat.y)*(.76+.24*gust)*mix(.74,1.,smoothstep(.46,1.34,aspect));
      vec3 p=vec3(anchor,-d)+leaf*size;
      gl_Position=vec4(p.xy*2./vec2(aspect,1.),0.,-p.z);
      v=position.xy*2.;
      depth=z;
      float sparkle=pow(abs(sin(s*1.13)),7.);
      float beam=exp(-pow(abs((anchor.x-.44*aspect*anchor.y)/d)*6.,2.));
      light=mix(vec3(.61,.7,1.),vec3(1.,.98,.94),beat.w)*(.49+sparkle+.61*beam+gust*.62);
      alpha=smoothstep(.0,.64,k)*(.69+.31*beat.z)*(.54+.46*gust+.42*beam);
      alpha*=smoothstep(.0,.065,.5-max(abs(anchor.x/aspect),abs(anchor.y))/d);
      if(k<=0.)gl_Position=vec4(4.,0.,0.,1.);
    }`,`
    varying vec2 v;
    varying vec3 light;
    varying float depth,alpha;
    void main(){
      float focus=smoothstep(.035,.28,depth);
      float d=length(v*vec2(.91,.75));
      float soft=mix(.45*exp(-d*d*3.),1.-smoothstep(.71,1.04,d),focus);
      gl_FragColor=vec4(light,alpha*soft);
      #include <colorspace_fragment>
    }`,22),c=>{e.visible=c>0&&c<11,t.seconds.value=c,t.aspect.value=innerWidth/innerHeight,o.instanceCount=Math.round(a.length*.25*je.clamp(.58+t.aspect.value*.32,.68,1))}}function lf({createStage:s,GLTFLoader:e,time:t,sea:n}){if(location.hash==="#letter"){let I=document.querySelector("dialog");document.getElementById("progress").hidden=!0,Hc(I,()=>{},()=>location.replace(location.pathname+location.search)),document.getElementById("letter").click();return}let i=I=>document.getElementById(I),r=matchMedia("(prefers-reduced-motion: reduce)").matches,o=document.body,a=i("next"),l=i("words"),c=i("turn"),h=i("veil"),u=i("shade"),d=i("wait"),f=document.querySelector("dialog"),m=i("motion"),_=document.querySelector("nav"),U=ef(i("audio")),p={value:new Ze(0,0,1,0)},M,g,v={rose:["\u201C\u4E71\u4E16\u603B\u662F\u6700\u4E0D\u7F3A\u8033\u8BED","\u54EA\u79CD\u7F8E\u4E3D\u4F1A\u5524\u6765\u5992\u5FCC\u201D"],wilt:["\u201C\u4F60\u5E76\u6CA1\u6709\u7F6A","\u6709\u7F6A\u662F\u8FD9\u4E16\u754C\u201D"],answer:["\u201C\u6700\u597D\u7684\u62A5\u590D\u662F\u7F8E\u4E3D\u201D"],dawn:["\u5C81\u6708\u5728\u9ED8\u6570\u4E09\u3001\u56DB\u3001\u4E94\u3001\u516D","\u7B2C\u516D\u5929\u4EE5\u540E"],snow:["\u6F2B\u5929\u98CE\u96EA\u6211\u966A\u4F60\u98A4\u6296","\u6211\u4EEC\u522B\u56DE\u5934"],stage:["\u201C\u6700\u7F8E\u7684\u76DB\u5F00\u662F\u53CD\u51FB\u201D"],reverse:["\u201C\u7231\u8FC7\u5C31\u4E0D\u673D\u201D"]},S,E,w,C="piano",b=0,y={value:0},P={value:0},F={value:0},O={value:0},G=!1,z=!1,V=0,J=0,H=0,ee=!r,se,ae=()=>o.dataset.page,me=(I,ie=0)=>{let xe=I==="lift"?v.dawn:v[I];i("audio").hidden=["loading","black","error"].includes(I),["loading","black","reverse","error"].includes(I)||U.cue(I);let Ye=I==="snow"&&U.enabled()&&U.phrase;if(o.toggleAttribute("data-phrase",Ye),Ye&&(ie=5370),o.dataset.page=I,l.hidden=!xe,l.style.opacity="",u.style.opacity="",xe&&I!=="lift")for(let[Xe,Ct]of["poem","line"].entries()){let pt=i(Ct),Sn=xe[Xe]||"";if(I==="rose"){let xt=document.createElement("span");xt.className="verse-quote",xt.textContent=Xe?"\u201D":"\u201C",Xe?pt.replaceChildren(Sn.slice(0,-1),xt):pt.replaceChildren(xt,Sn.slice(1))}else pt.textContent=Sn;for(let xt of pt.getAnimations())xt.cancel();pt.style.animationName="none",pt.offsetWidth,pt.style.animationName=""}o.removeAttribute("data-can-lift"),a.hidden=!["rose","wilt","answer","dawn","snow"].includes(I),i("read").hidden=!["rose","dawn"].includes(I),i("read").textContent=I==="dawn"?"\u5411\u4E0A\u8F7B\u6ED1\uFF0C\u6216\u8F7B\u89E6\u62AC\u5934":"\u8F7B\u89E6\u753B\u9762\uFF0C\u7EE7\u7EED\u9605\u8BFB",a.setAttribute("aria-label",I==="dawn"?"\u62AC\u5934\u770B\u73AB\u7470":"\u9605\u8BFB\u4E0B\u4E00\u9875"),c.hidden=I!=="stage",b=performance.now()+(r?0:ie),a.hidden||a.focus({preventScroll:!0,focusVisible:!1}),!c.hidden&&!c.disabled&&c.focus({preventScroll:!0,focusVisible:!1})},He=I=>I*I*(3-2*I),Ne=(I,ie,xe)=>He(Math.min(1,Math.max(0,(I-ie)/(xe-ie)))),Ie=I=>new Promise(ie=>setTimeout(ie,r?0:I));function B(I,ie,xe=!1){return r&&!xe?(ie(1),Promise.resolve()):new Promise(Ye=>{let Xe,Ct=0;function pt(Sn){if(document.hidden){Xe=0,requestAnimationFrame(pt);return}Xe&&(Ct+=Sn-Xe),Xe=Sn;let xt=Math.min(1,Ct/I);ie(xt),xt<1?requestAnimationFrame(pt):Ye()}requestAnimationFrame(pt)})}let $=(I,ie)=>{h.style.background=I,h.style.opacity=ie},D=Kn.piano;function K(){let{camera:I}=S;I.aspect=innerWidth/innerHeight,I.fov=Hd(D,I.aspect),I.updateProjectionMatrix()}function te(){let{r:I}=S;C==="roses"&&ae()!=="free"&&le(or(1,innerWidth/innerHeight));let ie=innerWidth*innerHeight,xe=ae()==="dawn"||C==="piano",Ye=G?xe?149e4:85e4:xe?42e5:305e4,Xe=Math.min(G?xe?1.85:1.35:2.45,Math.max(xe?1.46:1,devicePixelRatio),Math.sqrt(Ye/ie));Math.abs(I.getPixelRatio()-Xe)>.01&&I.setPixelRatio(Xe),I.setSize(innerWidth,innerHeight,!1),K(),M==null||M.resize(),A()}function le(I){D=I;let{camera:ie,controls:xe}=S;ie.position.fromArray(I.eye),xe.target.fromArray(I.look),ie.lookAt(xe.target),K(),A()}function Se(I){if(!Object.prototype.hasOwnProperty.call(Kn,I))return;C=I;let{camera:ie,controls:xe}=S;ie.userData.here=["back","stand","rose"].includes(I),ie.userData.aperture={piano:.05,roses:.05,rose:.16,stand:1.36,back:.68,keys:2.14,audience:.26,rest:1.78}[I],le(I==="roses"?or(1,innerWidth/innerHeight):Kn[I]),xe.update(),M==null||M.reset(I);for(let Ye of _.children)Ye.setAttribute("aria-pressed",String(Ye.dataset.camera===I))}function A(){clearTimeout(V),!J&&E&&!document.hidden&&(J=requestAnimationFrame(De))}function De(I){if(J=0,!E||document.hidden||f.open||!["dawn","lift","light","stage","passage","reverse","free"].includes(ae())){H=0;return}if(ee&&H){let xe=Math.min(.24,(I-H)*.001);P.value+=xe,["dawn","lift","light"].includes(ae())||(t.value+=xe)}H=ee?I:0;let ie=M==null?void 0:M.tick(I,ee);S.paint(E),ie?A():ee&&!z&&ae()!=="light"&&(G?V=setTimeout(A,62):A())}function Te(I){i("distance").style.opacity=I?1:0,E.traverse(ie=>{(ie.name.startsWith("S10_")||ie.name==="SpotlightHalos")&&(ie.visible=!I),ie.name==="AudienceLights"&&(ie.visible=!I),/^S05_/.test(ie.name)&&!ie.userData.screen&&(ie.visible=!I||!/(Footlights|Ruby)/.test(ie.name)),ie.isReflector&&(ie.forceUpdate=!0)}),I?S.camera.layers.disable(1):S.camera.layers.enable(1)}function ge(I){if(w=I,console.error(I),["rose","wilt","answer","loading"].includes(ae()))return;d.hidden=ae()==="error";let ie=i("progress"),xe=ae()==="error"?ie:d;if(xe.textContent="\u6B63\u5728\u52A0\u8F7D "+(ae()==="error"?"0%":pe+"%"),/WebGL/i.test(String(I))){xe.textContent="\u6B64\u8BBE\u5907\u9700\u8981\u652F\u6301 WebGL 2 \u624D\u80FD\u663E\u793A\u4E09\u7EF4\u821E\u53F0";return}clearTimeout(Oe),Oe=setTimeout(()=>location.reload(),12e3)}let pe=0,Oe;function ye(I){let ie=Math.min(99,Math.floor(I*100));ie<=pe||(pe=ie,d.textContent="\u6B63\u5728\u52A0\u8F7D "+ie+"%")}async function ze(){try{let[I,ie]=await Promise.all([Xc("stage-M4.1.glb",18499956,ye).then(xt=>new e().parseAsync(xt,"./")),rf()]);await nt,S=s(),S.r.toneMappingExposure=1.15;let{r:xe,controls:Ye,scene:Xe}=S,Ct=xe.getContext(),pt=Ct.getExtension("WEBGL_debug_renderer_info");G=pt&&/swiftshader|llvmpipe|software|basic render/i.test(Ct.getParameter(pt.UNMASKED_RENDERER_WEBGL)),G&&(xe.shadowMap.enabled=!1),Ye.enabled=!1,xe.domElement.addEventListener("webglcontextlost",xt=>{xt.preventDefault(),ge(new Error("WebGL context lost"))}),xe.domElement.addEventListener("webglcontextrestored",()=>location.reload()),te();let Sn=of(I.scene,ie,P,y,p,F,O);E=S.prepare(I.scene,!0,!0,!0,!0),Sn(),Bd(E),g=af(S),M=Xd(S,E,i("touch"),()=>ae()==="free"&&!f.open,A,we,xt=>U.play(xt),p,r,()=>{U.play(76,0,.32,2.6),U.play(81,.33,.27,2.7)},()=>U.play(79,0,.32,2.7)),Xe.add(E),n.value=0,Te(!0),Se("piano"),xe.shadowMap.needsUpdate=!0,S.paint(E),Ye.addEventListener("change",A),d.textContent="\u6B63\u5728\u52A0\u8F7D 100%",addEventListener("resize",te),document.addEventListener("visibilitychange",()=>{H=0,A()}),o.dataset.model="M4.1"}catch(I){ge(I)}}let st,nt=new Promise(I=>st=I),R=nf(),x,N=0,X=0,j=0;function Y(I){x&&(!document.hidden&&I*.001-X>(N===10?.04:.016)&&(X=I*.001,x.show(N,r?0:X)),!r&&N<18&&(j=requestAnimationFrame(Y)))}async function re(){me("loading"),i("rose").hidden=!1;let I=await R;x=sf(I,i("rose")),X=0,N=r?10:0,me("rose",8450),x.show(N,0),Y(performance.now()),i("progress").textContent="\u6B63\u5728\u52A0\u8F7D 100%",i("opening").classList.add("gone"),await B(6500,ie=>{N=ie*10}),x.show(10,X),st()}async function ne(){me("wilt",9290),await B(8e3,I=>N=10+8*I),x.show(18,X)}async function de(){me("black"),await B(930,I=>$("#000",He(I))),cancelAnimationFrame(j),x.dispose(),x=null,i("rose").hidden=!0,await Ie(750),me("answer",1950)}async function Ue(){if(await B(600,I=>l.style.opacity=1-I),me("black"),!E&&!w&&(d.hidden=!1),await he,w){ge(w);return}d.hidden||await Ie(180),d.hidden=!0,Te(!0),F.value=0,Se("piano"),te(),S.r.domElement.style.visibility="visible",z=!0,me("dawn",6200),A(),await Ie(820),await B(5400,I=>{$("#000",1-He(I)),i("distance").style.opacity=1-Ne(I,.45,1)*.67,r&&(l.style.opacity=1)}),o.dataset.canLift="yes",z=!1,A()}async function oe(){me("lift"),z=G,await B(4560,ie=>{F.value=Ne(ie,.08,1),le(or(ie,innerWidth/innerHeight))}),Se("roses"),z=!1,await new Promise(ie=>setTimeout(ie,r?3800:3560)),await B(920,ie=>l.style.opacity=1-ie),me("light");let I=i("light");I.style.background="radial-gradient(ellipse 90% 110% at 76% 14%,#fffefc 4%,#f9f6ffee 48%,#edeefb33 96%)",r&&U.enabled()&&(y.value=.64,O.value=.85,g(6.48),A(),await B(11e3,()=>{},!0)),await B(11600,ie=>{let xe=11.6*ie;y.value=Ne(xe,.18,4.28)*(1-Ne(xe,5.5,9.16)),O.value=Ne(xe,3.52,6.46)*(1-Ne(xe,8.04,11)),g(xe);let Ye=Ne(xe,9.05,11.35),Xe=76-5*Ye,Ct=14+48*Ye;I.style.background=`radial-gradient(ellipse 90% 110% at ${Xe}% ${Ct}%,#fffefc 4%,#f9f6ffee 48%,#edeefb33 96%)`,I.style.opacity=Ye,$("#fffefa",Ne(xe,10.03,11.55)),A()}),I.style.opacity=0,g(0),me("snow",1850),F.value=2,Te(!1),Se("audience"),te(),S.paint(E)}async function fe(){z=!1,c.disabled=!r,me("stage"),A(),await B(2460,I=>$("#fffefa",1-He(I))),await Ie(4550),c.disabled=!1,c.focus({preventScroll:!0,focusVisible:!1})}async function Ee(){z=!1,me("passage"),await B(zc*1e3,I=>{S.camera.userData.aperture=.26+1.52*Ne(I,0,.4)-1.1*Ne(I,.6,.99),le(kd(I))}),Se("back"),U.cue("reverse"),H=0,await B(1710,I=>{n.value=.228*I*I*(1.52-.52*I),A()}),me("reverse"),r&&await new Promise(I=>setTimeout(I,2820)),await B(5390,I=>{n.value=.228+.772*(I+.39*I*(1-I)),l.style.opacity=1-Ne(I,.46,.95),A()}),A(),await Ie(1620),qe()}function we(I=0){i("gesture").hidden||(i("gesture").hidden=!0,se=setTimeout(ve,I))}function ve(){clearTimeout(se),i("gesture").hidden=!0,i("letter").hidden=!1}function qe(){z=!1,me("free"),M.reset(C),i("explore").hidden=!1,i("gesture").hidden=!1,i("letter").hidden=!0,clearTimeout(se),k(),A()}function k(){m.textContent=ee?"\u6682\u505C\u52A8\u6001":"\u64AD\u653E\u52A8\u6001"}m.onclick=()=>{ee=!ee,k(),H=0,A()},_.onclick=I=>{let ie=I.target.closest("button[data-camera]");ae()!=="free"||f.open||!ie||(I.stopPropagation(),Se(ie.dataset.camera))},i("again").onclick=()=>{var I,ie;clearTimeout(se),(ie=(I=i("credits")).hidePopover)==null||ie.call(I),M.replay(),S.controls.enabled=!1,H=0,y.value=0,P.value=0,F.value=0,O.value=0,p.value.set(0,0,1,0),g(0),U.cue("reset"),i("explore").hidden=!0,S.r.domElement.style.visibility="hidden",i("rose").hidden=!1,n.value=0,t.value=0,ce=!0,re().catch(xe=>{me("error"),ge(xe)}).finally(()=>ce=!1)};let ce=!1;async function _e(){if(!(ce||performance.now()<b)){ce=!0;try{switch(ae()){case"rose":await ne();break;case"wilt":await de();break;case"answer":await Ue();break;case"dawn":await oe();break;case"snow":await fe();break;case"stage":await Ee();break}}finally{ce=!1}}}a.onclick=c.onclick=_e,Hc(f,()=>{M.release(),S.controls.enabled=!1},()=>{S.controls.enabled=!M.pinned(),H=0,A()});let Ae=null;a.addEventListener("pointerdown",I=>{ae()==="dawn"&&(Ae=I.clientY)}),a.addEventListener("pointerup",I=>{ae()==="dawn"&&Ae!==null&&Ae-I.clientY>24&&_e(),Ae=null}),addEventListener("wheel",I=>{ae()==="dawn"&&Math.abs(I.deltaY)>6&&_e()},{passive:!0}),addEventListener("resize",()=>{x&&r&&x.show(N,0)});let he=ze();ce=!0,re().catch(I=>{me("error"),ge(I)}).finally(()=>ce=!1)}var cf={type:"change"},$c={type:"start"},uf={type:"end"},sl=new kn,hf=new nn,A_=Math.cos(70*je.DEG2RAD),Bt=new L,an=2*Math.PI,ut={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Yc=1e-6,rl=class extends Xr{constructor(e,t=null){super(e,t),this.state=ut.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Pi.ROTATE,MIDDLE:Pi.DOLLY,RIGHT:Pi.PAN},this.touches={ONE:Di.ROTATE,TWO:Di.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new gt,this._lastTargetPosition=new L,this._quat=new gt().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qs,this._sphericalDelta=new qs,this._scale=1,this._panOffset=new L,this._rotateStart=new Fe,this._rotateEnd=new Fe,this._rotateDelta=new Fe,this._panStart=new Fe,this._panEnd=new Fe,this._panDelta=new Fe,this._dollyStart=new Fe,this._dollyEnd=new Fe,this._dollyDelta=new Fe,this._dollyDirection=new L,this._mouse=new Fe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=w_.bind(this),this._onPointerDown=E_.bind(this),this._onPointerUp=R_.bind(this),this._onContextMenu=N_.bind(this),this._onMouseWheel=D_.bind(this),this._onKeyDown=L_.bind(this),this._onTouchStart=I_.bind(this),this._onTouchMove=F_.bind(this),this._onMouseDown=C_.bind(this),this._onMouseMove=P_.bind(this),this._interceptControlDown=B_.bind(this),this._interceptControlUp=O_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(cf),this.update(),this.state=ut.NONE}update(e=null){let t=this.object.position;Bt.copy(t).sub(this.target),Bt.applyQuaternion(this._quat),this._spherical.setFromVector3(Bt),this.autoRotate&&this.state===ut.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=an:n>Math.PI&&(n-=an),i<-Math.PI?i+=an:i>Math.PI&&(i-=an),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Bt.setFromSpherical(this._spherical),Bt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Bt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Bt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Bt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(sl.origin.copy(this.object.position),sl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(sl.direction))<A_?this.object.lookAt(this.target):(hf.setFromNormalAndCoplanarPoint(this.object.up,this.target),sl.intersectPlane(hf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Yc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Yc||this._lastTargetPosition.distanceToSquared(this.target)>Yc?(this.dispatchEvent(cf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?an/60*this.autoRotateSpeed*e:an/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Bt.setFromMatrixColumn(t,0),Bt.multiplyScalar(-e),this._panOffset.add(Bt)}_panUp(e,t){this.screenSpacePanning===!0?Bt.setFromMatrixColumn(t,1):(Bt.setFromMatrixColumn(t,0),Bt.crossVectors(this.object.up,Bt)),Bt.multiplyScalar(e),this._panOffset.add(Bt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Bt.copy(i).sub(this.target);let r=Bt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(an*this._rotateDelta.x/t.clientHeight),this._rotateUp(an*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(an*this._rotateDelta.x/t.clientHeight),this._rotateUp(an*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Fe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function E_(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function w_(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function R_(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(uf),this.state=ut.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function C_(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Pi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=ut.DOLLY;break;case Pi.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ut.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ut.ROTATE}break;case Pi.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ut.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ut.PAN}break;default:this.state=ut.NONE}this.state!==ut.NONE&&this.dispatchEvent($c)}function P_(s){switch(this.state){case ut.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case ut.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case ut.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function D_(s){this.enabled===!1||this.enableZoom===!1||this.state!==ut.NONE||(s.preventDefault(),this.dispatchEvent($c),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(uf))}function L_(s){this.enabled!==!1&&this._handleKeyDown(s)}function I_(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Di.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=ut.TOUCH_ROTATE;break;case Di.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=ut.TOUCH_PAN;break;default:this.state=ut.NONE}break;case 2:switch(this.touches.TWO){case Di.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=ut.TOUCH_DOLLY_PAN;break;case Di.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=ut.TOUCH_DOLLY_ROTATE;break;default:this.state=ut.NONE}break;default:this.state=ut.NONE}this.state!==ut.NONE&&this.dispatchEvent($c)}function F_(s){switch(this._trackPointer(s),this.state){case ut.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case ut.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case ut.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case ut.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=ut.NONE}}function N_(s){this.enabled!==!1&&s.preventDefault()}function B_(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function O_(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function jc(s,e){if(e===hc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Js||e===Kr){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Js)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var oo=class extends Wn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new nh(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new rh(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new Qc(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new mh(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ui.extractUrlBase(e);o=ui.resolveURL(c,this.path)}else o=ui.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Xs(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===mf){try{o[Qe.KHR_BINARY_GLTF]=new gh(e)}catch(u){i&&i(u);return}r=JSON.parse(o[Qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Sh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Qe.KHR_MATERIALS_UNLIT:o[u]=new eh;break;case Qe.KHR_DRACO_MESH_COMPRESSION:o[u]=new _h(r,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:o[u]=new xh;break;case Qe.KHR_MESH_QUANTIZATION:o[u]=new vh;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function z_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Qc=class{constructor(e){this.parser=e,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Le(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Vt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Zi(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ci(h),c.distance=u;break;case"spot":c=new Hr(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Jn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},eh=class{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return Dt}extendParams(e,t,n){let i=[];e.color=new Le(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Vt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Mt))}return Promise.all(i)}},th=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},nh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Fe(a,a)}return Promise.all(r)}},ih=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},sh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},rh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Le(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Vt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Mt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},oh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},ah=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Le().setRGB(a[0],a[1],a[2],Vt),Promise.all(r)}},lh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},ch=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Le().setRGB(a[0],a[1],a[2],Vt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Mt)),Promise.all(r)}},hh=class{constructor(e){this.parser=e,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},uh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},dh=class{constructor(e){this.parser=e,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},fh=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},ph=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Uh=class{constructor(e){this.name=Qe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},mh=class{constructor(e){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==bn.TRIANGLES&&c.mode!==bn.TRIANGLE_STRIP&&c.mode!==bn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let m of u){let _=new Pe,U=new L,p=new gt,M=new L(1,1,1),g=new Ri(m.geometry,m.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&U.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&M.fromBufferAttribute(l.SCALE,v),g.setMatrixAt(v,_.compose(U,p,M));for(let v in l)if(v==="_COLOR_0"){let S=l[v];g.instanceColor=new wt(S.array,S.itemSize,S.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,l[v]);_t.prototype.copy.call(g,m),this.parser.assignFinalMaterial(g),f.push(g)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},mf="glTF",ro=12,df={JSON:1313821514,BIN:5130562},gh=class{constructor(e){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ro),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==mf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ro,r=new DataView(e,ro),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===df.JSON){let c=new Uint8Array(e,ro+o,a);this.content=n.decode(c)}else if(l===df.BIN){let c=ro+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},_h=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Mh[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Mh[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=ar[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let m in f.attributes){let _=f.attributes[m],U=l[m];U!==void 0&&(_.normalized=U)}u(f)},a,c,Vt,d)})})}},xh=class{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},vh=class{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}},ol=class extends ai{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,m=e*c,_=m-c,U=-2*f+3*d,p=f-d,M=1-U,g=p-d+u;for(let v=0;v!==a;v++){let S=o[_+v+a],E=o[_+v+l]*h,w=o[m+v+a],C=o[m+v]*h;r[v]=M*S+g*E+U*w+p*C}return r}},k_=new gt,yh=class extends ol{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return k_.fromArray(r).normalize().toArray(r),r}},bn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ar={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ff={9728:Ht,9729:en,9984:ua,9985:Ys,9986:ts,9987:Ln},pf={33071:Bn,33648:Rs,10497:wi},Kc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Mh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ni={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},H_={CUBICSPLINE:void 0,LINEAR:qi,STEP:Wi},Jc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function V_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new xn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Pn})),s.DefaultMaterial}function ds(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Jn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function G_(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function X_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function W_(s){let e,t=s.extensions&&s.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Zc(t.attributes):e=s.indices+":"+Zc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Zc(s.targets[n]);return e}function Zc(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function bh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function q_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Y_=new Pe,Sh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new z_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator!="undefined"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||n&&i<17||r&&o<98?this.textureLoader=new hi(this.options.manager):this.textureLoader=new Vr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ds(r,a,i),Jn(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(ui.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Kc[i.type],a=ar[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Et(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Kc[i.type],c=ar[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,_,U;if(f&&f!==u){let p=Math.floor(d/f),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,g=t.cache.get(M);g||(_=new c(a,p*f,i.count*f/h),g=new Os(_,f/h),t.cache.add(M,g)),U=new zs(g,l,d%f/h,m)}else a===null?_=new c(i.count*l):_=new c(a,d,i.count*l),U=new Et(_,l,m);if(i.sparse!==void 0){let p=Kc.SCALAR,M=ar[i.sparse.indices.componentType],g=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,S=new M(o[1],g,i.sparse.count*p),E=new c(o[2],v,i.sparse.count*l);a!==null&&(U=new Et(U.array.slice(),U.itemSize,U.normalized)),U.normalized=!1;for(let w=0,C=S.length;w<C;w++){let b=S[w];if(U.setX(b,E[w*l]),l>=2&&U.setY(b,E[w*l+1]),l>=3&&U.setZ(b,E[w*l+2]),l>=4&&U.setW(b,E[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}U.normalized=m}return U})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=ff[d.magFilter]||en,h.minFilter=ff[d.minFilter]||Ln,h.wrapS=pf[d.wrapS]||wi,h.wrapT=pf[d.wrapT]||wi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ht&&h.minFilter!==en,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(_){let U=new Pt(_);U.needsUpdate=!0,d(U)}),t.load(ui.resolveURL(u,r.path),m,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Jn(u,o),u.userData.mimeType=o.mimeType||q_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Qe.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Gs,rn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Vs,rn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return xn}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Qe.KHR_MATERIALS_UNLIT]){let u=i[Qe.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Le(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Vt),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Mt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=ot);let h=r.alphaMode||Jc.OPAQUE;if(h===Jc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Jc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Dt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Fe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Dt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Dt){let u=r.emissiveFactor;a.emissive=new Le().setRGB(u[0],u[1],u[2],Vt)}return r.emissiveTexture!==void 0&&o!==Dt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Mt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Jn(u,r),t.associations.set(u,{materials:e}),r.extensions&&ds(i,u,r),u})}createUniqueName(e){let t=ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Uf(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=W_(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Uf(new $t,c,t),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?V_(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let _=h[f],U=o[f],p,M=c[f];if(U.mode===bn.TRIANGLES||U.mode===bn.TRIANGLE_STRIP||U.mode===bn.TRIANGLE_FAN||U.mode===void 0)p=r.isSkinnedMesh===!0?new wr(_,M):new Je(_,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),U.mode===bn.TRIANGLE_STRIP?p.geometry=jc(p.geometry,Kr):U.mode===bn.TRIANGLE_FAN&&(p.geometry=jc(p.geometry,Js));else if(U.mode===bn.LINES)p=new Pr(_,M);else if(U.mode===bn.LINE_STRIP)p=new $i(_,M);else if(U.mode===bn.LINE_LOOP)p=new Dr(_,M);else if(U.mode===bn.POINTS)p=new Lr(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+U.mode);Object.keys(p.geometry.morphAttributes).length>0&&X_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Jn(p,r),U.extensions&&ds(i,p,U),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&ds(i,u[0],r),u[0];let d=new zt;r.extensions&&ds(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new St(je.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Dn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Jn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new Pe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Cr(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],m=i.samplers[f.sampler],_=f.target,U=_.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,M=i.parameters!==void 0?i.parameters[m.output]:m.output;_.node!==void 0&&(o.push(this.getDependency("node",U)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",M)),c.push(m),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],_=u[3],U=u[4],p=[];for(let g=0,v=d.length;g<v;g++){let S=d[g],E=f[g],w=m[g],C=_[g],b=U[g];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let y=n._createAnimationTracks(S,E,w,C,b);if(y)for(let P=0;P<y.length;P++)p.push(y[P])}let M=new zr(r,void 0,p);return Jn(M,i),M})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Y_)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new ks:c.length>1?h=new zt:c.length===1?h=c[0]:h=new _t,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Jn(h,r),r.extensions&&ds(n,h,r),r.matrix!==void 0){let u=new Pe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new zt;n.name&&(r.name=i.createUniqueName(n.name)),Jn(r,n),n.extensions&&ds(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof rn||d instanceof Pt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];Ni[r.path]===Ni.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Ni[r.path]){case Ni.weights:c=Vn;break;case Ni.rotation:c=Gn;break;case Ni.translation:case Ni.scale:c=Xn;break;default:n.itemSize===1?c=Vn:c=Xn;break}let h=i.interpolation!==void 0?H_[i.interpolation]:qi,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let m=new c(l[d]+"."+Ni[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=bh(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Gn?yh:ol;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function $_(s,e,t){let n=e.attributes,i=new dn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){let h=bh(ar[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,l=new L;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let _=bh(ar[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new qt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Uf(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Mh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return tt.workingColorSpace!==Vt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),Jn(s,e),$_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?G_(s,e.targets,t):s})}var lr=class s extends Je{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new St;let n=this,i=t.color!==void 0?new Le(t.color):new Le(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||s.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new nn,u=new L,d=new L,f=new L,m=new Pe,_=new L(0,0,-1),U=new Ze,p=new L,M=new L,g=new Ze,v=new Pe,S=this.camera,E=new sn(r,o,{samples:c,type:In}),w=new it({name:l.name!==void 0?l.name:"unspecified",uniforms:Ya.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});w.uniforms.tDiffuse.value=E.texture,w.uniforms.color.value=i,w.uniforms.textureMatrix.value=v,this.material=w,this.onBeforeRender=function(C,b,y){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(y.matrixWorld),m.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),m.extractRotation(y.matrixWorld),_.set(0,0,-1),_.applyMatrix4(m),_.add(f),M.subVectors(d,_),M.reflect(u).negate(),M.add(d),S.position.copy(p),S.up.set(0,1,0),S.up.applyMatrix4(m),S.up.reflect(u),S.lookAt(M),S.far=y.far,S.updateMatrixWorld(),S.projectionMatrix.copy(y.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(S.projectionMatrix),v.multiply(S.matrixWorldInverse),v.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(S.matrixWorldInverse),U.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let F=S.projectionMatrix;g.x=(Math.sign(U.x)+F.elements[8])/F.elements[0],g.y=(Math.sign(U.y)+F.elements[9])/F.elements[5],g.z=-1,g.w=(1+F.elements[10])/F.elements[14],U.multiplyScalar(2/U.dot(g)),F.elements[2]=U.x,F.elements[6]=U.y,F.elements[10]=U.z+1-a,F.elements[14]=U.w,n.visible=!1;let O=C.getRenderTarget(),G=C.xr.enabled,z=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(E),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(b,S),C.xr.enabled=G,C.shadowMap.autoUpdate=z,C.setRenderTarget(O);let V=y.viewport;V!==void 0&&C.state.viewport(V),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),n.material.dispose()}}};lr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var cr=document.querySelector("#load"),Bi=[[[0,1.48,31.6],[0,2.65,0],29.1],[[23,2.1,16],[3.75,5.55,-7],24.5],[[-3,6.4,1],[-5.8,7.7,-10.6],43],[[12.7,2.9,21.3],[.14,-.72,0],35],[[-4.42,1.78,4.95],[-.09,.8,0],49],[[5.41,1.06,5.19],[.15,.89,0],53],[[13,33,15],[0,1,-1],25],[[-2.68,1.59,-1.02],[.45,1.02,.95],23.5],[[-1.72,2.16,-5.68],[.18,1.33,1],23.2],[[-2.18,3.08,1.77],[-.06,.89,.119],47],[[1.99,1.58,2.37],[.675,.831,.317],61],[[6.1,.37,-2.25],[-4.2,6.26,-6.3],24]],xi={value:0},gf={value:1};function j_(s){let e=[];s.updateMatrixWorld(!0),s.traverse(r=>{if(!r.isMesh||!r.name.startsWith("S10_Shaft"))return;let o=r.getWorldPosition(new L);e.push(o.x,o.y,o.z)});let t=new qn().copy(new mt(2,2));t.setAttribute("fixture",new wt(new Float32Array(e),3)),t.instanceCount=e.length/3;let n=new it({depthWrite:!1,transparent:!0,blending:fi,vertexShader:`attribute vec3 fixture;
    varying vec2 q;
    void main(){
      q=position.xy;
      vec4 p=modelViewMatrix*vec4(fixture,1.);
      p.xy+=q*1.94;
      gl_Position=projectionMatrix*p;
    }`,fragmentShader:`varying vec2 q;
    void main(){
      float d=length(q);
      float flare=.5*exp(-25.*d)+.078*exp(-4.*d)+.12*exp(-abs(q.y)*120.-abs(q.x)*6.);
      gl_FragColor=vec4(.65,.61,1.,flare*(1.-smoothstep(.55,1.,d)));
    }`}),i=new Je(t,n);i.frustumCulled=!1,i.name="SpotlightHalos",s.add(i)}var Ah=()=>{cr.hidden=!1,cr.innerHTML='\u4E09\u7EF4\u753B\u9762\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u4F7F\u7528\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u7684 Edge \u6216 Chrome\u3002\u3000<a href="/front.png">\u770B\u6B63\u9762\u56FE</a>\u3000<a href="/stands.png">\u770B\u770B\u53F0\u56FE</a>'};function Eh(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}function K_(s,e){let t=[],n=[],i=[],r=Eh(81),o=e?[[.52,24e-5,.003],[.91,62e-5,.005],[1,.0011,.009],[1,.002,.011]]:[[.84,.026,.049],[1,.057,.075],[1,.175,.064],[1,.68,.35]];s.updateMatrixWorld(!0);let a=new L,l=new L;s.traverse(d=>{if(!d.isMesh||!d.material.name.startsWith("Lantern_"))return;d.visible=!1;let f=+d.material.name.slice(-1),{index:m,attributes:{position:_}}=d.geometry;for(let U=0;U<m.count;U+=6){let p=new Set(m.array.subarray(U,U+6));l.set(0,0,0);for(let g of p)l.add(a.fromBufferAttribute(_,g));l.multiplyScalar(1/p.size);let M=a.distanceTo(l);l.applyMatrix4(d.matrixWorld),t.push(...l.toArray()),n.push(...o[f]),i.push(r()*6.28,M,r(),(.48+.55*r())*(f===0?.76:1))}});let c=new qn().copy(new mt(2,2));c.setAttribute("centre",new wt(new Float32Array(t),3)),c.setAttribute("tint",new wt(new Float32Array(n),3)),c.setAttribute("lamp",new wt(new Float32Array(i),4)),c.instanceCount=t.length/3;let h=new it({uniforms:{time:xi,sea:gf,modern:{value:e}},depthWrite:!1,transparent:!0,blending:fi,vertexShader:`
      uniform float time;
      uniform float sea;
      attribute vec3 centre,tint;
      attribute vec4 lamp;
      varying vec2 q;
      varying vec3 rgb;
      varying float shape;
      void main(){
        float phase=lamp.x+time*(.72+lamp.z*.62);
        vec3 offset=vec3(.046*sin(phase),.052*sin(phase*1.31),.012*cos(phase));
        vec4 p=modelViewMatrix*vec4(centre+offset,1.);
        float distanceFade=smoothstep(1.5,5.6,-p.z);
        float a=.28*sin(phase*.86)+lamp.z*.25-.125;
        q=position.xy;
        shape=smoothstep(.055,.105,lamp.y);
        p.xy+=mat2(cos(a),sin(a),-sin(a),cos(a))*q*max(.34,lamp.y*4.4);
        // Looking towards +Z, the performer's left is +X. Scatter ignition
        // times by card so the first lights appear among the left stands.
        float onset=.46*(1.-smoothstep(-23.,23.,centre.x))+.27*lamp.z+.06*lamp.x/6.28;
        float fade=smoothstep(onset,onset+.206,sea);
        rgb=tint*lamp.w*(.89+.11*sin(phase*1.74))*distanceFade*fade;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec2 q;
      varying vec3 rgb;
      uniform bool modern;
      varying float shape;
      void main(){
        float d=length(q);
        float edge=mix(d,max(abs(q.x)*.68,abs(q.y)*1.18),shape);
        float core=1.-smoothstep(.072,.156,edge);
        float glow=.36*exp(-6.8*d)+.061*(1.-smoothstep(.05,1.,d));
        if(modern){
          float red=rgb.r*(core*1.28+.32*exp(-10.*d)+.028*(1.-smoothstep(.08,.91,d)));
          gl_FragColor=vec4(red,rgb.gb*core*.37,1.);
        }else gl_FragColor=vec4(rgb*(core+glow)+vec3(.105,.035,.021)*core*rgb.r,1.);
      }`}),u=new Je(c,h);u.frustumCulled=!1,u.renderOrder=2,u.name="AudienceLights",s.add(u)}function J_(s,e){let t=Eh(1216),n=new qn().copy(new mt(1,1,6,2)),i=[],r=[];for(let l=0;l<(e?1280:885);l++){let c=(t()+t()+t()-1.5)*(e?5.4:4.98);i.push(c,t(),(t()-.49)*6.6,t()),r.push(.33+t()*.42,t()*6.28,e?.035+t()**2*.071:.048+t()**2*.089,t())}n.setAttribute("start",new wt(new Float32Array(i),4)),n.setAttribute("motion",new wt(new Float32Array(r),4)),n.instanceCount=i.length/4;let o=new it({side:ot,uniforms:{time:xi,modern:{value:e}},vertexShader:`
    uniform float time;
    attribute vec4 start,motion;
    uniform bool modern;
    varying vec3 shade;
    mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
    void main(){
      float h=8.4*fract(start.y-time*motion.x/8.4);
      float phase=motion.y+time*(1.45+start.w*1.54);
      float breeze=sin(.66*time+.42*h+.52*start.z);
      vec3 p=vec3(start.x+.39*breeze+.22*sin(phase),
        h+.12*cos(phase*1.34), start.z+.28*sin(.6*phase)+.17*breeze);
      float avoid=(1.-smoothstep(2.1,3.8,h))*(1.-smoothstep(1.79,2.52,abs(p.x)));
      float side=sign(start.z);
      p.z+=side*avoid*max(0.,1.48+.12*sin(phase)-side*p.z);
      float floorHeight=mix(.075,-.11,smoothstep(0.,.26,max(abs(p.x)-5.,abs(p.z)-3.)));
      if(modern){
        float beds=1.-smoothstep(1.64,2.33,length((p.xz-vec2(.25,0.))*vec2(.74,1.)));
        floorHeight+=beds*.75;
      }
      float scale=smoothstep(.0,.32,h)*smoothstep(floorHeight,floorHeight+.37,p.y)*(1.-smoothstep(7.3,8.4,h));
      vec3 v=vec3(position.x,position.y*(.32+.28*motion.w),(.15+.085*sin(phase))*cos(3.14159*position.x));
      if(modern){
        v.y*=1.-.46*abs(position.x)+.18*sin(5.*position.x+motion.y);
        v.z+=.19*abs(position.y)*sin(phase+position.x*4.)+.145*cos(phase)*abs(position.x);
        v.x+=position.y*.14*sin(motion.y);
      }
      v.yz=rot(phase*1.14)*v.yz;
      v.xy=rot(.77*sin(phase)+motion.y+time*(motion.w-.43))*v.xy;
      v.xz=rot(motion.y+.85*breeze+.56*time)*v.xz;
      vec4 view=modelViewMatrix*vec4(p,1.);
      scale*=smoothstep(.46,1.8,-view.z);
      float light=.35+.6*pow(abs(cos(phase+v.z)),1.7)+.26*start.w;
      shade=mix(vec3(.65,.67,1.),vec3(1.,.98,.94),motion.w)*light;
      if(modern){
        float lit=exp(-.075*pow(abs(p.x-.46*p.y),2.));
        shade*=.51+lit*1.54+1.87*pow(abs(sin(phase+motion.y)),16.);
      }
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p+v*scale*motion.z,1.);
    }`,fragmentShader:`varying vec3 shade;
       void main(){
         gl_FragColor=vec4(shade,1.);
         #include <colorspace_fragment>
       }`}),a=new Je(n,o);a.frustumCulled=!1,a.layers.set(1),s.add(a)}function Z_(s){let e={...lr.ReflectorShader,vertexShader:`
      uniform mat4 textureMatrix;
      varying vec4 coords;
      varying vec2 deck;
      void main(){
        deck=position.xy;
        coords=textureMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform sampler2D tDiffuse;
      varying vec4 coords;
      varying vec2 deck;
      float hash(vec2 a){return fract(sin(dot(a,vec2(123.7,243.1)))*43758.5);}
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
      }
      void main(){
        vec2 w=deck*vec2(2.2,4.6);
        float pool=smoothstep(.22,.95,noise(w)*.74+noise(w*3.5)*.26);
        vec2 grain=vec2(noise(w*21.),noise(w*40.))-.5;
        vec2 pos=coords.xy/coords.w+grain*mix(.011,.002,pool);
        vec2 off=vec2(.0012,.0036)*(1.4-pool);
        vec3 base=texture2D(tDiffuse,pos).rgb*.44;
        base+=.2*(texture2D(tDiffuse,pos+off).rgb+texture2D(tDiffuse,pos-off).rgb);
        base+=.08*(texture2D(tDiffuse,pos+off*2.).rgb+texture2D(tDiffuse,pos-off*2.).rgb);
        vec3 sheen=min(base,vec3(3.))*(.12+.22*pool);
        gl_FragColor=vec4(sheen+vec3(.008,.005,.009),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`},t=new lr(new mt(9.916,5.916),{textureWidth:640,textureHeight:480,multisample:0,shader:e,clipBias:1e-4});t.rotation.x=-Math.PI/2,t.position.y=.001;let n=t.onBeforeRender.bind(t),i=new Pe,r=new Pe;t.onBeforeRender=(o,a,l)=>{i.equals(l.matrixWorld)&&r.equals(l.projectionMatrix)&&!t.forceUpdate||(i.copy(l.matrixWorld),r.copy(l.projectionMatrix),n(o,a,l))},s.add(t)}function Q_(s){let e=s.emissiveMap;return e.anisotropy=8,new it({uniforms:{plate:{value:e},gain:{value:s.name==="LED_0"?1.34:1.2}},vertexShader:`varying vec2 v;
      void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
      varying vec2 v;
      uniform sampler2D plate;
      uniform float gain;
      void main(){
        vec3 col=texture2D(plate,v).rgb;
        vec2 cell=v*vec2(textureSize(plate,0))*.415;
        vec2 dotCoord=fract(cell)-.5;
        float pixels=1.-smoothstep(.18,.56,length(fwidth(cell)));
        float grid=mix(1.,.76+.38*(1.-smoothstep(.24,.52,length(dotCoord))),pixels);
        gl_FragColor=vec4(col*gain*grid+vec3(.002,.0005,.002),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function ex(s){let e=s.geometry;e.computeBoundingBox();let t=-e.boundingBox.min.y,n=s.material.name==="Pearl",i=n?t:t*1.32,r=n?2.42:.39;return e.boundingSphere=new qt(new L(0,-i*.5,0),i*.5+r*2),new it({side:Gt,transparent:!0,depthWrite:!1,blending:fi,uniforms:{extent:{value:i},radius:{value:r},power:{value:n?.053:.152}},vertexShader:`
      varying vec3 localEye,hit;
      uniform float extent,radius;
      void main(){
        vec3 v=position;
        bool end=v.y<-.001;
        v.xz=normalize(v.xz)*(end?radius:.062)*1.48;
        v.y=end?-extent:0.;
        // Rigid transforms only. Positive local y measures distance from the lamp.
        hit=vec3(v.x,-v.y,v.z);
        localEye=-modelViewMatrix[3].xyz*mat3(modelViewMatrix);
        localEye.y*=-1.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
      }`,fragmentShader:`
      varying vec3 localEye,hit;
      uniform float extent,radius,power;
      void main(){
        vec3 ray=normalize(hit-localEye);
        float slope=(radius-.062)/extent;
        float ri=.062+slope*localEye.y;
        float ds=slope*ray.y;
        float a=dot(ray.xz,ray.xz)-ds*ds;
        float b=dot(ray.xz,localEye.xz)-ds*ri;
        float c=dot(localEye.xz,localEye.xz)-ri*ri;
        float discr=b*b-a*c;
        if(discr<=0.)discard;
        float first=.03, last=length(hit-localEye);
        if(abs(ray.y)>.000001){
          float start=-localEye.y/ray.y,end=(extent-localEye.y)/ray.y;
          first=max(first,min(start,end));
          last=min(last,max(start,end));
        }
        float root=sqrt(discr);
        if(a>1.e-7){
          first=max(first,(-b-root)/a);
          last=min(last,(-b+root)/a);
        }else if(a< -1.e-7){
          if(ray.y>0.)first=max(first,(-b-root)/a);
          else last=min(last,(-b+root)/a);
        }else if(abs(b)>.000001){
          if(b>0.)last=min(last,-.5*c/b);
          else first=max(first,-.5*c/b);
        }
        if(last<=first)discard;
        float density=0.;
        for(int k=0;k<8;k++){
          float d=mix(first,last,(float(k)+.5)/8.);
          vec3 q=localEye+d*ray;
          float t=clamp(q.y/extent,0.,1.);
          float r=.062+slope*q.y;
          float radial=max(0.,1.-dot(q.xz,q.xz)/(r*r));
          float fall=(1.-smoothstep(.20,.985,t))*(1.-.38*t);
          density+=radial*radial*fall*smoothstep(.18,2.3,d)/max(r,.055);
        }
        float optical=density*(last-first)/8.;
        gl_FragColor=vec4(.70,.65,1.,power*(1.-exp(-.86*optical)));
      }`})}function tx(s,e,t){return new it({transparent:!0,depthWrite:!1,blending:fi,uniforms:{modern:{value:t},amount:{value:s.name==="Pearl"?.045:.104},soft:{value:e}},vertexShader:`
      varying float fade;
      varying float flank,along,distanceFade;
      void main(){
        fade=clamp(1.+position.z/11.,0.,1.);
        vec4 p=modelViewMatrix*vec4(position,1.);
        along=step(-.02,position.z);
        distanceFade=-p.z;
        vec3 normalView=normalMatrix*vec3(normalize(position.xy),0.);
        flank=abs(dot(normalize(p.xyz),normalView));
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying float fade,flank,along,distanceFade;
      uniform bool modern;
      uniform float amount;
      uniform bool soft;
      void main(){
        float falloff=soft?pow(flank,1.75)*2.05:1.;
        if(soft&&amount<.06)falloff*=.44;
        if(modern){
          falloff*=smoothstep(.02,.51,along)*smoothstep(1.8,7.5,distanceFade);
          if(amount<.06)falloff*=.45;
          else falloff*=.83;
        }
        gl_FragColor=vec4(.67,.63,1.,pow(fade,1.25)*amount*falloff);
      }`})}function nx(s,e,t,n){let i=s.getContext(),r=i.getInternalformatParameter(i.RENDERBUFFER,i.RGBA16F,i.SAMPLES),o=new sn(1,1,{type:In,samples:r.length?2:0,depthTexture:new ji(1,1,$n)}),a=new Fe,l=new oi,c=new Dn(-1,1,1,-1,0,1),h={picture:{value:o.texture},depthMap:{value:o.depthTexture},clip:{value:new Fe(t.near,t.far)},resolution:{value:a},focus:{value:7},aperture:{value:0}},u=new it({depthTest:!1,depthWrite:!1,uniforms:h,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
      varying vec2 v;
      uniform sampler2D picture,depthMap;
      uniform vec2 clip,resolution;
      uniform float focus,aperture;
      float distanceAt(vec2 uv){
        float d=texture2D(depthMap,uv).r;
        return clip.x*clip.y/(clip.y-d*(clip.y-clip.x));
      }
      void main(){
        float z=distanceAt(v);
        vec2 px=1./resolution;
        float blur=min(5.,abs(1./z-1./focus)*aperture)*resolution.y/780.;
        vec3 base=texture2D(picture,v).rgb;
        if(blur>.44){
          float w=1.;
          vec2 offset=vec2(1.,0.);
          for(int i=0;i<12;i++){
            offset=mat2(-.737,.676,-.676,-.737)*offset;
            vec2 uv2=v+offset*sqrt((float(i)+.5)/12.)*px*blur;
            float k=smoothstep(.68,.93,distanceAt(uv2)/z);
            base+=texture2D(picture,uv2).rgb*k;
            w+=k;
          }
          base/=w;
        }
        vec3 halo=vec3(0.);
        vec2 ray=vec2(1.,0.);
        for(int j=0;j<10;j++){
          ray=mat2(-.737,.676,-.676,-.737)*ray;
          vec2 stepUV=ray*px*(.9+float(j)*.89)*resolution.y/800.;
          vec3 sampleColor=texture2D(picture,v+stepUV).rgb;
          halo+=max(vec3(.0),min(sampleColor,vec3(3.))-.56);
        }
        base+=halo*.015;
        vec2 c=(v-.5)*vec2(1.,.89);
        base*=1.-.39*dot(c,c);
        gl_FragColor=vec4(base,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});return l.add(new Je(new mt(2,2),u)),()=>{var m;s.getDrawingBufferSize(a),o.setSize(a.x,a.y);let d=Math.max(.26,t.position.distanceTo(n.target));h.focus.value=d*(1-.14*je.smoothstep(d,3.15,3.45)*(1-je.smoothstep(d,3.85,4.6)));let f=je.smoothstep;h.aperture.value=(m=t.userData.aperture)!=null?m:5+3.5*f(d,1.7,2.3)+3.5*f(d,3.7,4.3)-8*f(d,8,10),s.setRenderTarget(o);try{s.render(e,t)}finally{s.setRenderTarget(null)}s.render(l,c)}}function ix(s){let e=Eh(722),t=[],n=[];function i(l,c,h,u,d,f,m){t.push(l,c,h,e()*6.28),n.push(u,d,f,m)}for(let l=0;l<24;l++)i(e()*14-7,-1.51+e()*.24,e()*8-4,1.55+e()*2.7,.29+e()*.32,.008+e()*.016,0);for(let l=0;l<16;l++){let c=e()*4.8;i((e()-.5)*4+c*.32,c+1.62,-1.8-c*.5,1.3+e()*2.35,1.35+e()*1.22,.012+e()*.029,1)}for(let l of[-1,1])for(let c=0;c<8;c++){let h=c*1.51;i(l*(h*.68+.55),h+1.4,-1.4-.55*h,2.34-h*.078,1.89,.031,1)}i(0,1.88,-2.3,2,2,.21,2),i(-.66,1.41,-2.45,.47,.45,.59,2);let r=new qn().copy(new mt(2,2));r.setAttribute("seed",new wt(new Float32Array(t),4)),r.setAttribute("setting",new wt(new Float32Array(n),4)),r.instanceCount=t.length/4;let o=new it({depthWrite:!1,transparent:!0,blending:fi,uniforms:{time:xi},vertexShader:`
    attribute vec4 seed,setting;
    uniform float time;
    varying vec2 q;
    varying vec3 tint;
    varying float phase;
    void main(){
      phase=seed.w+time*.104;
      vec3 centre=seed.xyz;
      bool glow=setting.w>1.5;
      if(!glow)centre.x+=.72*sin(phase*1.2);
      vec4 p=modelViewMatrix*vec4(centre,1.);
      vec2 span=setting.xy;
      if(setting.w<.5)span.y+=span.x*.52*abs(viewMatrix[1].z);
      p.xy+=position.xy*span;
      q=position.xy;
      float angle=glow?smoothstep(.78,.99,normalize(cameraPosition-centre).z):1.;
      if(setting.w==1.)angle*=.21+.79*smoothstep(-.2,.96,normalize(cameraPosition-centre).z);
      tint=vec3(.69,.63,1.)*setting.z*smoothstep(1.1,6.,-p.z)*angle;
      if(glow)tint*=vec3(1.32,1.41,1.);
      gl_Position=projectionMatrix*p;
    }`,fragmentShader:`
    varying vec2 q;
    varying vec3 tint;
    varying float phase;
    void main(){
      float d=dot(q,q);
      if(d>1.)discard;
      float v=sin(7.*q.x+phase+sin(5.*q.y+phase))*cos(6.*q.y-phase);
      float edge=1.-smoothstep(.0,1.,d);
      gl_FragColor=vec4(tint,edge*edge*(.79+.21*v));
    }`}),a=new Je(r,o);a.frustumCulled=!1,a.renderOrder=3,a.layers.set(1),s.add(a)}function sx(){return new it({side:ot,vertexShader:`varying vec3 p;
      void main(){
        p=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec3 p;
      float randomAt(vec2 p){
        vec3 a=fract(p.xyx*vec3(.1031,.11369,.13787));
        a+=dot(a,a.yzx+19.19);return fract((a.x+a.y)*a.z);
      }
      void main(){
        vec2 uv=p.xz;
        vec2 t=uv/vec2(1.45,1.24);
        vec2 seam=abs(fract(t+.5)-.5)/max(vec2(.002),fwidth(t));
        float joint=smoothstep(.0,.88,min(seam.x,seam.y));
        float tile=randomAt(floor(t));
        float grain=randomAt(floor(uv*vec2(63.,144.)));
        vec3 eye=normalize(cameraPosition-p);
        vec2 dir=normalize(eye.xz+vec2(.0001));
        float glints=randomAt(floor(uv*vec2(27.,4.)));
        float fresnel=pow(1.-abs(eye.y),2.);
        float shade=smoothstep(2.,5.3,length(uv*vec2(.88,1.24)));
        float r=length(uv*vec2(.77,1.06));
        float spot=exp(-.075*(r-3.3)*(r-3.3));
        vec3 col=vec3(.012,.008,.022)+vec3(.027,.026,.044)*spot;
        vec2 axis=vec2(dot(uv,vec2(-dir.y,dir.x)),dot(uv,dir));
        float gleam=exp(-.31*axis.x*axis.x)*smoothstep(1.9,3.9,axis.y)*exp(-.13*axis.y);
        col+=vec3(.16,.141,.139)*gleam*(.31+glints)*fresnel;
        float spill=exp(-.45*abs(abs(p.x)-8.1))*.4+exp(-.54*abs(6.9-p.z));
        col+=vec3(.09,.0001,.001)*spill*(.35+.65*glints)*(.4+fresnel);
        col*=(.55+.45*joint)*(.83+.24*tile+.15*grain)*(.28+.72*shade);
        if(p.y< -2.121)col*=.28;
        gl_FragColor=vec4(col,1.);
      }`})}function rx(s,e){return new it({side:ot,uniforms:{deck:{value:e},edge:{value:s.name==="Riser foil"}},vertexShader:`
      varying vec3 p;
      void main(){
        p=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec3 p;
      uniform bool deck,edge;
      float rand(vec2 p){return fract(sin(dot(p,vec2(121.93,41.14)))*21954.38);}
      void main(){
        vec3 eye=normalize(cameraPosition-p);
        float u=p.x+p.z;
        float streak=rand(vec2(floor(u*44.),0.));
        float glint=rand(floor(vec2(u*124.,p.y*95.)));
        float facing=smoothstep(.12,.76,abs(eye.z));
        if(deck&&abs(p.x)>4.96)facing*=.05;
        if(!deck&&abs(p.x)>1.79)facing*=.15;
        float shine=pow(abs(cos(.93*u+1.34*eye.x)),6.);
        float sparkle=pow(glint,14.)*1.74;
        float stripe=(.18+streak*.67+glint*.23+sparkle)*(.57+.43*shine);
        vec3 silver=vec3(.56,.441,.33);
        vec3 red=vec3(.54,.001,.004);
        vec3 col=mix(red,silver,facing);
        if(deck)col*=.88+shine*.84;
        else col*=smoothstep(-2.3,-.21,p.y)*.42+.22;
        if(!edge)col*=.48;
        gl_FragColor=vec4(col*stripe,1.);
      }`})}function _f(s,e){let t=new Ns(256,{type:e.extensions.has("EXT_color_buffer_float")?In:fn}),n=new Fs(.1,130,t);n.position.set(0,1.1,0);let i=new oi;i.background=new Le(1116952),i.add(new Ws(16771036,7682372,1.04)),s.updateMatrixWorld(!0);let r=[];s.traverse(o=>{if(!o.isMesh)return;if(/^S0[234]_/.test(o.name)){o.material.isMeshStandardMaterial&&o.material.envMapIntensity>0&&r.push(o.material);return}if(!o.visible||o.isReflector||!o.layers.test(n.layers))return;let a=new Je(o.geometry,o.material);a.matrix.copy(o.matrixWorld),a.matrixAutoUpdate=!1,a.frustumCulled=o.frustumCulled,i.add(a)});for(let[o,a,l,c,h,u]of[[-2.5,4.8,-1,5,.19,4.2],[1,5,2,4,.38,2.2],[-3,2.4,3,.39,2,2.8],[3,2.1,-2,.31,2.7,3.1]]){let d=new Je(new mt(c,h),new Dt({side:ot}));d.material.color.setRGB(u,u*.94,u*.9),d.position.set(o,a,l),d.lookAt(n.position),i.add(d)}n.update(e,i);for(let o of r)o.envMap=t.texture,o.needsUpdate=!0;for(let o of i.children)o.isMesh&&o.geometry.type==="PlaneGeometry"&&(o.geometry.dispose(),o.material.dispose());s.userData.environment=t}function ox(s,e){if(e.envMapIntensity=0,e.name==="Poppy | lacquer"&&(e=new jt({color:12256279,metalness:.19,roughness:.23,clearcoat:1,clearcoatRoughness:.073,envMapIntensity:1.32,side:ot}),s.material=e),e.name==="Lid"||e.name==="Acrylic | proxy"){let n=e.name==="Lid";e.color.setRGB(.32,.412,.59),e.emissive.setRGB(.032,.046,.057),e.opacity=n?.084:.131,e.metalness=.35,e.roughness=.094,e.envMapIntensity=1.55,e.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
        float fresnel=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),3.);
        float light=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
        diffuseColor.a=clamp(diffuseColor.a+fresnel*.42+.22*smoothstep(.44,1.5,light),0.,.82);
        outgoingLight+=vec3(.19,.24,.33)*fresnel;
        #include <opaque_fragment>`)},s.renderOrder=n?5:4}e.name==="Silver edge"&&(e.emissiveIntensity=.84,e.metalness=.62,e.envMapIntensity=2),e.name==="Dew"&&(e.envMapIntensity=1.9,e.metalness=.71,e.roughness=.113,e.emissive.setRGB(.144,.185,.249)),["Chrome","Satin gold","Music wire","Ebony","Aged brass","Ivory keys"].includes(e.name)&&(e.envMapIntensity=1.44),e.name==="Leather"&&(e.roughness=.48,e.envMapIntensity=.59);let t=e.name.startsWith("Leaf ");(t||e.name.startsWith("Silk "))&&(e.roughness=t?.47:.565,t?e.color.multiply(new Le(.57,.84,.94)):e.color.multiply(new Le(1.14,.83,.85)),e.customProgramCacheKey=()=>t?"fine-leaf":"fine-rose",e.onBeforeCompile=n=>{n.uniforms.swayTime=xi,n.vertexShader=`uniform float swayTime; varying vec2 detailUV;
`+n.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
detailUV=uv;`),t&&(n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float air=sin(position.x*3.1+position.y*4.9+swayTime*1.3)+.51*cos(position.z*8.3+swayTime*2.06);
        float roomAboveDeck=smoothstep(.008,.035,position.y);
        transformed+=normal*air*.0031*uv.y*uv.y*roomAboveDeck;
      `)),n.fragmentShader=`varying vec2 detailUV;
`+n.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float u=abs(2.*detailUV.x-1.);
        float t=detailUV.y;
        ${t?`
        float margin=1.-.061*pow(abs(sin(41.*t)),3.)*(1.-smoothstep(.022,.095,fwidth(t)));
        if(u>margin)discard;
        float blade=smoothstep(0.,.62,t);
        float axis=1.-smoothstep(.012,.039,u);
        float ribs=abs(fract(6.7*t-1.1*u-.3*sin(u*3.))-.5);
        float veins=(1.-smoothstep(.005,.048,ribs))*(1.-u)*.58;
        diffuseColor.rgb*=.55+.37*blade+.22*(1.-u);
        diffuseColor.rgb+=vec3(.075,.086,.016)*(axis+veins);
        `:`
        float rim=smoothstep(.88,1.,t);
        float fibre=.97+.03*sin(detailUV.x*103.+sin(6.*t));
        diffuseColor.rgb*=fibre*(.26+.88*smoothstep(.04,.98,t));
        diffuseColor.rgb+=vec3(.19,.007,.006)*rim;
        `}
      `).replace("#include <opaque_fragment>",`
        vec3 backlight=normalize(vec3(.42,.8,-.4));
        float wrap=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),2.);
        float lightThrough=abs(dot(normal,mat3(viewMatrix)*backlight));
        outgoingLight+=diffuseColor.rgb*(.069+lightThrough*.22+wrap*.31);
        #include <opaque_fragment>`)})}var Th=[{name:"\u82B1\u85E4",start:0,view:10,portrait:1.85,from:[[1.36,1.28,1.49],[.658,1.055,.32],76],to:Bi[10]},{name:"\u94A2\u7434",start:6,view:4,portrait:1.38,from:[[-3.5,1.48,3.18],[-.09,.94,.08],46],to:[[-4.48,1.77,5.95],[-.1,.89,0],48]},{name:"\u76DB\u653E",start:13,view:0,portrait:1.05,from:[[0,.65,20.2],[0,2.35,0],26],to:Bi[0]},{name:"\u56DE\u671B",start:19,view:8,portrait:1.46,from:Bi[7],to:Bi[8]}];function ax(s,e,t,n){let[i,r,o]=t.from,[a,l,c]=t.to,h=je.smoothstep(n,0,1),u=(m,_)=>je.lerp(m,_,h),d=s.position;if(d.set(u(i[0],a[0]),u(i[1],a[1]),u(i[2],a[2])),t.view===8){let m=u(Math.hypot(i[0],i[2]),Math.hypot(a[0],a[2])),_=u(Math.atan2(i[2],i[0]),Math.atan2(a[2],a[0]));d.x=m*Math.cos(_),d.z=m*Math.sin(_)}e.set(u(r[0],l[0]),u(r[1],l[1]),u(r[2],l[2])),s.lookAt(e);let f=1-je.smoothstep(s.aspect,.55,1.35);return u(o,c)*je.lerp(1,t.portrait,f)}function xf(){let s=new tr({antialias:!0,alpha:!1,powerPreference:"default"});document.body.prepend(s.domElement),s.toneMapping=la,s.toneMappingExposure=1.04,s.setClearColor(328456),s.shadowMap.enabled=!0,s.shadowMap.type=ea,s.shadowMap.autoUpdate=!1;let e=new oi,t=new St(40,1,.04,160);t.layers.enable(1);let n=new rl(t,s.domElement);n.minDistance=.26,n.maxDistance=65,n.maxPolarAngle=Math.PI*.91,n.zoomSpeed=1.25;let i=new Ws(16771816,6570822,.49),r=new Zi(16771287,1.22);r.position.set(-4,8,6),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-5.5,right:5.5,top:5,bottom:-5,near:1,far:21}),r.shadow.mapSize.set(1024,1024),r.shadow.normalBias=.007;let o=new Ci(14344191,47,9);o.position.set(1,4,-2);let a=new Ci(16767942,34,8);a.position.set(-2,4,2),e.add(i,r,o,a);let c=s.extensions.has("EXT_color_buffer_float")&&s.extensions.has("OES_texture_float_linear")?nx(s,e,t,n):null;function h(){let f=t.position,m=Math.max(Math.abs(f.x)-5,Math.abs(f.z)-3);if(t.userData.here)return;let _=je.lerp(.078,-2,je.smoothstep(m,0,1.35));f.y<_&&(f.y=_,t.lookAt(n.target))}function u(f){h(),f!=null&&f.userData.modern&&c?c():s.render(e,t)}function d(f,m,_,U,p){return f.userData.detail=U,f.userData.modern=_,f.userData.live=m,f.traverse(M=>{if(!M.isMesh)return;let g=M.material;if(M.name.startsWith("S10_Shaft")){M.material=p?ex(M):tx(g,m,_);return}if(_){if(g.name==="Riser satin"||g.name==="Riser foil"){M.material=rx(g,M.name==="S01_Deck");return}if(g.name==="Footlights"){M.material=new Dt({color:16772071});return}if(g.name==="Lift line"&&(g.emissive.setRGB(1,.88,.82),g.emissiveIntensity=2.7),g.name==="Apron slate"){M.material=sx();return}g.name==="Stage rail"&&(g.emissiveIntensity=.36),g.name==="Stage line"&&(g.emissiveIntensity=.55),g.name==="Stage skirt"&&(g.emissive.setRGB(.012,.004,.012),g.emissiveIntensity=.6)}if(m){if(g.name==="Paper"){M.visible=!1;return}if(g.name.startsWith("LED_")){M.material=Q_(g);return}if(g.name==="Dew"&&(g.emissive.setRGB(.26,.29,.4),g.roughness=.19,g.metalness=.43),g.name==="Lid"&&(g.color.setRGB(.41,.52,.67),g.emissive.setRGB(.18,.22,.32),g.roughness=.16,g.opacity=.118,M.renderOrder=4),g.name==="Balcony"){M.material=new it({side:ot,vertexShader:`varying vec3 p;
              void main(){p=(modelMatrix*vec4(position,1.)).xyz;
              gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,uniforms:{modernLighting:{value:_}},fragmentShader:`varying vec3 p;
              uniform bool modernLighting;
              void main(){
                float az=atan(p.x,(p.z-2.)/1.14);
                float beams=pow(max(.0,cos(az*58.)),13.);
                float canopy=smoothstep(15.5,17.,p.y);
                float value=p.y>15.?(.12+.78*(1.-canopy))*(1.-.73*beams):.31;
                gl_FragColor=vec4((modernLighting?vec3(.057,.0003,.0011):vec3(.30,.035,.066))*value,1.);
              }`});return}if(M.name==="S01_Floor"||g.name==="Seat"||g.name==="Terrace"){M.material=new Dt({color:g.name==="Seat"?1574671:591115,side:ot});return}}g.side=ot,g.transparent&&(g.depthWrite=!1,g.forceSinglePass=!0),g.name==="Acrylic | proxy"&&(g.opacity=m?.104:.18,g.emissive.setRGB(.28,.33,.43),g.polygonOffset=!0,g.polygonOffsetFactor=-1,g.polygonOffsetUnits=-1),g.name==="Bell glass"&&(g.opacity=.042),g.name==="Rose | LED"&&(g.color.setRGB(.68,.001,.006),g.roughness=.44,g.metalness=.1),g.name==="Petal crimson"&&(g.emissive.setRGB(.46,.009,.004),g.color.setRGB(.26,.002,.003)),(g.name==="Ruby"||g.name.startsWith("Red dots"))&&(g.toneMapped=!1),g.name==="Poppy | lacquer"&&(g.metalness=.22,g.roughness=.32,g.color.setRGB(.4,.003,.008)),(g.name==="Obsidian"||g.name==="Display velvet")&&(g.roughness=.72),g.name==="Aged brass"&&(g.metalness=.43,g.emissive.setRGB(.036,.013,.002)),g.name==="Footlights"&&(g.emissive.setRGB(1,.61,.26),g.emissiveIntensity=1.2,g.color.setRGB(.34,.15,.05)),g.name==="Gold leaf"&&g.emissive.setRGB(.029,.038,.008),g.name==="Ruby"&&(g.emissiveIntensity=1.4),g.name==="Brushed copper"&&(g.metalness=.15),g.name==="Paper"&&(g.emissiveIntensity=.64),U&&/^S0[234]/.test(M.name)&&ox(M,g),/^S0[234]/.test(M.name)&&!g.transparent&&(M.castShadow=!0),M.receiveShadow=/^S0[1234]/.test(M.name)}),m&&(j_(f),K_(f,_),J_(f,_),Z_(f)),_&&ix(f),U&&_f(f,s),f}return{r:s,scene:e,camera:t,controls:n,paint:u,prepare:d}}function lx(){let{r:s,scene:e,camera:t,controls:n,paint:i,prepare:r}=xf(),o=()=>i(c),a,l=0,c,h=0,u=0,d=document.querySelector("#pause"),f=!matchMedia("(prefers-reduced-motion: reduce)").matches;function m(){d.textContent=f?"\u6682\u505C\u52A8\u6001":"\u64AD\u653E\u52A8\u6001",d.hidden=l>3}let _=document.querySelector("#watch"),U=document.querySelector("#film"),p=document.querySelector("#playFilm"),M=document.querySelector("#seekFilm"),g=document.querySelector("#chapter"),v=document.querySelector("#filmTime"),S=Number(M.max),E=B=>"0:"+String(Math.floor(B)).padStart(2,"0"),w=null,C;function b(){U.classList.remove("quiet"),clearTimeout(C),w!=null&&w.running&&(C=setTimeout(()=>U.classList.add("quiet"),2400))}function y(B){w.running=B,u=0,p.textContent=B?"\u6682\u505C":w.at===S?"\u91CD\u64AD":"\u7EE7\u7EED",b(),z()}function P(B){t.fov=360/Math.PI*Math.atan(18/B/Math.min(t.aspect,1.65)*1.055),t.updateProjectionMatrix()}function F(){var A,De;let{at:B}=w,$=Th.findLastIndex(Te=>Te.start<=B),D=Th[$],K=(De=(A=Th[$+1])==null?void 0:A.start)!=null?De:S,te=(B-D.start)/(K-D.start),le=ax(t,n.target,D,te);P(le),xi.value=B,s.domElement.style.opacity=B<1.1?String(.18+.82*je.smoothstep(B,0,1.1)):"",g.textContent!==D.name&&(g.textContent=D.name),M.value=String(B),M.style.setProperty("--at",100*B/S+"%");let Se=E(B)+" / "+E(S);v.textContent!==Se&&(v.textContent=Se,M.setAttribute("aria-valuetext",Se)),w.focal=le,w.view=D.view}_.onclick=()=>{w||l!==0||!cr.hidden||(w={at:0,eye:t.position.clone(),target:n.target.clone(),time:xi.value},n.enabled=!1,document.body.classList.add("screening"),U.hidden=!1,y(!0),F(),_.matches(":focus-visible")&&p.focus({preventScroll:!0}))};function O(B){if(!w)return;B&&F();let $=w;w=null,clearTimeout(C),U.hidden=!0,document.body.classList.remove("screening"),s.domElement.style.opacity="",B?(ee($.view),V=$.focal):(t.position.copy($.eye),n.target.copy($.target),xi.value=$.time),n.enabled=!0,n.update(),u=0,J(),_.focus({preventScroll:!0})}document.querySelector("#exitFilm").onclick=()=>O(!1),document.querySelector("#stay").onclick=()=>O(!0),p.onclick=()=>{w.at===S&&(w.at=0),y(!w.running)},M.oninput=()=>{w.at=M.valueAsNumber,y(!1)},s.domElement.addEventListener("click",()=>{w&&p.click()}),document.addEventListener("pointermove",()=>{w&&b()}),document.addEventListener("keydown",B=>{w&&(b(),B.key==="Escape"&&O(!1),B.code==="Space"&&B.target.tagName!=="BUTTON"&&(B.preventDefault(),B.repeat||p.click()))});function G(B){a=0,!document.hidden&&(w?(w.running&&(u&&(w.at=Math.min(S,w.at+(B-u)*.001)),u=B,w.at===S?y(!1):z()),F()):f&&l<4&&(c!=null&&c.userData.live)?(xi.value+=u?Math.min(.5,(B-u)*.001):0,u=B,z()):u=0,o())}d.onclick=()=>{f=!f,m(),z()},document.addEventListener("visibilitychange",()=>{u=0,document.hidden||z()});function z(){a||(a=requestAnimationFrame(G))}let V;function J(){s.setPixelRatio(Math.min(devicePixelRatio,1.55,Math.sqrt(19e5/(innerWidth*innerHeight)))),s.setSize(innerWidth,innerHeight,!1),t.aspect=innerWidth/innerHeight,w||P(V),z()}let H=[...document.querySelectorAll("#view button")];function ee(B){h=B,H.forEach(($,D)=>$.setAttribute("aria-pressed",D===B))}function se(B){ee(B);let[$,D]=Bi[B];V=Bi[B][2],t.position.fromArray($),n.target.fromArray(D),n.update(),J()}H.forEach((B,$)=>B.onclick=()=>se($===Bi.length?h:$)),n.addEventListener("change",z),addEventListener("resize",J),matchMedia("(pointer:coarse)").matches&&(document.querySelector("#info").textContent="\u5355\u6307\u65CB\u8F6C\u3000\xB7\u3000\u53CC\u6307\u7F29\u653E\u6216\u79FB\u52A8"),se(4);let ae=[],me=new oo,He=["M4.1","M4","M3","M2","M1.1","M1"],Ne=[...document.querySelectorAll("#version button")];async function Ie(B){var $;_.hidden=!0,l=B,u=0,m(),cr.hidden=!1,cr.textContent="\u6B63\u5728\u6253\u5F00\u821E\u53F0\u2026",Ne.forEach((D,K)=>D.setAttribute("aria-pressed",K===B));try{($=ae[B])!=null||(ae[B]=me.loadAsync("/stage-"+He[B]+".glb").then(K=>r(K.scene,B<4,B<3,B<2,B===0)));let D=await ae[B];if(B!==l)return;c&&e.remove(c),c=D,e.add(D),s.shadowMap.needsUpdate=!0,o(),cr.hidden=!0,_.hidden=B!==0,document.body.dataset.model=He[B],z()}catch(D){ae[B]=null,console.error(D),B===l&&Ah()}}Ne.forEach((B,$)=>B.onclick=()=>Ie($)),Ie(0),s.domElement.addEventListener("webglcontextlost",()=>{O(!1),_.hidden=!0,Ah()}),s.domElement.addEventListener("webglcontextrestored",async()=>{var B;for(let $ of ae){let D=await($==null?void 0:$.catch(()=>null));D&&(D.traverse(K=>{K.isReflector&&(K.forceUpdate=!0)}),D.userData.detail&&((B=D.userData.environment)==null||B.dispose(),_f(D,s)))}Ie(l)})}if(document.body.id==="story")lf({createStage:xf,GLTFLoader:oo,presets:Bi,time:xi,sea:gf});else try{lx()}catch(s){console.error(s),Ah()}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
