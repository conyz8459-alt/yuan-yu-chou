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
(()=>{var Ui={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ni={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ru=0,sc=1,Cu=2;var rc=1,aa=2,Zn=3,Cn=0,Vt=1,at=2,pi=0,ai=1,mi=2,oc=3,ac=4,Iu=5,Ii=100,Pu=101,Lu=102,Du=103,Uu=104,Nu=200,Fu=201,Ou=202,Bu=203,Go=204,Wo=205,zu=206,ku=207,Vu=208,Hu=209,Gu=210,Wu=211,Xu=212,qu=213,Yu=214,la=0,ca=1,ha=2,Yi=3,ua=4,fa=5,da=6,pa=7,lc=0,Zu=1,Ku=2,gi=0,ju=1,Ju=2,$u=3,Qu=4,ef=5,tf=6,ma=7,ql="attached",nf="detached",cc=300,ns=301,is=302,ga=303,va=304,Kr=306,Pi=1e3,Bn=1001,Ls=1002,zt=1003,_a=1004;var ss=1005;var $t=1006,js=1007;var Pn=1008;var un=1009,hc=1010,uc=1011,Js=1012,xa=1013,Kn=1014,xn=1015,Ln=1016,ya=1017,Ma=1018,$s=1020,fc=35902,dc=35899,pc=1021,mc=1022,fn=1023,Ds=1026,Qs=1027,ba=1028,Sa=1029,gc=1030,wa=1031;var Ta=1033,jr=33776,Jr=33777,$r=33778,Qr=33779,Ea=35840,Aa=35841,Ra=35842,Ca=35843,Ia=36196,Pa=37492,La=37496,Da=37808,Ua=37809,Na=37810,Fa=37811,Oa=37812,Ba=37813,za=37814,ka=37815,Va=37816,Ha=37817,Ga=37818,Wa=37819,Xa=37820,qa=37821,Ya=36492,Za=36494,Ka=36495,ja=36283,Ja=36284,$a=36285,Qa=36286;var Zi=2300,Ki=2301,Ho=2302,Yl=2400,Zl=2401,Kl=2402,sf=2500;var vc=0,eo=1,er=2,rf=3200,of=3201;var _c=0,af=1,vi="",Mt="srgb",kt="srgb-linear",Tr="linear",ht="srgb";var qi=7680;var jl=519,lf=512,cf=513,hf=514,xc=515,uf=516,ff=517,df=518,pf=519,Xo=35044,yc=35048;var Mc="300 es",An=2e3,Er=2001;var kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wh=1234567,Sr=Math.PI/180,ji=180/Math.PI;function Rn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ht[s&255]+Ht[s>>8&255]+Ht[s>>16&255]+Ht[s>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]).toLowerCase()}function Ye(s,e,t){return Math.max(e,Math.min(t,s))}function bc(s,e){return(s%e+e)%e}function Yd(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Zd(s,e,t){return s!==e?(t-s)/(e-s):0}function wr(s,e,t){return(1-t)*s+t*e}function Kd(s,e,t,n){return wr(s,e,1-Math.exp(-t*n))}function jd(s,e=1){return e-Math.abs(bc(s,e*2)-e)}function Jd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function $d(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Qd(s,e){return s+Math.floor(Math.random()*(e-s+1))}function ep(s,e){return s+Math.random()*(e-s)}function tp(s){return s*(.5-Math.random())}function np(s){s!==void 0&&(Wh=s);let e=Wh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ip(s){return s*Sr}function sp(s){return s*ji}function rp(s){return(s&s-1)===0&&s!==0}function op(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ap(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function lp(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*h,l*f,a*c);break;case"YZY":s.set(l*f,a*u,l*h,a*c);break;case"ZXZ":s.set(l*h,l*f,a*u,a*c);break;case"XZX":s.set(a*u,l*g,l*d,a*c);break;case"YXY":s.set(l*d,a*u,l*g,a*c);break;case"ZYZ":s.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function En(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ct(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ze={DEG2RAD:Sr,RAD2DEG:ji,generateUUID:Rn,clamp:Ye,euclideanModulo:bc,mapLinear:Yd,inverseLerp:Zd,lerp:wr,damp:Kd,pingpong:jd,smoothstep:Jd,smootherstep:$d,randInt:Qd,randFloat:ep,randFloatSpread:tp,seededRandom:np,degToRad:ip,radToDeg:sp,isPowerOfTwo:rp,ceilPowerOfTwo:op,floorPowerOfTwo:ap,setQuaternionFromProperEuler:lp,normalize:ct,denormalize:En},Fe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==f||c!==d||u!==g){let m=1-a,p=l*f+c*d+u*g+h*_,S=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let T=Math.sqrt(v),R=Math.atan2(T,p*S);m=Math.sin(m*R)/T,a=Math.sin(a*R)/T}let y=a*S;if(l=l*m+f*y,c=c*m+d*y,u=u*m+g*y,h=h*m+_*y,m===1-a){let T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-a*d,e[t+2]=c*g+u*d+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gl.copy(this).projectOnVector(e),this.sub(gl)}reflect(e){return this.sub(gl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gl=new U,Xh=new vt,qe=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],_=i[0],m=i[3],p=i[6],S=i[1],v=i[4],y=i[7],T=i[2],R=i[5],w=i[8];return r[0]=o*_+a*S+l*T,r[3]=o*m+a*v+l*R,r[6]=o*p+a*y+l*w,r[1]=c*_+u*S+h*T,r[4]=c*m+u*v+h*R,r[7]=c*p+u*y+h*w,r[2]=f*_+d*S+g*T,r[5]=f*m+d*v+g*R,r[8]=f*p+d*y+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,g=t*h+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(i*c-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=f*_,e[4]=(u*t-i*l)*_,e[5]=(i*r-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(vl.makeScale(e,t)),this}rotate(e){return this.premultiply(vl.makeRotation(-e)),this}translate(e,t){return this.premultiply(vl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vl=new qe;function Sc(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Us(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function mf(){let s=Us("canvas");return s.style.display="block",s}var qh={};function Ns(s){s in qh||(qh[s]=!0,console.warn(s))}function gf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Yh=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zh=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cp(){let s={enabled:!0,workingColorSpace:kt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ht&&(i.r=oi(i.r),i.g=oi(i.g),i.b=oi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(i.r=Ps(i.r),i.g=Ps(i.g),i.b=Ps(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===vi?Tr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ns("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ns("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[kt]:{primaries:e,whitePoint:n,transfer:Tr,toXYZ:Yh,fromXYZ:Zh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:Yh,fromXYZ:Zh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}}),s}var nt=cp();function oi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ps(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var vs,qo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vs===void 0&&(vs=Us("canvas")),vs.width=e.width,vs.height=e.height;let i=vs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Us("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=oi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(oi(t[n]/255)*255):t[n]=oi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hp=0,Fs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Rn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(_l(i[o].image)):r.push(_l(i[o]))}else r=_l(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function _l(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?qo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var up=0,xl=new U,Ct=class s extends kn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Bn,i=Bn,r=$t,o=Pn,a=fn,l=un,c=s.DEFAULT_ANISOTROPY,u=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Rn(),this.name="",this.source=new Fs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(xl).x}get height(){return this.source.getSize(xl).y}get depth(){return this.source.getSize(xl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pi:e.x=e.x-Math.floor(e.x);break;case Bn:e.x=e.x<0?0:1;break;case Ls:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pi:e.y=e.y-Math.floor(e.y);break;case Bn:e.y=e.y<0?0:1;break;case Ls:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=cc;Ct.DEFAULT_ANISOTROPY=1;var Qe=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,y=(d+1)/2,T=(p+1)/2,R=(u+f)/4,w=(h+_)/4,I=(g+m)/4;return v>y&&v>T?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=R/n,r=w/n):y>T?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=R/i,r=I/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=w/r,i=I/r),this.set(n,i,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(h-_)/S,this.z=(f-u)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yo=class extends kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Qe(0,0,e,t),this.scissorTest=!1,this.viewport=new Qe(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Ct(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Fs(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends Yo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ar=class extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=zt,this.minFilter=zt,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zo=class extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=zt,this.minFilter=zt,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Sn):Sn.fromBufferAttribute(r,o),Sn.applyMatrix4(e.matrixWorld),this.expandByPoint(Sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vo.copy(n.boundingBox)),vo.applyMatrix4(e.matrixWorld),this.union(vo)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Sn),Sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mr),_o.subVectors(this.max,mr),_s.subVectors(e.a,mr),xs.subVectors(e.b,mr),ys.subVectors(e.c,mr),Si.subVectors(xs,_s),wi.subVectors(ys,xs),Hi.subVectors(_s,ys);let t=[0,-Si.z,Si.y,0,-wi.z,wi.y,0,-Hi.z,Hi.y,Si.z,0,-Si.x,wi.z,0,-wi.x,Hi.z,0,-Hi.x,-Si.y,Si.x,0,-wi.y,wi.x,0,-Hi.y,Hi.x,0];return!yl(t,_s,xs,ys,_o)||(t=[1,0,0,0,1,0,0,0,1],!yl(t,_s,xs,ys,_o))?!1:(xo.crossVectors(Si,wi),t=[xo.x,xo.y,xo.z],yl(t,_s,xs,ys,_o))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ei=[new U,new U,new U,new U,new U,new U,new U,new U],Sn=new U,vo=new hn,_s=new U,xs=new U,ys=new U,Si=new U,wi=new U,Hi=new U,mr=new U,_o=new U,xo=new U,Gi=new U;function yl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Gi.fromArray(s,r);let a=i.x*Math.abs(Gi.x)+i.y*Math.abs(Gi.y)+i.z*Math.abs(Gi.z),l=e.dot(Gi),c=t.dot(Gi),u=n.dot(Gi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var fp=new hn,gr=new U,Ml=new U,Wt=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):fp.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gr.subVectors(e,this.center);let t=gr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(gr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gr.copy(e.center).add(Ml)),this.expandByPoint(gr.copy(e.center).sub(Ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ti=new U,bl=new U,yo=new U,Ti=new U,Sl=new U,Mo=new U,wl=new U,Vn=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){bl.copy(e).add(t).multiplyScalar(.5),yo.copy(t).sub(e).normalize(),Ti.copy(this.origin).sub(bl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(yo),a=Ti.dot(this.direction),l=-Ti.dot(yo),c=Ti.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(bl).addScaledVector(yo,f),d}intersectSphere(e,t){ti.subVectors(e.center,this.origin);let n=ti.dot(this.direction),i=ti.dot(ti)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,n,i,r){Sl.subVectors(t,e),Mo.subVectors(n,e),wl.crossVectors(Sl,Mo);let o=this.direction.dot(wl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ti.subVectors(this.origin,e);let l=a*this.direction.dot(Mo.crossVectors(Ti,Mo));if(l<0)return null;let c=a*this.direction.dot(Sl.cross(Ti));if(c<0||l+c>o)return null;let u=-a*Ti.dot(wl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class s{constructor(e,t,n,i,r,o,a,l,c,u,h,f,d,g,_,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,h,f,d,g,_,m)}set(e,t,n,i,r,o,a,l,c,u,h,f,d,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ms.setFromMatrixColumn(e,0).length(),r=1/Ms.setFromMatrixColumn(e,1).length(),o=1/Ms.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,_=c*h;t[0]=f+_*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,_=c*h;t[0]=f-_*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+_,t[1]=l*h,t[5]=_*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=_-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-_*h}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+_,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dp,e,pp)}lookAt(e,t,n){let i=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),Ei.crossVectors(n,ln),Ei.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),Ei.crossVectors(n,ln)),Ei.normalize(),bo.crossVectors(ln,Ei),i[0]=Ei.x,i[4]=bo.x,i[8]=ln.x,i[1]=Ei.y,i[5]=bo.y,i[9]=ln.y,i[2]=Ei.z,i[6]=bo.z,i[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],S=n[3],v=n[7],y=n[11],T=n[15],R=i[0],w=i[4],I=i[8],b=i[12],M=i[1],P=i[5],N=i[9],O=i[13],H=i[2],z=i[6],k=i[10],J=i[14],V=i[3],$=i[7],se=i[11],he=i[15];return r[0]=o*R+a*M+l*H+c*V,r[4]=o*w+a*P+l*z+c*$,r[8]=o*I+a*N+l*k+c*se,r[12]=o*b+a*O+l*J+c*he,r[1]=u*R+h*M+f*H+d*V,r[5]=u*w+h*P+f*z+d*$,r[9]=u*I+h*N+f*k+d*se,r[13]=u*b+h*O+f*J+d*he,r[2]=g*R+_*M+m*H+p*V,r[6]=g*w+_*P+m*z+p*$,r[10]=g*I+_*N+m*k+p*se,r[14]=g*b+_*O+m*J+p*he,r[3]=S*R+v*M+y*H+T*V,r[7]=S*w+v*P+y*z+T*$,r[11]=S*I+v*N+y*k+T*se,r[15]=S*b+v*O+y*J+T*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*h-i*c*h-r*a*f+n*c*f+i*a*d-n*l*d)+_*(+t*l*d-t*c*f+r*o*f-i*o*d+i*c*u-r*l*u)+m*(+t*c*h-t*a*d-r*o*h+n*o*d+r*a*u-n*c*u)+p*(-i*a*u-t*l*h+t*a*f+i*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],_=e[13],m=e[14],p=e[15],S=h*m*c-_*f*c+_*l*d-a*m*d-h*l*p+a*f*p,v=g*f*c-u*m*c-g*l*d+o*m*d+u*l*p-o*f*p,y=u*_*c-g*h*c+g*a*d-o*_*d-u*a*p+o*h*p,T=g*h*l-u*_*l-g*a*f+o*_*f+u*a*m-o*h*m,R=t*S+n*v+i*y+r*T;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/R;return e[0]=S*w,e[1]=(_*f*r-h*m*r-_*i*d+n*m*d+h*i*p-n*f*p)*w,e[2]=(a*m*r-_*l*r+_*i*c-n*m*c-a*i*p+n*l*p)*w,e[3]=(h*l*r-a*f*r-h*i*c+n*f*c+a*i*d-n*l*d)*w,e[4]=v*w,e[5]=(u*m*r-g*f*r+g*i*d-t*m*d-u*i*p+t*f*p)*w,e[6]=(g*l*r-o*m*r-g*i*c+t*m*c+o*i*p-t*l*p)*w,e[7]=(o*f*r-u*l*r+u*i*c-t*f*c-o*i*d+t*l*d)*w,e[8]=y*w,e[9]=(g*h*r-u*_*r-g*n*d+t*_*d+u*n*p-t*h*p)*w,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*p+t*a*p)*w,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*d-t*a*d)*w,e[12]=T*w,e[13]=(u*_*i-g*h*i+g*n*f-t*_*f-u*n*m+t*h*m)*w,e[14]=(g*a*i-o*_*i-g*n*l+t*_*l+o*n*m-t*a*m)*w,e[15]=(o*h*i-u*a*i+u*n*l-t*h*l-o*n*f+t*a*f)*w,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,g=r*h,_=o*u,m=o*h,p=a*h,S=l*c,v=l*u,y=l*h,T=n.x,R=n.y,w=n.z;return i[0]=(1-(_+p))*T,i[1]=(d+y)*T,i[2]=(g-v)*T,i[3]=0,i[4]=(d-y)*R,i[5]=(1-(f+p))*R,i[6]=(m+S)*R,i[7]=0,i[8]=(g+v)*w,i[9]=(m-S)*w,i[10]=(1-(f+_))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Ms.set(i[0],i[1],i[2]).length(),o=Ms.set(i[4],i[5],i[6]).length(),a=Ms.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],wn.copy(this);let c=1/r,u=1/o,h=1/a;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=u,wn.elements[5]*=u,wn.elements[6]*=u,wn.elements[8]*=h,wn.elements[9]*=h,wn.elements[10]*=h,t.setFromRotationMatrix(wn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=An,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===An)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Er)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=An,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===An)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Er)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ms=new U,wn=new Ue,dp=new U(0,0,0),pp=new U(1,1,1),Ei=new U,bo=new U,ln=new U,Kh=new Ue,jh=new vt,Xt=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jh.setFromEuler(this),this.setFromQuaternion(jh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xt.DEFAULT_ORDER="XYZ";var Os=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},mp=0,Jh=new U,bs=new vt,ni=new Ue,So=new U,vr=new U,gp=new U,vp=new vt,$h=new U(1,0,0),Qh=new U(0,1,0),eu=new U(0,0,1),tu={type:"added"},_p={type:"removed"},Ss={type:"childadded",child:null},Tl={type:"childremoved",child:null},_t=class s extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new U,t=new Xt,n=new vt,i=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ue},normalMatrix:{value:new qe}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.multiply(bs),this}rotateOnWorldAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.premultiply(bs),this}rotateX(e){return this.rotateOnAxis($h,e)}rotateY(e){return this.rotateOnAxis(Qh,e)}rotateZ(e){return this.rotateOnAxis(eu,e)}translateOnAxis(e,t){return Jh.copy(e).applyQuaternion(this.quaternion),this.position.add(Jh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($h,e)}translateY(e){return this.translateOnAxis(Qh,e)}translateZ(e){return this.translateOnAxis(eu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?So.copy(e):So.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(vr,So,this.up):ni.lookAt(So,vr,this.up),this.quaternion.setFromRotationMatrix(ni),i&&(ni.extractRotation(i.matrixWorld),bs.setFromRotationMatrix(ni),this.quaternion.premultiply(bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tu),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_p),Tl.child=e,this.dispatchEvent(Tl),Tl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tu),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,e,gp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,vp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};_t.DEFAULT_UP=new U(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=new U,ii=new U,El=new U,si=new U,ws=new U,Ts=new U,nu=new U,Al=new U,Rl=new U,Cl=new U,Il=new Qe,Pl=new Qe,Ll=new Qe,Ci=class s{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Tn.subVectors(e,t),i.cross(Tn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Tn.subVectors(i,t),ii.subVectors(n,t),El.subVectors(e,t);let o=Tn.dot(Tn),a=Tn.dot(ii),l=Tn.dot(El),c=ii.dot(ii),u=ii.dot(El),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(o,si.y),l.addScaledVector(a,si.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Il.setScalar(0),Pl.setScalar(0),Ll.setScalar(0),Il.fromBufferAttribute(e,t),Pl.fromBufferAttribute(e,n),Ll.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Il,r.x),o.addScaledVector(Pl,r.y),o.addScaledVector(Ll,r.z),o}static isFrontFacing(e,t,n,i){return Tn.subVectors(n,t),ii.subVectors(e,t),Tn.cross(ii).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Tn.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;ws.subVectors(i,n),Ts.subVectors(r,n),Al.subVectors(e,n);let l=ws.dot(Al),c=Ts.dot(Al);if(l<=0&&c<=0)return t.copy(n);Rl.subVectors(e,i);let u=ws.dot(Rl),h=Ts.dot(Rl);if(u>=0&&h<=u)return t.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(ws,o);Cl.subVectors(e,r);let d=ws.dot(Cl),g=Ts.dot(Cl);if(g>=0&&d<=g)return t.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Ts,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return nu.subVectors(r,i),a=(h-u)/(h-u+(d-g)),t.copy(i).addScaledVector(nu,a);let p=1/(m+_+f);return o=_*p,a=f*p,t.copy(n).addScaledVector(ws,o).addScaledVector(Ts,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},wo={h:0,s:0,l:0};function Dl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=nt.workingColorSpace){if(e=bc(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Dl(o,r,e+1/3),this.g=Dl(o,r,e),this.b=Dl(o,r,e-1/3)}return nt.colorSpaceToWorking(this,i),this}setStyle(e,t=Mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let n=vf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}copyLinearToSRGB(e){return this.r=Ps(e.r),this.g=Ps(e.g),this.b=Ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return nt.workingToColorSpace(Gt.copy(this),e),Math.round(Ye(Gt.r*255,0,255))*65536+Math.round(Ye(Gt.g*255,0,255))*256+Math.round(Ye(Gt.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Gt.copy(this),t);let n=Gt.r,i=Gt.g,r=Gt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=Mt){nt.workingToColorSpace(Gt.copy(this),e);let t=Gt.r,n=Gt.g,i=Gt.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(wo);let n=wr(Ai.h,wo.h,t),i=wr(Ai.s,wo.s,t),r=wr(Ai.l,wo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gt=new Ne;Ne.NAMES=vf;var xp=0,nn=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Rn(),this.name="",this.type="Material",this.blending=ai,this.side=Cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Go,this.blendDst=Wo,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ai&&(n.blending=this.blending),this.side!==Cn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Go&&(n.blendSrc=this.blendSrc),this.blendDst!==Wo&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},It=class extends nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xt,this.combine=lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Tt=new U,To=new Fe,yp=0,Et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xo,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)To.fromBufferAttribute(this,t),To.applyMatrix3(e),this.setXY(t,To.x,To.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=En(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=En(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=En(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=En(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=En(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xo&&(e.usage=this.usage),e}};var Rr=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Cr=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wt=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},Mp=0,vn=new Ue,Ul=new _t,Es=new U,cn=new hn,_r=new hn,Ft=new U,qt=class s extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sc(e)?Cr:Rr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return Ul.lookAt(e),Ul.updateMatrix(),this.applyMatrix4(Ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new wt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];_r.setFromBufferAttribute(a),this.morphTargetsRelative?(Ft.addVectors(cn.min,_r.min),cn.expandByPoint(Ft),Ft.addVectors(cn.max,_r.max),cn.expandByPoint(Ft)):(cn.expandByPoint(_r.min),cn.expandByPoint(_r.max))}cn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Ft.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ft));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ft.fromBufferAttribute(a,c),l&&(Es.fromBufferAttribute(e,c),Ft.add(Es)),i=Math.max(i,n.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Et(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new U,l[I]=new U;let c=new U,u=new U,h=new U,f=new Fe,d=new Fe,g=new Fe,_=new U,m=new U;function p(I,b,M){c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,M),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),u.sub(c),h.sub(c),d.sub(f),g.sub(f);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(P),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(P),a[I].add(_),a[b].add(_),a[M].add(_),l[I].add(m),l[b].add(m),l[M].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let I=0,b=S.length;I<b;++I){let M=S[I],P=M.start,N=M.count;for(let O=P,H=P+N;O<H;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let v=new U,y=new U,T=new U,R=new U;function w(I){T.fromBufferAttribute(i,I),R.copy(T);let b=a[I];v.copy(b),v.sub(T.multiplyScalar(T.dot(b))).normalize(),y.crossVectors(R,b);let P=y.dot(l[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,P)}for(let I=0,b=S.length;I<b;++I){let M=S[I],P=M.start,N=M.count;for(let O=P,H=P+N;O<H;O+=3)w(e.getX(O+0)),w(e.getX(O+1)),w(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new U,r=new U,o=new U,a=new U,l=new U,c=new U,u=new U,h=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let p=0;p<u;p++)f[g++]=c[d++]}return new Et(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},iu=new Ue,Wi=new Vn,Eo=new Wt,su=new U,Ao=new U,Ro=new U,Co=new U,Nl=new U,Io=new U,ru=new U,Po=new U,Je=class extends _t{constructor(e=new qt,t=new It){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Io.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Nl.fromBufferAttribute(h,e),o?Io.addScaledVector(Nl,u):Io.addScaledVector(Nl.sub(t),u))}t.add(Io)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(r),Wi.copy(e.ray).recast(e.near),!(Eo.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(Eo,su)===null||Wi.origin.distanceToSquared(su)>(e.far-e.near)**2))&&(iu.copy(r).invert(),Wi.copy(e.ray).applyMatrix4(iu),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=S,T=v;y<T;y+=3){let R=a.getX(y),w=a.getX(y+1),I=a.getX(y+2);i=Lo(this,p,e,n,c,u,h,R,w,I),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let S=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);i=Lo(this,o,e,n,c,u,h,S,v,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=S,T=v;y<T;y+=3){let R=y,w=y+1,I=y+2;i=Lo(this,p,e,n,c,u,h,R,w,I),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let S=m,v=m+1,y=m+2;i=Lo(this,o,e,n,c,u,h,S,v,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function bp(s,e,t,n,i,r,o,a){let l;if(e.side===Vt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Cn,a),l===null)return null;Po.copy(a),Po.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Po);return c<t.near||c>t.far?null:{distance:c,point:Po.clone(),object:s}}function Lo(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Ao),s.getVertexPosition(l,Ro),s.getVertexPosition(c,Co);let u=bp(s,e,t,n,Ao,Ro,Co,ru);if(u){let h=new U;Ci.getBarycoord(ru,Ao,Ro,Co,h),i&&(u.uv=Ci.getInterpolatedAttribute(i,a,l,c,h,new Fe)),r&&(u.uv1=Ci.getInterpolatedAttribute(r,a,l,c,h,new Fe)),o&&(u.normal=Ci.getInterpolatedAttribute(o,a,l,c,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};Ci.getNormal(Ao,Ro,Co,f.normal),u.face=f,u.barycoord=h}return u}var Hn=class s extends qt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(h,2));function g(_,m,p,S,v,y,T,R,w,I,b){let M=y/w,P=T/I,N=y/2,O=T/2,H=R/2,z=w+1,k=I+1,J=0,V=0,$=new U;for(let se=0;se<k;se++){let he=se*P-O;for(let ge=0;ge<z;ge++){let Ce=ge*M-N;$[_]=Ce*S,$[m]=he*v,$[p]=H,c.push($.x,$.y,$.z),$[_]=0,$[m]=0,$[p]=R>0?1:-1,u.push($.x,$.y,$.z),h.push(ge/w),h.push(1-se/I),J+=1}}for(let se=0;se<I;se++)for(let he=0;he<w;he++){let ge=f+he+z*se,Ce=f+he+z*(se+1),ze=f+(he+1)+z*(se+1),Ae=f+(he+1)+z*se;l.push(ge,Ce,Ae),l.push(Ce,ze,Ae),V+=6}a.addGroup(d,V,b),d+=V,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function rs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Zt(s){let e={};for(let t=0;t<s.length;t++){let n=rs(s[t]);for(let i in n)e[i]=n[i]}return e}function Sp(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function wc(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var el={clone:rs,merge:Zt},wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,it=class extends nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wp,this.fragmentShader=Tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=Sp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ir=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ri=new U,ou=new Fe,au=new Fe,St=class extends Ir{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ji*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ji*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,ou,au),t.subVectors(au,ou)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},As=-90,Rs=1,Bs=class extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new St(As,Rs,e,t);i.layers=this.layers,this.add(i);let r=new St(As,Rs,e,t);r.layers=this.layers,this.add(r);let o=new St(As,Rs,e,t);o.layers=this.layers,this.add(o);let a=new St(As,Rs,e,t);a.layers=this.layers,this.add(a);let l=new St(As,Rs,e,t);l.layers=this.layers,this.add(l);let c=new St(As,Rs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===An)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Er)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Pr=class extends Ct{constructor(e=[],t=ns,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zs=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Pr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Hn(5,5,5),r=new it({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:pi});r.uniforms.tEquirect.value=t;let o=new Je(i,r),a=t.minFilter;return t.minFilter===Pn&&(t.minFilter=$t),new Bs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Ot=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ep={type:"move"},ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ep)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var li=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xt,this.environmentIntensity=1,this.environmentRotation=new Xt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xo,this.updateRanges=[],this.version=0,this.uuid=Rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Jt=new U,Hs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=En(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=En(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=En(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=En(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=En(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Et(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var lu=new U,cu=new Qe,hu=new Qe,Ap=new U,uu=new Ue,Do=new U,Fl=new Wt,fu=new Ue,Ol=new Vn,Lr=class extends Je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ql,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new hn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Do),this.boundingBox.expandByPoint(Do)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Do),this.boundingSphere.expandByPoint(Do)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fl.copy(this.boundingSphere),Fl.applyMatrix4(i),e.ray.intersectsSphere(Fl)!==!1&&(fu.copy(i).invert(),Ol.copy(e.ray).applyMatrix4(fu),!(this.boundingBox!==null&&Ol.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ol)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Qe,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ql?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;cu.fromBufferAttribute(i.attributes.skinIndex,e),hu.fromBufferAttribute(i.attributes.skinWeight,e),lu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=hu.getComponent(r);if(o!==0){let a=cu.getComponent(r);uu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Ap.copy(lu).applyMatrix4(uu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Gs=class extends _t{constructor(){super(),this.isBone=!0,this.type="Bone"}},Dr=class extends Ct{constructor(e=null,t=1,n=1,i,r,o,a,l,c=zt,u=zt,h,f){super(null,o,a,l,c,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},du=new Ue,Rp=new Ue,Ur=class s{constructor(e=[],t=[]){this.uuid=Rn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ue;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Rp;du.multiplyMatrices(a,t[r]),du.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Dr(t,e,e,fn,xn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Gs),this.bones.push(o),this.boneInverses.push(new Ue().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},At=class extends Et{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cs=new Ue,pu=new Ue,Uo=[],mu=new hn,Cp=new Ue,xr=new Je,yr=new Wt,Li=class extends Je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new At(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Cp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cs),mu.copy(e.boundingBox).applyMatrix4(Cs),this.boundingBox.union(mu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cs),yr.copy(e.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(n),e.ray.intersectsSphere(yr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Cs),pu.multiplyMatrices(n,Cs),xr.matrixWorld=pu,xr.raycast(e,Uo);for(let o=0,a=Uo.length;o<a;o++){let l=Uo[o];l.instanceId=r,l.object=this,t.push(l)}Uo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new At(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dr(new Float32Array(i*this.count),i,this.count,ba,xn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bl=new U,Ip=new U,Pp=new qe,en=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Bl.subVectors(n,t).cross(Ip.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Bl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Pp.getNormalMatrix(e),i=this.coplanarPoint(Bl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xi=new Wt,Lp=new Fe(.5,.5),No=new U,Ws=class{constructor(e=new en,t=new en,n=new en,i=new en,r=new en,o=new en){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=An,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],S=r[12],v=r[13],y=r[14],T=r[15];if(i[0].setComponents(c-o,d-u,p-g,T-S).normalize(),i[1].setComponents(c+o,d+u,p+g,T+S).normalize(),i[2].setComponents(c+a,d+h,p+_,T+v).normalize(),i[3].setComponents(c-a,d-h,p-_,T-v).normalize(),n)i[4].setComponents(l,f,m,y).normalize(),i[5].setComponents(c-l,d-f,p-m,T-y).normalize();else if(i[4].setComponents(c-l,d-f,p-m,T-y).normalize(),t===An)i[5].setComponents(c+l,d+f,p+m,T+y).normalize();else if(t===Er)i[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(e){Xi.center.set(0,0,0);let t=Lp.distanceTo(e.center);return Xi.radius=.7071067811865476+t,Xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(No.x=i.normal.x>0?e.max.x:e.min.x,No.y=i.normal.y>0?e.max.y:e.min.y,No.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(No)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Xs=class extends nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ko=new U,jo=new U,gu=new Ue,Mr=new Vn,Fo=new Wt,zl=new U,vu=new U,Ji=class extends _t{constructor(e=new qt,t=new Xs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ko.fromBufferAttribute(t,i-1),jo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ko.distanceTo(jo);e.setAttribute("lineDistance",new wt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(i),Fo.radius+=r,e.ray.intersectsSphere(Fo)===!1)return;gu.copy(i).invert(),Mr.copy(e.ray).applyMatrix4(gu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=c){let p=u.getX(_),S=u.getX(_+1),v=Oo(this,e,Mr,l,p,S,_);v&&t.push(v)}if(this.isLineLoop){let _=u.getX(g-1),m=u.getX(d),p=Oo(this,e,Mr,l,_,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=c){let p=Oo(this,e,Mr,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=Oo(this,e,Mr,l,g-1,d,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Oo(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Ko.fromBufferAttribute(a,i),jo.fromBufferAttribute(a,r),t.distanceSqToSegment(Ko,jo,zl,vu)>n)return;zl.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(zl);if(!(c<e.near||c>e.far))return{distance:c,point:vu.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var _u=new U,xu=new U,Nr=class extends Ji{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)_u.fromBufferAttribute(t,i),xu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+_u.distanceTo(xu);e.setAttribute("lineDistance",new wt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fr=class extends Ji{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},qs=class extends nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yu=new Ue,Jl=new Vn,Bo=new Wt,zo=new U,Or=class extends _t{constructor(e=new qt,t=new qs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(i),Bo.radius+=r,e.ray.intersectsSphere(Bo)===!1)return;yu.copy(i).invert(),Jl.copy(e.ray).applyMatrix4(yu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,_=d;g<_;g++){let m=c.getX(g);zo.fromBufferAttribute(h,m),Mu(zo,m,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,_=d;g<_;g++)zo.fromBufferAttribute(h,g),Mu(zo,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mu(s,e,t,n,i,r,o){let a=Jl.distanceSqToPoint(s);if(a<t){let l=new U;Jl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Br=class extends Ct{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$i=class extends Ct{constructor(e,t,n=Kn,i,r,o,a=zt,l=zt,c,u=Ds,h=1){if(u!==Ds&&u!==Qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},zr=class extends Ct{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var kr=class s extends qt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,_=[],m=n/2,p=0;S(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new wt(h,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(d,2));function S(){let y=new U,T=new U,R=0,w=(t-e)/n;for(let I=0;I<=r;I++){let b=[],M=I/r,P=M*(t-e)+e;for(let N=0;N<=i;N++){let O=N/i,H=O*l+a,z=Math.sin(H),k=Math.cos(H);T.x=P*z,T.y=-M*n+m,T.z=P*k,h.push(T.x,T.y,T.z),y.set(z,w,k).normalize(),f.push(y.x,y.y,y.z),d.push(O,1-M),b.push(g++)}_.push(b)}for(let I=0;I<i;I++)for(let b=0;b<r;b++){let M=_[b][I],P=_[b+1][I],N=_[b+1][I+1],O=_[b][I+1];(e>0||b!==0)&&(u.push(M,P,O),R+=3),(t>0||b!==r-1)&&(u.push(P,N,O),R+=3)}c.addGroup(p,R,0),p+=R}function v(y){let T=g,R=new Fe,w=new U,I=0,b=y===!0?e:t,M=y===!0?1:-1;for(let N=1;N<=i;N++)h.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let P=g;for(let N=0;N<=i;N++){let H=N/i*l+a,z=Math.cos(H),k=Math.sin(H);w.x=b*k,w.y=m*M,w.z=b*z,h.push(w.x,w.y,w.z),f.push(0,M,0),R.x=z*.5+.5,R.y=k*.5*M+.5,d.push(R.x,R.y),g++}for(let N=0;N<i;N++){let O=T+N,H=P+N;y===!0?u.push(H,H+1,O):u.push(H+1,H,O),I+=3}c.addGroup(p,I,y===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Jo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],f=n[i+1]-u,d=(o-u)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new Fe:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,i=[],r=[],o=[],a=new U,l=new Ue;for(let d=0;d<=e;d++){let g=d/e;i[d]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ye(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(Ye(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Tc(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var ko=new U,kl=new Tc,Vl=new Tc,Hl=new Tc,Vr=class extends Jo{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(ko.subVectors(i[0],i[1]).add(i[0]),c=ko);let h=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(ko.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=ko),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),kl.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,_,m),Vl.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,_,m),Hl.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(kl.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Vl.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Hl.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(kl.calc(l),Vl.calc(l),Hl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var gt=class s extends qt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,f=t/l,d=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let S=p*f-o;for(let v=0;v<c;v++){let y=v*h-r;g.push(y,-S,0),_.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let v=S+c*p,y=S+c*(p+1),T=S+1+c*(p+1),R=S+1+c*p;d.push(v,y,R),d.push(y,T,R)}this.setIndex(d),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(_,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Qi=class s extends qt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new U,f=new U,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let S=[],v=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let R=T/t;h.x=-e*Math.cos(i+R*r)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(i+R*r)*Math.sin(o+v*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),m.push(R+y,1-v),S.push(c++)}u.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let v=u[p][S+1],y=u[p][S],T=u[p+1][S],R=u[p+1][S+1];(p!==0||o>0)&&d.push(v,y,R),(p!==n-1||l<Math.PI)&&d.push(y,T,R)}this.setIndex(d),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(_,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _n=class extends nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_c,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yt=class extends _n{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var $o=class extends nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qo=class extends nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vo(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Dp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Up(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function bu(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function _f(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var ci=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ea=class extends ci{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yl,endingEnd:Yl}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zl:r=e,a=2*t-n;break;case Kl:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zl:o=e,l=2*n-t;break;case Kl:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,S=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*_+.5*g,y=d*m-d*_;for(let T=0;T!==a;++T)r[T]=p*o[u+T]+S*o[c+T]+v*o[l+T]+y*o[h+T];return r}},ta=class extends ci{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},na=class extends ci{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},sn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vo(t,this.TimeBufferType),this.values=Vo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vo(e.times,Array),values:Vo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ea(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Zi:t=this.InterpolantFactoryMethodDiscrete;break;case Ki:t=this.InterpolantFactoryMethodLinear;break;case Ho:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zi;case this.InterpolantFactoryMethodLinear:return Ki;case this.InterpolantFactoryMethodSmooth:return Ho}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Dp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ho,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let _=t[h+g];if(_!==t[f+g]||_!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};sn.prototype.ValueTypeName="";sn.prototype.TimeBufferType=Float32Array;sn.prototype.ValueBufferType=Float32Array;sn.prototype.DefaultInterpolation=Ki;var hi=class extends sn{constructor(e,t,n){super(e,t,n)}};hi.prototype.ValueTypeName="bool";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=Zi;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Hr=class extends sn{constructor(e,t,n,i){super(e,t,n,i)}};Hr.prototype.ValueTypeName="color";var Gn=class extends sn{constructor(e,t,n,i){super(e,t,n,i)}};Gn.prototype.ValueTypeName="number";var ia=class extends ci{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)vt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Wn=class extends sn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ia(this.times,this.values,this.getValueSize(),e)}};Wn.prototype.ValueTypeName="quaternion";Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var ui=class extends sn{constructor(e,t,n){super(e,t,n)}};ui.prototype.ValueTypeName="string";ui.prototype.ValueBufferType=Array;ui.prototype.DefaultInterpolation=Zi;ui.prototype.InterpolantFactoryMethodLinear=void 0;ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Xn=class extends sn{constructor(e,t,n,i){super(e,t,n,i)}};Xn.prototype.ValueTypeName="vector";var Gr=class{constructor(e="",t=-1,n=[],i=sf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Rn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Fp(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(sn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Up(l);l=bu(l,1,u),c=bu(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Gn(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,g,_){if(d.length!==0){let m=[],p=[];_f(d,m,p,g),m.length!==0&&_.push(new h(f,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let _=0;_<f[g].morphTargets.length;_++)d[f[g].morphTargets[_]]=-1;for(let _ in d){let m=[],p=[];for(let S=0;S!==f[g].morphTargets.length;++S){let v=f[g];m.push(v.time),p.push(v.morphTarget===_?1:0)}i.push(new Gn(".morphTargetInfluence["+_+"]",m,p))}l=d.length*o}else{let d=".bones["+t[h].name+"]";n(Xn,d+".position",f,"pos",i),n(Wn,d+".quaternion",f,"rot",i),n(Xn,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Np(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gn;case"vector":case"vector2":case"vector3":case"vector4":return Xn;case"color":return Hr;case"quaternion":return Wn;case"bool":case"boolean":return hi;case"string":return ui}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Fp(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Np(s.type);if(s.times===void 0){let t=[],n=[];_f(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var zn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},sa=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},xf=new sa,qn=class{constructor(e){this.manager=e!==void 0?e:xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};qn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ri={},$l=class extends Error{constructor(e,t){super(e),this.response=t}},Ys=class extends qn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=zn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ri[e]!==void 0){ri[e].push({onLoad:t,onProgress:n,onError:i});return}ri[e]=[],ri[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let u=ri[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,_=0,m=new ReadableStream({start(p){S();function S(){h.read().then(({done:v,value:y})=>{if(v)p.close();else{_+=y.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:d});for(let R=0,w=u.length;R<w;R++){let I=u[R];I.onProgress&&I.onProgress(T)}p.enqueue(y),S()}},v=>{p.error(v)})}}});return new Response(m)}else throw new $l(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{zn.add(`file:${e}`,c);let u=ri[e];delete ri[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=ri[e];if(u===void 0)throw this.manager.itemError(e),c;delete ri[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Is=new WeakMap,ra=class extends qn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=zn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Is.get(o);h===void 0&&(h=[],Is.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=Us("img");function l(){u(),t&&t(this);let h=Is.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Is.delete(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),zn.remove(`image:${e}`);let f=Is.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}Is.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),zn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var fi=class extends qn{constructor(e){super(e)}load(e,t,n,i){let r=new Ct,o=new ra(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},es=class extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Zs=class extends es{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Gl=new Ue,Su=new U,wu=new U,Wr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ws,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Su.setFromMatrixPosition(e.matrixWorld),t.position.copy(Su),wu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wu),t.updateMatrixWorld(),Gl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ql=class extends Wr{constructor(){super(new St(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ji*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Xr=class extends es{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ql}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Tu=new Ue,br=new U,Wl=new U,ec=class extends Wr{constructor(){super(new St(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Fe(4,2),this._viewportCount=6,this._viewports=[new Qe(2,1,1,1),new Qe(0,1,1,1),new Qe(3,1,1,1),new Qe(1,1,1,1),new Qe(3,0,1,1),new Qe(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),br.setFromMatrixPosition(e.matrixWorld),n.position.copy(br),Wl.copy(n.position),Wl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Wl),n.updateMatrixWorld(),i.makeTranslation(-br.x,-br.y,-br.z),Tu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tu,n.coordinateSystem,n.reversedDepth)}},Di=class extends es{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ec}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},In=class extends Ir{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tc=class extends Wr{constructor(){super(new In(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ts=class extends es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new tc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var di=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Yn=class extends qt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Xl=new WeakMap,qr=class extends qn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=zn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Xl.has(o)===!0)i&&i(Xl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return zn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Xl.set(l,c),zn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});zn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var oa=class extends St{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ec="\\[\\]\\.:\\/",Op=new RegExp("["+Ec+"]","g"),Ac="[^"+Ec+"]",Bp="[^"+Ec.replace("\\.","")+"]",zp=/((?:WC+[\/:])*)/.source.replace("WC",Ac),kp=/(WCOD+)?/.source.replace("WCOD",Bp),Vp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ac),Hp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ac),Gp=new RegExp("^"+zp+kp+Vp+Hp+"$"),Wp=["material","materials","bones","map"],nc=class{constructor(e,t,n){let i=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Op,"")}static parseTrackName(e){let t=Gp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Wp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=nc;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xx=new Float32Array(1);var Eu=new Ue,Yr=class{constructor(e,t,n=0,i=1/0){this.ray=new Vn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Eu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Eu),this}intersectObject(e,t=!0,n=[]){return ic(e,this,n,t),n.sort(Au),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)ic(e[i],this,n,t);return n.sort(Au),n}};function Au(s,e){return s.distance-e.distance}function ic(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)ic(r[o],e,t,!0)}}var Ks=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ye(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ye(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Zr=class extends kn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Rc(s,e,t,n){let i=Xp(n);switch(t){case pc:return s*e;case ba:return s*e/i.components*i.byteLength;case Sa:return s*e/i.components*i.byteLength;case gc:return s*e*2/i.components*i.byteLength;case wa:return s*e*2/i.components*i.byteLength;case mc:return s*e*3/i.components*i.byteLength;case fn:return s*e*4/i.components*i.byteLength;case Ta:return s*e*4/i.components*i.byteLength;case jr:case Jr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case $r:case Qr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Aa:case Ca:return Math.max(s,16)*Math.max(e,8)/4;case Ea:case Ra:return Math.max(s,8)*Math.max(e,8)/2;case Ia:case Pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case La:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Da:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Na:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ba:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case za:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case ka:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Va:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ga:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Wa:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Xa:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case qa:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ya:case Za:case Ka:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ja:case Ja:return Math.ceil(s/4)*Math.ceil(e/4)*8;case $a:case Qa:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xp(s){switch(s){case un:case hc:return{byteLength:1,components:1};case Js:case uc:case Ln:return{byteLength:2,components:1};case ya:case Ma:return{byteLength:2,components:4};case Kn:case xa:case xn:return{byteLength:4,components:1};case fc:case dc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Gf(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Yp(s){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],_=h[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let _=h[d];s.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Zp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kp=`#ifdef USE_ALPHAHASH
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
#endif`,jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$p=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,em=`#ifdef USE_AOMAP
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
#endif`,tm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nm=`#ifdef USE_BATCHING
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
#endif`,im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,am=`#ifdef USE_IRIDESCENCE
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
#endif`,lm=`#ifdef USE_BUMPMAP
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
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vm=`#define PI 3.141592653589793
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
} // validated`,_m=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xm=`vec3 transformedNormal = objectNormal;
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
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Em=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Im=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nm=`#ifdef USE_GRADIENTMAP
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
}`,Fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zm=`uniform bool receiveShadow;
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
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,Vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xm=`PhysicalMaterial material;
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
#endif`,qm=`struct PhysicalMaterial {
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
}`,Ym=`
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
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Km=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ig=`#if defined( USE_POINTS_UV )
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
#endif`,sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ag=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`#ifdef USE_MORPHTARGETS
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
#endif`,hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ug=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gg=`#ifdef USE_NORMALMAP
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
#endif`,vg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ag=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lg=`float getShadowMask() {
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
}`,Dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fg=`#ifdef USE_SKINNING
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
#endif`,Og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,Hg=`#ifdef USE_TRANSMISSION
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zg=`uniform sampler2D t2D;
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`#include <common>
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
}`,e0=`#if DEPTH_PACKING == 3200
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
}`,t0=`#define DISTANCE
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
}`,n0=`#define DISTANCE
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
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r0=`uniform float scale;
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
}`,o0=`uniform vec3 diffuse;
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
}`,a0=`#include <common>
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
}`,l0=`uniform vec3 diffuse;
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
}`,c0=`#define LAMBERT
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
}`,h0=`#define LAMBERT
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
}`,u0=`#define MATCAP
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
}`,f0=`#define MATCAP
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
}`,d0=`#define NORMAL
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
}`,p0=`#define NORMAL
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
}`,m0=`#define PHONG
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
}`,g0=`#define PHONG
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
}`,v0=`#define STANDARD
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
}`,_0=`#define STANDARD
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
}`,x0=`#define TOON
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
}`,y0=`#define TOON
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
}`,M0=`uniform float size;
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
}`,b0=`uniform vec3 diffuse;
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
}`,S0=`#include <common>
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
}`,w0=`uniform vec3 color;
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
}`,T0=`uniform float rotation;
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
}`,E0=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Zp,alphahash_pars_fragment:Kp,alphamap_fragment:jp,alphamap_pars_fragment:Jp,alphatest_fragment:$p,alphatest_pars_fragment:Qp,aomap_fragment:em,aomap_pars_fragment:tm,batching_pars_vertex:nm,batching_vertex:im,begin_vertex:sm,beginnormal_vertex:rm,bsdfs:om,iridescence_fragment:am,bumpmap_pars_fragment:lm,clipping_planes_fragment:cm,clipping_planes_pars_fragment:hm,clipping_planes_pars_vertex:um,clipping_planes_vertex:fm,color_fragment:dm,color_pars_fragment:pm,color_pars_vertex:mm,color_vertex:gm,common:vm,cube_uv_reflection_fragment:_m,defaultnormal_vertex:xm,displacementmap_pars_vertex:ym,displacementmap_vertex:Mm,emissivemap_fragment:bm,emissivemap_pars_fragment:Sm,colorspace_fragment:wm,colorspace_pars_fragment:Tm,envmap_fragment:Em,envmap_common_pars_fragment:Am,envmap_pars_fragment:Rm,envmap_pars_vertex:Cm,envmap_physical_pars_fragment:km,envmap_vertex:Im,fog_vertex:Pm,fog_pars_vertex:Lm,fog_fragment:Dm,fog_pars_fragment:Um,gradientmap_pars_fragment:Nm,lightmap_pars_fragment:Fm,lights_lambert_fragment:Om,lights_lambert_pars_fragment:Bm,lights_pars_begin:zm,lights_toon_fragment:Vm,lights_toon_pars_fragment:Hm,lights_phong_fragment:Gm,lights_phong_pars_fragment:Wm,lights_physical_fragment:Xm,lights_physical_pars_fragment:qm,lights_fragment_begin:Ym,lights_fragment_maps:Zm,lights_fragment_end:Km,logdepthbuf_fragment:jm,logdepthbuf_pars_fragment:Jm,logdepthbuf_pars_vertex:$m,logdepthbuf_vertex:Qm,map_fragment:eg,map_pars_fragment:tg,map_particle_fragment:ng,map_particle_pars_fragment:ig,metalnessmap_fragment:sg,metalnessmap_pars_fragment:rg,morphinstance_vertex:og,morphcolor_vertex:ag,morphnormal_vertex:lg,morphtarget_pars_vertex:cg,morphtarget_vertex:hg,normal_fragment_begin:ug,normal_fragment_maps:fg,normal_pars_fragment:dg,normal_pars_vertex:pg,normal_vertex:mg,normalmap_pars_fragment:gg,clearcoat_normal_fragment_begin:vg,clearcoat_normal_fragment_maps:_g,clearcoat_pars_fragment:xg,iridescence_pars_fragment:yg,opaque_fragment:Mg,packing:bg,premultiplied_alpha_fragment:Sg,project_vertex:wg,dithering_fragment:Tg,dithering_pars_fragment:Eg,roughnessmap_fragment:Ag,roughnessmap_pars_fragment:Rg,shadowmap_pars_fragment:Cg,shadowmap_pars_vertex:Ig,shadowmap_vertex:Pg,shadowmask_pars_fragment:Lg,skinbase_vertex:Dg,skinning_pars_vertex:Ug,skinning_vertex:Ng,skinnormal_vertex:Fg,specularmap_fragment:Og,specularmap_pars_fragment:Bg,tonemapping_fragment:zg,tonemapping_pars_fragment:kg,transmission_fragment:Vg,transmission_pars_fragment:Hg,uv_pars_fragment:Gg,uv_pars_vertex:Wg,uv_vertex:Xg,worldpos_vertex:qg,background_vert:Yg,background_frag:Zg,backgroundCube_vert:Kg,backgroundCube_frag:jg,cube_vert:Jg,cube_frag:$g,depth_vert:Qg,depth_frag:e0,distanceRGBA_vert:t0,distanceRGBA_frag:n0,equirect_vert:i0,equirect_frag:s0,linedashed_vert:r0,linedashed_frag:o0,meshbasic_vert:a0,meshbasic_frag:l0,meshlambert_vert:c0,meshlambert_frag:h0,meshmatcap_vert:u0,meshmatcap_frag:f0,meshnormal_vert:d0,meshnormal_frag:p0,meshphong_vert:m0,meshphong_frag:g0,meshphysical_vert:v0,meshphysical_frag:_0,meshtoon_vert:x0,meshtoon_frag:y0,points_vert:M0,points_frag:b0,shadow_vert:S0,shadow_frag:w0,sprite_vert:T0,sprite_frag:E0},Se={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},jn={basic:{uniforms:Zt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Zt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ne(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Zt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Zt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Zt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ne(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Zt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Zt([Se.points,Se.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Zt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Zt([Se.common,Se.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Zt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Zt([Se.sprite,Se.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Zt([Se.common,Se.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Zt([Se.lights,Se.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};jn.physical={uniforms:Zt([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var tl={r:0,b:0,g:0},os=new Xt,A0=new Ue;function R0(s,e,t,n,i,r,o){let a=new Ne(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function _(v){let y=!1,T=g(v);T===null?p(a,l):T&&T.isColor&&(p(T,1),y=!0);let R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,y){let T=g(y);T&&(T.isCubeTexture||T.mapping===Kr)?(u===void 0&&(u=new Je(new Hn(1,1,1),new it({name:"BackgroundCubeMaterial",uniforms:rs(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,w,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),os.copy(y.backgroundRotation),os.x*=-1,os.y*=-1,os.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(A0.makeRotationFromEuler(os)),u.material.toneMapped=nt.getTransfer(T.colorSpace)!==ht,(h!==T||f!==T.version||d!==s.toneMapping)&&(u.material.needsUpdate=!0,h=T,f=T.version,d=s.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Je(new gt(2,2),new it({name:"BackgroundMaterial",uniforms:rs(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=nt.getTransfer(T.colorSpace)!==ht,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||f!==T.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=T,f=T.version,d=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,y){v.getRGB(tl,wc(s)),n.buffers.color.setClear(tl.r,tl.g,tl.b,y,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:_,addToRenderList:m,dispose:S}}function C0(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(M,P,N,O,H){let z=!1,k=h(O,N,P);r!==k&&(r=k,c(r.object)),z=d(M,O,N,H),z&&g(M,O,N,H),H!==null&&e.update(H,s.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,y(M,P,N,O),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function u(M){return s.deleteVertexArray(M)}function h(M,P,N){let O=N.wireframe===!0,H=n[M.id];H===void 0&&(H={},n[M.id]=H);let z=H[P.id];z===void 0&&(z={},H[P.id]=z);let k=z[O];return k===void 0&&(k=f(l()),z[O]=k),k}function f(M){let P=[],N=[],O=[];for(let H=0;H<t;H++)P[H]=0,N[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:O,object:M,attributes:{},index:null}}function d(M,P,N,O){let H=r.attributes,z=P.attributes,k=0,J=N.getAttributes();for(let V in J)if(J[V].location>=0){let se=H[V],he=z[V];if(he===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(he=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(he=M.instanceColor)),se===void 0||se.attribute!==he||he&&se.data!==he.data)return!0;k++}return r.attributesNum!==k||r.index!==O}function g(M,P,N,O){let H={},z=P.attributes,k=0,J=N.getAttributes();for(let V in J)if(J[V].location>=0){let se=z[V];se===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(se=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(se=M.instanceColor));let he={};he.attribute=se,se&&se.data&&(he.data=se.data),H[V]=he,k++}r.attributes=H,r.attributesNum=k,r.index=O}function _(){let M=r.newAttributes;for(let P=0,N=M.length;P<N;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){let N=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;N[M]=1,O[M]===0&&(s.enableVertexAttribArray(M),O[M]=1),H[M]!==P&&(s.vertexAttribDivisor(M,P),H[M]=P)}function S(){let M=r.newAttributes,P=r.enabledAttributes;for(let N=0,O=P.length;N<O;N++)P[N]!==M[N]&&(s.disableVertexAttribArray(N),P[N]=0)}function v(M,P,N,O,H,z,k){k===!0?s.vertexAttribIPointer(M,P,N,H,z):s.vertexAttribPointer(M,P,N,O,H,z)}function y(M,P,N,O){_();let H=O.attributes,z=N.getAttributes(),k=P.defaultAttributeValues;for(let J in z){let V=z[J];if(V.location>=0){let $=H[J];if($===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&($=M.instanceColor)),$!==void 0){let se=$.normalized,he=$.itemSize,ge=e.get($);if(ge===void 0)continue;let Ce=ge.buffer,ze=ge.type,Ae=ge.bytesPerElement,B=ze===s.INT||ze===s.UNSIGNED_INT||$.gpuType===xa;if($.isInterleavedBufferAttribute){let W=$.data,D=W.stride,Z=$.offset;if(W.isInstancedInterleavedBuffer){for(let te=0;te<V.locationSize;te++)p(V.location+te,W.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let te=0;te<V.locationSize;te++)m(V.location+te);s.bindBuffer(s.ARRAY_BUFFER,Ce);for(let te=0;te<V.locationSize;te++)v(V.location+te,he/V.locationSize,ze,se,D*Ae,(Z+he/V.locationSize*te)*Ae,B)}else{if($.isInstancedBufferAttribute){for(let W=0;W<V.locationSize;W++)p(V.location+W,$.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let W=0;W<V.locationSize;W++)m(V.location+W);s.bindBuffer(s.ARRAY_BUFFER,Ce);for(let W=0;W<V.locationSize;W++)v(V.location+W,he/V.locationSize,ze,se,he*Ae,he/V.locationSize*W*Ae,B)}}else if(k!==void 0){let se=k[J];if(se!==void 0)switch(se.length){case 2:s.vertexAttrib2fv(V.location,se);break;case 3:s.vertexAttrib3fv(V.location,se);break;case 4:s.vertexAttrib4fv(V.location,se);break;default:s.vertexAttrib1fv(V.location,se)}}}}S()}function T(){I();for(let M in n){let P=n[M];for(let N in P){let O=P[N];for(let H in O)u(O[H].object),delete O[H];delete P[N]}delete n[M]}}function R(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let N in P){let O=P[N];for(let H in O)u(O[H].object),delete O[H];delete P[N]}delete n[M.id]}function w(M){for(let P in n){let N=n[P];if(N[M.id]===void 0)continue;let O=N[M.id];for(let H in O)u(O[H].object),delete O[H];delete N[M.id]}}function I(){b(),o=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:R,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function I0(s,e,t){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(s.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*f[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function P0(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==fn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let I=w===Ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==un&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==xn&&!I)}function l(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,R=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:T,maxSamples:R}}function L0(s){let e=this,t=null,n=0,i=!1,r=!1,o=new en,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?u(null):c();else{let S=r?0:n,v=S*4,y=p.clippingState||null;l.value=y,y=u(g,f,v,d);for(let T=0;T!==v;++T)y[T]=t[T];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=d+_*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=d;v!==_;++v,y+=4)o.copy(h[v]).applyMatrix4(S,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function D0(s){let e=new WeakMap;function t(o,a){return a===ga?o.mapping=ns:a===va&&(o.mapping=is),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ga||a===va)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new zs(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var nr=4,yf=[.125,.215,.35,.446,.526,.582],cs=20,Cc=new In,Mf=new Ne,Ic=null,Pc=0,Lc=0,Dc=!1,ls=(1+Math.sqrt(5))/2,tr=1/ls,bf=[new U(-ls,tr,0),new U(ls,tr,0),new U(-tr,0,ls),new U(tr,0,ls),new U(0,ls,-tr),new U(0,ls,tr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],U0=new U,sl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=U0}=r;Ic=this._renderer.getRenderTarget(),Pc=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ic,Pc,Lc),this._renderer.xr.enabled=Dc,e.scissorTest=!1,nl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ns||e.mapping===is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ic=this._renderer.getRenderTarget(),Pc=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:Ln,format:fn,colorSpace:kt,depthBuffer:!1},i=Sf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=N0(r)),this._blurMaterial=F0(r,e,t)}return i}_compileMaterial(e){let t=new Je(this._lodPlanes[0],e);this._renderer.compile(t,Cc)}_sceneToCubeUV(e,t,n,i,r){let l=new St(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Mf),h.toneMapping=gi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let _=new It({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),m=new Je(new Hn,_),p=!1,S=e.background;S?S.isColor&&(_.color.copy(S),e.background=null,p=!0):(_.color.copy(Mf),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[v],r.y,r.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[v]));let T=this._cubeSize;nl(i,y*T,v>2?T:0,T,T),h.setRenderTarget(i),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ns||e.mapping===is;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wf());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;nl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Cc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=bf[(i-r-1)%bf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Je(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*cs-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):cs;m>cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${cs}`);let p=[],S=0;for(let w=0;w<cs;++w){let I=w/_,b=Math.exp(-I*I/2);p.push(b),w===0?S+=b:w<m&&(S+=2*b)}for(let w=0;w<p.length;w++)p[w]=p[w]/S;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let y=this._sizeLods[i],T=3*y*(i>v-nr?i-v+nr:0),R=4*(this._cubeSize-y);nl(t,T,R,3*y,2*y),l.setRenderTarget(t),l.render(h,Cc)}};function N0(s){let e=[],t=[],n=[],i=s,r=s-nr+1+yf.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-nr?l=yf[o-s+nr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,_=3,m=2,p=1,S=new Float32Array(_*g*d),v=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let R=0;R<d;R++){let w=R%3*2/3-1,I=R>2?0:-1,b=[w,I,0,w+2/3,I,0,w+2/3,I+1,0,w,I,0,w+2/3,I+1,0,w,I+1,0];S.set(b,_*g*R),v.set(f,m*g*R);let M=[R,R,R,R,R,R];y.set(M,p*g*R)}let T=new qt;T.setAttribute("position",new Et(S,_)),T.setAttribute("uv",new Et(v,m)),T.setAttribute("faceIndex",new Et(y,p)),e.push(T),i>nr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Sf(s,e,t){let n=new tn(s,e,t);return n.texture.mapping=Kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function nl(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function F0(s,e,t){let n=new Float32Array(cs),i=new U(0,1,0);return new it({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Gc(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function wf(){return new it({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gc(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Tf(){return new it({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Gc(){return`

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
	`}function O0(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ga||l===va,u=l===ns||l===is;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new sl(s)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&i(d)?(t===null&&(t=new sl(s)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function B0(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ns("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function z0(s,e,t,n){let i={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,g=h.attributes.position,_=0;if(d!==null){let S=d.array;_=d.version;for(let v=0,y=S.length;v<y;v+=3){let T=S[v+0],R=S[v+1],w=S[v+2];f.push(T,R,R,w,w,T)}}else if(g!==void 0){let S=g.array;_=g.version;for(let v=0,y=S.length/3-1;v<y;v+=3){let T=v+0,R=v+1,w=v+2;f.push(T,R,R,w,w,T)}}else return;let m=new(Sc(f)?Cr:Rr)(f,1);m.version=_;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function k0(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let p=0;for(let S=0;S<g;S++)p+=d[S]*_[S];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function V0(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function H0(s,e,t){let n=new WeakMap,i=new Qe;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let b=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let y=a.attributes.position.count*v,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let R=new Float32Array(y*T*4*h),w=new Ar(R,y,T,h);w.type=xn,w.needsUpdate=!0;let I=v*4;for(let M=0;M<h;M++){let P=m[M],N=p[M],O=S[M],H=y*T*4*M;for(let z=0;z<P.count;z++){let k=z*I;d===!0&&(i.fromBufferAttribute(P,z),R[H+k+0]=i.x,R[H+k+1]=i.y,R[H+k+2]=i.z,R[H+k+3]=0),g===!0&&(i.fromBufferAttribute(N,z),R[H+k+4]=i.x,R[H+k+5]=i.y,R[H+k+6]=i.z,R[H+k+7]=0),_===!0&&(i.fromBufferAttribute(O,z),R[H+k+8]=i.x,R[H+k+9]=i.y,R[H+k+10]=i.z,R[H+k+11]=O.itemSize===4?i.w:1)}}f={count:h,texture:w,size:new Fe(y,T)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function G0(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return h}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Wf=new Ct,Ef=new $i(1,1),Xf=new Ar,qf=new Zo,Yf=new Pr,Af=[],Rf=[],Cf=new Float32Array(16),If=new Float32Array(9),Pf=new Float32Array(4);function rr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Af[i];if(r===void 0&&(r=new Float32Array(i),Af[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Pt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Lt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function rl(s,e){let t=Rf[e];t===void 0&&(t=new Int32Array(e),Rf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function W0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function X0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;s.uniform2fv(this.addr,e),Lt(t,e)}}function q0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;s.uniform3fv(this.addr,e),Lt(t,e)}}function Y0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;s.uniform4fv(this.addr,e),Lt(t,e)}}function Z0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;Pf.set(n),s.uniformMatrix2fv(this.addr,!1,Pf),Lt(t,n)}}function K0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;If.set(n),s.uniformMatrix3fv(this.addr,!1,If),Lt(t,n)}}function j0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;Cf.set(n),s.uniformMatrix4fv(this.addr,!1,Cf),Lt(t,n)}}function J0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function $0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;s.uniform2iv(this.addr,e),Lt(t,e)}}function Q0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;s.uniform3iv(this.addr,e),Lt(t,e)}}function ev(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;s.uniform4iv(this.addr,e),Lt(t,e)}}function tv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function nv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;s.uniform2uiv(this.addr,e),Lt(t,e)}}function iv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;s.uniform3uiv(this.addr,e),Lt(t,e)}}function sv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;s.uniform4uiv(this.addr,e),Lt(t,e)}}function rv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ef.compareFunction=xc,r=Ef):r=Wf,t.setTexture2D(e||r,i)}function ov(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||qf,i)}function av(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Yf,i)}function lv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Xf,i)}function cv(s){switch(s){case 5126:return W0;case 35664:return X0;case 35665:return q0;case 35666:return Y0;case 35674:return Z0;case 35675:return K0;case 35676:return j0;case 5124:case 35670:return J0;case 35667:case 35671:return $0;case 35668:case 35672:return Q0;case 35669:case 35673:return ev;case 5125:return tv;case 36294:return nv;case 36295:return iv;case 36296:return sv;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return ov;case 35680:case 36300:case 36308:case 36293:return av;case 36289:case 36303:case 36311:case 36292:return lv}}function hv(s,e){s.uniform1fv(this.addr,e)}function uv(s,e){let t=rr(e,this.size,2);s.uniform2fv(this.addr,t)}function fv(s,e){let t=rr(e,this.size,3);s.uniform3fv(this.addr,t)}function dv(s,e){let t=rr(e,this.size,4);s.uniform4fv(this.addr,t)}function pv(s,e){let t=rr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function mv(s,e){let t=rr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function gv(s,e){let t=rr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function vv(s,e){s.uniform1iv(this.addr,e)}function _v(s,e){s.uniform2iv(this.addr,e)}function xv(s,e){s.uniform3iv(this.addr,e)}function yv(s,e){s.uniform4iv(this.addr,e)}function Mv(s,e){s.uniform1uiv(this.addr,e)}function bv(s,e){s.uniform2uiv(this.addr,e)}function Sv(s,e){s.uniform3uiv(this.addr,e)}function wv(s,e){s.uniform4uiv(this.addr,e)}function Tv(s,e,t){let n=this.cache,i=e.length,r=rl(t,i);Pt(n,r)||(s.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Wf,r[o])}function Ev(s,e,t){let n=this.cache,i=e.length,r=rl(t,i);Pt(n,r)||(s.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||qf,r[o])}function Av(s,e,t){let n=this.cache,i=e.length,r=rl(t,i);Pt(n,r)||(s.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Yf,r[o])}function Rv(s,e,t){let n=this.cache,i=e.length,r=rl(t,i);Pt(n,r)||(s.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Xf,r[o])}function Cv(s){switch(s){case 5126:return hv;case 35664:return uv;case 35665:return fv;case 35666:return dv;case 35674:return pv;case 35675:return mv;case 35676:return gv;case 5124:case 35670:return vv;case 35667:case 35671:return _v;case 35668:case 35672:return xv;case 35669:case 35673:return yv;case 5125:return Mv;case 36294:return bv;case 36295:return Sv;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return Ev;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Rv}}var Nc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cv(t.type)}},Fc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cv(t.type)}},Oc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Uc=/(\w+)(\])?(\[|\.)?/g;function Lf(s,e){s.seq.push(e),s.map[e.id]=e}function Iv(s,e,t){let n=s.name,i=n.length;for(Uc.lastIndex=0;;){let r=Uc.exec(n),o=Uc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Lf(t,c===void 0?new Nc(a,s,e):new Fc(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new Oc(a),Lf(t,h)),t=h}}}var ir=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Iv(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Df(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Pv=37297,Lv=0;function Dv(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Uf=new qe;function Uv(s){nt._getMatrix(Uf,nt.workingColorSpace,s);let e=`mat3( ${Uf.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(s)){case Tr:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Nf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Dv(s.getShaderSource(e),a)}else return r}function Nv(s,e){let t=Uv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Fv(s,e){let t;switch(e){case ju:t="Linear";break;case Ju:t="Reinhard";break;case $u:t="Cineon";break;case Qu:t="ACESFilmic";break;case tf:t="AgX";break;case ma:t="Neutral";break;case ef:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var il=new U;function Ov(){nt.getLuminanceCoefficients(il);let s=il.x.toFixed(4),e=il.y.toFixed(4),t=il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function zv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function kv(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function to(s){return s!==""}function Ff(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Of(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Vv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bc(s){return s.replace(Vv,Gv)}var Hv=new Map;function Gv(s,e){let t=je[e];if(t===void 0){let n=Hv.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Bc(t)}var Wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bf(s){return s.replace(Wv,Xv)}function Xv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function zf(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function qv(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===rc?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===aa?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Zn&&(e="SHADOWMAP_TYPE_VSM"),e}function Yv(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ns:case is:e="ENVMAP_TYPE_CUBE";break;case Kr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Zv(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===is&&(e="ENVMAP_MODE_REFRACTION"),e}function Kv(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case lc:e="ENVMAP_BLENDING_MULTIPLY";break;case Zu:e="ENVMAP_BLENDING_MIX";break;case Ku:e="ENVMAP_BLENDING_ADD";break}return e}function jv(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Jv(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=qv(t),c=Yv(t),u=Zv(t),h=Kv(t),f=jv(t),d=Bv(t),g=zv(r),_=i.createProgram(),m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(to).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(to).join(`
`),p.length>0&&(p+=`
`)):(m=[zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),p=[zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?je.tonemapping_pars_fragment:"",t.toneMapping!==gi?Fv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Nv("linearToOutputTexel",t.outputColorSpace),Ov(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(to).join(`
`)),o=Bc(o),o=Ff(o,t),o=Of(o,t),a=Bc(a),a=Ff(a,t),a=Of(a,t),o=Bf(o),a=Bf(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=S+m+o,y=S+p+a,T=Df(i,i.VERTEX_SHADER,v),R=Df(i,i.FRAGMENT_SHADER,y);i.attachShader(_,T),i.attachShader(_,R),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function w(P){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(_)||"",O=i.getShaderInfoLog(T)||"",H=i.getShaderInfoLog(R)||"",z=N.trim(),k=O.trim(),J=H.trim(),V=!0,$=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,T,R);else{let se=Nf(i,T,"vertex"),he=Nf(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+se+`
`+he)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(k===""||J==="")&&($=!1);$&&(P.diagnostics={runnable:V,programLog:z,vertexShader:{log:k,prefix:m},fragmentShader:{log:J,prefix:p}})}i.deleteShader(T),i.deleteShader(R),I=new ir(i,_),b=kv(i,_)}let I;this.getUniforms=function(){return I===void 0&&w(this),I};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,Pv)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=R,this}var $v=0,zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kc(e),t.set(e,n)),n}},kc=class{constructor(e){this.id=$v++,this.code=e,this.usedTimes=0}};function Qv(s,e,t,n,i,r,o){let a=new Os,l=new zc,c=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,P,N,O){let H=N.fog,z=O.geometry,k=b.isMeshStandardMaterial?N.environment:null,J=(b.isMeshStandardMaterial?t:e).get(b.envMap||k),V=J&&J.mapping===Kr?J.image.height:null,$=g[b.type];b.precision!==null&&(d=i.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let se=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,he=se!==void 0?se.length:0,ge=0;z.morphAttributes.position!==void 0&&(ge=1),z.morphAttributes.normal!==void 0&&(ge=2),z.morphAttributes.color!==void 0&&(ge=3);let Ce,ze,Ae,B;if($){let ot=jn[$];Ce=ot.vertexShader,ze=ot.fragmentShader}else Ce=b.vertexShader,ze=b.fragmentShader,l.update(b),Ae=l.getVertexShaderID(b),B=l.getFragmentShaderID(b);let W=s.getRenderTarget(),D=s.state.buffers.depth.getReversed(),Z=O.isInstancedMesh===!0,te=O.isBatchedMesh===!0,ce=!!b.map,we=!!b.matcap,C=!!J,Me=!!b.aoMap,Ie=!!b.lightMap,_e=!!b.bumpMap,fe=!!b.normalMap,ke=!!b.displacementMap,ye=!!b.emissiveMap,Le=!!b.metalnessMap,$e=!!b.roughnessMap,Ke=b.anisotropy>0,L=b.clearcoat>0,x=b.dispersion>0,F=b.iridescence>0,X=b.sheen>0,K=b.transmission>0,Y=Ke&&!!b.anisotropyMap,le=L&&!!b.clearcoatMap,ne=L&&!!b.clearcoatNormalMap,de=L&&!!b.clearcoatRoughnessMap,me=F&&!!b.iridescenceMap,ae=F&&!!b.iridescenceThicknessMap,pe=X&&!!b.sheenColorMap,Re=X&&!!b.sheenRoughnessMap,Ee=!!b.specularMap,ve=!!b.specularColorMap,We=!!b.specularIntensityMap,A=K&&!!b.transmissionMap,j=K&&!!b.thicknessMap,ie=!!b.gradientMap,xe=!!b.alphaMap,oe=b.alphaTest>0,re=!!b.alphaHash,be=!!b.extensions,Be=gi;b.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Be=s.toneMapping);let Xe={shaderID:$,shaderType:b.type,shaderName:b.name,vertexShader:Ce,fragmentShader:ze,defines:b.defines,customVertexShaderID:Ae,customFragmentShaderID:B,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:te,batchingColor:te&&O._colorsTexture!==null,instancing:Z,instancingColor:Z&&O.instanceColor!==null,instancingMorph:Z&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:W===null?s.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:kt,alphaToCoverage:!!b.alphaToCoverage,map:ce,matcap:we,envMap:C,envMapMode:C&&J.mapping,envMapCubeUVHeight:V,aoMap:Me,lightMap:Ie,bumpMap:_e,normalMap:fe,displacementMap:f&&ke,emissiveMap:ye,normalMapObjectSpace:fe&&b.normalMapType===af,normalMapTangentSpace:fe&&b.normalMapType===_c,metalnessMap:Le,roughnessMap:$e,anisotropy:Ke,anisotropyMap:Y,clearcoat:L,clearcoatMap:le,clearcoatNormalMap:ne,clearcoatRoughnessMap:de,dispersion:x,iridescence:F,iridescenceMap:me,iridescenceThicknessMap:ae,sheen:X,sheenColorMap:pe,sheenRoughnessMap:Re,specularMap:Ee,specularColorMap:ve,specularIntensityMap:We,transmission:K,transmissionMap:A,thicknessMap:j,gradientMap:ie,opaque:b.transparent===!1&&b.blending===ai&&b.alphaToCoverage===!1,alphaMap:xe,alphaTest:oe,alphaHash:re,combine:b.combine,mapUv:ce&&_(b.map.channel),aoMapUv:Me&&_(b.aoMap.channel),lightMapUv:Ie&&_(b.lightMap.channel),bumpMapUv:_e&&_(b.bumpMap.channel),normalMapUv:fe&&_(b.normalMap.channel),displacementMapUv:ke&&_(b.displacementMap.channel),emissiveMapUv:ye&&_(b.emissiveMap.channel),metalnessMapUv:Le&&_(b.metalnessMap.channel),roughnessMapUv:$e&&_(b.roughnessMap.channel),anisotropyMapUv:Y&&_(b.anisotropyMap.channel),clearcoatMapUv:le&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:ne&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Re&&_(b.sheenRoughnessMap.channel),specularMapUv:Ee&&_(b.specularMap.channel),specularColorMapUv:ve&&_(b.specularColorMap.channel),specularIntensityMapUv:We&&_(b.specularIntensityMap.channel),transmissionMapUv:A&&_(b.transmissionMap.channel),thicknessMapUv:j&&_(b.thicknessMap.channel),alphaMapUv:xe&&_(b.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(fe||Ke),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!z.attributes.uv&&(ce||xe),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:D,skinning:O.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:ge,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Be,decodeVideoTexture:ce&&b.map.isVideoTexture===!0&&nt.getTransfer(b.map.colorSpace)===ht,decodeVideoTextureEmissive:ye&&b.emissiveMap.isVideoTexture===!0&&nt.getTransfer(b.emissiveMap.colorSpace)===ht,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===at,flipSided:b.side===Vt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:be&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&b.extensions.multiDraw===!0||te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)M.push(P),M.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(S(M,b),v(M,b),M.push(s.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function S(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let M=g[b.type],P;if(M){let N=jn[M];P=el.clone(N.uniforms)}else P=b.uniforms;return P}function T(b,M){let P;for(let N=0,O=u.length;N<O;N++){let H=u[N];if(H.cacheKey===M){P=H,++P.usedTimes;break}}return P===void 0&&(P=new Jv(s,M,b,r),u.push(P)),P}function R(b){if(--b.usedTimes===0){let M=u.indexOf(b);u[M]=u[u.length-1],u.pop(),b.destroy()}}function w(b){l.remove(b)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:T,releaseProgram:R,releaseShaderCache:w,programs:u,dispose:I}}function e_(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function t_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function kf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Vf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,f,d,g,_,m){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},s[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),e++,p}function a(h,f,d,g,_,m){let p=o(h,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function l(h,f,d,g,_,m){let p=o(h,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||t_),n.length>1&&n.sort(f||kf),i.length>1&&i.sort(f||kf)}function u(){for(let h=e,f=s.length;h<f;h++){let d=s[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function n_(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Vf,s.set(n,[o])):i>=r.length?(o=new Vf,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function i_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Ne};break;case"SpotLight":t={position:new U,direction:new U,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=t,t}}}function s_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var r_=0;function o_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function a_(s){let e=new i_,t=s_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let i=new U,r=new Ue,o=new Ue;function a(c){let u=0,h=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,S=0,v=0,y=0,T=0,R=0,w=0;c.sort(o_);for(let b=0,M=c.length;b<M;b++){let P=c[b],N=P.color,O=P.intensity,H=P.distance,z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=N.r*O,h+=N.g*O,f+=N.b*O;else if(P.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(P.sh.coefficients[k],O);w++}else if(P.isDirectionalLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let J=P.shadow,V=t.get(P);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=P.shadow.matrix,S++}n.directional[d]=k,d++}else if(P.isSpotLight){let k=e.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(N).multiplyScalar(O),k.distance=H,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,n.spot[_]=k;let J=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,J.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[_]=J.matrix,P.castShadow){let V=t.get(P);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=z,y++}_++}else if(P.isRectAreaLight){let k=e.get(P);k.color.copy(N).multiplyScalar(O),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=k,m++}else if(P.isPointLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let J=P.shadow,V=t.get(P);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=k,g++}else if(P.isHemisphereLight){let k=e.get(P);k.skyColor.copy(P.color).multiplyScalar(O),k.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[p]=k,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==S||I.numPointShadows!==v||I.numSpotShadows!==y||I.numSpotMaps!==T||I.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+T-R,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=w,I.directionalLength=d,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=S,I.numPointShadows=v,I.numSpotShadows=y,I.numSpotMaps=T,I.numLightProbes=w,n.version=r_++)}function l(c,u){let h=0,f=0,d=0,g=0,_=0,m=u.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let v=c[p];if(v.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),h++}else if(v.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Hf(s){let e=new a_(s),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function l_(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Hf(s),e.set(i,[a])):r>=o.length?(a=new Hf(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var c_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h_=`uniform sampler2D shadow_pass;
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
}`;function u_(s,e,t){let n=new Ws,i=new Fe,r=new Fe,o=new Qe,a=new $o({depthPacking:of}),l=new Qo,c={},u=t.maxTextureSize,h={[Cn]:Vt,[Vt]:Cn,[at]:at},f=new it({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:c_,fragmentShader:h_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new qt;g.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Je(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rc;let p=this.type;this.render=function(R,w,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let b=s.getRenderTarget(),M=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),N=s.state;N.setBlending(pi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=p!==Zn&&this.type===Zn,H=p===Zn&&this.type!==Zn;for(let z=0,k=R.length;z<k;z++){let J=R[z],V=J.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let $=V.getFrameExtents();if(i.multiply($),r.copy(V.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/$.x),i.x=r.x*$.x,V.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/$.y),i.y=r.y*$.y,V.mapSize.y=r.y)),V.map===null||O===!0||H===!0){let he=this.type!==Zn?{minFilter:zt,magFilter:zt}:{};V.map!==null&&V.map.dispose(),V.map=new tn(i.x,i.y,he),V.map.texture.name=J.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();let se=V.getViewportCount();for(let he=0;he<se;he++){let ge=V.getViewport(he);o.set(r.x*ge.x,r.y*ge.y,r.x*ge.z,r.y*ge.w),N.viewport(o),V.updateMatrices(J,he),n=V.getFrustum(),y(w,I,V.camera,J,this.type)}V.isPointLightShadow!==!0&&this.type===Zn&&S(V,I),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(b,M,P)};function S(R,w){let I=e.update(_);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new tn(i.x,i.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(w,null,I,f,_,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(w,null,I,d,_,null)}function v(R,w,I,b){let M=null,P=I.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)M=P;else if(M=I.isPointLight===!0?l:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let N=M.uuid,O=w.uuid,H=c[N];H===void 0&&(H={},c[N]=H);let z=H[O];z===void 0&&(z=M.clone(),H[O]=z,w.addEventListener("dispose",T)),M=z}if(M.visible=w.visible,M.wireframe=w.wireframe,b===Zn?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:h[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=s.properties.get(M);N.light=I}return M}function y(R,w,I,b,M){if(R.visible===!1)return;if(R.layers.test(w.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===Zn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld);let O=e.update(R),H=R.material;if(Array.isArray(H)){let z=O.groups;for(let k=0,J=z.length;k<J;k++){let V=z[k],$=H[V.materialIndex];if($&&$.visible){let se=v(R,$,b,M);R.onBeforeShadow(s,R,w,I,O,se,V),s.renderBufferDirect(I,null,O,se,R,V),R.onAfterShadow(s,R,w,I,O,se,V)}}}else if(H.visible){let z=v(R,H,b,M);R.onBeforeShadow(s,R,w,I,O,z,null),s.renderBufferDirect(I,null,O,z,R,null),R.onAfterShadow(s,R,w,I,O,z,null)}}let N=R.children;for(let O=0,H=N.length;O<H;O++)y(N[O],w,I,b,M)}function T(R){R.target.removeEventListener("dispose",T);for(let I in c){let b=c[I],M=R.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var f_={[la]:ca,[ha]:da,[ua]:pa,[Yi]:fa,[ca]:la,[da]:ha,[pa]:ua,[fa]:Yi};function d_(s,e){function t(){let A=!1,j=new Qe,ie=null,xe=new Qe(0,0,0,0);return{setMask:function(oe){ie!==oe&&!A&&(s.colorMask(oe,oe,oe,oe),ie=oe)},setLocked:function(oe){A=oe},setClear:function(oe,re,be,Be,Xe){Xe===!0&&(oe*=Be,re*=Be,be*=Be),j.set(oe,re,be,Be),xe.equals(j)===!1&&(s.clearColor(oe,re,be,Be),xe.copy(j))},reset:function(){A=!1,ie=null,xe.set(-1,0,0,0)}}}function n(){let A=!1,j=!1,ie=null,xe=null,oe=null;return{setReversed:function(re){if(j!==re){let be=e.get("EXT_clip_control");re?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),j=re;let Be=oe;oe=null,this.setClear(Be)}},getReversed:function(){return j},setTest:function(re){re?W(s.DEPTH_TEST):D(s.DEPTH_TEST)},setMask:function(re){ie!==re&&!A&&(s.depthMask(re),ie=re)},setFunc:function(re){if(j&&(re=f_[re]),xe!==re){switch(re){case la:s.depthFunc(s.NEVER);break;case ca:s.depthFunc(s.ALWAYS);break;case ha:s.depthFunc(s.LESS);break;case Yi:s.depthFunc(s.LEQUAL);break;case ua:s.depthFunc(s.EQUAL);break;case fa:s.depthFunc(s.GEQUAL);break;case da:s.depthFunc(s.GREATER);break;case pa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}xe=re}},setLocked:function(re){A=re},setClear:function(re){oe!==re&&(j&&(re=1-re),s.clearDepth(re),oe=re)},reset:function(){A=!1,ie=null,xe=null,oe=null,j=!1}}}function i(){let A=!1,j=null,ie=null,xe=null,oe=null,re=null,be=null,Be=null,Xe=null;return{setTest:function(ot){A||(ot?W(s.STENCIL_TEST):D(s.STENCIL_TEST))},setMask:function(ot){j!==ot&&!A&&(s.stencilMask(ot),j=ot)},setFunc:function(ot,Qn,On){(ie!==ot||xe!==Qn||oe!==On)&&(s.stencilFunc(ot,Qn,On),ie=ot,xe=Qn,oe=On)},setOp:function(ot,Qn,On){(re!==ot||be!==Qn||Be!==On)&&(s.stencilOp(ot,Qn,On),re=ot,be=Qn,Be=On)},setLocked:function(ot){A=ot},setClear:function(ot){Xe!==ot&&(s.clearStencil(ot),Xe=ot)},reset:function(){A=!1,j=null,ie=null,xe=null,oe=null,re=null,be=null,Be=null,Xe=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,S=null,v=null,y=null,T=null,R=null,w=new Ne(0,0,0),I=0,b=!1,M=null,P=null,N=null,O=null,H=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,J=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=J>=2);let $=null,se={},he=s.getParameter(s.SCISSOR_BOX),ge=s.getParameter(s.VIEWPORT),Ce=new Qe().fromArray(he),ze=new Qe().fromArray(ge);function Ae(A,j,ie,xe){let oe=new Uint8Array(4),re=s.createTexture();s.bindTexture(A,re),s.texParameteri(A,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(A,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let be=0;be<ie;be++)A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY?s.texImage3D(j,0,s.RGBA,1,1,xe,0,s.RGBA,s.UNSIGNED_BYTE,oe):s.texImage2D(j+be,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,oe);return re}let B={};B[s.TEXTURE_2D]=Ae(s.TEXTURE_2D,s.TEXTURE_2D,1),B[s.TEXTURE_CUBE_MAP]=Ae(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[s.TEXTURE_2D_ARRAY]=Ae(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),B[s.TEXTURE_3D]=Ae(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(s.DEPTH_TEST),o.setFunc(Yi),_e(!1),fe(sc),W(s.CULL_FACE),Me(pi);function W(A){u[A]!==!0&&(s.enable(A),u[A]=!0)}function D(A){u[A]!==!1&&(s.disable(A),u[A]=!1)}function Z(A,j){return h[A]!==j?(s.bindFramebuffer(A,j),h[A]=j,A===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=j),A===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=j),!0):!1}function te(A,j){let ie=d,xe=!1;if(A){ie=f.get(j),ie===void 0&&(ie=[],f.set(j,ie));let oe=A.textures;if(ie.length!==oe.length||ie[0]!==s.COLOR_ATTACHMENT0){for(let re=0,be=oe.length;re<be;re++)ie[re]=s.COLOR_ATTACHMENT0+re;ie.length=oe.length,xe=!0}}else ie[0]!==s.BACK&&(ie[0]=s.BACK,xe=!0);xe&&s.drawBuffers(ie)}function ce(A){return g!==A?(s.useProgram(A),g=A,!0):!1}let we={[Ii]:s.FUNC_ADD,[Pu]:s.FUNC_SUBTRACT,[Lu]:s.FUNC_REVERSE_SUBTRACT};we[Du]=s.MIN,we[Uu]=s.MAX;let C={[Nu]:s.ZERO,[Fu]:s.ONE,[Ou]:s.SRC_COLOR,[Go]:s.SRC_ALPHA,[Gu]:s.SRC_ALPHA_SATURATE,[Vu]:s.DST_COLOR,[zu]:s.DST_ALPHA,[Bu]:s.ONE_MINUS_SRC_COLOR,[Wo]:s.ONE_MINUS_SRC_ALPHA,[Hu]:s.ONE_MINUS_DST_COLOR,[ku]:s.ONE_MINUS_DST_ALPHA,[Wu]:s.CONSTANT_COLOR,[Xu]:s.ONE_MINUS_CONSTANT_COLOR,[qu]:s.CONSTANT_ALPHA,[Yu]:s.ONE_MINUS_CONSTANT_ALPHA};function Me(A,j,ie,xe,oe,re,be,Be,Xe,ot){if(A===pi){_===!0&&(D(s.BLEND),_=!1);return}if(_===!1&&(W(s.BLEND),_=!0),A!==Iu){if(A!==m||ot!==b){if((p!==Ii||y!==Ii)&&(s.blendEquation(s.FUNC_ADD),p=Ii,y=Ii),ot)switch(A){case ai:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mi:s.blendFunc(s.ONE,s.ONE);break;case oc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ac:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}else switch(A){case ai:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case oc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ac:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}S=null,v=null,T=null,R=null,w.set(0,0,0),I=0,m=A,b=ot}return}oe=oe||j,re=re||ie,be=be||xe,(j!==p||oe!==y)&&(s.blendEquationSeparate(we[j],we[oe]),p=j,y=oe),(ie!==S||xe!==v||re!==T||be!==R)&&(s.blendFuncSeparate(C[ie],C[xe],C[re],C[be]),S=ie,v=xe,T=re,R=be),(Be.equals(w)===!1||Xe!==I)&&(s.blendColor(Be.r,Be.g,Be.b,Xe),w.copy(Be),I=Xe),m=A,b=!1}function Ie(A,j){A.side===at?D(s.CULL_FACE):W(s.CULL_FACE);let ie=A.side===Vt;j&&(ie=!ie),_e(ie),A.blending===ai&&A.transparent===!1?Me(pi):Me(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),o.setFunc(A.depthFunc),o.setTest(A.depthTest),o.setMask(A.depthWrite),r.setMask(A.colorWrite);let xe=A.stencilWrite;a.setTest(xe),xe&&(a.setMask(A.stencilWriteMask),a.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),a.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),ye(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?W(s.SAMPLE_ALPHA_TO_COVERAGE):D(s.SAMPLE_ALPHA_TO_COVERAGE)}function _e(A){M!==A&&(A?s.frontFace(s.CW):s.frontFace(s.CCW),M=A)}function fe(A){A!==Ru?(W(s.CULL_FACE),A!==P&&(A===sc?s.cullFace(s.BACK):A===Cu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):D(s.CULL_FACE),P=A}function ke(A){A!==N&&(k&&s.lineWidth(A),N=A)}function ye(A,j,ie){A?(W(s.POLYGON_OFFSET_FILL),(O!==j||H!==ie)&&(s.polygonOffset(j,ie),O=j,H=ie)):D(s.POLYGON_OFFSET_FILL)}function Le(A){A?W(s.SCISSOR_TEST):D(s.SCISSOR_TEST)}function $e(A){A===void 0&&(A=s.TEXTURE0+z-1),$!==A&&(s.activeTexture(A),$=A)}function Ke(A,j,ie){ie===void 0&&($===null?ie=s.TEXTURE0+z-1:ie=$);let xe=se[ie];xe===void 0&&(xe={type:void 0,texture:void 0},se[ie]=xe),(xe.type!==A||xe.texture!==j)&&($!==ie&&(s.activeTexture(ie),$=ie),s.bindTexture(A,j||B[A]),xe.type=A,xe.texture=j)}function L(){let A=se[$];A!==void 0&&A.type!==void 0&&(s.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function x(){try{s.compressedTexImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function F(){try{s.compressedTexImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function X(){try{s.texSubImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function K(){try{s.texSubImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Y(){try{s.compressedTexSubImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function le(){try{s.compressedTexSubImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function ne(){try{s.texStorage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function de(){try{s.texStorage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function me(){try{s.texImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function ae(){try{s.texImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function pe(A){Ce.equals(A)===!1&&(s.scissor(A.x,A.y,A.z,A.w),Ce.copy(A))}function Re(A){ze.equals(A)===!1&&(s.viewport(A.x,A.y,A.z,A.w),ze.copy(A))}function Ee(A,j){let ie=c.get(j);ie===void 0&&(ie=new WeakMap,c.set(j,ie));let xe=ie.get(A);xe===void 0&&(xe=s.getUniformBlockIndex(j,A.name),ie.set(A,xe))}function ve(A,j){let xe=c.get(j).get(A);l.get(j)!==xe&&(s.uniformBlockBinding(j,xe,A.__bindingPointIndex),l.set(j,xe))}function We(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},$=null,se={},h={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,S=null,v=null,y=null,T=null,R=null,w=new Ne(0,0,0),I=0,b=!1,M=null,P=null,N=null,O=null,H=null,Ce.set(0,0,s.canvas.width,s.canvas.height),ze.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:W,disable:D,bindFramebuffer:Z,drawBuffers:te,useProgram:ce,setBlending:Me,setMaterial:Ie,setFlipSided:_e,setCullFace:fe,setLineWidth:ke,setPolygonOffset:ye,setScissorTest:Le,activeTexture:$e,bindTexture:Ke,unbindTexture:L,compressedTexImage2D:x,compressedTexImage3D:F,texImage2D:me,texImage3D:ae,updateUBOMapping:Ee,uniformBlockBinding:ve,texStorage2D:ne,texStorage3D:de,texSubImage2D:X,texSubImage3D:K,compressedTexSubImage2D:Y,compressedTexSubImage3D:le,scissor:pe,viewport:Re,reset:We}}function p_(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,x){return d?new OffscreenCanvas(L,x):Us("canvas")}function _(L,x,F){let X=1,K=Ke(L);if((K.width>F||K.height>F)&&(X=F/Math.max(K.width,K.height)),X<1)if(typeof HTMLImageElement!="undefined"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&L instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&L instanceof ImageBitmap||typeof VideoFrame!="undefined"&&L instanceof VideoFrame){let Y=Math.floor(X*K.width),le=Math.floor(X*K.height);h===void 0&&(h=g(Y,le));let ne=x?g(Y,le):h;return ne.width=Y,ne.height=le,ne.getContext("2d").drawImage(L,0,0,Y,le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+Y+"x"+le+")."),ne}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){s.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(L,x,F,X,K=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Y=x;if(x===s.RED&&(F===s.FLOAT&&(Y=s.R32F),F===s.HALF_FLOAT&&(Y=s.R16F),F===s.UNSIGNED_BYTE&&(Y=s.R8)),x===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.R8UI),F===s.UNSIGNED_SHORT&&(Y=s.R16UI),F===s.UNSIGNED_INT&&(Y=s.R32UI),F===s.BYTE&&(Y=s.R8I),F===s.SHORT&&(Y=s.R16I),F===s.INT&&(Y=s.R32I)),x===s.RG&&(F===s.FLOAT&&(Y=s.RG32F),F===s.HALF_FLOAT&&(Y=s.RG16F),F===s.UNSIGNED_BYTE&&(Y=s.RG8)),x===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.RG8UI),F===s.UNSIGNED_SHORT&&(Y=s.RG16UI),F===s.UNSIGNED_INT&&(Y=s.RG32UI),F===s.BYTE&&(Y=s.RG8I),F===s.SHORT&&(Y=s.RG16I),F===s.INT&&(Y=s.RG32I)),x===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),F===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),F===s.UNSIGNED_INT&&(Y=s.RGB32UI),F===s.BYTE&&(Y=s.RGB8I),F===s.SHORT&&(Y=s.RGB16I),F===s.INT&&(Y=s.RGB32I)),x===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),F===s.UNSIGNED_INT&&(Y=s.RGBA32UI),F===s.BYTE&&(Y=s.RGBA8I),F===s.SHORT&&(Y=s.RGBA16I),F===s.INT&&(Y=s.RGBA32I)),x===s.RGB&&(F===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),F===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),x===s.RGBA){let le=K?Tr:nt.getTransfer(X);F===s.FLOAT&&(Y=s.RGBA32F),F===s.HALF_FLOAT&&(Y=s.RGBA16F),F===s.UNSIGNED_BYTE&&(Y=le===ht?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function y(L,x){let F;return L?x===null||x===Kn||x===$s?F=s.DEPTH24_STENCIL8:x===xn?F=s.DEPTH32F_STENCIL8:x===Js&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Kn||x===$s?F=s.DEPTH_COMPONENT24:x===xn?F=s.DEPTH_COMPONENT32F:x===Js&&(F=s.DEPTH_COMPONENT16),F}function T(L,x){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==zt&&L.minFilter!==$t?Math.log2(Math.max(x.width,x.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?x.mipmaps.length:1}function R(L){let x=L.target;x.removeEventListener("dispose",R),I(x),x.isVideoTexture&&u.delete(x)}function w(L){let x=L.target;x.removeEventListener("dispose",w),M(x)}function I(L){let x=n.get(L);if(x.__webglInit===void 0)return;let F=L.source,X=f.get(F);if(X){let K=X[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&b(L),Object.keys(X).length===0&&f.delete(F)}n.remove(L)}function b(L){let x=n.get(L);s.deleteTexture(x.__webglTexture);let F=L.source,X=f.get(F);delete X[x.__cacheKey],o.memory.textures--}function M(L){let x=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(x.__webglFramebuffer[X]))for(let K=0;K<x.__webglFramebuffer[X].length;K++)s.deleteFramebuffer(x.__webglFramebuffer[X][K]);else s.deleteFramebuffer(x.__webglFramebuffer[X]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[X])}else{if(Array.isArray(x.__webglFramebuffer))for(let X=0;X<x.__webglFramebuffer.length;X++)s.deleteFramebuffer(x.__webglFramebuffer[X]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let X=0;X<x.__webglColorRenderbuffer.length;X++)x.__webglColorRenderbuffer[X]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[X]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let F=L.textures;for(let X=0,K=F.length;X<K;X++){let Y=n.get(F[X]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(F[X])}n.remove(L)}let P=0;function N(){P=0}function O(){let L=P;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),P+=1,L}function H(L){let x=[];return x.push(L.wrapS),x.push(L.wrapT),x.push(L.wrapR||0),x.push(L.magFilter),x.push(L.minFilter),x.push(L.anisotropy),x.push(L.internalFormat),x.push(L.format),x.push(L.type),x.push(L.generateMipmaps),x.push(L.premultiplyAlpha),x.push(L.flipY),x.push(L.unpackAlignment),x.push(L.colorSpace),x.join()}function z(L,x){let F=n.get(L);if(L.isVideoTexture&&Le(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&F.__version!==L.version){let X=L.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(F,L,x);return}}else L.isExternalTexture&&(F.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+x)}function k(L,x){let F=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&F.__version!==L.version){B(F,L,x);return}t.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+x)}function J(L,x){let F=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&F.__version!==L.version){B(F,L,x);return}t.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+x)}function V(L,x){let F=n.get(L);if(L.version>0&&F.__version!==L.version){W(F,L,x);return}t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+x)}let $={[Pi]:s.REPEAT,[Bn]:s.CLAMP_TO_EDGE,[Ls]:s.MIRRORED_REPEAT},se={[zt]:s.NEAREST,[_a]:s.NEAREST_MIPMAP_NEAREST,[ss]:s.NEAREST_MIPMAP_LINEAR,[$t]:s.LINEAR,[js]:s.LINEAR_MIPMAP_NEAREST,[Pn]:s.LINEAR_MIPMAP_LINEAR},he={[lf]:s.NEVER,[pf]:s.ALWAYS,[cf]:s.LESS,[xc]:s.LEQUAL,[hf]:s.EQUAL,[df]:s.GEQUAL,[uf]:s.GREATER,[ff]:s.NOTEQUAL};function ge(L,x){if(x.type===xn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===$t||x.magFilter===js||x.magFilter===ss||x.magFilter===Pn||x.minFilter===$t||x.minFilter===js||x.minFilter===ss||x.minFilter===Pn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,$[x.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,$[x.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,$[x.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,se[x.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,se[x.minFilter]),x.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,he[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===zt||x.minFilter!==ss&&x.minFilter!==Pn||x.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ce(L,x){let F=!1;L.__webglInit===void 0&&(L.__webglInit=!0,x.addEventListener("dispose",R));let X=x.source,K=f.get(X);K===void 0&&(K={},f.set(X,K));let Y=H(x);if(Y!==L.__cacheKey){K[Y]===void 0&&(K[Y]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,F=!0),K[Y].usedTimes++;let le=K[L.__cacheKey];le!==void 0&&(K[L.__cacheKey].usedTimes--,le.usedTimes===0&&b(x)),L.__cacheKey=Y,L.__webglTexture=K[Y].texture}return F}function ze(L,x,F){return Math.floor(Math.floor(L/F)/x)}function Ae(L,x,F,X){let Y=L.updateRanges;if(Y.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,x.width,x.height,F,X,x.data);else{Y.sort((ae,pe)=>ae.start-pe.start);let le=0;for(let ae=1;ae<Y.length;ae++){let pe=Y[le],Re=Y[ae],Ee=pe.start+pe.count,ve=ze(Re.start,x.width,4),We=ze(pe.start,x.width,4);Re.start<=Ee+1&&ve===We&&ze(Re.start+Re.count-1,x.width,4)===ve?pe.count=Math.max(pe.count,Re.start+Re.count-pe.start):(++le,Y[le]=Re)}Y.length=le+1;let ne=s.getParameter(s.UNPACK_ROW_LENGTH),de=s.getParameter(s.UNPACK_SKIP_PIXELS),me=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,x.width);for(let ae=0,pe=Y.length;ae<pe;ae++){let Re=Y[ae],Ee=Math.floor(Re.start/4),ve=Math.ceil(Re.count/4),We=Ee%x.width,A=Math.floor(Ee/x.width),j=ve,ie=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,We),s.pixelStorei(s.UNPACK_SKIP_ROWS,A),t.texSubImage2D(s.TEXTURE_2D,0,We,A,j,ie,F,X,x.data)}L.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ne),s.pixelStorei(s.UNPACK_SKIP_PIXELS,de),s.pixelStorei(s.UNPACK_SKIP_ROWS,me)}}function B(L,x,F){let X=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(X=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(X=s.TEXTURE_3D);let K=Ce(L,x),Y=x.source;t.bindTexture(X,L.__webglTexture,s.TEXTURE0+F);let le=n.get(Y);if(Y.version!==le.__version||K===!0){t.activeTexture(s.TEXTURE0+F);let ne=nt.getPrimaries(nt.workingColorSpace),de=x.colorSpace===vi?null:nt.getPrimaries(x.colorSpace),me=x.colorSpace===vi||ne===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let ae=_(x.image,!1,i.maxTextureSize);ae=$e(x,ae);let pe=r.convert(x.format,x.colorSpace),Re=r.convert(x.type),Ee=v(x.internalFormat,pe,Re,x.colorSpace,x.isVideoTexture);ge(X,x);let ve,We=x.mipmaps,A=x.isVideoTexture!==!0,j=le.__version===void 0||K===!0,ie=Y.dataReady,xe=T(x,ae);if(x.isDepthTexture)Ee=y(x.format===Qs,x.type),j&&(A?t.texStorage2D(s.TEXTURE_2D,1,Ee,ae.width,ae.height):t.texImage2D(s.TEXTURE_2D,0,Ee,ae.width,ae.height,0,pe,Re,null));else if(x.isDataTexture)if(We.length>0){A&&j&&t.texStorage2D(s.TEXTURE_2D,xe,Ee,We[0].width,We[0].height);for(let oe=0,re=We.length;oe<re;oe++)ve=We[oe],A?ie&&t.texSubImage2D(s.TEXTURE_2D,oe,0,0,ve.width,ve.height,pe,Re,ve.data):t.texImage2D(s.TEXTURE_2D,oe,Ee,ve.width,ve.height,0,pe,Re,ve.data);x.generateMipmaps=!1}else A?(j&&t.texStorage2D(s.TEXTURE_2D,xe,Ee,ae.width,ae.height),ie&&Ae(x,ae,pe,Re)):t.texImage2D(s.TEXTURE_2D,0,Ee,ae.width,ae.height,0,pe,Re,ae.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){A&&j&&t.texStorage3D(s.TEXTURE_2D_ARRAY,xe,Ee,We[0].width,We[0].height,ae.depth);for(let oe=0,re=We.length;oe<re;oe++)if(ve=We[oe],x.format!==fn)if(pe!==null)if(A){if(ie)if(x.layerUpdates.size>0){let be=Rc(ve.width,ve.height,x.format,x.type);for(let Be of x.layerUpdates){let Xe=ve.data.subarray(Be*be/ve.data.BYTES_PER_ELEMENT,(Be+1)*be/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,Be,ve.width,ve.height,1,pe,Xe)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,0,ve.width,ve.height,ae.depth,pe,ve.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,oe,Ee,ve.width,ve.height,ae.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else A?ie&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,0,ve.width,ve.height,ae.depth,pe,Re,ve.data):t.texImage3D(s.TEXTURE_2D_ARRAY,oe,Ee,ve.width,ve.height,ae.depth,0,pe,Re,ve.data)}else{A&&j&&t.texStorage2D(s.TEXTURE_2D,xe,Ee,We[0].width,We[0].height);for(let oe=0,re=We.length;oe<re;oe++)ve=We[oe],x.format!==fn?pe!==null?A?ie&&t.compressedTexSubImage2D(s.TEXTURE_2D,oe,0,0,ve.width,ve.height,pe,ve.data):t.compressedTexImage2D(s.TEXTURE_2D,oe,Ee,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):A?ie&&t.texSubImage2D(s.TEXTURE_2D,oe,0,0,ve.width,ve.height,pe,Re,ve.data):t.texImage2D(s.TEXTURE_2D,oe,Ee,ve.width,ve.height,0,pe,Re,ve.data)}else if(x.isDataArrayTexture)if(A){if(j&&t.texStorage3D(s.TEXTURE_2D_ARRAY,xe,Ee,ae.width,ae.height,ae.depth),ie)if(x.layerUpdates.size>0){let oe=Rc(ae.width,ae.height,x.format,x.type);for(let re of x.layerUpdates){let be=ae.data.subarray(re*oe/ae.data.BYTES_PER_ELEMENT,(re+1)*oe/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,re,ae.width,ae.height,1,pe,Re,be)}x.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,pe,Re,ae.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ee,ae.width,ae.height,ae.depth,0,pe,Re,ae.data);else if(x.isData3DTexture)A?(j&&t.texStorage3D(s.TEXTURE_3D,xe,Ee,ae.width,ae.height,ae.depth),ie&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,pe,Re,ae.data)):t.texImage3D(s.TEXTURE_3D,0,Ee,ae.width,ae.height,ae.depth,0,pe,Re,ae.data);else if(x.isFramebufferTexture){if(j)if(A)t.texStorage2D(s.TEXTURE_2D,xe,Ee,ae.width,ae.height);else{let oe=ae.width,re=ae.height;for(let be=0;be<xe;be++)t.texImage2D(s.TEXTURE_2D,be,Ee,oe,re,0,pe,Re,null),oe>>=1,re>>=1}}else if(We.length>0){if(A&&j){let oe=Ke(We[0]);t.texStorage2D(s.TEXTURE_2D,xe,Ee,oe.width,oe.height)}for(let oe=0,re=We.length;oe<re;oe++)ve=We[oe],A?ie&&t.texSubImage2D(s.TEXTURE_2D,oe,0,0,pe,Re,ve):t.texImage2D(s.TEXTURE_2D,oe,Ee,pe,Re,ve);x.generateMipmaps=!1}else if(A){if(j){let oe=Ke(ae);t.texStorage2D(s.TEXTURE_2D,xe,Ee,oe.width,oe.height)}ie&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,pe,Re,ae)}else t.texImage2D(s.TEXTURE_2D,0,Ee,pe,Re,ae);m(x)&&p(X),le.__version=Y.version,x.onUpdate&&x.onUpdate(x)}L.__version=x.version}function W(L,x,F){if(x.image.length!==6)return;let X=Ce(L,x),K=x.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+F);let Y=n.get(K);if(K.version!==Y.__version||X===!0){t.activeTexture(s.TEXTURE0+F);let le=nt.getPrimaries(nt.workingColorSpace),ne=x.colorSpace===vi?null:nt.getPrimaries(x.colorSpace),de=x.colorSpace===vi||le===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let me=x.isCompressedTexture||x.image[0].isCompressedTexture,ae=x.image[0]&&x.image[0].isDataTexture,pe=[];for(let re=0;re<6;re++)!me&&!ae?pe[re]=_(x.image[re],!0,i.maxCubemapSize):pe[re]=ae?x.image[re].image:x.image[re],pe[re]=$e(x,pe[re]);let Re=pe[0],Ee=r.convert(x.format,x.colorSpace),ve=r.convert(x.type),We=v(x.internalFormat,Ee,ve,x.colorSpace),A=x.isVideoTexture!==!0,j=Y.__version===void 0||X===!0,ie=K.dataReady,xe=T(x,Re);ge(s.TEXTURE_CUBE_MAP,x);let oe;if(me){A&&j&&t.texStorage2D(s.TEXTURE_CUBE_MAP,xe,We,Re.width,Re.height);for(let re=0;re<6;re++){oe=pe[re].mipmaps;for(let be=0;be<oe.length;be++){let Be=oe[be];x.format!==fn?Ee!==null?A?ie&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,be,0,0,Be.width,Be.height,Ee,Be.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,be,We,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):A?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,be,0,0,Be.width,Be.height,Ee,ve,Be.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,be,We,Be.width,Be.height,0,Ee,ve,Be.data)}}}else{if(oe=x.mipmaps,A&&j){oe.length>0&&xe++;let re=Ke(pe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,xe,We,re.width,re.height)}for(let re=0;re<6;re++)if(ae){A?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,pe[re].width,pe[re].height,Ee,ve,pe[re].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,We,pe[re].width,pe[re].height,0,Ee,ve,pe[re].data);for(let be=0;be<oe.length;be++){let Xe=oe[be].image[re].image;A?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,be+1,0,0,Xe.width,Xe.height,Ee,ve,Xe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,be+1,We,Xe.width,Xe.height,0,Ee,ve,Xe.data)}}else{A?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ee,ve,pe[re]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,We,Ee,ve,pe[re]);for(let be=0;be<oe.length;be++){let Be=oe[be];A?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,be+1,0,0,Ee,ve,Be.image[re]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,be+1,We,Ee,ve,Be.image[re])}}}m(x)&&p(s.TEXTURE_CUBE_MAP),Y.__version=K.version,x.onUpdate&&x.onUpdate(x)}L.__version=x.version}function D(L,x,F,X,K,Y){let le=r.convert(F.format,F.colorSpace),ne=r.convert(F.type),de=v(F.internalFormat,le,ne,F.colorSpace),me=n.get(x),ae=n.get(F);if(ae.__renderTarget=x,!me.__hasExternalTextures){let pe=Math.max(1,x.width>>Y),Re=Math.max(1,x.height>>Y);K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?t.texImage3D(K,Y,de,pe,Re,x.depth,0,le,ne,null):t.texImage2D(K,Y,de,pe,Re,0,le,ne,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),ye(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,X,K,ae.__webglTexture,0,ke(x)):(K===s.TEXTURE_2D||K>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,X,K,ae.__webglTexture,Y),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Z(L,x,F){if(s.bindRenderbuffer(s.RENDERBUFFER,L),x.depthBuffer){let X=x.depthTexture,K=X&&X.isDepthTexture?X.type:null,Y=y(x.stencilBuffer,K),le=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=ke(x);ye(x)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ne,Y,x.width,x.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,Y,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,Y,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,L)}else{let X=x.textures;for(let K=0;K<X.length;K++){let Y=X[K],le=r.convert(Y.format,Y.colorSpace),ne=r.convert(Y.type),de=v(Y.internalFormat,le,ne,Y.colorSpace),me=ke(x);F&&ye(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,me,de,x.width,x.height):ye(x)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me,de,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,de,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function te(L,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(x.depthTexture);X.__renderTarget=x,(!X.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),z(x.depthTexture,0);let K=X.__webglTexture,Y=ke(x);if(x.depthTexture.format===Ds)ye(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0);else if(x.depthTexture.format===Qs)ye(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function ce(L){let x=n.get(L),F=L.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==L.depthTexture){let X=L.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),X){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,X.removeEventListener("dispose",K)};X.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=X}if(L.depthTexture&&!x.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let X=L.texture.mipmaps;X&&X.length>0?te(x.__webglFramebuffer[0],L):te(x.__webglFramebuffer,L)}else if(F){x.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[X]),x.__webglDepthbuffer[X]===void 0)x.__webglDepthbuffer[X]=s.createRenderbuffer(),Z(x.__webglDepthbuffer[X],L,!1);else{let K=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[X];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,Y)}}else{let X=L.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),Z(x.__webglDepthbuffer,L,!1);else{let K=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,Y)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function we(L,x,F){let X=n.get(L);x!==void 0&&D(X.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&ce(L)}function C(L){let x=L.texture,F=n.get(L),X=n.get(x);L.addEventListener("dispose",w);let K=L.textures,Y=L.isWebGLCubeRenderTarget===!0,le=K.length>1;if(le||(X.__webglTexture===void 0&&(X.__webglTexture=s.createTexture()),X.__version=x.version,o.memory.textures++),Y){F.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer[ne]=[];for(let de=0;de<x.mipmaps.length;de++)F.__webglFramebuffer[ne][de]=s.createFramebuffer()}else F.__webglFramebuffer[ne]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer=[];for(let ne=0;ne<x.mipmaps.length;ne++)F.__webglFramebuffer[ne]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(le)for(let ne=0,de=K.length;ne<de;ne++){let me=n.get(K[ne]);me.__webglTexture===void 0&&(me.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&ye(L)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ne=0;ne<K.length;ne++){let de=K[ne];F.__webglColorRenderbuffer[ne]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[ne]);let me=r.convert(de.format,de.colorSpace),ae=r.convert(de.type),pe=v(de.internalFormat,me,ae,de.colorSpace,L.isXRRenderTarget===!0),Re=ke(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Re,pe,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ne,s.RENDERBUFFER,F.__webglColorRenderbuffer[ne])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),Z(F.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture),ge(s.TEXTURE_CUBE_MAP,x);for(let ne=0;ne<6;ne++)if(x.mipmaps&&x.mipmaps.length>0)for(let de=0;de<x.mipmaps.length;de++)D(F.__webglFramebuffer[ne][de],L,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,de);else D(F.__webglFramebuffer[ne],L,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);m(x)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(le){for(let ne=0,de=K.length;ne<de;ne++){let me=K[ne],ae=n.get(me),pe=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(pe=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(pe,ae.__webglTexture),ge(pe,me),D(F.__webglFramebuffer,L,me,s.COLOR_ATTACHMENT0+ne,pe,0),m(me)&&p(pe)}t.unbindTexture()}else{let ne=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ne=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ne,X.__webglTexture),ge(ne,x),x.mipmaps&&x.mipmaps.length>0)for(let de=0;de<x.mipmaps.length;de++)D(F.__webglFramebuffer[de],L,x,s.COLOR_ATTACHMENT0,ne,de);else D(F.__webglFramebuffer,L,x,s.COLOR_ATTACHMENT0,ne,0);m(x)&&p(ne),t.unbindTexture()}L.depthBuffer&&ce(L)}function Me(L){let x=L.textures;for(let F=0,X=x.length;F<X;F++){let K=x[F];if(m(K)){let Y=S(L),le=n.get(K).__webglTexture;t.bindTexture(Y,le),p(Y),t.unbindTexture()}}}let Ie=[],_e=[];function fe(L){if(L.samples>0){if(ye(L)===!1){let x=L.textures,F=L.width,X=L.height,K=s.COLOR_BUFFER_BIT,Y=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=n.get(L),ne=x.length>1;if(ne)for(let me=0;me<x.length;me++)t.bindFramebuffer(s.FRAMEBUFFER,le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer);let de=L.texture.mipmaps;de&&de.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let me=0;me<x.length;me++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(K|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(K|=s.STENCIL_BUFFER_BIT)),ne){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,le.__webglColorRenderbuffer[me]);let ae=n.get(x[me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ae,0)}s.blitFramebuffer(0,0,F,X,0,0,F,X,K,s.NEAREST),l===!0&&(Ie.length=0,_e.length=0,Ie.push(s.COLOR_ATTACHMENT0+me),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ie.push(Y),_e.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,_e)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ie))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ne)for(let me=0;me<x.length;me++){t.bindFramebuffer(s.FRAMEBUFFER,le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,le.__webglColorRenderbuffer[me]);let ae=n.get(x[me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,ae,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let x=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function ke(L){return Math.min(i.maxSamples,L.samples)}function ye(L){let x=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Le(L){let x=o.render.frame;u.get(L)!==x&&(u.set(L,x),L.update())}function $e(L,x){let F=L.colorSpace,X=L.format,K=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||F!==kt&&F!==vi&&(nt.getTransfer(F)===ht?(X!==fn||K!==un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),x}function Ke(L){return typeof HTMLImageElement!="undefined"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame!="undefined"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.setTexture2D=z,this.setTexture2DArray=k,this.setTexture3D=J,this.setTextureCube=V,this.rebindTextures=we,this.setupRenderTarget=C,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=D,this.useMultisampledRTT=ye}function m_(s,e){function t(n,i=vi){let r,o=nt.getTransfer(i);if(n===un)return s.UNSIGNED_BYTE;if(n===ya)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ma)return s.UNSIGNED_SHORT_5_5_5_1;if(n===fc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===dc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===hc)return s.BYTE;if(n===uc)return s.SHORT;if(n===Js)return s.UNSIGNED_SHORT;if(n===xa)return s.INT;if(n===Kn)return s.UNSIGNED_INT;if(n===xn)return s.FLOAT;if(n===Ln)return s.HALF_FLOAT;if(n===pc)return s.ALPHA;if(n===mc)return s.RGB;if(n===fn)return s.RGBA;if(n===Ds)return s.DEPTH_COMPONENT;if(n===Qs)return s.DEPTH_STENCIL;if(n===ba)return s.RED;if(n===Sa)return s.RED_INTEGER;if(n===gc)return s.RG;if(n===wa)return s.RG_INTEGER;if(n===Ta)return s.RGBA_INTEGER;if(n===jr||n===Jr||n===$r||n===Qr)if(o===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ea||n===Aa||n===Ra||n===Ca)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ia||n===Pa||n===La)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ia||n===Pa)return o===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===La)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Da||n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ha||n===Ga||n===Wa||n===Xa||n===qa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Da)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ua)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Na)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ba)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===za)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ka)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Va)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ha)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ga)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ya||n===Za||n===Ka)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ya)return o===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Za)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ja||n===Ja||n===$a||n===Qa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ja)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ja)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var g_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v_=`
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

}`,Vc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new zr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new it({vertexShader:g_,fragmentShader:v_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new gt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hc=class extends kn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,_=typeof XRWebGLBinding!="undefined",m=new Vc,p={},S=t.getContextAttributes(),v=null,y=null,T=[],R=[],w=new Fe,I=null,b=new St;b.viewport=new Qe;let M=new St;M.viewport=new Qe;let P=[b,M],N=new oa,O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let W=T[B];return W===void 0&&(W=new ks,T[B]=W),W.getTargetRaySpace()},this.getControllerGrip=function(B){let W=T[B];return W===void 0&&(W=new ks,T[B]=W),W.getGripSpace()},this.getHand=function(B){let W=T[B];return W===void 0&&(W=new ks,T[B]=W),W.getHandSpace()};function z(B){let W=R.indexOf(B.inputSource);if(W===-1)return;let D=T[W];D!==void 0&&(D.update(B.inputSource,B.frame,c||o),D.dispatchEvent({type:B.type,data:B.inputSource}))}function k(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",J);for(let B=0;B<T.length;B++){let W=R[B];W!==null&&(R[B]=null,T[B].disconnect(W))}O=null,H=null,m.reset();for(let B in p)delete p[B];e.setRenderTarget(v),d=null,f=null,h=null,i=null,y=null,Ae.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",k),i.addEventListener("inputsourceschange",J),S.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let D=null,Z=null,te=null;S.depth&&(te=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,D=S.stencil?Qs:Ds,Z=S.stencil?$s:Kn);let ce={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(ce),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new tn(f.textureWidth,f.textureHeight,{format:fn,type:un,depthTexture:new $i(f.textureWidth,f.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,D),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let D={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,D),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new tn(d.framebufferWidth,d.framebufferHeight,{format:fn,type:un,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ae.setContext(i),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(B){for(let W=0;W<B.removed.length;W++){let D=B.removed[W],Z=R.indexOf(D);Z>=0&&(R[Z]=null,T[Z].disconnect(D))}for(let W=0;W<B.added.length;W++){let D=B.added[W],Z=R.indexOf(D);if(Z===-1){for(let ce=0;ce<T.length;ce++)if(ce>=R.length){R.push(D),Z=ce;break}else if(R[ce]===null){R[ce]=D,Z=ce;break}if(Z===-1)break}let te=T[Z];te&&te.connect(D)}}let V=new U,$=new U;function se(B,W,D){V.setFromMatrixPosition(W.matrixWorld),$.setFromMatrixPosition(D.matrixWorld);let Z=V.distanceTo($),te=W.projectionMatrix.elements,ce=D.projectionMatrix.elements,we=te[14]/(te[10]-1),C=te[14]/(te[10]+1),Me=(te[9]+1)/te[5],Ie=(te[9]-1)/te[5],_e=(te[8]-1)/te[0],fe=(ce[8]+1)/ce[0],ke=we*_e,ye=we*fe,Le=Z/(-_e+fe),$e=Le*-_e;if(W.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX($e),B.translateZ(Le),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),te[10]===-1)B.projectionMatrix.copy(W.projectionMatrix),B.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let Ke=we+Le,L=C+Le,x=ke-$e,F=ye+(Z-$e),X=Me*C/L*Ke,K=Ie*C/L*Ke;B.projectionMatrix.makePerspective(x,F,X,K,Ke,L),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function he(B,W){W===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(W.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;let W=B.near,D=B.far;m.texture!==null&&(m.depthNear>0&&(W=m.depthNear),m.depthFar>0&&(D=m.depthFar)),N.near=M.near=b.near=W,N.far=M.far=b.far=D,(O!==N.near||H!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,H=N.far),N.layers.mask=B.layers.mask|6,b.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;let Z=B.parent,te=N.cameras;he(N,Z);for(let ce=0;ce<te.length;ce++)he(te[ce],Z);te.length===2?se(N,b,M):N.projectionMatrix.copy(b.projectionMatrix),ge(B,N,Z)};function ge(B,W,D){D===null?B.matrix.copy(W.matrixWorld):(B.matrix.copy(D.matrixWorld),B.matrix.invert(),B.matrix.multiply(W.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(W.projectionMatrix),B.projectionMatrixInverse.copy(W.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=ji*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(B){l=B,f!==null&&(f.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(B){return p[B]};let Ce=null;function ze(B,W){if(u=W.getViewerPose(c||o),g=W,u!==null){let D=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Z=!1;D.length!==N.cameras.length&&(N.cameras.length=0,Z=!0);for(let C=0;C<D.length;C++){let Me=D[C],Ie=null;if(d!==null)Ie=d.getViewport(Me);else{let fe=h.getViewSubImage(f,Me);Ie=fe.viewport,C===0&&(e.setRenderTargetTextures(y,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(y))}let _e=P[C];_e===void 0&&(_e=new St,_e.layers.enable(C),_e.viewport=new Qe,P[C]=_e),_e.matrix.fromArray(Me.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(Me.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),C===0&&(N.matrix.copy(_e.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Z===!0&&N.cameras.push(_e)}let te=i.enabledFeatures;if(te&&te.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let C=h.getDepthInformation(D[0]);C&&C.isValid&&C.texture&&m.init(C,i.renderState)}if(te&&te.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let C=0;C<D.length;C++){let Me=D[C].camera;if(Me){let Ie=p[Me];Ie||(Ie=new zr,p[Me]=Ie);let _e=h.getCameraImage(Me);Ie.sourceTexture=_e}}}}for(let D=0;D<T.length;D++){let Z=R[D],te=T[D];Z!==null&&te!==void 0&&te.update(Z,W,c||o)}Ce&&Ce(B,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),g=null}let Ae=new Gf;Ae.setAnimationLoop(ze),this.setAnimationLoop=function(B){Ce=B},this.dispose=function(){}}},as=new Xt,__=new Ue;function x_(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,wc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,S,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Vt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Vt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=e.get(p),v=S.envMap,y=S.envMapRotation;v&&(m.envMap.value=v,as.copy(y),as.x*=-1,as.y*=-1,as.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),m.envMapRotation.value.setFromMatrix4(__.makeRotationFromEuler(as)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Vt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function y_(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,v){let y=v.program;n.uniformBlockBinding(S,y)}function c(S,v){let y=i[S.id];y===void 0&&(g(S),y=u(S),i[S.id]=y,S.addEventListener("dispose",m));let T=v.program;n.updateUBOMapping(S,T);let R=e.render.frame;r[S.id]!==R&&(f(S),r[S.id]=R)}function u(S){let v=h();S.__bindingPointIndex=v;let y=s.createBuffer(),T=S.__size,R=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,T,R),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,y),y}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let v=i[S.id],y=S.uniforms,T=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let R=0,w=y.length;R<w;R++){let I=Array.isArray(y[R])?y[R]:[y[R]];for(let b=0,M=I.length;b<M;b++){let P=I[b];if(d(P,R,b,T)===!0){let N=P.__offset,O=Array.isArray(P.value)?P.value:[P.value],H=0;for(let z=0;z<O.length;z++){let k=O[z],J=_(k);typeof k=="number"||typeof k=="boolean"?(P.__data[0]=k,s.bufferSubData(s.UNIFORM_BUFFER,N+H,P.__data)):k.isMatrix3?(P.__data[0]=k.elements[0],P.__data[1]=k.elements[1],P.__data[2]=k.elements[2],P.__data[3]=0,P.__data[4]=k.elements[3],P.__data[5]=k.elements[4],P.__data[6]=k.elements[5],P.__data[7]=0,P.__data[8]=k.elements[6],P.__data[9]=k.elements[7],P.__data[10]=k.elements[8],P.__data[11]=0):(k.toArray(P.__data,H),H+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(S,v,y,T){let R=S.value,w=v+"_"+y;if(T[w]===void 0)return typeof R=="number"||typeof R=="boolean"?T[w]=R:T[w]=R.clone(),!0;{let I=T[w];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return T[w]=R,!0}else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function g(S){let v=S.uniforms,y=0,T=16;for(let w=0,I=v.length;w<I;w++){let b=Array.isArray(v[w])?v[w]:[v[w]];for(let M=0,P=b.length;M<P;M++){let N=b[M],O=Array.isArray(N.value)?N.value:[N.value];for(let H=0,z=O.length;H<z;H++){let k=O[H],J=_(k),V=y%T,$=V%J.boundary,se=V+$;y+=$,se!==0&&T-se<J.storage&&(y+=T-se),N.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=J.storage}}}let R=y%T;return R>0&&(y+=T-R),S.__size=y,S.__cache={},this}function _(S){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function m(S){let v=S.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(let S in i)s.deleteBuffer(i[S]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var sr=class{constructor(e={}){let{canvas:t=mf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,S=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=Mt;let R=0,w=0,I=null,b=-1,M=null,P=new Qe,N=new Qe,O=null,H=new Ne(0),z=0,k=t.width,J=t.height,V=1,$=null,se=null,he=new Qe(0,0,k,J),ge=new Qe(0,0,k,J),Ce=!1,ze=new Ws,Ae=!1,B=!1,W=new Ue,D=new U,Z=new Qe,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function we(){return I===null?V:1}let C=n;function Me(E,G){return t.getContext(E,G)}try{let E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",oe,!1),C===null){let G="webgl2";if(C=Me(G,E),C===null)throw Me(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ie,_e,fe,ke,ye,Le,$e,Ke,L,x,F,X,K,Y,le,ne,de,me,ae,pe,Re,Ee,ve,We;function A(){Ie=new B0(C),Ie.init(),Ee=new m_(C,Ie),_e=new P0(C,Ie,e,Ee),fe=new d_(C,Ie),_e.reversedDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),ke=new V0(C),ye=new e_,Le=new p_(C,Ie,fe,ye,_e,Ee,ke),$e=new D0(y),Ke=new O0(y),L=new Yp(C),ve=new C0(C,L),x=new z0(C,L,ke,ve),F=new G0(C,x,L,ke),ae=new H0(C,_e,Le),ne=new L0(ye),X=new Qv(y,$e,Ke,Ie,_e,ve,ne),K=new x_(y,ye),Y=new n_,le=new l_(Ie),me=new R0(y,$e,Ke,fe,F,d,l),de=new u_(y,F,_e),We=new y_(C,ke,_e,fe),pe=new I0(C,Ie,ke),Re=new k0(C,Ie,ke),ke.programs=X.programs,y.capabilities=_e,y.extensions=Ie,y.properties=ye,y.renderLists=Y,y.shadowMap=de,y.state=fe,y.info=ke}A();let j=new Hc(y,C);this.xr=j,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let E=Ie.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ie.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(k,J,!1))},this.getSize=function(E){return E.set(k,J)},this.setSize=function(E,G,Q=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=E,J=G,t.width=Math.floor(E*V),t.height=Math.floor(G*V),Q===!0&&(t.style.width=E+"px",t.style.height=G+"px"),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(k*V,J*V).floor()},this.setDrawingBufferSize=function(E,G,Q){k=E,J=G,V=Q,t.width=Math.floor(E*Q),t.height=Math.floor(G*Q),this.setViewport(0,0,E,G)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(he)},this.setViewport=function(E,G,Q,ee){E.isVector4?he.set(E.x,E.y,E.z,E.w):he.set(E,G,Q,ee),fe.viewport(P.copy(he).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(ge)},this.setScissor=function(E,G,Q,ee){E.isVector4?ge.set(E.x,E.y,E.z,E.w):ge.set(E,G,Q,ee),fe.scissor(N.copy(ge).multiplyScalar(V).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(E){fe.setScissorTest(Ce=E)},this.setOpaqueSort=function(E){$=E},this.setTransparentSort=function(E){se=E},this.getClearColor=function(E){return E.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,Q=!0){let ee=0;if(E){let q=!1;if(I!==null){let ue=I.texture.format;q=ue===Ta||ue===wa||ue===Sa}if(q){let ue=I.texture.type,Te=ue===un||ue===Kn||ue===Js||ue===$s||ue===ya||ue===Ma,De=me.getClearColor(),Pe=me.getClearAlpha(),He=De.r,Ge=De.g,Oe=De.b;Te?(g[0]=He,g[1]=Ge,g[2]=Oe,g[3]=Pe,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=He,_[1]=Ge,_[2]=Oe,_[3]=Pe,C.clearBufferiv(C.COLOR,0,_))}else ee|=C.COLOR_BUFFER_BIT}G&&(ee|=C.DEPTH_BUFFER_BIT),Q&&(ee|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),me.dispose(),Y.dispose(),le.dispose(),ye.dispose(),$e.dispose(),Ke.dispose(),F.dispose(),ve.dispose(),We.dispose(),X.dispose(),j.dispose(),j.removeEventListener("sessionstart",On),j.removeEventListener("sessionend",Bh),ki.stop()};function ie(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let E=ke.autoReset,G=de.enabled,Q=de.autoUpdate,ee=de.needsUpdate,q=de.type;A(),ke.autoReset=E,de.enabled=G,de.autoUpdate=Q,de.needsUpdate=ee,de.type=q}function oe(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function re(E){let G=E.target;G.removeEventListener("dispose",re),be(G)}function be(E){Be(E),ye.remove(E)}function Be(E){let G=ye.get(E).programs;G!==void 0&&(G.forEach(function(Q){X.releaseProgram(Q)}),E.isShaderMaterial&&X.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,Q,ee,q,ue){G===null&&(G=te);let Te=q.isMesh&&q.matrixWorld.determinant()<0,De=Vd(E,G,Q,ee,q);fe.setMaterial(ee,Te);let Pe=Q.index,He=1;if(ee.wireframe===!0){if(Pe=x.getWireframeAttribute(Q),Pe===void 0)return;He=2}let Ge=Q.drawRange,Oe=Q.attributes.position,tt=Ge.start*He,ut=(Ge.start+Ge.count)*He;ue!==null&&(tt=Math.max(tt,ue.start*He),ut=Math.min(ut,(ue.start+ue.count)*He)),Pe!==null?(tt=Math.max(tt,0),ut=Math.min(ut,Pe.count)):Oe!=null&&(tt=Math.max(tt,0),ut=Math.min(ut,Oe.count));let bt=ut-tt;if(bt<0||bt===1/0)return;ve.setup(q,ee,De,Q,Pe);let mt,dt=pe;if(Pe!==null&&(mt=L.get(Pe),dt=Re,dt.setIndex(mt)),q.isMesh)ee.wireframe===!0?(fe.setLineWidth(ee.wireframeLinewidth*we()),dt.setMode(C.LINES)):dt.setMode(C.TRIANGLES);else if(q.isLine){let Ve=ee.linewidth;Ve===void 0&&(Ve=1),fe.setLineWidth(Ve*we()),q.isLineSegments?dt.setMode(C.LINES):q.isLineLoop?dt.setMode(C.LINE_LOOP):dt.setMode(C.LINE_STRIP)}else q.isPoints?dt.setMode(C.POINTS):q.isSprite&&dt.setMode(C.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Ns("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Ie.get("WEBGL_multi_draw"))dt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Ve=q._multiDrawStarts,xt=q._multiDrawCounts,st=q._multiDrawCount,on=Pe?L.get(Pe).bytesPerElement:1,gs=ye.get(ee).currentProgram.getUniforms();for(let an=0;an<st;an++)gs.setValue(C,"_gl_DrawID",an),dt.render(Ve[an]/on,xt[an])}else if(q.isInstancedMesh)dt.renderInstances(tt,bt,q.count);else if(Q.isInstancedBufferGeometry){let Ve=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,xt=Math.min(Q.instanceCount,Ve);dt.renderInstances(tt,bt,xt)}else dt.render(tt,bt)};function Xe(E,G,Q){E.transparent===!0&&E.side===at&&E.forceSinglePass===!1?(E.side=Vt,E.needsUpdate=!0,go(E,G,Q),E.side=Cn,E.needsUpdate=!0,go(E,G,Q),E.side=at):go(E,G,Q)}this.compile=function(E,G,Q=null){Q===null&&(Q=E),p=le.get(Q),p.init(G),v.push(p),Q.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),E!==Q&&E.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let ee=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ue=q.material;if(ue)if(Array.isArray(ue))for(let Te=0;Te<ue.length;Te++){let De=ue[Te];Xe(De,Q,q),ee.add(De)}else Xe(ue,Q,q),ee.add(ue)}),p=v.pop(),ee},this.compileAsync=function(E,G,Q=null){let ee=this.compile(E,G,Q);return new Promise(q=>{function ue(){if(ee.forEach(function(Te){ye.get(Te).currentProgram.isReady()&&ee.delete(Te)}),ee.size===0){q(E);return}setTimeout(ue,10)}Ie.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let ot=null;function Qn(E){ot&&ot(E)}function On(){ki.stop()}function Bh(){ki.start()}let ki=new Gf;ki.setAnimationLoop(Qn),typeof self!="undefined"&&ki.setContext(self),this.setAnimationLoop=function(E){ot=E,j.setAnimationLoop(E),E===null?ki.stop():ki.start()},j.addEventListener("sessionstart",On),j.addEventListener("sessionend",Bh),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(G),G=j.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,G,I),p=le.get(E,v.length),p.init(G),v.push(p),W.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),ze.setFromProjectionMatrix(W,An,G.reversedDepth),B=this.localClippingEnabled,Ae=ne.init(this.clippingPlanes,B),m=Y.get(E,S.length),m.init(),S.push(m),j.enabled===!0&&j.isPresenting===!0){let ue=y.xr.getDepthSensingMesh();ue!==null&&pl(ue,G,-1/0,y.sortObjects)}pl(E,G,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort($,se),ce=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,ce&&me.addToRenderList(m,E),this.info.render.frame++,Ae===!0&&ne.beginShadows();let Q=p.state.shadowsArray;de.render(Q,E,G),Ae===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=m.opaque,q=m.transmissive;if(p.setupLights(),G.isArrayCamera){let ue=G.cameras;if(q.length>0)for(let Te=0,De=ue.length;Te<De;Te++){let Pe=ue[Te];kh(ee,q,E,Pe)}ce&&me.render(E);for(let Te=0,De=ue.length;Te<De;Te++){let Pe=ue[Te];zh(m,E,Pe,Pe.viewport)}}else q.length>0&&kh(ee,q,E,G),ce&&me.render(E),zh(m,E,G);I!==null&&w===0&&(Le.updateMultisampleRenderTarget(I),Le.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(y,E,G),ve.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],Ae===!0&&ne.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function pl(E,G,Q,ee){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ze.intersectsSprite(E)){ee&&Z.setFromMatrixPosition(E.matrixWorld).applyMatrix4(W);let Te=F.update(E),De=E.material;De.visible&&m.push(E,Te,De,Q,Z.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ze.intersectsObject(E))){let Te=F.update(E),De=E.material;if(ee&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Z.copy(E.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Z.copy(Te.boundingSphere.center)),Z.applyMatrix4(E.matrixWorld).applyMatrix4(W)),Array.isArray(De)){let Pe=Te.groups;for(let He=0,Ge=Pe.length;He<Ge;He++){let Oe=Pe[He],tt=De[Oe.materialIndex];tt&&tt.visible&&m.push(E,Te,tt,Q,Z.z,Oe)}}else De.visible&&m.push(E,Te,De,Q,Z.z,null)}}let ue=E.children;for(let Te=0,De=ue.length;Te<De;Te++)pl(ue[Te],G,Q,ee)}function zh(E,G,Q,ee){let q=E.opaque,ue=E.transmissive,Te=E.transparent;p.setupLightsView(Q),Ae===!0&&ne.setGlobalState(y.clippingPlanes,Q),ee&&fe.viewport(P.copy(ee)),q.length>0&&mo(q,G,Q),ue.length>0&&mo(ue,G,Q),Te.length>0&&mo(Te,G,Q),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function kh(E,G,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ee.id]===void 0&&(p.state.transmissionRenderTarget[ee.id]=new tn(1,1,{generateMipmaps:!0,type:Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float")?Ln:un,minFilter:Pn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let ue=p.state.transmissionRenderTarget[ee.id],Te=ee.viewport||P;ue.setSize(Te.z*y.transmissionResolutionScale,Te.w*y.transmissionResolutionScale);let De=y.getRenderTarget(),Pe=y.getActiveCubeFace(),He=y.getActiveMipmapLevel();y.setRenderTarget(ue),y.getClearColor(H),z=y.getClearAlpha(),z<1&&y.setClearColor(16777215,.5),y.clear(),ce&&me.render(Q);let Ge=y.toneMapping;y.toneMapping=gi;let Oe=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),p.setupLightsView(ee),Ae===!0&&ne.setGlobalState(y.clippingPlanes,ee),mo(E,Q,ee),Le.updateMultisampleRenderTarget(ue),Le.updateRenderTargetMipmap(ue),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let ut=0,bt=G.length;ut<bt;ut++){let mt=G[ut],dt=mt.object,Ve=mt.geometry,xt=mt.material,st=mt.group;if(xt.side===at&&dt.layers.test(ee.layers)){let on=xt.side;xt.side=Vt,xt.needsUpdate=!0,Vh(dt,Q,ee,Ve,xt,st),xt.side=on,xt.needsUpdate=!0,tt=!0}}tt===!0&&(Le.updateMultisampleRenderTarget(ue),Le.updateRenderTargetMipmap(ue))}y.setRenderTarget(De,Pe,He),y.setClearColor(H,z),Oe!==void 0&&(ee.viewport=Oe),y.toneMapping=Ge}function mo(E,G,Q){let ee=G.isScene===!0?G.overrideMaterial:null;for(let q=0,ue=E.length;q<ue;q++){let Te=E[q],De=Te.object,Pe=Te.geometry,He=Te.group,Ge=Te.material;Ge.allowOverride===!0&&ee!==null&&(Ge=ee),De.layers.test(Q.layers)&&Vh(De,G,Q,Pe,Ge,He)}}function Vh(E,G,Q,ee,q,ue){E.onBeforeRender(y,G,Q,ee,q,ue),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(y,G,Q,ee,E,ue),q.transparent===!0&&q.side===at&&q.forceSinglePass===!1?(q.side=Vt,q.needsUpdate=!0,y.renderBufferDirect(Q,G,ee,q,E,ue),q.side=Cn,q.needsUpdate=!0,y.renderBufferDirect(Q,G,ee,q,E,ue),q.side=at):y.renderBufferDirect(Q,G,ee,q,E,ue),E.onAfterRender(y,G,Q,ee,q,ue)}function go(E,G,Q){G.isScene!==!0&&(G=te);let ee=ye.get(E),q=p.state.lights,ue=p.state.shadowsArray,Te=q.state.version,De=X.getParameters(E,q.state,ue,G,Q),Pe=X.getProgramCacheKey(De),He=ee.programs;ee.environment=E.isMeshStandardMaterial?G.environment:null,ee.fog=G.fog,ee.envMap=(E.isMeshStandardMaterial?Ke:$e).get(E.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,He===void 0&&(E.addEventListener("dispose",re),He=new Map,ee.programs=He);let Ge=He.get(Pe);if(Ge!==void 0){if(ee.currentProgram===Ge&&ee.lightsStateVersion===Te)return Gh(E,De),Ge}else De.uniforms=X.getUniforms(E),E.onBeforeCompile(De,y),Ge=X.acquireProgram(De,Pe),He.set(Pe,Ge),ee.uniforms=De.uniforms;let Oe=ee.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Oe.clippingPlanes=ne.uniform),Gh(E,De),ee.needsLights=Gd(E),ee.lightsStateVersion=Te,ee.needsLights&&(Oe.ambientLightColor.value=q.state.ambient,Oe.lightProbe.value=q.state.probe,Oe.directionalLights.value=q.state.directional,Oe.directionalLightShadows.value=q.state.directionalShadow,Oe.spotLights.value=q.state.spot,Oe.spotLightShadows.value=q.state.spotShadow,Oe.rectAreaLights.value=q.state.rectArea,Oe.ltc_1.value=q.state.rectAreaLTC1,Oe.ltc_2.value=q.state.rectAreaLTC2,Oe.pointLights.value=q.state.point,Oe.pointLightShadows.value=q.state.pointShadow,Oe.hemisphereLights.value=q.state.hemi,Oe.directionalShadowMap.value=q.state.directionalShadowMap,Oe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Oe.spotShadowMap.value=q.state.spotShadowMap,Oe.spotLightMatrix.value=q.state.spotLightMatrix,Oe.spotLightMap.value=q.state.spotLightMap,Oe.pointShadowMap.value=q.state.pointShadowMap,Oe.pointShadowMatrix.value=q.state.pointShadowMatrix),ee.currentProgram=Ge,ee.uniformsList=null,Ge}function Hh(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=ir.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function Gh(E,G){let Q=ye.get(E);Q.outputColorSpace=G.outputColorSpace,Q.batching=G.batching,Q.batchingColor=G.batchingColor,Q.instancing=G.instancing,Q.instancingColor=G.instancingColor,Q.instancingMorph=G.instancingMorph,Q.skinning=G.skinning,Q.morphTargets=G.morphTargets,Q.morphNormals=G.morphNormals,Q.morphColors=G.morphColors,Q.morphTargetsCount=G.morphTargetsCount,Q.numClippingPlanes=G.numClippingPlanes,Q.numIntersection=G.numClipIntersection,Q.vertexAlphas=G.vertexAlphas,Q.vertexTangents=G.vertexTangents,Q.toneMapping=G.toneMapping}function Vd(E,G,Q,ee,q){G.isScene!==!0&&(G=te),Le.resetTextureUnits();let ue=G.fog,Te=ee.isMeshStandardMaterial?G.environment:null,De=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:kt,Pe=(ee.isMeshStandardMaterial?Ke:$e).get(ee.envMap||Te),He=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Ge=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Oe=!!Q.morphAttributes.position,tt=!!Q.morphAttributes.normal,ut=!!Q.morphAttributes.color,bt=gi;ee.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(bt=y.toneMapping);let mt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,dt=mt!==void 0?mt.length:0,Ve=ye.get(ee),xt=p.state.lights;if(Ae===!0&&(B===!0||E!==M)){let jt=E===M&&ee.id===b;ne.setState(ee,E,jt)}let st=!1;ee.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==xt.state.version||Ve.outputColorSpace!==De||q.isBatchedMesh&&Ve.batching===!1||!q.isBatchedMesh&&Ve.batching===!0||q.isBatchedMesh&&Ve.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ve.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ve.instancing===!1||!q.isInstancedMesh&&Ve.instancing===!0||q.isSkinnedMesh&&Ve.skinning===!1||!q.isSkinnedMesh&&Ve.skinning===!0||q.isInstancedMesh&&Ve.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ve.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ve.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ve.instancingMorph===!1&&q.morphTexture!==null||Ve.envMap!==Pe||ee.fog===!0&&Ve.fog!==ue||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ne.numPlanes||Ve.numIntersection!==ne.numIntersection)||Ve.vertexAlphas!==He||Ve.vertexTangents!==Ge||Ve.morphTargets!==Oe||Ve.morphNormals!==tt||Ve.morphColors!==ut||Ve.toneMapping!==bt||Ve.morphTargetsCount!==dt)&&(st=!0):(st=!0,Ve.__version=ee.version);let on=Ve.currentProgram;st===!0&&(on=go(ee,G,q));let gs=!1,an=!1,pr=!1,yt=on.getUniforms(),mn=Ve.uniforms;if(fe.useProgram(on.program)&&(gs=!0,an=!0,pr=!0),ee.id!==b&&(b=ee.id,an=!0),gs||M!==E){fe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),yt.setValue(C,"projectionMatrix",E.projectionMatrix),yt.setValue(C,"viewMatrix",E.matrixWorldInverse);let Qt=yt.map.cameraPosition;Qt!==void 0&&Qt.setValue(C,D.setFromMatrixPosition(E.matrixWorld)),_e.logarithmicDepthBuffer&&yt.setValue(C,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&yt.setValue(C,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,an=!0,pr=!0)}if(q.isSkinnedMesh){yt.setOptional(C,q,"bindMatrix"),yt.setOptional(C,q,"bindMatrixInverse");let jt=q.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),yt.setValue(C,"boneTexture",jt.boneTexture,Le))}q.isBatchedMesh&&(yt.setOptional(C,q,"batchingTexture"),yt.setValue(C,"batchingTexture",q._matricesTexture,Le),yt.setOptional(C,q,"batchingIdTexture"),yt.setValue(C,"batchingIdTexture",q._indirectTexture,Le),yt.setOptional(C,q,"batchingColorTexture"),q._colorsTexture!==null&&yt.setValue(C,"batchingColorTexture",q._colorsTexture,Le));let gn=Q.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&ae.update(q,Q,on),(an||Ve.receiveShadow!==q.receiveShadow)&&(Ve.receiveShadow=q.receiveShadow,yt.setValue(C,"receiveShadow",q.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(mn.envMap.value=Pe,mn.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&G.environment!==null&&(mn.envMapIntensity.value=G.environmentIntensity),an&&(yt.setValue(C,"toneMappingExposure",y.toneMappingExposure),Ve.needsLights&&Hd(mn,pr),ue&&ee.fog===!0&&K.refreshFogUniforms(mn,ue),K.refreshMaterialUniforms(mn,ee,V,J,p.state.transmissionRenderTarget[E.id]),ir.upload(C,Hh(Ve),mn,Le)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(ir.upload(C,Hh(Ve),mn,Le),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&yt.setValue(C,"center",q.center),yt.setValue(C,"modelViewMatrix",q.modelViewMatrix),yt.setValue(C,"normalMatrix",q.normalMatrix),yt.setValue(C,"modelMatrix",q.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let jt=ee.uniformsGroups;for(let Qt=0,ml=jt.length;Qt<ml;Qt++){let Vi=jt[Qt];We.update(Vi,on),We.bind(Vi,on)}}return on}function Hd(E,G){E.ambientLightColor.needsUpdate=G,E.lightProbe.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function Gd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,G,Q){let ee=ye.get(E);ee.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),ye.get(E.texture).__webglTexture=G,ye.get(E.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Q,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){let Q=ye.get(E);Q.__webglFramebuffer=G,Q.__useDefaultFramebuffer=G===void 0};let Wd=C.createFramebuffer();this.setRenderTarget=function(E,G=0,Q=0){I=E,R=G,w=Q;let ee=!0,q=null,ue=!1,Te=!1;if(E){let Pe=ye.get(E);if(Pe.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(C.FRAMEBUFFER,null),ee=!1;else if(Pe.__webglFramebuffer===void 0)Le.setupRenderTarget(E);else if(Pe.__hasExternalTextures)Le.rebindTextures(E,ye.get(E.texture).__webglTexture,ye.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Oe=E.depthTexture;if(Pe.__boundDepthTexture!==Oe){if(Oe!==null&&ye.has(Oe)&&(E.width!==Oe.image.width||E.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(E)}}let He=E.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Te=!0);let Ge=ye.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ge[G])?q=Ge[G][Q]:q=Ge[G],ue=!0):E.samples>0&&Le.useMultisampledRTT(E)===!1?q=ye.get(E).__webglMultisampledFramebuffer:Array.isArray(Ge)?q=Ge[Q]:q=Ge,P.copy(E.viewport),N.copy(E.scissor),O=E.scissorTest}else P.copy(he).multiplyScalar(V).floor(),N.copy(ge).multiplyScalar(V).floor(),O=Ce;if(Q!==0&&(q=Wd),fe.bindFramebuffer(C.FRAMEBUFFER,q)&&ee&&fe.drawBuffers(E,q),fe.viewport(P),fe.scissor(N),fe.setScissorTest(O),ue){let Pe=ye.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+G,Pe.__webglTexture,Q)}else if(Te){let Pe=G;for(let He=0;He<E.textures.length;He++){let Ge=ye.get(E.textures[He]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+He,Ge.__webglTexture,Q,Pe)}}else if(E!==null&&Q!==0){let Pe=ye.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Pe.__webglTexture,Q)}b=-1},this.readRenderTargetPixels=function(E,G,Q,ee,q,ue,Te,De=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=ye.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Te!==void 0&&(Pe=Pe[Te]),Pe){fe.bindFramebuffer(C.FRAMEBUFFER,Pe);try{let He=E.textures[De],Ge=He.format,Oe=He.type;if(!_e.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_e.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-ee&&Q>=0&&Q<=E.height-q&&(E.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+De),C.readPixels(G,Q,ee,q,Ee.convert(Ge),Ee.convert(Oe),ue))}finally{let He=I!==null?ye.get(I).__webglFramebuffer:null;fe.bindFramebuffer(C.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(E,G,Q,ee,q,ue,Te,De=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=ye.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Te!==void 0&&(Pe=Pe[Te]),Pe)if(G>=0&&G<=E.width-ee&&Q>=0&&Q<=E.height-q){fe.bindFramebuffer(C.FRAMEBUFFER,Pe);let He=E.textures[De],Ge=He.format,Oe=He.type;if(!_e.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_e.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,tt),C.bufferData(C.PIXEL_PACK_BUFFER,ue.byteLength,C.STREAM_READ),E.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+De),C.readPixels(G,Q,ee,q,Ee.convert(Ge),Ee.convert(Oe),0);let ut=I!==null?ye.get(I).__webglFramebuffer:null;fe.bindFramebuffer(C.FRAMEBUFFER,ut);let bt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await gf(C,bt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,tt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ue),C.deleteBuffer(tt),C.deleteSync(bt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,G=null,Q=0){let ee=Math.pow(2,-Q),q=Math.floor(E.image.width*ee),ue=Math.floor(E.image.height*ee),Te=G!==null?G.x:0,De=G!==null?G.y:0;Le.setTexture2D(E,0),C.copyTexSubImage2D(C.TEXTURE_2D,Q,0,0,Te,De,q,ue),fe.unbindTexture()};let Xd=C.createFramebuffer(),qd=C.createFramebuffer();this.copyTextureToTexture=function(E,G,Q=null,ee=null,q=0,ue=null){ue===null&&(q!==0?(Ns("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=q,q=0):ue=0);let Te,De,Pe,He,Ge,Oe,tt,ut,bt,mt=E.isCompressedTexture?E.mipmaps[ue]:E.image;if(Q!==null)Te=Q.max.x-Q.min.x,De=Q.max.y-Q.min.y,Pe=Q.isBox3?Q.max.z-Q.min.z:1,He=Q.min.x,Ge=Q.min.y,Oe=Q.isBox3?Q.min.z:0;else{let gn=Math.pow(2,-q);Te=Math.floor(mt.width*gn),De=Math.floor(mt.height*gn),E.isDataArrayTexture?Pe=mt.depth:E.isData3DTexture?Pe=Math.floor(mt.depth*gn):Pe=1,He=0,Ge=0,Oe=0}ee!==null?(tt=ee.x,ut=ee.y,bt=ee.z):(tt=0,ut=0,bt=0);let dt=Ee.convert(G.format),Ve=Ee.convert(G.type),xt;G.isData3DTexture?(Le.setTexture3D(G,0),xt=C.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Le.setTexture2DArray(G,0),xt=C.TEXTURE_2D_ARRAY):(Le.setTexture2D(G,0),xt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,G.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,G.unpackAlignment);let st=C.getParameter(C.UNPACK_ROW_LENGTH),on=C.getParameter(C.UNPACK_IMAGE_HEIGHT),gs=C.getParameter(C.UNPACK_SKIP_PIXELS),an=C.getParameter(C.UNPACK_SKIP_ROWS),pr=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,mt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,mt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,He),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ge),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Oe);let yt=E.isDataArrayTexture||E.isData3DTexture,mn=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){let gn=ye.get(E),jt=ye.get(G),Qt=ye.get(gn.__renderTarget),ml=ye.get(jt.__renderTarget);fe.bindFramebuffer(C.READ_FRAMEBUFFER,Qt.__webglFramebuffer),fe.bindFramebuffer(C.DRAW_FRAMEBUFFER,ml.__webglFramebuffer);for(let Vi=0;Vi<Pe;Vi++)yt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ye.get(E).__webglTexture,q,Oe+Vi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ye.get(G).__webglTexture,ue,bt+Vi)),C.blitFramebuffer(He,Ge,Te,De,tt,ut,Te,De,C.DEPTH_BUFFER_BIT,C.NEAREST);fe.bindFramebuffer(C.READ_FRAMEBUFFER,null),fe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||ye.has(E)){let gn=ye.get(E),jt=ye.get(G);fe.bindFramebuffer(C.READ_FRAMEBUFFER,Xd),fe.bindFramebuffer(C.DRAW_FRAMEBUFFER,qd);for(let Qt=0;Qt<Pe;Qt++)yt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,gn.__webglTexture,q,Oe+Qt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,gn.__webglTexture,q),mn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,jt.__webglTexture,ue,bt+Qt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,jt.__webglTexture,ue),q!==0?C.blitFramebuffer(He,Ge,Te,De,tt,ut,Te,De,C.COLOR_BUFFER_BIT,C.NEAREST):mn?C.copyTexSubImage3D(xt,ue,tt,ut,bt+Qt,He,Ge,Te,De):C.copyTexSubImage2D(xt,ue,tt,ut,He,Ge,Te,De);fe.bindFramebuffer(C.READ_FRAMEBUFFER,null),fe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else mn?E.isDataTexture||E.isData3DTexture?C.texSubImage3D(xt,ue,tt,ut,bt,Te,De,Pe,dt,Ve,mt.data):G.isCompressedArrayTexture?C.compressedTexSubImage3D(xt,ue,tt,ut,bt,Te,De,Pe,dt,mt.data):C.texSubImage3D(xt,ue,tt,ut,bt,Te,De,Pe,dt,Ve,mt):E.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ue,tt,ut,Te,De,dt,Ve,mt.data):E.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ue,tt,ut,mt.width,mt.height,dt,mt.data):C.texSubImage2D(C.TEXTURE_2D,ue,tt,ut,Te,De,dt,Ve,mt);C.pixelStorei(C.UNPACK_ROW_LENGTH,st),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,on),C.pixelStorei(C.UNPACK_SKIP_PIXELS,gs),C.pixelStorei(C.UNPACK_SKIP_ROWS,an),C.pixelStorei(C.UNPACK_SKIP_IMAGES,pr),ue===0&&G.generateMipmaps&&C.generateMipmap(xt),fe.unbindTexture()},this.initRenderTarget=function(E){ye.get(E).__webglFramebuffer===void 0&&Le.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Le.setTextureCube(E,0):E.isData3DTexture?Le.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Le.setTexture2DArray(E,0):Le.setTexture2D(E,0),fe.unbindTexture()},this.resetState=function(){R=0,w=0,I=null,fe.reset(),ve.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var no=new U;function yn(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;no.copy(e),no[n]=0,no.normalize();let c=.5*o/(o+a),u=1-no.angleTo(s)/l;return Math.sign(no[t])===1?u*c:a/(o+a)+c+c*(1-u)}var ol=class s extends Hn{constructor(e=1,t=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new U,c=new U,u=new U(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,_=new U,m=.5/o;for(let p=0,S=0;p<h.length;p+=3,S+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),d[S+0]=yn(_,c,"z","y",r,n),d[S+1]=1-yn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),d[S+0]=1-yn(_,c,"z","y",r,n),d[S+1]=1-yn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),d[S+0]=1-yn(_,c,"x","z",r,e),d[S+1]=yn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),d[S+0]=1-yn(_,c,"x","z",r,e),d[S+1]=1-yn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),d[S+0]=1-yn(_,c,"x","y",r,e),d[S+1]=1-yn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),d[S+0]=yn(_,c,"x","y",r,e),d[S+1]=1-yn(_,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};var or=.44;function Rt(s,e,t){return[Math.sin(s)*e,t,2+Math.cos(s)*e*1.14]}function io(s){return 40.9+.69*s}var Fi=s=>4.42-1.48+.426*s;function Zf(){let s=Math.floor(4.02*io(2)/.55),e=(Math.ceil((or+.041+2.01)*s/4.02-.5)+.5)*4.02/s-2.01;return Rt(e,io(2)+.33,Fi(2)+1.225)}function M_(s){let e=s.getObjectByName("S07_Seat");if(e!=null&&e.geometry.index){let{index:n,attributes:{position:i}}=e.geometry,r=new U,o=new U,a=[];e.updateWorldMatrix(!0,!1);for(let l=0;l<n.count;l+=3){r.set(0,0,0);for(let h=0;h<3;h++)r.add(o.fromBufferAttribute(i,n.getX(l+h)));r.multiplyScalar(1/3).applyMatrix4(e.matrixWorld);let c=Math.atan2(r.x,(r.z-2)/1.14),u=Math.hypot(r.x,(r.z-2)/1.14);u>40.9&&u<46.42&&Math.abs(c-or)<.146||a.push(n.getX(l),n.getX(l+1),n.getX(l+2))}e.geometry.setIndex(a)}let t=s.getObjectByName("S07_Balcony");t&&(t.material.fragmentShader=`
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
      }`,t.material.needsUpdate=!0)}function b_(s,e){let t=[],n=[],i=[],r=new U(0,1,0),o=new U,a=new U,l=new Ue,c=new Ue;function u(h,f,d,g,_,m){let p=c.makeRotationX(_).setPosition(f,d,g);h.push([l.clone().multiply(p),new Ne(m)])}for(let h=0;h<8;h++){let f=io(h),d=Fi(h),g=Math.floor(4.02*f/.55);for(let _=0;_<g;_++){let m=(_+.5)*4.02/g-2.01;if(!(Math.abs(m-or)>.146||Math.abs(m-or)<(h<4?.041:.016))){o.set(Math.cos(m),0,-Math.sin(m)*1.14).normalize(),a.crossVectors(o,r),l.makeBasis(o,r,a).setPosition(...Rt(m,f+.33,d)),u(t,0,.636,.178,.131,4595762),u(n,0,.41,-.044,-.074,4461863);for(let p of[-1,1]){u(i,p*.218,.57,-.03,.028,4400693);let S=Rt(m+p*.0044,f+.4,d),v=Rt(m+p*.0044,f+.475,d+.633);e(...S,...v,.024,3682105,!1,!0)}}}}for(let[h,f,d,g,_]of[[t,.441,.476,.088,.041],[n,.411,.091,.373,.038],[i,.038,.041,.315,.016]]){let m=new Li(new ol(f,d,g,1,_),new _n({roughness:.63,metalness:.062}),h.length);h.forEach(([p,S],v)=>{m.setMatrixAt(v,p),m.setColorAt(v,S)}),s.add(m)}}function Kf(s){M_(s);let e=[],t=[],n=[];function i(r,o,a,l,c,u,h,f,d=!1,g=!1){let _=new U(r,o,a),m=new U(l,c,u),p=m.clone().sub(_),S=new Ue().compose(_.lerp(m,.5),new vt().setFromUnitVectors(new U(0,1,0),p.clone().normalize()),new U(h,p.length(),h));(g?n:d?t:e).push([S,new Ne(f)])}b_(s,i);for(let r=-8;r<=7;r++){let o=or+r*.026,a=o+.026,l=Fi(0)+1.236,c=40.28;i(...Rt(o,c,l),...Rt(a,c,l),.047,8611188,!1,!0),i(...Rt(o,c,l+.017),...Rt(a,c,l+.017),.009,11302014,!1,!0),i(...Rt(o,c,l-.37),...Rt(a,c,l-.37),.024,3681081,!1,!0),i(...Rt(o,c,l),...Rt(o,c,Fi(0)-.2),.031,3942969,!1,!0),i(...Rt(o,c,Fi(0)-.15),...Rt(a,c,Fi(0)-.15),.13,2627875)}for(let r of[-1,1]){let o=or+r*.023;for(let a=0;a<7;a++){let l=io(a),c=io(a+1),u=Fi(a);i(...Rt(o,l,u),...Rt(o,l,u+.91),.04,4206659,!1,!0),i(...Rt(o,l,u+.91),...Rt(o,c,Fi(a+1)+.91),.041,5981774,!1,!0),i(...Rt(o,l,u+.124),...Rt(o,l,u+.187),.046,7951445,!0)}}for(let r=-5;r<=5;r++){let o=r*3.8,a=Math.abs(r)<1?15:Math.abs(r)<3?12:10;if(i(o,-2.1,-14.65,o,a,-14.65,.19,3354686),r<5)for(let l=-2;l<a-2.8;l+=3)i(o,l,-14.62,o+3.8,l,-14.62,.11,4341834),i(o,l,-14.65,o+3.8,l+3,-14.65,.09,2565169),i(o,l+3,-14.65,o+3.8,l,-14.65,.09,2565169);i(o,-1.52,-14.88,o+.34,-1.52,-14.88,.045,9601677,!0)}for(let r=0;r<120;r++){let o=r*Math.PI/60,a=(r+1)*Math.PI/60,l=(c,u)=>[54*Math.sin(c),u,2+61*Math.cos(c)];i(...l(o,-4),...l(o,14),.26,1447458);for(let c of[2.4,10.9,14.7])i(...l(o,c),...l(a,c),.23,2170410);r%3===1&&i(...l(o,10.74),...l(o+.009,10.74),.063,5853284,!0)}for(let r of[e,t,n]){let o=new Li(r===n?new kr(.5,.5,1,12):new Hn,r===n?new _n({roughness:.39,metalness:.34}):new It,r.length);r.forEach(([a,l],c)=>{o.setMatrixAt(c,a),o.setColorAt(c,l)}),s.add(o)}}var{atan2:al,sin:so,cos:Oi,hypot:jf,log:S_,exp:w_,PI:T_}=Math,{lerp:Xc,smoothstep:E_,degToRad:A_,radToDeg:R_}=Ze,Wc=s=>new U(...s),dn=(s,e,t,n)=>({eye:s,look:e,wide:t,tall:n}),Jn={audience:dn([0,1.53,21.25],[0,2.69,0],39.75,49.8),rest:dn([-3.24,1.74,1.61],[-.24,1.03,.095],42.5,66.5),back:dn([-1.86,1.63,-.92],[.43,1.42,4.44],50,73),stand:dn(Zf(),[.12,1.6,-4.46],34.5,56.4),front:dn([0,2.05,30.9],[0,3.12,-.47],40.5,78),keys:dn([-2.22,1.59,.44],[-.72,.89,.21],33,56),garden:dn([2.38,1.37,2.18],[.65,.78,.66],38,59),rose:dn([1.26,6.5,-1.11],[5.98,7.67,-11.21],32.3,57.8)};function cr(s,e=1.65){let t=[-5.42,1.49,10.15],n=al(5.98-t[0],t[2]+11.21),i=A_(Xc(3.82,12.93,.5-.5*Oi(T_*s))),r=[so(n)*Oi(i),so(i),-Oi(n)*Oi(i)],o=t.map((a,l)=>a+11.46*r[l]);return dn(t,o,30.5,42.8)}Jn.piano=cr(0);Jn.roses=cr(1);var lr=[-.2,0,.12];function ar(s,e){let[t,n,i]=e.eye,r=Wc(e.look).sub(Wc(e.eye));return[s,S_(jf(t-lr[0],i-lr[2])),al(t-lr[0],i-lr[2]),n,al(r.x,-r.z),al(r.y,jf(r.x,r.z)),r.length(),e.wide,e.tall]}var hs=[ar(0,Jn.audience),ar(2.25,dn([-3.36,1.91,9.56],[-.15,1.31,.05],40,55)),ar(4.78,Jn.rest),ar(6.27,dn([-2.79,1.73,.71],[-.31,1.02,.27],44.4,68.2)),ar(7.63,dn([-2.41,1.68,-.24],[-.28,1.14,1.46],47.4,71)),ar(9.65,Jn.back)];function Jf(s,e){if(s===0||s===hs.length-1)return 0;let[t,n,i]=hs.slice(s-1,s+2),r=(n[e]-t[e])/(n[0]-t[0]),o=(i[e]-n[e])/(i[0]-n[0]);return r*o<=0?0:2*r*o/(r+o)}var qc=hs.at(-1)[0];function $f(s){let e=Ze.clamp(s,0,1)*qc,t=0;for(;t<hs.length-2&&hs[t+1][0]<e;)t++;let n=hs[t],i=hs[t+1],r=i[0]-n[0],o=(e-n[0])/r,[,a,l,c,u,h,f,d,g]=n.map((S,v)=>Xc(S,i[v],o*o*(3-2*o))+r*o*(1-o)*((1-o)*Jf(t,v)-o*Jf(t+1,v))),_=w_(a),m=[lr[0]+_*so(l),c,lr[2]+_*Oi(l)],p=Wc(m).addScaledVector(new U(so(u)*Oi(h),so(h),-Oi(u)*Oi(h)),f);return dn(m,p.toArray(),d,g)}function Qf(s,e){let t=1-E_(e,.48,1.62),n=Xc(s.wide,s.tall,t);return s===Jn.rose&&(n=Math.max(n,2*R_(Math.atan(.24/e)))),Math.min(91,n)}function C_(){let s=document.createElement("canvas");s.width=512,s.height=256;let e=s.getContext("2d");e.fillStyle="#fff",e.font='400 176px Georgia, "Times New Roman", serif',e.textAlign="left";let t=["S","U"],n=13,i=t.map(c=>e.measureText(c).width),o=(512-(i.reduce((c,u)=>c+u,0)+n))/2,a=e.measureText("S"),l=128+(a.actualBoundingBoxAscent-a.actualBoundingBoxDescent)/2;return t.forEach((c,u)=>{e.fillText(c,o,l),o+=i[u]+n}),new Br(s)}function ed(s,e,t,n){let i=s.getObjectByName("AudienceLights"),{centre:r,lamp:o}=i.geometry.attributes,a=i.material.uniforms.time,l=new gt(2,2),c=C_(),u=new U,h=new U,f=new Ue,d=[],g=[];for(let v=0;v<r.count;v++)o.getY(v)>.102&&d.push(v);function _(v,y){let T=o.getX(v)+a.value*(.72+o.getZ(v)*.62);return y.set(r.getX(v)+.046*Math.sin(T),r.getY(v)+.052*Math.sin(T*1.31),r.getZ(v)+.012*Math.cos(T)).applyMatrix4(i.matrixWorld)}function m(v,y,T=!1){e.updateMatrixWorld(),f.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);let R=null,w=T?1/0:Math.max(14,Math.min(23,innerHeight*.032))**2;for(let I of d){_(I,u);let b=h.copy(u).applyMatrix4(f);if(Math.abs(b.z)>1||Math.abs(b.x)>1||Math.abs(b.y)>1)continue;let M=(1+b.x)*innerWidth/2,P=(1-b.y)*innerHeight/2,N=(M-v)**2+(P-y)**2;N>=w||T&&(o.getW(I)<.62||M<38||P<70||P>innerHeight-70)||u.distanceToSquared(e.position)<12||(w=N,R={type:"light",i:I,x:M,y:P})}return R}function p(){let v=new it({uniforms:{glyph:{value:c},age:{value:0},quiet:{value:t}},transparent:!0,depthWrite:!1,vertexShader:`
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
        }`}),y=new Je(l,v);return y.name="LitAudienceCard",y.renderOrder=4,s.add(y),g.push(y),y}function S(v,y){let{i:T,x:R}=v,w=[67,69,71,74,76][Math.min(4,Math.floor(R/innerWidth*5))];n(w);let I=g.find(P=>P.visible&&P.userData.card===T)||g.find(P=>!P.visible);I||(I=g.length<4?p():g[0]);let b=y.findIndex(P=>P.mesh===I);b>=0&&y.splice(b,1),I.userData.card=T,g.push(g.splice(g.indexOf(I),1)[0]);let M=_(T,new U);y.push({tag:"light",mesh:I,len:t?6.6:2.96,run(P){if(I.visible=P<1,!I.visible)return;I.material.uniforms.age.value=P;let N=Ze.smoothstep,O=t?1:N(P,0,.2)*(1-N(P,.79,1)),H=I.position.copy(M).lerp(e.position,.73*O),z=-h.copy(H).applyMatrix4(e.matrixWorldInverse).z;if(z<=0){I.scale.setScalar(0);return}let k=2*z/(e.projectionMatrix.elements[5]*innerHeight),J=Ze.clamp(Math.min(innerHeight*.114,innerWidth*.208),58,126),V=Ze.lerp(.115,J*k*.5,O);I.quaternion.copy(e.quaternion);let $=h.copy(H).project(e),se=Math.min(.8,1.07*J/innerWidth),he=Ze.clamp($.x,-1+se,1-se)-$.x;I.translateX(he*innerWidth*.5*k*O),I.scale.set(1.47*V,1.76*V,1)}})}return{pick:m,press:S}}var{sin:Mn,cos:us,exp:fs,min:ro,max:Yc,PI:oo}=Math,{lerp:ll,clamp:xi,smoothstep:Dn}=Ze,Kt=30,cl=(s,e,t)=>new U(s,e,t);function td(s,e,t,n,i,r){let{scene:o,r:a,camera:l}=s,c=a.domElement,u=new Ot;u.name="Silk",u.visible=!1,u.renderOrder=15,o.add(u),l.layers.enable(2);let h=4607,f=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296,d=cl(),g=cl(),_=cl(),m=new Ue,p=new Ue,S=null,v=null,y="",T=0,R=0,w=null;function I(D){let Z=new gt(1,1,Kt,2);Z.attributes.position.setUsage(yc);let te=new it({transparent:!0,depthWrite:!1,depthTest:!1,side:at,forceSinglePass:!0,uniforms:{fade:{value:0},grip:{value:0},phase:{value:D}},vertexShader:`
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
        }`}),ce=new Je(Z,te);return ce.name="Silk"+D,ce.frustumCulled=!1,ce.layers.set(2),ce.renderOrder=15+D,u.add(ce),{mesh:ce,i:D,spine:Array.from({length:Kt+1},()=>cl()),samples:Array.from({length:Kt+1},()=>new Fe)}}let b=[I(0),I(1),I(2)],M=e.children.find(D=>{var Z,te;return((Z=D.geometry)==null?void 0:Z.attributes.motion)&&((te=D.material.uniforms)==null?void 0:te.time)}),P=M==null?void 0:M.geometry.attributes.start,N=M==null?void 0:M.geometry.attributes.motion,O=P==null?void 0:P.array.slice(),H=[I(3),I(4)],z=b.concat(H),k=()=>M.material.uniforms.time.value;function J(D){if(!M||!M.visible||!M.layers.test(l.layers)||l.position.length()>14||y==="keys"||y==="garden"||y==="rose"&&Math.abs(D.clientX/innerWidth-.5)<.33&&D.clientY<innerHeight*.69)return null;let Z=k(),te=innerHeight/(2*Math.tan(l.fov*oo/360)),ce=new Ue().multiplyMatrices(l.matrixWorldInverse,M.matrixWorld),we=1/0,C=-1,Me;for(let _e=0;_e<P.count;_e++){let fe=P.getY(_e)-Z*N.getX(_e)/8.4,ke=8.4*(fe-Math.floor(fe));if(ke<.16||ke>8.15)continue;let ye=N.getY(_e)+Z*(1.45+P.getW(_e)*1.54),Le=P.getZ(_e),$e=Mn(.66*Z+.42*ke+.52*Le),Ke=P.getX(_e)+.39*$e+.22*Mn(ye),L=ke+.12*us(ye*1.34),x=(1-Dn(ke,2.1,3.8))*(1-Dn(Math.abs(Ke),1.79,2.52)),F=Math.sign(Le),X=Le+.28*Mn(.6*ye)+.17*$e;X+=F*x*Yc(0,1.48+.12*Mn(ye)-F*X),d.set(Ke,L,X).applyMatrix4(ce);let K=-d.z;if(K<.56||K>7.8)continue;let Y=innerWidth/2+d.x*te/K-D.clientX,le=innerHeight/2-d.y*te/K-D.clientY;if(Math.abs(Y)>50||Math.abs(le)>50)continue;let ne=.075-.185*Dn(Yc(Math.abs(Ke)-5,Math.abs(X)-3),0,.26)+.75*(1-Dn(Math.hypot((Ke-.25)*.74,X),1.64,2.33)),de=Dn(ke,0,.32)*Dn(L,ne,ne+.37)*(1-Dn(ke,7.3,8.4)),me=N.getZ(_e)*de*Dn(K,.46,1.8)*te/K;if(me<ro(8,innerHeight*.011))continue;let ae=Math.hypot(Y,le);ae>me*.39+(D.pointerType==="mouse"?5:11)||ae>=we||(we=ae,C=_e,Me=me)}if(C<0)return null;let Ie=H.find(_e=>!_e.live)||H.reduce((_e,fe)=>_e.glide>fe.glide?_e:fe);return V(Ie,!0),Ie.live=Ie.mesh.visible=!0,Ie.size=xi(Me/xi(ro(innerWidth,innerHeight)*.101,38,90),.38,1.22),P.setY(C,Z*N.getX(C)/8.4%1),P.needsUpdate=!0,{s:Ie,j:Kt/2}}function V(D,Z=!1){let te=D.i,ce=te===1?-1:1;D.x=innerWidth*(.5+ce*(.19+f()*.19)),y==="back"&&Z&&te===0&&(D.x=innerWidth*(.68+.07*f())),D.y=innerHeight*(Z?[.265,.493,.039,.32,.32][te]:-.075),D.size=[1,.79,.66,.6,.6][te]*(.91+.18*f()),D.speed=.056+f()*.032,D.bias=ce*(.22+f()*.38),D.phase=f()*2*oo,D.vx=D.vy=D.tugX=D.tugY=D.pull=0,D.depth=.65+.48*f(),D.pin=.5,D.age=0,D.glide=-1,D.alpha=0,D.live=te<3,D.mesh.visible=D.live}let $=()=>y!=="stand"&&y!=="front";function se(D){B(),w=S=null,c.removeAttribute("data-silk"),T=R=0,y=D;for(let Z of H)Z.mesh.visible=!1,Z.live=!1;if(!D&&O&&(P.array.set(O),P.needsUpdate=!0),u.visible=t()&&$(),u.visible)for(let Z of b)V(Z,!0)}function he(D,Z,te){let ce=innerWidth,we=innerHeight,C=(v==null?void 0:v.s)===D,Me=D.pull,Ie=C?1:w===D?.28:0,_e=te?1-fs(-Z*(C?8:3.6)):1;D.pull=ll(Me,Ie,_e);let fe=D.phase,ke=D.pull,ye=xi(ro(ce,we)*.101,38,90),Le=ye*(D.size+ke*1.43),$e=ye*(.139*D.size+ke*.12),Ke=xi(.72*Mn(fe*.58)+D.bias,-1,1)*(1-.66*ke),L=D.depth*(1-.24*ke),x=2*L*Math.tan(l.fov*oo/360)/we,F=Math.round(D.pin*Kt),X=D.mesh.geometry.attributes.position,{spine:K}=D;K[0].set(0,0,0);for(let ne=1;ne<=Kt;ne++){let de=(ne-.5)/Kt,me=de-D.pin,ae=ke*Math.atan(7*me)*.89,pe=Ke+.56*Mn(5.54*de+fe)+.32*us(7.3*de-fe*.67)+ae,Re=.39*us(5*de+fe*.87);g.set(us(pe)*us(Re),Mn(pe)*us(Re),Mn(Re)),g.x-=D.tugX*me*2.1,g.y-=D.tugY*me*2.1,K[ne].copy(K[ne-1]).addScaledVector(g.normalize(),Le/Kt)}let Y=K[F];for(let ne=0;ne<=Kt;ne++){let de=ne/Kt;g.subVectors(K[ro(Kt,ne+1)],K[Yc(0,ne-1)]).normalize();let me=1.16*Mn(de*4.46-fe*.78)+.58*us(fe*1.31+.72*de);_.set(-g.y,g.x,0).normalize().applyAxisAngle(g,me);let ae=$e*(.52+.046*Mn(fe+6*de)-.076*(2*de-1)**4);for(let pe=-1;pe<=1;pe++){d.subVectors(K[ne],Y).addScaledVector(_,pe*ae),d.z-=pe*pe*ae*.11;let Re=(D.x-ce/2+d.x)*x,Ee=(we/2-D.y-d.y)*x,ve=d.z*x-L;X.setXYZ((pe+1)*(Kt+1)+ne,Re,Ee,ve),pe===0&&D.samples[ne].set(ce/2-Re*L/ve/x,we/2+Ee*L/ve/x)}}X.needsUpdate=!0,D.mesh.geometry.computeVertexNormals();let le=D.mesh.material.uniforms;le.fade.value=D.alpha,le.grip.value=ke,le.phase.value=fe}function ge(D,Z,te,ce){let we=innerHeight,C=innerWidth,Me=(v==null?void 0:v.s)===D;if(te&&(D.age+=Z,D.phase+=Z*(Me?1.04:1.69+D.speed*5)),Me)D.x=v.x,D.y=v.y,D.vx=v.vx,D.vy=v.vy,performance.now()-v.time>65&&(v.vx*=fs(-Z*16),v.vy*=fs(-Z*16));else{if(ce){let ke=2*Math.tan(R*oo/360)/we;d.set((D.x-C/2)*ke,(we/2-D.y)*ke,-1).transformDirection(p);let ye=we/(-2*d.z*Math.tan(l.fov*oo/360));D.x=C/2+d.x*ye,D.y=we/2-d.y*ye,(d.z>=0||D.x<-.13*C||D.x>1.13*C||D.y<-.18*we||D.y>we)&&V(D,!0)}if(te){let ke=ro(we,C*1.25)*(.059*Mn(D.phase*.63)-.011);D.x+=Z*(D.vx+ke),D.y+=Z*(D.vy+we*(D.speed+.037*Mn(D.phase*1.12))),D.vx*=fs(-Z*3.05),D.vy*=fs(-Z*3.62),D.glide>=0&&(D.glide+=Z),(D.glide>2.68||D.y>1.02*we||D.x<-.14*C||D.x>C*1.14)&&V(D)}}let Ie=te?1-fs(-Z*7.6):1;D.tugX=ll(D.tugX,xi(D.vx/we,-1,1),Ie),D.tugY=ll(D.tugY,xi(D.vy/we,-1,1),Ie);let _e=1-Dn(D.y/we,.72,.932),fe=D.glide<0?1:1-Dn(D.glide,.96,2.62);D.alpha=Me?1:(te?Dn(D.age,0,.82):1)*_e*fe,he(D,Z,te)}function Ce(D,Z){if(!t()||!$())return u.visible=!1,!1;u.visible||se(y);let te=T?xi((D-T)*.001,0,.12):0;T=D,l.updateMatrixWorld(),u.position.copy(l.position),u.quaternion.copy(l.quaternion);let ce=R&&(!m.equals(l.matrixWorld)||R!==l.fov);ce&&p.multiplyMatrices(l.matrixWorldInverse,m);for(let we of z)we.live&&ge(we,te,Z,ce);return m.copy(l.matrixWorld),R=l.fov,!!v&&Z}function ze(D=!0){if(!u.visible||v)return null;let Z=te=>te&&te.alpha>.45&&te.glide<0&&te.x>44&&te.x<innerWidth-44&&te.y>64&&te.y<Math.min(innerHeight*.66,innerHeight-(innerHeight<=560?105:155));if(!Z(S)&&(S=null,D)){let te=ce=>Z(ce)&&ce.y<innerHeight*.47&&ce.x>innerWidth*.19&&ce.x<innerWidth*.81;S=b.find(te)||b.find(Z)}return(S==null?void 0:S.samples[Kt/2])||null}function Ae(D){let Z=D.pointerType==="mouse"?12:21,te=y==="back"&&ze(!1);if(te&&Math.hypot(D.clientX-te.x,D.clientY-te.y)<30)return{s:S,j:Kt/2};let ce=Z*Z,we=null;for(let C of z)if(!(!C.live||C.alpha<.41))for(let Me=0;Me<=Kt;Me++){let Ie=C.samples[Me],_e=(Ie.x-D.clientX)**2+(Ie.y-D.clientY)**2;_e<ce&&(ce=_e,we={s:C,j:Me})}return we}function B(){if(v){let{id:D,s:Z,vx:te,vy:ce}=v;clearTimeout(v.ring),v=null,Z.glide=0,Z.vx=te*.67,Z.vy=ce*.67,c.hasPointerCapture(D)&&c.releasePointerCapture(D),c.removeAttribute("data-held"),n()}}function W(D){D.stopImmediatePropagation(),D.cancelable&&D.preventDefault()}c.addEventListener("pointerdown",D=>{if(!t()||!$()||D.button!==0)return;if(v){W(D);return}if(!D.isPrimary)return;let Z=Ae(D)||J(D);if(!Z)return;W(D),c.setPointerCapture(D.pointerId);let{s:te,j:ce}=Z;te.pin=ce/Kt,te.glide=-1,te.age=1,v={s:te,id:D.pointerId,x:D.clientX,y:D.clientY,time:D.timeStamp,vx:0,vy:0,start:D.timeStamp,fromX:D.clientX,fromY:D.clientY,moved:!1},c.setAttribute("data-held",""),c.removeAttribute("data-hit"),w=null,v.ring=setTimeout(()=>{v&&i()},145),n()},!0),c.addEventListener("pointermove",D=>{var ce;if(!t()||!$())return;if(!v){if(D.pointerType==="mouse"&&!D.buttons){let we=((ce=Ae(D))==null?void 0:ce.s)||null;w!==we&&(w=we,c.toggleAttribute("data-silk",!!w),n())}return}if(W(D),v.id!==D.pointerId)return;let Z=xi((D.timeStamp-v.time)*.001,.008,.15),te=innerHeight*1.72;for(let[we,C]of[["x",D.clientX],["y",D.clientY]]){let Me=xi((C-v[we])/Z,-te,te);v["v"+we]=ll(v["v"+we],Me,1-fs(-Z*28)),v[we]=C}Math.hypot(v.fromX-v.x,v.fromY-v.y)>7&&(v.moved=!0),v.time=D.timeStamp,n()},!0);for(let D of["pointerup","pointercancel","lostpointercapture"])c.addEventListener(D,Z=>{Z.pointerId===(v==null?void 0:v.id)&&(W(Z),Z.timeStamp-v.time>120&&(v.vx=v.vy=0),v.s.x=v.x,v.s.y=v.y,D==="pointerup"&&Z.timeStamp-v.start<145&&(v.moved||!r(Z.clientX,Z.clientY))&&i(),B())},!0);return c.addEventListener("wheel",D=>{v&&W(D)},{passive:!1,capture:!0}),c.addEventListener("pointerleave",()=>{w=null,c.removeAttribute("data-silk")}),window.addEventListener("blur",B),document.addEventListener("visibilitychange",()=>{document.hidden&&B()}),{reset:se,tick:Ce,cancel:B,guide:ze}}var ds=Ze.clamp,Un=(...s)=>new U(...s);function I_(s){let e=[],t=new gt(1,1,24,22),n=t.attributes.position;for(let r=0;r<n.count;r++){let o=n.getX(r)*2,a=n.getY(r)+.5,l=.51*Math.pow(Math.sin(a*Math.PI),.44)*(.73+.47*a);n.setXYZ(r,o*l,a-.44+.1*o*o*a-.046*Math.cos(o*6)*a*a,-.21*(1-o*o)*Math.sin(a*Math.PI)+.13*a*a*o+.046*Math.sin(a*5+o))}n.needsUpdate=!0,t.computeVertexNormals(),t.computeBoundingSphere();let i=new it({side:at,vertexShader:`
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
     }`});for(let r=0;r<4;r++){let o=new Je(t,i);o.visible=!1,s.add(o),e.push(o)}return(r,o,a)=>{let l=r.point.clone(),c=o.position.clone().sub(l).normalize(),u=Un(1,0,0).applyQuaternion(o.quaternion),h=r.face.normal.clone().transformDirection(r.object.matrixWorld),f=r.object.userData.screen.n===2&&r.uv.y>.548,d=ds(r.distance/12,.78,1.62)*(f?.42:1);for(let[g,_]of e.entries()){let m=[-1,1,1,-1][g],p=g*1.82,S=[.05,.16,.27,.34][g];a.push({tag:"bloom",len:3.62,run(v){let y=ds((v-S)/(.87-S*.56),0,1);if(_.visible=y>0&&y<1,!_.visible)return;let T=Math.sin(Math.PI*y),R=(.74+.31*g)*T-2.91*y*y-.57*y,w=m*((.92+.365*g)*(1-Math.exp(-5*y))+.55*y)+.31*T*Math.sin(y*7+p),I=(.74+.11*g)*y*y+.18*y;_.position.copy(l).addScaledVector(h,.05+.38*T),_.position.addScaledVector(c,Math.min(7,r.distance*.55)*I),_.position.addScaledVector(u,w*d),_.position.y+=R*d,_.rotation.set(.39+p+y*5.1,.74*Math.sin(7*y+p),m*y*4+p);let b=Ze.smoothstep(y,0,.17)*(1-Ze.smoothstep(y,.65,1));_.scale.setScalar(d*b*(.236+.081*Math.cos(1.5*g)))}})}}}function nd(s,e,t,n,i,r,o,a,l,c,u){let h=l?null:I_(e),{camera:f,controls:d,r:g}=s,_=g.domElement,m=ed(e,f,l,o),p=!1,S=!1,v=0,y=0,T=td(s,e,n,i,()=>{p=!0,B(),u()},Ke);function R(x=860){clearTimeout(v),S=!1,!(O!=="back"||p||I.size)&&(v=setTimeout(()=>{O!=="back"||p||I.size||(S=!0,se=!0,ge=!1,i())},x))}let w=new Yr,I=new Map,b=[],M=[],P=[],N=[],O="",H=null,z=0,k=0,J=0,V=0,$=null,se=!0,he=0,ge=!1,Ce=e.getObjectByName("S02_Ivorykeys")||e.children.find(x=>{var F;return((F=x.material)==null?void 0:F.name)==="Ivory keys"}),ze={value:Un()},Ae={value:0};e.traverse(x=>{var X;if(!x.isMesh)return;let F=x.material.name;if(((X=x.userData.screen)==null?void 0:X.n)>0&&P.push(x),/^S02/.test(x.name)&&["Ivory keys","Ebony"].includes(F)&&b.push(x),/^S04/.test(x.name)&&/^(Silk|Leaf)/.test(F)){M.push(x);let K=x.material,Y=K.onBeforeCompile;K.onBeforeCompile=(le,ne)=>{Y(le,ne),Object.assign(le.uniforms,{gardenAt:ze,gardenWind:Ae}),le.vertexShader=`uniform vec3 gardenAt; uniform float gardenWind;
`+le.vertexShader.replace("#include <project_vertex>",`
         float proximity=length(position-gardenAt);
         transformed.x+=gardenWind*exp(-proximity*proximity*4.)*.069*smoothstep(.14,.55,position.y);
         #include <project_vertex>`)}}});function B(){clearTimeout(he),ge=!0,t.hidden=!0,$=null}function W(x){for(let F=N.length-1;F>=0;F--)N[F].tag===x&&(N[F].run(1),N.splice(F,1))}let D=[];if(!l){let x=new Qi(.028,12,7,0,2*Math.PI,0,1.12),F=new _n({color:11667746,emissive:4849668,side:at,roughness:.44});for(let X=0;X<2;X++){let K=new Je(x,F);K.visible=!1,K.scale.set(1.15,.57,.87),e.add(K),D.push(K)}}let Z=()=>["stand","back","rose"].includes(O);function te(x){B(),T.reset(x),O=x,ge=!1,se=!0,I.clear(),H=null,x||(p=!1),y=0,R(),W("bloom"),W("garden"),W("light"),_.removeAttribute("data-hit"),d.enablePan=!1,f.userData.here=Z(),d.enabled=n()&&!Z();let F=f.getWorldDirection(Un());z=Math.atan2(F.x,F.z),k=Math.asin(F.y),J=f.fov}function ce(x,F,X=1){z+=x*f.fov*.022/innerHeight,k=ds(k+F*f.fov*.018/innerHeight,-1.42,1.37),f.fov=ds(f.fov*X,J*.52,Math.min(100,J*1.3)),f.updateProjectionMatrix();let K=Un(Math.sin(z)*Math.cos(k),Math.sin(k),Math.cos(z)*Math.cos(k));d.target.copy(f.position).addScaledVector(K,5),f.lookAt(d.target),se=!0,i()}function we(x,F,X){return w.setFromCamera({x:x/innerWidth*2-1,y:1-F/innerHeight*2},f),w.intersectObjects(X,!1)[0]}function C(x,F,X){let K=we(F,X,x==="rose"?P:x==="keys"?b:M);if(!K)return null;let Y=K.object.worldToLocal(K.point.clone());if(x==="keys"&&(K.distance>5||Y.x<-1.19||Y.x>-.89||Y.y<.76||Math.abs(Y.z)>.645))return null;if(x==="rose"){let le=K.uv,ne=K.object.userData.screen.n;if(ne===1&&(le.y<.135||le.y>.86||le.x<.166||le.x>.78)||ne===2&&(le.y<.058||le.y>.94||le.x<.2||le.x>.85||le.y<.55&&le.x<.29))return null}return x==="garden"&&K.distance>10?null:{type:x,h:K,local:Y}}function Me(x){let{type:F,h:X,local:K}=x;if(B(),F==="light"){m.press(x,N),i();return}if(F==="keys"){let Y=X.object.material.name==="Ebony",le=Math.round(K.z/.0247+25.5-(Y?.5:0)),ne=21+Math.floor(le/7)*12+[0,2,3,5,7,8,10][le%7]+(Y?1:0);o(ne);let de=X.object.geometry.attributes.position,me=(le-25.5+(Y?.5:0))*.0247,ae=[];for(let Re=0;Re<de.count;Re++)Math.abs(de.getZ(Re)-me)<(Y?.007:.0122)&&de.getX(Re)<-.886&&de.getY(Re)>.758&&ae.push(Re);let pe=0;W("note"+ne),N.push({tag:"note"+ne,len:.5,run(Re){let Ee=.01*Math.min(1,Re*6)*(1-Ze.smoothstep(Re,.4,1));for(let ve of ae)de.setY(ve,de.getY(ve)-Ee+pe);de.needsUpdate=!0,pe=Ee}})}else if(F==="rose"){W("bloom");let Y=Math.sign(X.point.x)*X.object.userData.screen.n;a.value.set(X.uv.x,X.uv.y,0,Y),h==null||h(X,f,N),c(),N.push({tag:"bloom",len:2.86,run(le){a.value.z=le}})}else{W("garden"),ze.value.copy(K);for(let[Y,le]of D.entries()){let ne=X.point.clone();N.push({tag:"garden",len:2.3+Y*.32,run(de){let me=ds(de*1.16-Y*.16,0,1);le.visible=me>0&&me<1,le.position.copy(ne),le.position.x+=(Y?-1:1)*(.32*me+.044*Math.sin(me*8)),le.position.z+=.14*me,le.position.y+=.39*me-.25*me*me,le.rotation.set(me*7,Y*2+me*5,me*2);let ae=Math.min(1,me*12,(1-me)*5);le.scale.set(1.15*ae,.57*ae,.87*ae)}})}N.push({tag:"garden",len:2.25,run(Y){Ae.value=Math.sin(12*Y)*(1-Y)**2*1.95}})}i()}function Ie(x,F,X){if(F<34||F>innerWidth-34||X<58||X>innerHeight-(x==="light"?66:innerHeight<=560?90:140)){t.hidden=!0;return}t.style.left=F+"px",t.style.top=X+"px",!(!t.hidden&&t.dataset.kind===x)&&(t.dataset.kind=x,t.firstElementChild.textContent=x==="silk"?"\u6293\u4E2A\u98D8\u5E26":"",t.setAttribute("aria-label",{light:"\u8F7B\u89E6\u7EA2\u8272\u706F\u724C",rose:"\u73AB\u7470",keys:"\u5F39\u594F\u94A2\u7434",garden:"\u8F7B\u89E6\u82B1\u4E1B",silk:"\u6293\u4E2A\u98D8\u5E26"}[x]),t.tabIndex=x==="silk"?-1:0,t.hidden=!1,clearTimeout(he),he=setTimeout(B,x==="silk"?5900:5650))}function _e(){if(!n()||ge)return;if(O==="stand"){$=m.pick(innerWidth*.265,innerHeight*(innerWidth<innerHeight?.67:.74),!0),$?Ie("light",$.x,$.y):t.hidden=!0;return}if(O==="back"){if(!S||I.size)return;let X=T.guide(!p);X?(Ie("silk",X.x,X.y),!t.hidden&&!p&&(p=!0,y=performance.now())):p&&B();return}let x=O==="keys"||O==="garden"?O:"rose",F=x==="keys"?[Ce.localToWorld(Un(-1.076,.792,.025))]:x==="garden"?[Un(.89,1.06,.82),Un(.88,.89,.82),Un(1.29,.83,.7),Un(.43,.72,1.16)]:[Un(6.16,8.52,-11.18),Un(-6.16,8.52,-11.18)];f.updateMatrixWorld(),$=null;for(let X of F){let K=X.project(f);if(Math.abs(K.x)>.95||Math.abs(K.y)>.84||Math.abs(K.z)>1)continue;let Y=innerWidth*(K.x+1)/2,le=innerHeight*(1-K.y)/2;if($=C(x,Y,le),$&&(Ie(x,Y,le),!t.hidden))return}$=null,t.hidden=!0}function fe(x,F){var Y;let X=T.tick(x,F);if(!n())return t.hidden=!0,se=!0,!1;(se||O==="back")&&(se=!1,_e());let K=performance.now();for(let le=N.length-1;le>=0;le--){let ne=N[le];(Y=ne.start)!=null||(ne.start=K);let de=ds((K-ne.start)/(ne.len*(l?266:1e3)),0,1);ne.run(de),de===1&&N.splice(le,1)}return X||!!N.length}let ke=()=>{let[x,F]=I.values();return Math.hypot(x.x-F.x,x.y-F.y)};function ye(x){if(!n()||x.button!==0)return;let F={x:x.clientX,y:x.clientY};H=I.size?null:{...F},I.set(x.pointerId,F),O==="back"&&!p&&R(),I.size===2&&(V=ke()),Z()&&_.setPointerCapture(x.pointerId)}function Le(x){let F=I.get(x.pointerId);if(!n())return;if(!F){if(x.pointerType==="mouse"&&!x.buttons){let de=C(O==="keys"||O==="garden"?O:"rose",x.clientX,x.clientY)||O==="stand"&&m.pick(x.clientX,x.clientY);_.toggleAttribute("data-hit",!!de)}return}let X=x.clientX,K=x.clientY,Y=X-F.x,le=K-F.y;if(F.x=X,F.y=K,H&&Math.hypot(H.x-X,H.y-K)>6&&(H=null,O==="back"&&y&&performance.now()-y<2050&&(p=!1),r(O==="back"&&!p?5800:350),B()),!!Z())if(I.size===2){let ne=ke();Math.abs(ne-V)>2&&r(350),ce(0,0,V/Math.max(ne,1)),V=ne}else ce(Y,le)}function $e(x){if(!I.delete(x.pointerId)||!n()||(O==="back"&&!p&&R(95),!H))return;let F=x.clientX,X=x.clientY;if(Math.hypot(H.x-F,H.y-X)>7){H=null;return}H=null,Ke(F,X)}function Ke(x,F){let K=Math.hypot(f.position.x,f.position.z)<9&&(O==="garden"&&C("garden",x,F)||C("keys",x,F)||C("garden",x,F))||C("rose",x,F)||O==="stand"&&m.pick(x,F);return K?(Me(K),!0):$&&!t.hidden&&Math.hypot(x-parseFloat(t.style.left),F-parseFloat(t.style.top))<30?(Me($),!0):!1}_.addEventListener("pointerdown",ye),_.addEventListener("pointermove",Le),_.addEventListener("pointerup",$e);let L=x=>{I.delete(x.pointerId)&&R(),H=null};return _.addEventListener("pointercancel",L),_.addEventListener("lostpointercapture",L),t.onclick=x=>{x.stopPropagation(),$&&n()&&Me($)},_.addEventListener("wheel",x=>{n()&&Z()&&(x.preventDefault(),r(350),ce(0,0,Math.exp(ds(x.deltaY*.001,-.25,.25))))},{passive:!1}),d.addEventListener("change",()=>se=!0),{reset:te,tick:fe,pinned:Z,release:T.cancel,resize(){se=!0,J=f.fov,T.reset(O)},replay(){for(let x of N)x.run(1);N.length=0,te("")}}}var id="data:font/woff2;base64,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";var ld=["M46 37C34 36 24 27 25 15Q29 16 33 15C34 6 44 4 50 8Q63 5 69 16L76 15C73 22 74 30 60 35Q54 38 46 37Z","M25 15C40 17 36 31 59 35M33 15C42 8 55 16 60 22M50 8C55 9 65 14 62 22M41 12C48 5 64 13 54 17M47 12C51 10 56 12 55 14","M34 19C47 19 55 30 63 19L69 16M39 22C48 31 59 27 68 19M76 15C63 25 66 33 54 35M26 16C30 29 43 35 50 36","M32 32Q43 33 47 40L54 39Q55 36 66 35M47 39C51 52 43 68 45 91M51 39C54 52 47 69 45 91","M50 62C56 47 65 52 77 41C74 55 66 63 50 62ZM50 62Q63 56 73 46M48 74C41 56 28 64 18 53C25 71 36 73 48 74ZM23 58Q31 65 46 72","M45 82L42 78M61 55L67 55M66 51L67 48M34 66L31 67M54 56L53 53"],cd='LetterSerif,"Noto Serif SC","Songti SC",STSong,SimSun,serif',L_='"Kaiti SC",STKaiti,KaiTi,"Noto Serif SC",'+cd,sd="#852b37",D_="#3c2d29",rd="#d8c4b3",od="wishes.letter.v1",Dt=s=>document.getElementById(s);function ad(s,e,t){let n=typeof Intl.Segmenter=="function"?new Intl.Segmenter("zh",{granularity:"grapheme"}):null,i=[];for(let r of e.split(/\r\n?|\n/)){let o=n?Array.from(n.segment(r),l=>l.segment):Array.from(r),a="";for(let l of o){if(a&&s.measureText(a+l).width>t){if(/^[。，、！；：？）》」』”’…,.!?:;]/u.test(l)&&s.measureText(a+l).width<=t+18){i.push(a+l),a="";continue}i.push(a),a=""}a+=l}(a||!o.length)&&i.push(a)}return i}function U_(s,e,t){let a=document.createElement("canvas"),l=a.getContext("2d"),c="17px "+L_;l.font=c;let u=ad(l,s,393),h=e.trim()?ad(l,e.trim(),406):[],f=137,d=u.map(M=>({text:M}));h.length&&d.push({space:!0},...h.map(M=>({text:M,sign:!0})));let g=Math.ceil(d.length/342),_=Math.ceil((d.length+(g-1)*Math.floor((f-54)/34))/g),m=t?86:60,p=Math.ceil(f+34*_+m),S=Math.ceil(Math.sqrt(g*p/504/3)),v=Math.min(S,g),y=Math.ceil(g/v),T=504*v,R=p*y,w=Math.min(2.25,Math.sqrt(125e5/(T*R)),15e3/R,15e3/T);a.width=Math.floor(T*w),a.height=Math.floor(R*w),l.scale(w,w),l.textBaseline="middle",l.fillStyle="#faf5ea",l.fillRect(0,0,T,R);function I(M,P,N){l.strokeStyle=rd,l.lineWidth=.6,l.beginPath(),l.moveTo(M,N),l.lineTo(P,N),l.stroke()}let b=0;for(let M=0;M<g;M++){l.save(),l.translate(M%v*504,Math.floor(M/v)*p);let P=l.createLinearGradient(0,0,504,0);if(P.addColorStop(0,"#f6eddf"),P.addColorStop(.47,"#fffbf2"),P.addColorStop(1,"#f9f1e5"),l.fillStyle=P,l.fillRect(0,0,504,p),l.lineWidth=.75,l.strokeStyle=rd,l.strokeRect(17,17,470,p-34),!M){l.save(),l.translate(209,38),l.scale(.86,.86),l.strokeStyle=sd,l.lineWidth=1.35,l.lineJoin="round",l.lineCap="round";for(let H of ld)l.stroke(new Path2D(H));l.restore()}l.font=c;let N=M?54:f,O=Math.floor((p-m-N)/34);for(let H=0;H<O&&b<d.length;H++,b++){let z=d[b],k=N+H*34;z.space||(l.textAlign=z.sign?"right":"left",l.fillStyle=z.sign?sd:D_,z.sign||I(49,455,k+32),l.fillText(z.text,z.sign?455:49,k+16,411))}t&&M===g-1&&(l.textAlign="center",l.font="12px "+cd,l.fillStyle="#886d5e",l.fillText("\u6295\u7A3F\u7F16\u53F7 "+t,252,p-42,406)),l.restore()}return new Promise((M,P)=>{a.toBlob(N=>{a.width=a.height=1,N?M(URL.createObjectURL(N)):P(Error("PNG unavailable"))},"image/png")})}function Zc(s,e,t){let n=Dt("paper"),i=Dt("notice"),r=n.querySelector("[type=submit]"),o=n.elements.namedItem("message"),a=n.elements.namedItem("author"),l=Dt("keepsake"),c=Dt("print"),u=Dt("download"),h=n.querySelector(".engraving");h.innerHTML='<svg viewBox="0 0 100 98" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">'+ld.map(O=>'<path d="'+O+'"/>').join("")+"</svg>";let f,d,g=0;function _(){n.hidden=!1,l.hidden=!0,Dt("close").setAttribute("aria-label","\u56DE\u5230\u821E\u53F0"),f&&(URL.revokeObjectURL(f),f=null,c.removeAttribute("src"),u.removeAttribute("href"))}let m=Dt("send-confirm"),p=Dt("local-print"),S=Dt("another"),v=null,y=null,T=!1,R=!1;try{let O=JSON.parse(localStorage.getItem(od)||"{}");o.value=O.message||"",a.value=O.author||"",v=O.requestId||null,y=O.receipt||null,R=!0}catch{}function w(){try{localStorage.setItem(od,JSON.stringify({message:o.value,author:a.value,requestId:v,receipt:y})),R=!0}catch{R=!1}}function I(){return y?"\u5DF2\u5BC4\u51FA\u3002\u6295\u7A3F\u7F16\u53F7 "+y:v?"\u5C1A\u672A\u786E\u8BA4\u662F\u5426\u5BC4\u8FBE\u3002\u8BF7\u4FDD\u6301\u539F\u6587\u91CD\u8BD5\uFF0C\u540C\u4E00\u5C01\u4FE1\u53EA\u6536\u4E00\u6B21\u3002":R?"":"\u672C\u673A\u65E0\u6CD5\u4FDD\u5B58\u8349\u7A3F\uFF0C\u8BF7\u590D\u5236\u6587\u5B57\u7559\u5B58\u3002"}function b(O){T=O,o.readOnly=a.readOnly=T||!!y,r.hidden=!!y,S.hidden=!y,r.disabled=p.disabled=S.disabled=T,Dt("edit").textContent=y?"\u8FD4\u56DE\u4FE1\u7EB8":"\u7EE7\u7EED\u5199"}b(!1),(v||y||o.value||a.value)&&(i.textContent=I()),Dt("letter").onclick=()=>{if(!d){let O=new FontFace("LetterSerif","url("+id+")");document.fonts.add(O),d=O.load().catch(()=>null)}e(),_(),s.showModal(),n.scrollTop=0,Dt("close").focus({preventScroll:!0})};function M(){_(),p.focus({preventScroll:!0})}Dt("close").onclick=()=>l.hidden?s.close():M(),s.oncancel=O=>{l.hidden||(O.preventDefault(),M())},s.onclose=()=>{g++,m.close(),_(),t()},Dt("edit").onclick=()=>{_(),(y?S:o).focus()},S.onclick=()=>{!y||T||(o.value=a.value="",v=y=null,w(),b(!1),i.textContent=I(),o.focus())};for(let O of[o,a])O.oninput=()=>{g++,o.setCustomValidity(""),a.setCustomValidity(""),v=null,w(),i.textContent=I()};function P(){return o.setCustomValidity(o.value.trim()?"":"\u8BF7\u5148\u5199\u4E0B\u4F60\u7684\u6545\u4E8B\u3002"),a.setCustomValidity(a.value.trim()?"":"\u8BF7\u586B\u5199\u7F72\u540D\u3002"),n.reportValidity()}async function N(O){await d;let H=await U_(o.value,a.value,y);if(O!==g){URL.revokeObjectURL(H);return}f=H,c.src=u.href=H,n.hidden=!0,l.hidden=!1,l.scrollTop=0,Dt("close").setAttribute("aria-label","\u8FD4\u56DE\u4FE1\u7EB8"),Dt("saved").textContent=y?"":I(),Dt("edit").focus({preventScroll:!0}),u.click()}p.onclick=async()=>{if(!(T||!P())){w(),b(!0),i.textContent="\u6B63\u5728\u751F\u6210\u4FE1\u4EF6\u957F\u56FE\u2026";try{await N(++g),i.textContent=I()}catch{i.textContent=I()+" \u957F\u56FE\u751F\u6210\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002"}finally{b(!1)}}},n.onsubmit=O=>{O.preventDefault(),!(T||y||!P())&&m.showModal()},Dt("revise").onclick=()=>m.close(),Dt("consent").onclick=async()=>{if(!m.open||T||y||(m.close(),!P()))return;let O=++g;b(!0),i.textContent="\u6B63\u5728\u5BC4\u51FA\uFF0C\u8BF7\u7A0D\u5019\u2026";let H=new AbortController,z=setTimeout(()=>H.abort(),15e3);try{v=v||crypto.randomUUID(),w();let k=await fetch("https://egqkulfgsqfprscszhcz.supabase.co/rest/v1/rpc/yyc_submit_letter",{method:"POST",headers:{apikey:"sb_publishable_oOLmWOWgUqJEayaJXg0QBQ_Iqm6aFIb","Content-Type":"application/json"},signal:H.signal,credentials:"omit",referrerPolicy:"no-referrer",body:JSON.stringify({p_request_id:v,p_message:o.value,p_author:a.value.trim(),p_consent:!0})}),J=await k.json();if(!k.ok){let V=["PT400","PT409","PT429"].includes(J.code);i.textContent=(V?J.message:"\u6682\u65F6\u65E0\u6CD5\u786E\u8BA4\u5BC4\u8FBE\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002")+(R?" \u8349\u7A3F\u5DF2\u5B58\u672C\u673A\u3002":" \u8BF7\u590D\u5236\u6587\u5B57\u7559\u5B58\u3002");return}if(typeof(J==null?void 0:J.id)!="string"||!/^[0-9a-f-]{36}$/i.test(J.id))throw Error("No receipt");y=J.id,w(),i.textContent=I()}catch{i.textContent="\u672A\u786E\u8BA4\u5BC4\u8FBE\uFF0C\u8BF7\u4FDD\u6301\u539F\u6587\u91CD\u8BD5\u3002"+(R?"\u8349\u7A3F\u5DF2\u5B58\u672C\u673A\u3002":"\u8BF7\u590D\u5236\u6587\u5B57\u7559\u5B58\u3002");return}finally{clearTimeout(z),b(!1)}if(O===g){b(!0);try{await N(O)}catch{i.textContent=I()+" \u957F\u56FE\u751F\u6210\u5931\u8D25\uFF0C\u53EF\u5355\u72EC\u4FDD\u5B58\u957F\u56FE\u3002"}finally{b(!1)}}}}var ao=!1;function N_(s,e){let t=(i,r,o=.44,a=2.35)=>e(i,r,o,a),n=(i,r,o=.54,a=2.8,l=.083)=>{i.forEach((c,u)=>t(c,r+u*l,o*(u===i.length-1?1.07:u===0?.93:.86),a))};switch(s){case"rose":t(76,.63,.42,3.2),t(71,1.63,.36),n([52,59,66],2.72,.43,3.3,.19),t(74,3.87,.41),t(78,5.01,.34),n([55,62,71,79],5.92,.41,3.7,.119),t(74,7.33,.35,2.9);break;case"wilt":n([52,59,66],.49,.44,3.5,.12),t(74,1.87,.37),t(71,3.22,.41),n([47,59,66],4.43,.41,3.2,.091),t(64,5.78,.39,3.7),t(52,7.68,.34,3.6);break;case"answer":break;case"dawn":if(ao){n([43,55,62,67],.79,.49,3.56,.163),t(71,2.32,.43,1.8),n([48,55,64,72],3.08,.476,2.9,.092),t(71,4.23,.47),t(67,5.19,.44,3.45);break}t(79,.67,.38,.54),t(78,.746,.42,1.76),t(74,.83,.55,2.38),n([71,64,52],.91,.48,3.29,.07),t(74,2.99,.49,1.13),t(69,3.34,.39,1.56),t(74,3.83,.45,1.3),t(67,4.26,.37),t(74,4.77,.51,2.9),t(66,5.06,.45,3.27);break;case"lift":n([48,60,64,67,71],.26,.48,3.38,.092),t(72,1.59,.42),t(71,2.23,.39),t(67,2.93,.43),n([43,55,62,69,74],4.14,.47,3.6,.124),t(67,5.91,.38),t(66,7.22,.31,3.3);break;case"light":t(40,.18,.33,4.35),t(47,.44,.31,3.94),n([59,66,74],2.28,.595,2.56,.076),t(71,3.18,.54,2.24),n([40,52,59,67,76],4.01,.645,2.95,.061),t(74,4.92,.57,2.2),n([36,48,55,64,71,79],5.74,.689,2.81,.06),t(76,6.52,.605,1.83),n([38,50,57,62,69,78],7.31,.73,2.86,.053),t(74,8.17,.62,2.16),n([31,43,55,62,71,79],8.89,.79,4.31,.052),t(74,9.92,.54,3.58);break;case"snow":{if(ao){t(71,1.32,.35,3.1);break}let i=[[.69,71],[.96,72],[1.19,71],[1.43,67],[1.71,64],[1.92,67],[2.16,71],[2.39,72],[2.64,66],[3.89,67],[4.12,69],[4.38,71],[4.86,74],[5.35,76]],r=[.514,.523,.487,.466,.427,.455,.487,.516,.502,.432,.453,.502,.516,.526];i.forEach(([o,a],l)=>{let c=l===8?1.01:l===13?2.78:i[l+1][0]-o+.024;t(a,o,r[l],c)}),n([48,55],.54,.38,1.93,.161),t(52,1.79,.286,.65),n([50,57],2.57,.385,1.61,.145),t(62,3.37,.31,.84),n([40,52,59],4.34,.394,2.71,.173),t(55,5.49,.3,1.98);break}case"stage":n([36,48,55,64,71],.48,ao?.57:.495,4.07,.153),t(74,1.93,.53,3),n([43,55,62,67],2.61,.5,3.7,.106),t(71,3.81,.44),t(69,4.48,.42),n([38,50,57,66,74],5.58,.57,3.3,.091),t(79,6.68,.42),t(78,7.61,.42);break;case"passage":n([40,52,59,67],.16,.51,3.7,.126),t(71,1.75,.42),t(74,2.46,.45),t(76,3.13,.36),n([48,55,64],4.11,.47,3.35,.127),t(71,4.82,.44),t(67,5.63,.38),n([43,55,62],6.71,.43,3.5,.19),t(66,7.91,.38,2.9),t(69,8.41,.37,3.18);break;case"reverse":t(67,.53,.36),n([36,48,55,64,71],1.68,.54,4.14,.138),t(74,3.08,.47,3.25),t(76,3.84,.41),n([31,43,55,62,71,79],5.08,.55,4,.123),t(74,6.78,.38,3.1),t(67,7.64,.34,3.1);break}}var Kc=[[[43,55,62,71],[1.29,74],[2.16,71]],[[50,57,66],[.83,69],[1.77,67],[2.54,66]],[[40,52,59,67],[1.42,71],[2.11,74]],[[47,54,62],[1.03,66],[2.38,62]],[[48,55,64],[.86,67],[1.67,71],[2.5,72]],[[43,55,62,71],[1.24,67]],[[45,52,60],[.97,64],[1.78,71],[2.65,69]],[[38,50,57,64],[1.77,66]],[[43,55,62,67],[1.33,71],[2.24,74]],[[50,57,66],[.83,69],[1.63,74],[2.36,78]],[[40,52,59,67],[.89,76],[2.01,71]],[[47,54,62],[1.01,74],[2.08,71],[2.58,67]],[[48,55,64],[.91,67],[1.59,72],[2.35,71]],[[43,55,62],[1.27,69],[2.2,67]],[[45,52,60,64],[1.41,67],[2.36,64]],[[38,50,57,66],[1.52,62]]],hd=3.28,jc=[[0,.18],[.93,.25],[2.13,.53],[2.82,.277],[3.67,.585],[4.39,.238],[5.3,.56],[6.15,.2],[6.94,.476],[7.75,.22],[8.37,.39],[9.35,.197],[10.65,0]];function F_(s){for(let e=1;e<jc.length;e++){let[t,n]=jc[e-1],[i,r]=jc[e];if(s<=i)return n+(r-n)*(.5-.5*Math.cos(Math.PI*(s-t)/(i-t)))}return 0}async function ud(s,e,t){let n=typeof DecompressionStream=="function";for(let i=0;;i++){let r=n&&i===0;try{let o=await fetch(s+(r?".dat":""),{cache:i?"reload":"default"});if(!o.ok)throw Error(s+" "+o.status);let a=o.body;if(r&&(a=a.pipeThrough(new DecompressionStream("gzip"))),a&&t&&typeof TransformStream=="function"){let c=0;a=a.pipeThrough(new TransformStream({transform(u,h){c+=u.byteLength,t(c/e),h.enqueue(u)}}))}let l=await(a?new Response(a):o).arrayBuffer();if(l.byteLength!==e)throw Error("Incomplete "+s);return t==null||t(1),l}catch(o){if(r)continue;if(!t&&i>=2)throw o;await new Promise(a=>setTimeout(a,Math.min(8e3,1200*(i+1))))}}}function O_(s){let e=s.createBuffer(2,Math.round(s.sampleRate*2.74),s.sampleRate),t=961110;for(let n=0;n<2;n++){let i=e.getChannelData(n),r=0;for(let o=0;o<i.length;o++){let a=o/s.sampleRate-.035;a<0||(t=Math.imul(t,1664525)+1013904223>>>0,r+=(t/2147483648-1-r)*.42,i[o]=r*(1-Math.exp(-a*42))*Math.exp(-a*2.72))}}return e}function fd(s,e,t){let n=s.createGain(),i=s.createGain(),r=s.createGain(),o=s.createConvolver(),a=s.createDynamicsCompressor(),l=s.createGain(),c=s.createGain();l.connect(i),c.connect(n),o.buffer=O_(s),r.gain.value=.31,i.connect(o).connect(r).connect(n),i.connect(n),a.threshold.value=-14,a.knee.value=9,a.ratio.value=4,a.attack.value=.004,a.release.value=.24,n.gain.value=.97,n.connect(a).connect(s.destination);let u,h,f,d=0;function g(v,y=s.currentTime,T=.59,R=1.8,w=i,I=0,b=.24){let M=[...e.keys()].reduce((J,V)=>Math.abs(v-J)<=Math.abs(v-V)?J:V),P=e.get(M),N=2**((v-M)/12);if(I>R+.6||I*N>=P.duration)return;let O=s.createBufferSource(),H=s.createGain(),z=s.createStereoPanner();O.buffer=P,O.playbackRate.value=N;let k=.42*T*T*Math.exp(Math.min(0,R-I)/.24);H.gain.setValueAtTime(I?0:k,y),I&&H.gain.linearRampToValueAtTime(k,y+.03),H.gain.setTargetAtTime(1e-5,y+Math.max(.035,R-I),b),z.pan.value=Math.max(-.34,Math.min(.34,(v-64)*.009)),O.connect(H).connect(z).connect(w),O.start(y,I*N),O.stop(y+R-I+Math.max(.72,b*6.34))}function _(v,y,T,R){let w=hd*Kc.length;function I(N){for(let[O,[H,...z]]of Kc.entries()){let k=N+O*hd;if(k<y-.24)continue;let J=.371-.034*Math.cos(2*Math.PI*O/Kc.length);H.forEach((V,$)=>g(V,k+$*.132,J*($===0?.85:1),3.65,v)),z.forEach(([V,$],se)=>g($,k+V,J*(se===0?1.16:1.045),2.86,v))}}let b=y+.74-T%w,M=b+w;if(I(b),s.startRendering){for(;M<s.length/s.sampleRate;)I(M),M+=w;return}function P(){if(u!==R)return;for(;M<s.currentTime+6;)I(M),M+=w;let N=s.createConstantSource();N.offset.value=0,N.connect(v),N.onended=()=>{N.disconnect(),P()},N.start(),N.stop(M-5.94)}P()}function m(v,y,T=0){h&&(y<h.end&&h.fade.gain.setTargetAtTime(0,y,.17),h=null);let R=!ao&&v==="stage"&&d>0,w=R?Math.max(y,d):y;d=!ao&&v==="snow"?y+6.56-T:0,u&&u.gain.setTargetAtTime(1e-5,w,v==="snow"?.41:R||v==="free"?.84:.32);let I=s.createGain();if(I.connect(l),u=I,f=null,v==="free"){let M=s.createGain();M.connect(I),f=M,_(M,y,T,I);return}let b=v==="light"?.96:1.09;if(N_(v,(M,P,N,O)=>g(M,w+Math.max(0,P-T),N*b,O,I,Math.max(0,T-P),v==="snow"&&O<.6?.105:.24)),v==="light"&&t&&T<t.duration){let M=s.createBufferSource(),P=s.createGain(),N=s.createGain();h={fade:N,end:y+t.duration-T},M.buffer=t;let O=t.duration-T,H=Float32Array.from({length:480},(z,k)=>{let J=O*k/479;return F_(T+J)*Math.min(1,J/.14)});P.gain.setValueCurveAtTime(H,y,O),M.connect(P).connect(N).connect(c),M.start(y,T)}}function p(v,y,T,R){if(f){let w=f.gain;w.cancelAndHoldAtTime?w.cancelAndHoldAtTime(y):w.cancelScheduledValues(y),w.setTargetAtTime(.41,y,.09),w.setTargetAtTime(1,y+1.13,.78)}g(v,y,T,R)}function S(v,y=!1){for(let{gain:T}of[l,c])y?T.value=v?1:0:T.setTargetAtTime(v?1:0,s.currentTime,.032)}return{play:p,scene:m,out:n,music:S}}var Jc=[21,27,33,36,39,42,45,48,51,54,57,60,63,66,69,72,75,78,81,87,93,99,105];async function B_(s){let e=new Map,t=await window.startup.take("piano-v1.mp3");try{let n=await s.decodeAudioData(t),i=n.sampleRate,r=n.getChannelData(0);if(n.duration<Jc.length*6.1-.06)throw Error("Short sample bank");let a=n.length-Math.round(Jc.length*6.1*i)>i*.04?Math.round(1105*i/24e3):0;for(let[l,c]of Jc.entries()){let u=a+Math.round(l*6.1*i),h=s.createBuffer(1,6*i,i);h.getChannelData(0).set(r.subarray(u,u+h.length)),e.set(c,h)}}catch(n){console.warn("Using original piano",n);let i=await ud("piano.bin",6470796),r=new DataView(i);for(let o=0;o<i.byteLength;){let a=r.getUint32(o,!0),l=r.getUint32(o+4,!0),c=s.createBuffer(1,l,24e3),u=c.getChannelData(0),h=new Int16Array(i,o+8,l);for(let f=0;f<l;f++)u[f]=h[f]/32768;e.set(a,c),o+=8+l*2}}return e}function z_(s){let e=["rose","wilt","dawn","lift","light","snow","stage","passage","reverse","free"],t=window.startup.player,n=!0,i=!1,r=0,o=!1;function a(){s.setAttribute("aria-pressed",String(n&&!i)),s.querySelector("span").textContent=i?"\u91CD\u8BD5\u914D\u4E50":n?"\u914D\u4E50\u5F00":"\u914D\u4E50\u5173"}async function l(){t.readyState<3&&!t.error&&await new Promise(f=>{function d(){clearTimeout(g),t.removeEventListener("canplaythrough",d),t.removeEventListener("error",d),f()}let g=setTimeout(d,4e3);t.addEventListener("canplaythrough",d),t.addEventListener("error",d)}),o=!t.error,window.startup.report("score-v1.mp3"),window.startup.report("sound")}function c(){!n||document.hidden||(t.error&&t.load(),t.play().then(()=>{i=!1,a()}).catch(f=>{f.name!=="AbortError"&&(i=!0,a())}))}function u(f){let d=e.indexOf(f);d<0||(r=d,!(r===0&&t.currentTime<.5&&!t.paused)&&(t.currentTime=14*r,c()))}t.ontimeupdate=()=>{r===9?t.currentTime>=184&&(t.currentTime=126):t.currentTime>=14*r+13.6&&t.pause()},s.onclick=()=>{n=i||!n,i=!1,n?(r!==9&&t.currentTime>=14*r+13.6&&(t.currentTime=14*r),c()):t.pause(),a()};let h=!1;return document.addEventListener("visibilitychange",()=>{document.hidden?(h=!t.paused,t.pause()):h&&c()}),{ready:l(),cue:u,play(){},unlock:c,needsTap:()=>!0,available:()=>o,enabled:()=>n&&!i,phrase:!0}}function dd(s,e){let t=window.AudioContext||window.webkitAudioContext;if(!t)return z_(s);let n=window.OfflineAudioContext||window.webkitOfflineAudioContext,i,r,o,a,l="",c=!0,u=!1,h=s.querySelector("span");function f(){let w=c&&(i==null?void 0:i.state)==="running"&&!!r;s.setAttribute("aria-pressed",String(w)),h.textContent=u?"\u91CD\u8BD5\u914D\u4E50":c?w?"\u914D\u4E50\u5F00":"\u5F00\u542F\u914D\u4E50":"\u914D\u4E50\u5173"}function d(){return(!i||i.state==="closed")&&(i=new t,i.addEventListener("statechange",f),r=null),i}async function g(){try{let w=n?new n(1,1,24e3):d(),I=window.startup.take("crowd.mp3").then(b=>w.decodeAudioData(b)).catch(()=>null);[o,a]=await Promise.all([B_(w),I]),u=!1,e||d()}catch(w){u=!0,console.warn("Audio preparation failed",w)}f(),window.startup.report("sound")}let _=g();function m(){!i||document.hidden||i.state==="running"||i.state==="closed"||i.resume().catch(f)}function p(){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}try{d(),m();let w=i.createBufferSource();w.buffer=i.createBuffer(1,1,i.sampleRate),w.connect(i.destination),w.start(),o&&!r&&(r=fd(i,o,a),r.music(c,!0),l&&r.scene(l,i.currentTime)),u=!o}catch(w){u=!0,console.warn("Audio start failed",w)}f()}function S(w){l=w,r==null||r.scene(w,i.currentTime)}function v(w,I=0,b,M){m(),l==="free"&&(r==null||r.play(w,i.currentTime+I,b,M))}async function y(){u||!r||i.state!=="running"?(c=!0,p(),o||(s.disabled=!0,await g(),s.disabled=!1,p())):c=!c,r==null||r.music(c),f()}let T,R=-1/0;s.addEventListener("pointerdown",w=>{T=w.pointerType==="touch"&&w.isPrimary?w:null}),s.addEventListener("pointercancel",()=>{T=null}),s.addEventListener("pointerup",w=>{let I=T;T=null,!(!I||w.pointerId!==I.pointerId)&&(Math.hypot(w.clientX-I.clientX,w.clientY-I.clientY)>10||(R=w.timeStamp,y()))}),s.onclick=w=>{w.detail&&w.timeStamp-R<650&&w.pointerType!=="mouse"||y()};for(let w of["pointerup","touchend","keydown","click","WeixinJSBridgeReady"])document.addEventListener(w,I=>{s.contains(I.target)||m()},{capture:!0,passive:!0});return document.addEventListener("visibilitychange",()=>{document.hidden?i==null||i.suspend().catch(()=>{}):m()}),addEventListener("pageshow",m),{cue:S,play:v,ready:_,unlock:p,needsTap:()=>e||(i==null?void 0:i.state)!=="running",available:()=>!!o,enabled:()=>c&&!u,phrase:!0}}var pn=Uint8Array,hr=Uint16Array,k_=Int32Array,pd=new pn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),md=new pn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),V_=new pn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),gd=function(s,e){for(var t=new hr(31),n=0;n<31;++n)t[n]=e+=1<<s[n-1];for(var i=new k_(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)i[r]=r-t[n]<<5|n;return{b:t,r:i}},vd=gd(pd,2),_d=vd.b,H_=vd.r;_d[28]=258,H_[258]=28;var xd=gd(md,0),G_=xd.b,JM=xd.r,eh=new hr(32768);for(rt=0;rt<32768;++rt)yi=(rt&43690)>>1|(rt&21845)<<1,yi=(yi&52428)>>2|(yi&13107)<<2,yi=(yi&61680)>>4|(yi&3855)<<4,eh[rt]=((yi&65280)>>8|(yi&255)<<8)>>1;var yi,rt,lo=(function(s,e,t){for(var n=s.length,i=0,r=new hr(e);i<n;++i)s[i]&&++r[s[i]-1];var o=new hr(e);for(i=1;i<e;++i)o[i]=o[i-1]+r[i-1]<<1;var a;if(t){a=new hr(1<<e);var l=15-e;for(i=0;i<n;++i)if(s[i])for(var c=i<<4|s[i],u=e-s[i],h=o[s[i]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)a[eh[h]>>l]=c}else for(a=new hr(n),i=0;i<n;++i)s[i]&&(a[i]=eh[o[s[i]-1]++]>>15-s[i]);return a}),co=new pn(288);for(rt=0;rt<144;++rt)co[rt]=8;var rt;for(rt=144;rt<256;++rt)co[rt]=9;var rt;for(rt=256;rt<280;++rt)co[rt]=7;var rt;for(rt=280;rt<288;++rt)co[rt]=8;var rt,yd=new pn(32);for(rt=0;rt<32;++rt)yd[rt]=5;var rt;var W_=lo(co,9,1);var X_=lo(yd,5,1),$c=function(s){for(var e=s[0],t=1;t<s.length;++t)s[t]>e&&(e=s[t]);return e},Nn=function(s,e,t){var n=e/8|0;return(s[n]|s[n+1]<<8)>>(e&7)&t},Qc=function(s,e){var t=e/8|0;return(s[t]|s[t+1]<<8|s[t+2]<<16)>>(e&7)},q_=function(s){return(s+7)/8|0},Y_=function(s,e,t){return(e==null||e<0)&&(e=0),(t==null||t>s.length)&&(t=s.length),new pn(s.subarray(e,t))};var Z_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Fn=function(s,e,t){var n=new Error(e||Z_[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,Fn),!t)throw n;return n},K_=function(s,e,t,n){var i=s.length,r=n?n.length:0;if(!i||e.f&&!e.l)return t||new pn(0);var o=!t,a=o||e.i!=2,l=e.i;o&&(t=new pn(i*3));var c=function(ce){var we=t.length;if(ce>we){var C=new pn(Math.max(we*2,ce));C.set(t),t=C}},u=e.f||0,h=e.p||0,f=e.b||0,d=e.l,g=e.d,_=e.m,m=e.n,p=i*8;do{if(!d){u=Nn(s,h,1);var S=Nn(s,h+1,3);if(h+=3,S)if(S==1)d=W_,g=X_,_=9,m=5;else if(S==2){var R=Nn(s,h,31)+257,w=Nn(s,h+10,15)+4,I=R+Nn(s,h+5,31)+1;h+=14;for(var b=new pn(I),M=new pn(19),P=0;P<w;++P)M[V_[P]]=Nn(s,h+P*3,7);h+=w*3;for(var N=$c(M),O=(1<<N)-1,H=lo(M,N,1),P=0;P<I;){var z=H[Nn(s,h,O)];h+=z&15;var v=z>>4;if(v<16)b[P++]=v;else{var k=0,J=0;for(v==16?(J=3+Nn(s,h,3),h+=2,k=b[P-1]):v==17?(J=3+Nn(s,h,7),h+=3):v==18&&(J=11+Nn(s,h,127),h+=7);J--;)b[P++]=k}}var V=b.subarray(0,R),$=b.subarray(R);_=$c(V),m=$c($),d=lo(V,_,1),g=lo($,m,1)}else Fn(1);else{var v=q_(h)+4,y=s[v-4]|s[v-3]<<8,T=v+y;if(T>i){l&&Fn(0);break}a&&c(f+y),t.set(s.subarray(v,T),f),e.b=f+=y,e.p=h=T*8,e.f=u;continue}if(h>p){l&&Fn(0);break}}a&&c(f+131072);for(var se=(1<<_)-1,he=(1<<m)-1,ge=h;;ge=h){var k=d[Qc(s,h)&se],Ce=k>>4;if(h+=k&15,h>p){l&&Fn(0);break}if(k||Fn(2),Ce<256)t[f++]=Ce;else if(Ce==256){ge=h,d=null;break}else{var ze=Ce-254;if(Ce>264){var P=Ce-257,Ae=pd[P];ze=Nn(s,h,(1<<Ae)-1)+_d[P],h+=Ae}var B=g[Qc(s,h)&he],W=B>>4;B||Fn(3),h+=B&15;var $=G_[W];if(W>3){var Ae=md[W];$+=Qc(s,h)&(1<<Ae)-1,h+=Ae}if(h>p){l&&Fn(0);break}a&&c(f+131072);var D=f+ze;if(f<$){var Z=r-$,te=Math.min($,D);for(Z+f<0&&Fn(3);f<te;++f)t[f]=n[Z+f]}for(;f<D;++f)t[f]=t[f-$]}}e.l=d,e.p=ge,e.b=f,e.f=u,d&&(u=1,e.m=_,e.d=g,e.n=m)}while(!u);return f!=t.length&&o?Y_(t,0,f):t.subarray(0,f)};var j_=new pn(0);var J_=function(s){(s[0]!=31||s[1]!=139||s[2]!=8)&&Fn(6,"invalid gzip data");var e=s[3],t=10;e&4&&(t+=(s[10]|s[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!s[t++]);return t+(e&2)},$_=function(s){var e=s.length;return(s[e-4]|s[e-3]<<8|s[e-2]<<16|s[e-1]<<24)>>>0};function Md(s,e){var t=J_(s);return t+8>s.length&&Fn(6,"invalid gzip data"),K_(s.subarray(t,-8),{i:2},e&&e.out||new pn($_(s)),e&&e.dictionary)}var Q_=typeof TextDecoder!="undefined"&&new TextDecoder,ex=0;try{Q_.decode(j_,{stream:!0}),ex=1}catch{}function tx(s){let e=Md(new Uint8Array(s)),t=new DataView(e.buffer,e.byteOffset).getUint32(0,!0),[n,i]=JSON.parse(new TextDecoder().decode(e.subarray(4,4+t))),r=new TextEncoder().encode(JSON.stringify(n)),o=r.length+3&-4,a=28+o,l=n.buffers[0].byteLength,c=new ArrayBuffer(a+l);new Uint32Array(c,0,5).set([1179937895,2,c.byteLength,o,1313821514]);let u=new Uint8Array(c,20,o);u.fill(32),u.set(r),new Uint32Array(c,20+o,2).set([l,5130562]);let h=4+t;for(let[f,d]of n.accessors.entries()){let g=n.bufferViews[d.bufferView],_=i[f],m=_?_[0].length:1,p=d.count*m,S=_?new Float32Array(c,a+g.byteOffset,p):new Uint16Array(c,a+g.byteOffset,p);for(let v=0;v<m;v++){let y=0,T=_?_[0][v]:0,R=_?_[1][v]:1;for(let w=v;w<p;w+=m)y=y+e[h]+(e[h+p]<<8)&65535,S[w]=T+R*y,h++}h+=p}if(h!==e.length)throw Error("Incomplete stage");return c}async function bd(s){let e=await window.startup.take("stage-v1.dat");try{return await new s().parseAsync(tx(e),"./")}catch(t){console.warn("Using original stage",t);let n=await new s().loadAsync("stage-M4.1.glb");return window.startup.report("stage-v1.dat"),n}}var Bt=(s=0,e=0,t=0)=>new U(s,e,t),Ut=Ze.smoothstep,{sin:lt,cos:ps,exp:Sd,PI:Mi}=Math,th=s=>new Vr(s.map(e=>Bt(...e)),!1,"centripetal"),ho=s=>Bt(s.x-302.5,326-s.y,s.z),nh=Bt(278,234,0);async function wd(){let s=await new fi().loadAsync("bloom.webp");return s.colorSpace=Mt,s.anisotropy=4,s}var nx=[[[[231,126,-18],[242,52,-21],[253,35,-15],[271,25,-9],[266,39,-18],[273,76,-38],[301,119,-51]],[[235,135,0],[246,175,-18],[255,201,-21],[273,225,0],[285,208,-32],[307,165,-42],[305,125,-48]],-32],[[[289,109,-52],[323,71,-55],[350,34,-55],[376,47,-39],[416,69,-29],[424,150,-12]],[[271,177,-40],[286,224,-24],[328,214,-47],[373,185,-47],[404,167,-32],[423,152,-14]],-30],[[[265,99,-26],[308,59,-17],[343,49,-33],[376,45,-41],[405,57,-34],[430,54,-22],[426,62,-18],[430,96,-13],[422,142,1]],[[278,219,-18],[306,230,-26],[329,226,-32],[355,224,-27],[398,191,-24],[419,159,-16],[425,134,-11]],-31,[3.69,1,467,.55]],[[[249,124,-5],[270,72,1],[287,58,-4],[323,54,-14],[364,62,-13],[398,83,-3],[416,95,7],[404,155,13]],[[268,213,3],[276,230,-7],[305,231,-13],[365,215,-19],[393,183,-9],[400,150,9]],9],[[[263,113,3],[278,66,3],[302,55,6],[326,56,9],[368,75,11],[384,109,16],[366,130,20]],[[269,150,8],[283,176,7],[325,166,3],[347,148,10],[369,132,19]],16],[[[231,137,-7],[235,55,5],[246,61,16],[269,75,23],[295,107,25],[311,163,30],[300,227,20]],[[240,176,-2],[250,202,8],[262,219,5],[280,234,5],[297,230,18]],19],[[[285,224,-8],[318,162,7],[366,124,24],[390,94,22],[407,96,23],[431,124,12],[438,153,5]],[[289,233,-4],[313,233,-3],[350,223,1],[385,203,11],[418,182,14],[438,153,5]],22,[4.93,1,372,.35]],[[[243,89,19],[276,100,26],[304,115,33],[345,131,37],[394,118,40],[411,107,17],[399,161,32]],[[268,212,18],[281,235,11],[316,233,23],[366,218,24],[399,161,32]],29],[[[240,207,2],[202,163,10],[182,146,15],[182,107,15],[184,84,24],[181,73,25],[200,80,32],[226,88,40],[249,111,41]],[[246,213,4],[262,221,9],[278,233,6],[281,209,18],[262,164,27],[249,111,42]],18,[2.77,-1,164,-.61]],[[[297,239,-2],[351,214,13],[404,171,21],[435,128,25],[452,144,30]],[[301,243,-3],[345,249,7],[396,220,11],[429,170,20],[452,144,25]],20],[[[286,231,9],[329,219,27],[362,218,30],[407,208,25],[454,194,21],[451,202,19],[451,219,17]],[[286,231,9],[306,243,10],[345,253,14],[400,264,32],[428,220,24],[451,219,16]],-19,[.91,1,390,.74]],[[[292,226,31],[334,143,43],[399,135,47],[421,109,37],[441,115,52],[464,133,46],[486,147,40]],[[305,234,25],[371,215,35],[405,181,39],[423,171,58],[446,172,62],[469,154,45],[486,147,40]],24,[2.36,1,491,.83]],[[[251,150,52],[308,136,50],[351,151,59],[395,167,62],[436,169,55]],[[277,231,22],[315,242,25],[362,224,36],[401,209,51],[436,169,55]],24],[[[238,86,43],[263,99,52],[296,110,57],[321,125,68],[350,142,69],[384,161,65]],[[258,182,41],[282,232,19],[311,231,44],[335,196,66],[384,161,65]],22,[4.34,-1,219,-.94]],[[[225,110,28],[235,80,38],[243,104,45],[265,153,67],[289,186,84],[321,196,79],[360,201,77],[374,211,71]],[[225,110,28],[237,165,35],[243,201,20],[275,234,19],[317,248,24],[343,248,27],[361,234,50],[374,211,71]],27,[1.89,-1,282,-.68]]],ix=[[[[279,233,-6],[240,205,5],[199,189,16],[165,213,30],[132,236,31],[118,252,33]],[[279,233,-6],[261,249,19],[227,266,26],[210,250,31],[154,237,40],[118,252,33]],18,0],[[[278,233,16],[288,255,20],[257,287,34],[232,329,45],[210,347,49]],[[278,233,16],[321,282,33],[299,307,48],[251,327,53],[210,347,49]],22,1],[[[279,235,-7],[315,259,-9],[345,291,-10],[347,323,-4]],[[279,235,-7],[312,274,-3],[338,296,-1],[347,323,-4]],5,2],[[[246,493,-14],[298,447,-27],[357,406,-37],[374,370,-24],[389,377,-27],[412,364,-13]],[[246,493,-14],[311,459,-15],[363,457,-12],[384,436,-10],[393,394,-9],[412,364,-13]],17,3],[[[247,496,2],[291,455,13],[329,427,10],[375,448,12],[399,481,17],[407,497,15]],[[247,496,2],[274,473,17],[316,472,36],[372,475,31],[407,497,15]],19,4],[[[245,498,0],[282,464,14],[330,461,28],[378,475,22],[406,497,17]],[[245,498,0],[274,476,12],[318,472,26],[372,477,23],[406,497,17]],4,5]];function hl(s,e,t,n,i,r){let o=th(s),a=th(e),l=46,c=16,u=new gt(1,1,l,c),{position:h,uv:f}=u.attributes,d=[];for(let g=0;g<=l;g++){let _=g/l,m=o.getPointAt(_),p=a.getPointAt(_);for(let S=0;S<=c;S++){let v=S/c,y=g+S*(l+1),T=m.clone().lerp(p,v),R=lt(Mi*_)**.64;T.z+=R*(t*lt(v*Mi)+5*(1-v)**2*lt(_*12+r)),i>0&&(T.z+=R*8*Sd(-((v-.55)**2)*95)),h.setXYZ(y,T.x-n.x,n.y-T.y,T.z-n.z),f.setXY(y,T.x/605.5,1-T.y/649.5),d[y*2]=_,d[y*2+1]=v}}return u.setAttribute("skin",new wt(d,2)),u.computeVertexNormals(),u}function sx(s){let e=65*Math.pow(.83,s),t=s*2.39996,n=[],i=[];for(let r=0;r<=20;r++){let o=r/20,a=t+(o-.5)*4.15,l=.84+.135*lt(o*Mi)+.1*o,c=ps(a)*e*l,u=lt(a)*e*l,h=28-2*s+.54*u+lt(o*Mi)*6;n.push([344+c*.94-u*.18,106+u*.49+c*.28,h]),i.push([333+c*.65-u*.18,125+u*.33+c*.19,h-25])}return hl(n,i,6,nh,0,s)}var rx=th([[279,631,-32],[255,570,-20],[241,486,0],[244,452,-7],[268,396,-17],[294,343,-21],[304,301,-19],[301,269,-8],[278,234,0]]),uo=Array.from({length:85},(s,e)=>rx.getPointAt(e/84));function ox(s){let e=Ut(s,.38,7.26),t=[uo[0].clone()];for(let n=1;n<uo.length;n++){let i=uo[n].clone().sub(uo[n-1]),r=Ut(n/84,.57,.97),o=.33*e*r,a=i.x,l=i.y;i.x=a*ps(o)-l*lt(o),i.y=a*lt(o)+l*ps(o),t.push(i.add(t[n-1]))}return{out:t,tip:ho(t.at(-1)),h:e}}function ax(){let s=new gt(1,1,16,84),{position:e,uv:t}=s.attributes,n=[],i=o=>8.83+1.55*lt(o*.18)+1.9*Ut(o,78,84);function r(o,a){for(let[l,c]of o.entries()){let u=o[Math.min(84,l+1)].clone().sub(o[Math.max(0,l-1)]).normalize(),h=Bt(-u.y,u.x,0).normalize(),f=h.clone().cross(u);for(let d=0;d<=16;d++){let g=l*17+d,_=d/8*Mi,m=c.clone().addScaledVector(h,ps(_)*i(l)).addScaledVector(f,lt(_)*i(l));e.setXYZ(g,m.x-302.5,326-m.y,m.z),a&&(t.setXY(g,m.x/605.5,1-m.y/649.5),n.push(d/16,l/84))}}e.needsUpdate=!0,s.computeVertexNormals()}return r(uo,!0),s.setAttribute("skin",new wt(n,2)),{geo:s,place:r}}function Td(s,e){let t=new sr({antialias:!0,powerPreference:"default"});e.replaceChildren(t.domElement);let n=new li,i=new In(-450,450,450,-450,.01,4e3);i.position.z=1200;let r={value:0},o={value:0},a={value:0},l={value:0},c=new Ot,u=new Ot;n.add(c),c.add(u);function h(z,k,J,V){let $=new it({side:at,uniforms:{art:{value:s},lit:o,dry:a,clock:r,glint:l,seed:{value:V},kind:{value:J},shed:{value:0},curl:{value:0},rest:{value:0}},vertexShader:`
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
        }`}),se=new Je(k,$);return se.frustumCulled=!1,z.add(se),se}let f=ax();h(c,f.geo,2,11);let d=ix.map(([z,k,J,V])=>{let $=Bt(...z[0]),se=h(c,hl(z,k,J,$,1,V),1,V);return se.position.copy(ho($)),{leaf:se,anchor:$}}),g=new Je(new Qi(1,24,16),new It({color:4860184}));g.scale.set(18,17,18),g.position.set(4,4,-3),u.add(g);let _=[[Bt(265,388),Bt(251,391),Bt(255,405)],[Bt(243,551),Bt(234,553),Bt(247,566)]];for(let[z,k,J]of _){let V=Bt(z.x+3,z.y,0);h(c,hl([[z.x+4,z.y,-1],[z.x-3,z.y+3,1],k.toArray()],[J.toArray(),[J.x-2,J.y-6,1],k.toArray()],2,V,1,1),1,50).position.copy(ho(V))}let m=nx.map(([z,k,J,V],$)=>{let se=hl(z,k,J,nh,0,$);se.computeBoundingBox();let he=se.boundingBox.getCenter(Bt());se.translate(-he.x,-he.y,-he.z);let ge=h(u,se,0,$+1);return ge.position.copy(he),{mesh:ge,drift:V,origin:he,id:$}});for(let z=0;z<14;z++)h(u,sx(z),0,20+z);let p=0,S=0,v=null,y=0,T=-1,R=1.355,w=()=>{p=innerWidth,S=innerHeight,t.setPixelRatio(Math.min(matchMedia("(pointer:coarse)").matches?1.75:2.25,Math.max(1.2,devicePixelRatio),Math.sqrt(32e5/(p*S)))),t.setSize(p,S,!1);let z=p/S,k=Math.max(761,571/z);i.left=-k*z/2,i.right=-i.left,i.top=k/2,i.bottom=-i.top,i.updateProjectionMatrix()};function I(z,k){let{out:J,tip:V,h:$}=ox(z),se=new vt().setFromEuler(new Xt(.13*lt(.54*k)*(1-$)+.34*$,-.078*ps(.72*k)*(1-$)-.22*$,.019*lt(.76*k)*(1-$)-.12*$+.023*Ut(z,4.2,7.65),"ZXY"));return{out:J,tip:V,h:$,q:se}}function b(z){return 1-.395*z}function M(z,k){return new vt().setFromEuler(new Xt(-.23*z,.16*k*z,-k*.18*z))}let P={2:[166,-98,.81],6:[98,-245,1.31],8:[-146,-107,-.75],10:[63,42,.24],11:[219,91,1.38],13:[-89,139,.59],14:[-19,-215,-.48]};function N({mesh:z,id:k}){let[J,V,$]=P[k],se=z.geometry.attributes.position,he=z.geometry.attributes.skin,ge=[],Ce=Bt(),ze=.73+.38*lt(k*5)+.53;for(let Z=0;Z<se.count;Z++){let te=Bt().fromBufferAttribute(se,Z),ce=he.getX(Z),C=(1-he.getY(Z))**2*Ut(Math.hypot(te.x,te.y),7,72)*ze,Me=lt(ce*17+k+1)+.54*lt(ce*38+k+1);te.addScaledVector(Bt(6*ps(k+1),-12-2.9*Me,22+4*Me),C),ge.push(te),Ce.add(te)}Ce.divideScalar(se.count);let Ae=new qe;Ae.elements.fill(0);for(let Z of ge){let te=Z.clone().sub(Ce).toArray();for(let ce=0;ce<9;ce++)Ae.elements[ce]+=te[ce%3]*te[Math.floor(ce/3)]}Ae.invert();let B=Bt(0,0,1);for(let Z=0;Z<7;Z++)B.applyMatrix3(Ae).normalize();let W=new vt().setFromUnitVectors(B,Bt(0,1,0));W.premultiply(new vt().setFromEuler(new Xt(.094,$,.036*lt(k*4),"XYZ")));let D=Math.min(...ge.map(Z=>Z.applyQuaternion(W).y));return{q:W,x:J,z:V,bottom:D}}function O(z,k,J,V,$,se){var L;let{mesh:he,origin:ge,id:Ce}=z,ze=I(J,y+J),Ae=ze.q.multiply(M(1,V)),B=ge.clone().multiplyScalar(b(ze.h)).applyQuaternion(Ae).add(ze.tip);he.parent!==c&&c.add(he);let W=b(ze.h),D=k-J,Z=(L=z.landing)!=null?L:z.landing=N(z),te=W*(.79+61e-5*Z.z),ce=-302-.128*Z.z-Z.bottom*te,we=2.64+.26*lt(Ce*9),C=Math.min(1,D/we),Me=Ut(C,.68,1),Ie=Ze.lerp((C-.127*(1-Sd(-C/.127)))/.87305,1-2.86*(1-C)**2,Me);he.scale.setScalar(Ze.lerp(W,te,Ut(C,.31,1)));let _e=lt(Mi*C)*(1-Me),fe=lt(C*2*Mi+se),ke=V*_e*(43+30*fe)+23*_e*lt(11*C+Ce);he.position.set(Ze.lerp(B.x,Z.x,Ut(C,0,1))+ke+($-302.5-Z.x)*_e*.38,Ze.lerp(B.y,ce,Ie)+_e*(10*fe+7*lt(14*C)),Ze.lerp(B.z,Z.z,Ut(C,.25,1))+_e*124);let ye=x=>new vt().setFromEuler(new Xt(x*(Ce===10?-1:1)*3.4+.52*lt(Mi*x)*lt(8*x),V*1.25*lt(5*x)*lt(Mi*x),se*x*2.6+.31*lt(x*7))),Le=ye(1).multiply(Ae).invert().multiply(Z.q),$e=Math.max(0,(C-.66)/.34),Ke=C+.34*$e*$e*(1-$e);he.quaternion.copy(ye(Math.min(1,Ke))).multiply(Ae).multiply(new vt().slerp(Le,Ut(C,.55,1))),he.material.uniforms.shed.value=Ut(C,0,.51),he.material.uniforms.rest.value=Ut(C,.77,1)}function H(z,k){(innerWidth!==p||innerHeight!==S)&&w(),v===null&&(v=k);let J=k-v,V=Math.max(0,z-10);V===0&&(y=J);let $=Ut(z,0,7.95),{out:se,tip:he,h:ge,q:Ce}=I(V,V>0?y+V:J);r.value=J,o.value=.012+.98*$,a.value=Ut(V,.12,7.75),V||(R=z<10?.175+1.18*Ut(z,0,10):1.355-.49*(1-ps(Math.max(0,J-6.5)*.64))),l.value=Ze.lerp(R,1.58,Ut(V,0,1.7)),g.material.color.setRGB(.055-.043*ge,.019-.016*ge,.009-.006*ge);let ze=1-Ut(p/S,.61,1.09);c.position.x=-28-35*ze+(.5+ze)*27*ge,c.position.y=-10,c.rotation.z=.016*lt(J*.79)*(1-ge),u.position.copy(he),u.quaternion.copy(Ce),u.scale.setScalar(b(ge)),V!==T&&(f.place(se,!1),T=V);let Ae=ho(nh);for(let[B,{leaf:W,anchor:D}]of d.entries()){let Z=B<3,te=ho(D);Z&&te.sub(Ae).applyQuaternion(Ce).add(he),W.position.copy(te),W.rotation.set(.07*lt(J*.6+B)*(1-ge),.08*lt(J*.64+B)*(1-ge),Z?[.56,-.11,-.58][B]*ge:-.84*Ut(V,.84+B*.38,7.2)),W.material.uniforms.curl.value=.55*ge}for(let B of m){let{mesh:W,origin:D,drift:Z,id:te}=B,ce=W.material.uniforms;if(ce.curl.value=(.73+.38*lt(te*5))*ge,!Z)continue;let[we,C]=Z,Me=Ut(V,we-1.16,we);ce.curl.value+=Me*.53,V<=we?(W.parent!==u&&u.add(W),ce.shed.value=ce.rest.value=0,W.quaternion.copy(M(Me,C)),W.position.copy(D).applyQuaternion(W.quaternion),W.scale.setScalar(1)):O(B,V,...Z)}t.render(n,i)}return{show:H,dispose(){n.traverse(z=>{z.isMesh&&(z.geometry.dispose(),z.material.dispose())}),s.dispose(),t.dispose(),t.forceContextLoss(),e.replaceChildren()}}}async function Ed(){let s=new fi;return Promise.all(["window","arches","wings"].map(async e=>{let t=await s.loadAsync(e+".webp");return t.colorSpace=Mt,t.flipY=!1,t}))}function Ad(s,e,t,n,i,r,o){return s.updateMatrixWorld(),s.traverse(a=>{var u;let l=(u=a.material)==null?void 0:u.name;if(!(l!=null&&l.startsWith("LED_")))return;let c=Number(l.slice(-1));a.material.emissiveMap=e[c],a.userData.screen={n:c}}),()=>{s.traverse(a=>{if(!a.userData.screen)return;let l=a.userData.screen.n,c=a.material;c.needsUpdate=!0,Object.assign(c.uniforms,{age:t,loss:n,shineAt:i,entry:r,wind:o,panel:{value:l}}),c.vertexShader=`varying float worldX;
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
        `)})}}function Rd(s){let e=new Ot;e.name="SnowInterlude",e.visible=!1,e.renderOrder=20,s.scene.add(e);let t={seconds:{value:0},aspect:{value:1}},n=(c,u,h,f,d=ai)=>{let g=new it({uniforms:t,transparent:!0,depthTest:!1,depthWrite:!1,side:at,forceSinglePass:!0,blending:d,toneMapped:!1,vertexShader:u,fragmentShader:h}),_=new Je(c,g);_.layers.set(2),_.frustumCulled=!1,_.renderOrder=f,e.add(_)};s.camera.layers.enable(2),n(new gt(2,2),`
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
    }`,21);let i=3554,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,o=new Yn().copy(new gt(1,1,6,3)),a=[],l=[];for(let c=0;c<1670;c++)a.push(r(),r(),r(),r()),l.push(r(),r(),r(),r());return a.splice(0,12,.7,.85,.76,0,.81,.81,.44,.014,.86,.94,.27,.033),o.setAttribute("start",new At(new Float32Array(a),4)),o.setAttribute("beat",new At(new Float32Array(l),4)),o.instanceCount=a.length/4,n(o,`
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
    }`,22),c=>{e.visible=c>0&&c<11,t.seconds.value=c,t.aspect.value=innerWidth/innerHeight,o.instanceCount=Math.round(a.length*.25*Ze.clamp(.58+t.aspect.value*.32,.68,1))}}function Cd({createStage:s,GLTFLoader:e,time:t,sea:n}){if(location.hash==="#letter"){let A=document.querySelector("dialog");document.getElementById("progress").hidden=!0,Zc(A,()=>{},()=>location.replace(location.pathname+location.search)),document.getElementById("letter").click();return}let i=A=>document.getElementById(A),r=matchMedia("(prefers-reduced-motion: reduce)").matches,o=document.body,a=i("next"),l=i("words"),c=i("turn"),u=i("veil"),h=i("shade"),f=document.querySelector("dialog"),d=i("motion"),g=document.querySelector("nav"),_=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,m=dd(i("audio"),_),p={value:new Qe(0,0,1,0)},{report:S}=window.startup,v,y,T={rose:["\u201C\u4E71\u4E16\u603B\u662F\u6700\u4E0D\u7F3A\u8033\u8BED","\u54EA\u79CD\u7F8E\u4E3D\u4F1A\u5524\u6765\u5992\u5FCC\u201D"],wilt:["\u201C\u4F60\u5E76\u6CA1\u6709\u7F6A","\u6709\u7F6A\u662F\u8FD9\u4E16\u754C\u201D"],answer:["\u201C\u6700\u597D\u7684\u62A5\u590D\u662F\u7F8E\u4E3D\u201D"],dawn:["\u5C81\u6708\u5728\u9ED8\u6570\u4E09\u3001\u56DB\u3001\u4E94\u3001\u516D","\u7B2C\u516D\u5929\u4EE5\u540E"],snow:["\u6F2B\u5929\u98CE\u96EA\u6211\u966A\u4F60\u98A4\u6296","\u6211\u4EEC\u522B\u56DE\u5934"],stage:["\u201C\u6700\u7F8E\u7684\u76DB\u5F00\u662F\u53CD\u51FB\u201D"],reverse:["\u201C\u7231\u8FC7\u5C31\u4E0D\u673D\u201D"]},R,w,I,b="piano",M=0,P={value:0},N={value:0},O={value:0},H={value:0},z=!1,k=!1,J=0,V=0,$=0,se=!r,he,ge=()=>o.dataset.page,Ce=(A,j=0)=>{let ie=A==="lift"?T.dawn:T[A];i("audio").hidden=["loading","black","error"].includes(A),["loading","black","reverse","error"].includes(A)||m.cue(A);let xe=A==="snow"&&m.enabled()&&m.phrase;if(o.toggleAttribute("data-phrase",xe),xe&&(j=5370),o.dataset.page=A,l.hidden=!ie,l.style.opacity="",h.style.opacity="",ie&&A!=="lift")for(let[oe,re]of["poem","line"].entries()){let be=i(re),Be=ie[oe]||"";if(A==="rose"){let Xe=document.createElement("span");Xe.className="verse-quote",Xe.textContent=oe?"\u201D":"\u201C",oe?be.replaceChildren(Be.slice(0,-1),Xe):be.replaceChildren(Xe,Be.slice(1))}else be.textContent=Be;for(let Xe of be.getAnimations())Xe.cancel();be.style.animationName="none",be.offsetWidth,be.style.animationName=""}o.removeAttribute("data-can-lift"),a.hidden=!["rose","wilt","answer","dawn","snow"].includes(A),i("read").hidden=!["rose","dawn"].includes(A),i("read").textContent=A==="dawn"?"\u5411\u4E0A\u8F7B\u6ED1\uFF0C\u6216\u8F7B\u89E6\u62AC\u5934":"\u8F7B\u89E6\u753B\u9762\uFF0C\u7EE7\u7EED\u9605\u8BFB",a.setAttribute("aria-label",A==="dawn"?"\u62AC\u5934\u770B\u73AB\u7470":"\u9605\u8BFB\u4E0B\u4E00\u9875"),c.hidden=A!=="stage",M=performance.now()+(r?0:j),a.hidden||a.focus({preventScroll:!0,focusVisible:!1}),!c.hidden&&!c.disabled&&c.focus({preventScroll:!0,focusVisible:!1})},ze=A=>A*A*(3-2*A),Ae=(A,j,ie)=>ze(Math.min(1,Math.max(0,(A-j)/(ie-j)))),B=A=>new Promise(j=>setTimeout(j,r?0:A));function W(A,j,ie=!1){return r&&!ie?(j(1),Promise.resolve()):new Promise(xe=>{let oe,re=0;function be(Be){if(document.hidden){oe=0,requestAnimationFrame(be);return}oe&&(re+=Be-oe),oe=Be;let Xe=Math.min(1,re/A);j(Xe),Xe<1?requestAnimationFrame(be):xe()}requestAnimationFrame(be)})}let D=(A,j)=>{u.style.background=A,u.style.opacity=j},Z=Jn.piano;function te(){let{camera:A}=R;A.aspect=innerWidth/innerHeight,A.fov=Qf(Z,A.aspect),A.updateProjectionMatrix()}function ce(){let{r:A}=R;b==="roses"&&ge()!=="free"&&we(cr(1,innerWidth/innerHeight));let j=innerWidth*innerHeight,ie=ge()==="dawn"||b==="piano",xe=z?ie?149e4:85e4:_?ie?188e4:126e4:ie?42e5:305e4,oe=Math.min(z?ie?1.85:1.35:_?ie?2.1:1.85:2.45,Math.max(ie?1.46:1,devicePixelRatio),Math.sqrt(xe/j));Math.abs(A.getPixelRatio()-oe)>.01&&A.setPixelRatio(oe),A.setSize(innerWidth,innerHeight,!1),te(),v==null||v.resize(),Me()}function we(A){Z=A;let{camera:j,controls:ie}=R;j.position.fromArray(A.eye),ie.target.fromArray(A.look),j.lookAt(ie.target),te(),Me()}function C(A){if(!Object.prototype.hasOwnProperty.call(Jn,A))return;b=A;let{camera:j,controls:ie}=R;j.userData.here=["back","stand","rose"].includes(A),j.userData.aperture={piano:.05,roses:.05,rose:.16,stand:1.36,back:.68,keys:2.14,audience:.26,rest:1.78}[A],we(A==="roses"?cr(1,innerWidth/innerHeight):Jn[A]),ie.update(),v==null||v.reset(A);for(let xe of g.children)xe.setAttribute("aria-pressed",String(xe.dataset.camera===A))}function Me(){clearTimeout(J),!V&&w&&!document.hidden&&(V=requestAnimationFrame(Ie))}function Ie(A){if(V=0,!w||document.hidden||f.open||!["dawn","lift","light","stage","passage","reverse","free"].includes(ge())){$=0;return}if(se&&$){let ie=Math.min(.24,(A-$)*.001);N.value+=ie,["dawn","lift","light"].includes(ge())||(t.value+=ie)}$=se?A:0;let j=v==null?void 0:v.tick(A,se);R.paint(w),j?Me():se&&!k&&ge()!=="light"&&(z?J=setTimeout(Me,62):Me())}function _e(A){i("distance").style.opacity=A?1:0,w.traverse(j=>{(j.name.startsWith("S10_")||j.name==="SpotlightHalos")&&(j.visible=!A),j.name==="AudienceLights"&&(j.visible=!A),/^S05_/.test(j.name)&&!j.userData.screen&&(j.visible=!A||!/(Footlights|Ruby)/.test(j.name)),j.isReflector&&(j.forceUpdate=!0)}),A?R.camera.layers.disable(1):R.camera.layers.enable(1)}function fe(A){I=A,console.error(A);let j=i("opening"),ie=i("begin");j.classList.remove("gone"),j.classList.add("ready"),i("progress").hidden=!0,ie.hidden=!1,ie.textContent=/WebGL/i.test(String(A))?"\u4E09\u7EF4\u753B\u9762\u4E2D\u65AD\uFF0C\u8F7B\u89E6\u91CD\u8BD5":"\u52A0\u8F7D\u5931\u8D25\uFF0C\u8F7B\u89E6\u91CD\u8BD5",j.onclick=()=>location.reload()}async function ke(){try{let[A,j]=await Promise.all([bd(e).then(Xe=>(S("model"),Xe)),Ed().then(Xe=>(S("art"),Xe))]);R=s(),R.r.toneMappingExposure=1.15;let{r:ie,controls:xe,scene:oe}=R,re=ie.getContext(),be=re.getExtension("WEBGL_debug_renderer_info");z=be&&/swiftshader|llvmpipe|software|basic render/i.test(re.getParameter(be.UNMASKED_RENDERER_WEBGL)),z&&(ie.shadowMap.enabled=!1),xe.enabled=!1,ie.domElement.addEventListener("webglcontextlost",Xe=>{Xe.preventDefault(),fe(new Error("WebGL context lost"))}),ce();let Be=Ad(A.scene,j,N,P,p,O,H);w=R.prepare(A.scene,!0,!0,!0,!0),Be(),Kf(w),y=Rd(R),v=nd(R,w,i("touch"),()=>ge()==="free"&&!f.open,Me,me,Xe=>m.play(Xe),p,r,()=>{m.play(76,0,.32,2.6),m.play(81,.33,.27,2.7)},()=>m.play(79,0,.32,2.7)),oe.add(w),n.value=0,_e(!0),C("piano"),ie.shadowMap.needsUpdate=!0,R.paint(w),xe.addEventListener("change",Me),S("paint"),addEventListener("resize",ce),document.addEventListener("visibilitychange",()=>{$=0,Me()}),o.dataset.model="M4.1"}catch(A){fe(A)}}let ye=wd(),Le,$e=0,Ke=0,L=0;function x(A){Le&&(!document.hidden&&A*.001-Ke>($e===10?.04:.016)&&(Ke=A*.001,Le.show($e,r?0:Ke)),!r&&$e<18&&(L=requestAnimationFrame(x)))}async function F(){i("rose").hidden=!1;let A=await ye;if(Le=Td(A,i("rose")),Ke=0,$e=r?10:0,Le.show($e,0),ge()==="loading"){let j=i("opening"),ie=i("begin");i("progress").textContent="\u6B63\u5728\u52A0\u8F7D 100%",m.needsTap()?(i("progress").hidden=!0,ie.textContent=m.available()?"\u8F7B\u89E6\u5F00\u542F\u914D\u4E50\uFF0C\u8FDB\u5165\u821E\u53F0":"\u8F7B\u89E6\u8FDB\u5165\u821E\u53F0",ie.hidden=!1,j.classList.add("ready"),await new Promise(xe=>{j.onclick=()=>{j.onclick=null,m.unlock(),xe()}})):m.unlock(),j.classList.remove("ready"),j.classList.add("gone")}Ce("rose",8450),x(performance.now()),await W(6500,j=>{$e=j*10}),Le.show(10,Ke)}async function X(){Ce("wilt",9290),await W(8e3,A=>$e=10+8*A),Le.show(18,Ke)}async function K(){Ce("black"),await W(930,A=>D("#000",ze(A))),cancelAnimationFrame(L),Le.dispose(),Le=null,i("rose").hidden=!0,await B(750),Ce("answer",1950)}async function Y(){if(await W(600,A=>l.style.opacity=1-A),Ce("black"),I){fe(I);return}_e(!0),O.value=0,C("piano"),ce(),R.r.domElement.style.visibility="visible",k=!0,Ce("dawn",6200),Me(),await B(820),await W(5400,A=>{D("#000",1-ze(A)),i("distance").style.opacity=1-Ae(A,.45,1)*.67,r&&(l.style.opacity=1)}),o.dataset.canLift="yes",k=!1,Me()}async function le(){Ce("lift"),k=z,await W(4560,j=>{O.value=Ae(j,.08,1),we(cr(j,innerWidth/innerHeight))}),C("roses"),k=!1,await new Promise(j=>setTimeout(j,r?3800:3560)),await W(920,j=>l.style.opacity=1-j),Ce("light");let A=i("light");A.style.background="radial-gradient(ellipse 90% 110% at 76% 14%,#fffefc 4%,#f9f6ffee 48%,#edeefb33 96%)",r&&m.enabled()&&(P.value=.64,H.value=.85,y(6.48),Me(),await W(11e3,()=>{},!0)),await W(11600,j=>{let ie=11.6*j;P.value=Ae(ie,.18,4.28)*(1-Ae(ie,5.5,9.16)),H.value=Ae(ie,3.52,6.46)*(1-Ae(ie,8.04,11)),y(ie);let xe=Ae(ie,9.05,11.35),oe=76-5*xe,re=14+48*xe;A.style.background=`radial-gradient(ellipse 90% 110% at ${oe}% ${re}%,#fffefc 4%,#f9f6ffee 48%,#edeefb33 96%)`,A.style.opacity=xe,D("#fffefa",Ae(ie,10.03,11.55)),Me()}),A.style.opacity=0,y(0),Ce("snow",1850),O.value=2,_e(!1),C("audience"),ce(),R.paint(w)}async function ne(){k=!1,c.disabled=!r,Ce("stage"),Me(),await W(2460,A=>D("#fffefa",1-ze(A))),await B(4550),c.disabled=!1,c.focus({preventScroll:!0,focusVisible:!1})}async function de(){k=!1,Ce("passage"),await W(qc*1e3,A=>{R.camera.userData.aperture=.26+1.52*Ae(A,0,.4)-1.1*Ae(A,.6,.99),we($f(A))}),C("back"),m.cue("reverse"),$=0,await W(1710,A=>{n.value=.228*A*A*(1.52-.52*A),Me()}),Ce("reverse"),r&&await new Promise(A=>setTimeout(A,2820)),await W(5390,A=>{n.value=.228+.772*(A+.39*A*(1-A)),l.style.opacity=1-Ae(A,.46,.95),Me()}),Me(),await B(1620),pe()}function me(A=0){i("gesture").hidden||(i("gesture").hidden=!0,he=setTimeout(ae,A))}function ae(){clearTimeout(he),i("gesture").hidden=!0,i("letter").hidden=!1}function pe(){k=!1,Ce("free"),v.reset(b),i("explore").hidden=!1,i("gesture").hidden=!1,i("letter").hidden=!0,clearTimeout(he),Re(),Me()}function Re(){d.textContent=se?"\u6682\u505C\u52A8\u6001":"\u64AD\u653E\u52A8\u6001"}d.onclick=()=>{se=!se,Re(),$=0,Me()},g.onclick=A=>{let j=A.target.closest("button[data-camera]");ge()!=="free"||f.open||!j||(A.stopPropagation(),C(j.dataset.camera))},i("again").onclick=()=>{var A,j;clearTimeout(he),(j=(A=i("credits")).hidePopover)==null||j.call(A),v.replay(),R.controls.enabled=!1,$=0,P.value=0,N.value=0,O.value=0,H.value=0,p.value.set(0,0,1,0),y(0),m.cue("reset"),i("explore").hidden=!0,R.r.domElement.style.visibility="hidden",i("rose").hidden=!1,n.value=0,t.value=0,Ee=!0,F().catch(ie=>{Ce("error"),fe(ie)}).finally(()=>Ee=!1)};let Ee=!1;async function ve(){if(!(Ee||performance.now()<M)){Ee=!0;try{switch(ge()){case"rose":await X();break;case"wilt":await K();break;case"answer":await Y();break;case"dawn":await le();break;case"snow":await ne();break;case"stage":await de();break}}finally{Ee=!1}}}a.onclick=c.onclick=ve,Zc(f,()=>{v.release(),R.controls.enabled=!1},()=>{R.controls.enabled=!v.pinned(),$=0,Me()});let We=null;a.addEventListener("pointerdown",A=>{ge()==="dawn"&&(We=A.clientY)}),a.addEventListener("pointerup",A=>{ge()==="dawn"&&We!==null&&We-A.clientY>24&&ve(),We=null}),addEventListener("wheel",A=>{ge()==="dawn"&&Math.abs(A.deltaY)>6&&ve()},{passive:!0}),addEventListener("resize",()=>{Le&&r&&Le.show($e,0)}),Ce("loading"),Ee=!0,Promise.all([ke(),ye,m.ready]).then(()=>{if(!I)return F()}).catch(fe).finally(()=>Ee=!1)}var Id={type:"change"},sh={type:"start"},Ld={type:"end"},ul=new Vn,Pd=new en,lx=Math.cos(70*Ze.DEG2RAD),Nt=new U,rn=2*Math.PI,ft={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ih=1e-6,fl=class extends Zr{constructor(e,t=null){super(e,t),this.state=ft.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ui.ROTATE,MIDDLE:Ui.DOLLY,RIGHT:Ui.PAN},this.touches={ONE:Ni.ROTATE,TWO:Ni.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new vt,this._lastTargetPosition=new U,this._quat=new vt().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ks,this._sphericalDelta=new Ks,this._scale=1,this._panOffset=new U,this._rotateStart=new Fe,this._rotateEnd=new Fe,this._rotateDelta=new Fe,this._panStart=new Fe,this._panEnd=new Fe,this._panDelta=new Fe,this._dollyStart=new Fe,this._dollyEnd=new Fe,this._dollyDelta=new Fe,this._dollyDirection=new U,this._mouse=new Fe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=hx.bind(this),this._onPointerDown=cx.bind(this),this._onPointerUp=ux.bind(this),this._onContextMenu=_x.bind(this),this._onMouseWheel=px.bind(this),this._onKeyDown=mx.bind(this),this._onTouchStart=gx.bind(this),this._onTouchMove=vx.bind(this),this._onMouseDown=fx.bind(this),this._onMouseMove=dx.bind(this),this._interceptControlDown=xx.bind(this),this._interceptControlUp=yx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Id),this.update(),this.state=ft.NONE}update(e=null){let t=this.object.position;Nt.copy(t).sub(this.target),Nt.applyQuaternion(this._quat),this._spherical.setFromVector3(Nt),this.autoRotate&&this.state===ft.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=rn:n>Math.PI&&(n-=rn),i<-Math.PI?i+=rn:i>Math.PI&&(i-=rn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Nt.setFromSpherical(this._spherical),Nt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Nt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Nt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new U(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Nt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ul.origin.copy(this.object.position),ul.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ul.direction))<lx?this.object.lookAt(this.target):(Pd.setFromNormalAndCoplanarPoint(this.object.up,this.target),ul.intersectPlane(Pd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ih||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ih||this._lastTargetPosition.distanceToSquared(this.target)>ih?(this.dispatchEvent(Id),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?rn/60*this.autoRotateSpeed*e:rn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Nt.setFromMatrixColumn(t,0),Nt.multiplyScalar(-e),this._panOffset.add(Nt)}_panUp(e,t){this.screenSpacePanning===!0?Nt.setFromMatrixColumn(t,1):(Nt.setFromMatrixColumn(t,0),Nt.crossVectors(this.object.up,Nt)),Nt.multiplyScalar(e),this._panOffset.add(Nt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Nt.copy(i).sub(this.target);let r=Nt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/t.clientHeight),this._rotateUp(rn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/t.clientHeight),this._rotateUp(rn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Fe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function cx(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function hx(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function ux(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ld),this.state=ft.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function fx(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ui.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=ft.DOLLY;break;case Ui.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ft.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ft.ROTATE}break;case Ui.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ft.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ft.PAN}break;default:this.state=ft.NONE}this.state!==ft.NONE&&this.dispatchEvent(sh)}function dx(s){switch(this.state){case ft.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case ft.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case ft.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function px(s){this.enabled===!1||this.enableZoom===!1||this.state!==ft.NONE||(s.preventDefault(),this.dispatchEvent(sh),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Ld))}function mx(s){this.enabled!==!1&&this._handleKeyDown(s)}function gx(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Ni.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=ft.TOUCH_ROTATE;break;case Ni.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=ft.TOUCH_PAN;break;default:this.state=ft.NONE}break;case 2:switch(this.touches.TWO){case Ni.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=ft.TOUCH_DOLLY_PAN;break;case Ni.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=ft.TOUCH_DOLLY_ROTATE;break;default:this.state=ft.NONE}break;default:this.state=ft.NONE}this.state!==ft.NONE&&this.dispatchEvent(sh)}function vx(s){switch(this._trackPointer(s),this.state){case ft.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case ft.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case ft.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case ft.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=ft.NONE}}function _x(s){this.enabled!==!1&&s.preventDefault()}function xx(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function yx(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function rh(s,e){if(e===vc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===er||e===eo){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===er)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var po=class extends qn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new fh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new Eh(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=di.extractUrlBase(e);o=di.resolveURL(c,this.path)}else o=di.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ys(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Od){try{o[et.KHR_BINARY_GLTF]=new Ah(e)}catch(h){i&&i(h);return}r=JSON.parse(o[et.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Uh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case et.KHR_MATERIALS_UNLIT:o[h]=new hh;break;case et.KHR_DRACO_MESH_COMPRESSION:o[h]=new Rh(r,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:o[h]=new Ch;break;case et.KHR_MESH_QUANTIZATION:o[h]=new Ih;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Mx(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ch=class{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ne(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],kt);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ts(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Di(u),c.distance=h;break;case"spot":c=new Xr(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),$n(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},hh=class{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return It}extendParams(e,t,n){let i=[];e.color=new Ne(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],kt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Mt))}return Promise.all(i)}},uh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},fh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Fe(a,a)}return Promise.all(r)}},dh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},ph=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},mh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],kt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Mt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},gh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},vh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(a[0],a[1],a[2],kt),Promise.all(r)}},_h=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},xh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(a[0],a[1],a[2],kt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Mt)),Promise.all(r)}},yh=class{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Mh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},bh=class{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Sh=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},wh=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Th=class{constructor(e){this.name=et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}},Eh=class{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==bn.TRIANGLES&&c.mode!==bn.TRIANGLE_STRIP&&c.mode!==bn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let g of h){let _=new Ue,m=new U,p=new vt,S=new U(1,1,1),v=new Li(g.geometry,g.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&S.fromBufferAttribute(l.SCALE,y),v.setMatrixAt(y,_.compose(m,p,S));for(let y in l)if(y==="_COLOR_0"){let T=l[y];v.instanceColor=new At(T.array,T.itemSize,T.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);_t.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),d.push(v)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Od="glTF",fo=12,Dd={JSON:1313821514,BIN:5130562},Ah=class{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,fo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Od)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-fo,r=new DataView(e,fo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Dd.JSON){let c=new Uint8Array(e,fo+o,a);this.content=n.decode(c)}else if(l===Dd.BIN){let c=fo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Rh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Lh[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Lh[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=ur[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(let g in d.attributes){let _=d.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}h(d)},a,c,kt,f)})})}},Ch=class{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Ih=class{constructor(){this.name=et.KHR_MESH_QUANTIZATION}},dl=class extends ci{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,g=e*c,_=g-c,m=-2*d+3*f,p=d-f,S=1-m,v=p-f+h;for(let y=0;y!==a;y++){let T=o[_+y+a],R=o[_+y+l]*u,w=o[g+y+a],I=o[g+y]*u;r[y]=S*T+v*R+m*w+p*I}return r}},bx=new vt,Ph=class extends dl{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return bx.fromArray(r).normalize().toArray(r),r}},bn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ur={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ud={9728:zt,9729:$t,9984:_a,9985:js,9986:ss,9987:Pn},Nd={33071:Bn,33648:Ls,10497:Pi},oh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Lh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Sx={CUBICSPLINE:void 0,LINEAR:Ki,STEP:Zi},ah={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function wx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new _n({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Cn})),s.DefaultMaterial}function ms(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function $n(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Tx(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Ex(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ax(s){let e,t=s.extensions&&s.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+lh(t.attributes):e=s.indices+":"+lh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+lh(s.targets[n]);return e}function lh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Dh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Rx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Cx=new Ue,Uh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Mx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator!="undefined"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||n&&i<17||r&&o<98?this.textureLoader=new fi(this.options.manager):this.textureLoader=new qr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ys(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ms(r,a,i),$n(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(di.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=oh[i.type],a=ur[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Et(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=oh[i.type],c=ur[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,_,m;if(d&&d!==h){let p=Math.floor(f/d),S="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,v=t.cache.get(S);v||(_=new c(a,p*d,i.count*d/u),v=new Vs(_,d/u),t.cache.add(S,v)),m=new Hs(v,l,f%d/u,g)}else a===null?_=new c(i.count*l):_=new c(a,f,i.count*l),m=new Et(_,l,g);if(i.sparse!==void 0){let p=oh.SCALAR,S=ur[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,T=new S(o[1],v,i.sparse.count*p),R=new c(o[2],y,i.sparse.count*l);a!==null&&(m=new Et(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let w=0,I=T.length;w<I;w++){let b=T[w];if(m.setX(b,R[w*l]),l>=2&&m.setY(b,R[w*l+1]),l>=3&&m.setZ(b,R[w*l+2]),l>=4&&m.setW(b,R[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=Ud[f.magFilter]||$t,u.minFilter=Ud[f.minFilter]||Pn,u.wrapS=Nd[f.wrapS]||Pi,u.wrapT=Nd[f.wrapT]||Pi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==zt&&u.minFilter!==$t,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(_){let m=new Ct(_);m.needsUpdate=!0,f(m)}),t.load(di.resolveURL(h,r.path),g,void 0,d)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),$n(h,o),h.userData.mimeType=o.mimeType||Rx(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[et.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new qs,nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Xs,nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return _n}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[et.KHR_MATERIALS_UNLIT]){let h=i[et.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ne(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],kt),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Mt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=at);let u=r.alphaMode||ah.OPAQUE;if(u===ah.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===ah.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==It&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Fe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==It&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==It){let h=r.emissiveFactor;a.emissive=new Ne().setRGB(h[0],h[1],h[2],kt)}return r.emissiveTexture!==void 0&&o!==It&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Mt)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),$n(h,r),t.associations.set(h,{materials:e}),r.extensions&&ms(i,h,r),h})}createUniqueName(e){let t=pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Fd(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=Ax(c),h=i[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[et.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Fd(new qt,c,t),i[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?wx(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let _=u[d],m=o[d],p,S=c[d];if(m.mode===bn.TRIANGLES||m.mode===bn.TRIANGLE_STRIP||m.mode===bn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Lr(_,S):new Je(_,S),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===bn.TRIANGLE_STRIP?p.geometry=rh(p.geometry,eo):m.mode===bn.TRIANGLE_FAN&&(p.geometry=rh(p.geometry,er));else if(m.mode===bn.LINES)p=new Nr(_,S);else if(m.mode===bn.LINE_STRIP)p=new Ji(_,S);else if(m.mode===bn.LINE_LOOP)p=new Fr(_,S);else if(m.mode===bn.POINTS)p=new Or(_,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Ex(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),$n(p,r),m.extensions&&ms(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&ms(i,h[0],r),h[0];let f=new Ot;r.extensions&&ms(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new St(Ze.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new In(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),$n(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new Ue;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ur(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let d=i.channels[h],g=i.samplers[d.sampler],_=d.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,S=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",S)),c.push(g),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],_=h[3],m=h[4],p=[];for(let v=0,y=f.length;v<y;v++){let T=f[v],R=d[v],w=g[v],I=_[v],b=m[v];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let M=n._createAnimationTracks(T,R,w,I,b);if(M)for(let P=0;P<M.length;P++)p.push(M[P])}let S=new Gr(r,void 0,p);return $n(S,i),S})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Cx)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Gs:c.length>1?u=new Ot:c.length===1?u=c[0]:u=new _t,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),$n(u,r),r.extensions&&ms(n,u,r),r.matrix!==void 0){let h=new Ue;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Ot;n.name&&(r.name=i.createUniqueName(n.name)),$n(r,n),n.extensions&&ms(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[f,d]of i.associations)(f instanceof nn||f instanceof Ct)&&h.set(f,d);return u.traverse(f=>{let d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];Bi[r.path]===Bi.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Bi[r.path]){case Bi.weights:c=Gn;break;case Bi.rotation:c=Wn;break;case Bi.translation:case Bi.scale:c=Xn;break;default:n.itemSize===1?c=Gn:c=Xn;break}let u=i.interpolation!==void 0?Sx[i.interpolation]:Ki,h=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+Bi[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Dh(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Wn?Ph:dl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Ix(s,e,t){let n=e.attributes,i=new hn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),a.normalized){let u=Dh(ur[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new U,l=new U;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let _=Dh(ur[f.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Wt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Fd(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Lh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return nt.workingColorSpace!==kt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),$n(s,e),Ix(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Tx(s,e.targets,t):s})}var fr=class s extends Je{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new St;let n=this,i=t.color!==void 0?new Ne(t.color):new Ne(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||s.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new en,h=new U,f=new U,d=new U,g=new Ue,_=new U(0,0,-1),m=new Qe,p=new U,S=new U,v=new Qe,y=new Ue,T=this.camera,R=new tn(r,o,{samples:c,type:Ln}),w=new it({name:l.name!==void 0?l.name:"unspecified",uniforms:el.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});w.uniforms.tDiffuse.value=R.texture,w.uniforms.color.value=i,w.uniforms.textureMatrix.value=y,this.material=w,this.onBeforeRender=function(I,b,M){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(M.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(f,d),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(f),g.extractRotation(M.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(d),S.subVectors(f,_),S.reflect(h).negate(),S.add(f),T.position.copy(p),T.up.set(0,1,0),T.up.applyMatrix4(g),T.up.reflect(h),T.lookAt(S),T.far=M.far,T.updateMatrixWorld(),T.projectionMatrix.copy(M.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(T.projectionMatrix),y.multiply(T.matrixWorldInverse),y.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(T.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let N=T.projectionMatrix;v.x=(Math.sign(m.x)+N.elements[8])/N.elements[0],v.y=(Math.sign(m.y)+N.elements[9])/N.elements[5],v.z=-1,v.w=(1+N.elements[10])/N.elements[14],m.multiplyScalar(2/m.dot(v)),N.elements[2]=m.x,N.elements[6]=m.y,N.elements[10]=m.z+1-a,N.elements[14]=m.w,n.visible=!1;let O=I.getRenderTarget(),H=I.xr.enabled,z=I.shadowMap.autoUpdate;I.xr.enabled=!1,I.shadowMap.autoUpdate=!1,I.setRenderTarget(R),I.state.buffers.depth.setMask(!0),I.autoClear===!1&&I.clear(),I.render(b,T),I.xr.enabled=H,I.shadowMap.autoUpdate=z,I.setRenderTarget(O);let k=M.viewport;k!==void 0&&I.state.viewport(k),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return R},this.dispose=function(){R.dispose(),n.material.dispose()}}};fr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var dr=document.querySelector("#load"),zi=[[[0,1.48,31.6],[0,2.65,0],29.1],[[23,2.1,16],[3.75,5.55,-7],24.5],[[-3,6.4,1],[-5.8,7.7,-10.6],43],[[12.7,2.9,21.3],[.14,-.72,0],35],[[-4.42,1.78,4.95],[-.09,.8,0],49],[[5.41,1.06,5.19],[.15,.89,0],53],[[13,33,15],[0,1,-1],25],[[-2.68,1.59,-1.02],[.45,1.02,.95],23.5],[[-1.72,2.16,-5.68],[.18,1.33,1],23.2],[[-2.18,3.08,1.77],[-.06,.89,.119],47],[[1.99,1.58,2.37],[.675,.831,.317],61],[[6.1,.37,-2.25],[-4.2,6.26,-6.3],24]],bi={value:0},Bd={value:1};function Px(s){let e=[];s.updateMatrixWorld(!0),s.traverse(r=>{if(!r.isMesh||!r.name.startsWith("S10_Shaft"))return;let o=r.getWorldPosition(new U);e.push(o.x,o.y,o.z)});let t=new Yn().copy(new gt(2,2));t.setAttribute("fixture",new At(new Float32Array(e),3)),t.instanceCount=e.length/3;let n=new it({depthWrite:!1,transparent:!0,blending:mi,vertexShader:`attribute vec3 fixture;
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
    }`}),i=new Je(t,n);i.frustumCulled=!1,i.name="SpotlightHalos",s.add(i)}var Fh=()=>{dr.hidden=!1,dr.innerHTML='\u4E09\u7EF4\u753B\u9762\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u4F7F\u7528\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u7684 Edge \u6216 Chrome\u3002\u3000<a href="/front.png">\u770B\u6B63\u9762\u56FE</a>\u3000<a href="/stands.png">\u770B\u770B\u53F0\u56FE</a>'};function Oh(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}function Lx(s,e){let t=[],n=[],i=[],r=Oh(81),o=e?[[.52,24e-5,.003],[.91,62e-5,.005],[1,.0011,.009],[1,.002,.011]]:[[.84,.026,.049],[1,.057,.075],[1,.175,.064],[1,.68,.35]];s.updateMatrixWorld(!0);let a=new U,l=new U;s.traverse(f=>{if(!f.isMesh||!f.material.name.startsWith("Lantern_"))return;f.visible=!1;let d=+f.material.name.slice(-1),{index:g,attributes:{position:_}}=f.geometry;for(let m=0;m<g.count;m+=6){let p=new Set(g.array.subarray(m,m+6));l.set(0,0,0);for(let v of p)l.add(a.fromBufferAttribute(_,v));l.multiplyScalar(1/p.size);let S=a.distanceTo(l);l.applyMatrix4(f.matrixWorld),t.push(...l.toArray()),n.push(...o[d]),i.push(r()*6.28,S,r(),(.48+.55*r())*(d===0?.76:1))}});let c=new Yn().copy(new gt(2,2));c.setAttribute("centre",new At(new Float32Array(t),3)),c.setAttribute("tint",new At(new Float32Array(n),3)),c.setAttribute("lamp",new At(new Float32Array(i),4)),c.instanceCount=t.length/3;let u=new it({uniforms:{time:bi,sea:Bd,modern:{value:e}},depthWrite:!1,transparent:!0,blending:mi,vertexShader:`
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
      }`}),h=new Je(c,u);h.frustumCulled=!1,h.renderOrder=2,h.name="AudienceLights",s.add(h)}function Dx(s,e){let t=Oh(1216),n=new Yn().copy(new gt(1,1,6,2)),i=[],r=[];for(let l=0;l<(e?1280:885);l++){let c=(t()+t()+t()-1.5)*(e?5.4:4.98);i.push(c,t(),(t()-.49)*6.6,t()),r.push(.33+t()*.42,t()*6.28,e?.035+t()**2*.071:.048+t()**2*.089,t())}n.setAttribute("start",new At(new Float32Array(i),4)),n.setAttribute("motion",new At(new Float32Array(r),4)),n.instanceCount=i.length/4;let o=new it({side:at,uniforms:{time:bi,modern:{value:e}},vertexShader:`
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
       }`}),a=new Je(n,o);a.frustumCulled=!1,a.layers.set(1),s.add(a)}function Ux(s){let e={...fr.ReflectorShader,vertexShader:`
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
      }`},t=new fr(new gt(9.916,5.916),{textureWidth:640,textureHeight:480,multisample:0,shader:e,clipBias:1e-4});t.rotation.x=-Math.PI/2,t.position.y=.001;let n=t.onBeforeRender.bind(t),i=new Ue,r=new Ue;t.onBeforeRender=(o,a,l)=>{i.equals(l.matrixWorld)&&r.equals(l.projectionMatrix)&&!t.forceUpdate||(i.copy(l.matrixWorld),r.copy(l.projectionMatrix),n(o,a,l))},s.add(t)}function Nx(s){let e=s.emissiveMap;return e.anisotropy=8,new it({uniforms:{plate:{value:e},gain:{value:s.name==="LED_0"?1.34:1.2}},vertexShader:`varying vec2 v;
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
      }`})}function Fx(s){let e=s.geometry;e.computeBoundingBox();let t=-e.boundingBox.min.y,n=s.material.name==="Pearl",i=n?t:t*1.32,r=n?2.42:.39;return e.boundingSphere=new Wt(new U(0,-i*.5,0),i*.5+r*2),new it({side:Vt,transparent:!0,depthWrite:!1,blending:mi,uniforms:{extent:{value:i},radius:{value:r},power:{value:n?.053:.152}},vertexShader:`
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
      }`})}function Ox(s,e,t){return new it({transparent:!0,depthWrite:!1,blending:mi,uniforms:{modern:{value:t},amount:{value:s.name==="Pearl"?.045:.104},soft:{value:e}},vertexShader:`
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
      }`})}function Bx(s,e,t,n){let i=s.getContext(),r=i.getInternalformatParameter(i.RENDERBUFFER,i.RGBA16F,i.SAMPLES),o=new tn(1,1,{type:Ln,samples:r.length?2:0,depthTexture:new $i(1,1,Kn)}),a=new Fe,l=new li,c=new In(-1,1,1,-1,0,1),u={picture:{value:o.texture},depthMap:{value:o.depthTexture},clip:{value:new Fe(t.near,t.far)},resolution:{value:a},focus:{value:7},aperture:{value:0}},h=new it({depthTest:!1,depthWrite:!1,uniforms:u,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
      }`});return l.add(new Je(new gt(2,2),h)),()=>{var g;s.getDrawingBufferSize(a),o.setSize(a.x,a.y);let f=Math.max(.26,t.position.distanceTo(n.target));u.focus.value=f*(1-.14*Ze.smoothstep(f,3.15,3.45)*(1-Ze.smoothstep(f,3.85,4.6)));let d=Ze.smoothstep;u.aperture.value=(g=t.userData.aperture)!=null?g:5+3.5*d(f,1.7,2.3)+3.5*d(f,3.7,4.3)-8*d(f,8,10),s.setRenderTarget(o);try{s.render(e,t)}finally{s.setRenderTarget(null)}s.render(l,c)}}function zx(s){let e=Oh(722),t=[],n=[];function i(l,c,u,h,f,d,g){t.push(l,c,u,e()*6.28),n.push(h,f,d,g)}for(let l=0;l<24;l++)i(e()*14-7,-1.51+e()*.24,e()*8-4,1.55+e()*2.7,.29+e()*.32,.008+e()*.016,0);for(let l=0;l<16;l++){let c=e()*4.8;i((e()-.5)*4+c*.32,c+1.62,-1.8-c*.5,1.3+e()*2.35,1.35+e()*1.22,.012+e()*.029,1)}for(let l of[-1,1])for(let c=0;c<8;c++){let u=c*1.51;i(l*(u*.68+.55),u+1.4,-1.4-.55*u,2.34-u*.078,1.89,.031,1)}i(0,1.88,-2.3,2,2,.21,2),i(-.66,1.41,-2.45,.47,.45,.59,2);let r=new Yn().copy(new gt(2,2));r.setAttribute("seed",new At(new Float32Array(t),4)),r.setAttribute("setting",new At(new Float32Array(n),4)),r.instanceCount=t.length/4;let o=new it({depthWrite:!1,transparent:!0,blending:mi,uniforms:{time:bi},vertexShader:`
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
    }`}),a=new Je(r,o);a.frustumCulled=!1,a.renderOrder=3,a.layers.set(1),s.add(a)}function kx(){return new it({side:at,vertexShader:`varying vec3 p;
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
      }`})}function Vx(s,e){return new it({side:at,uniforms:{deck:{value:e},edge:{value:s.name==="Riser foil"}},vertexShader:`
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
      }`})}function zd(s,e){let t=new zs(256,{type:e.extensions.has("EXT_color_buffer_float")?Ln:un}),n=new Bs(.1,130,t);n.position.set(0,1.1,0);let i=new li;i.background=new Ne(1116952),i.add(new Zs(16771036,7682372,1.04)),s.updateMatrixWorld(!0);let r=[];s.traverse(o=>{if(!o.isMesh)return;if(/^S0[234]_/.test(o.name)){o.material.isMeshStandardMaterial&&o.material.envMapIntensity>0&&r.push(o.material);return}if(!o.visible||o.isReflector||!o.layers.test(n.layers))return;let a=new Je(o.geometry,o.material);a.matrix.copy(o.matrixWorld),a.matrixAutoUpdate=!1,a.frustumCulled=o.frustumCulled,i.add(a)});for(let[o,a,l,c,u,h]of[[-2.5,4.8,-1,5,.19,4.2],[1,5,2,4,.38,2.2],[-3,2.4,3,.39,2,2.8],[3,2.1,-2,.31,2.7,3.1]]){let f=new Je(new gt(c,u),new It({side:at}));f.material.color.setRGB(h,h*.94,h*.9),f.position.set(o,a,l),f.lookAt(n.position),i.add(f)}n.update(e,i);for(let o of r)o.envMap=t.texture,o.needsUpdate=!0;for(let o of i.children)o.isMesh&&o.geometry.type==="PlaneGeometry"&&(o.geometry.dispose(),o.material.dispose());s.userData.environment=t}function Hx(s,e){if(e.envMapIntensity=0,e.name==="Poppy | lacquer"&&(e=new Yt({color:12256279,metalness:.19,roughness:.23,clearcoat:1,clearcoatRoughness:.073,envMapIntensity:1.32,side:at}),s.material=e),e.name==="Lid"||e.name==="Acrylic | proxy"){let n=e.name==="Lid";e.color.setRGB(.32,.412,.59),e.emissive.setRGB(.032,.046,.057),e.opacity=n?.084:.131,e.metalness=.35,e.roughness=.094,e.envMapIntensity=1.55,e.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
        float fresnel=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),3.);
        float light=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
        diffuseColor.a=clamp(diffuseColor.a+fresnel*.42+.22*smoothstep(.44,1.5,light),0.,.82);
        outgoingLight+=vec3(.19,.24,.33)*fresnel;
        #include <opaque_fragment>`)},s.renderOrder=n?5:4}e.name==="Silver edge"&&(e.emissiveIntensity=.84,e.metalness=.62,e.envMapIntensity=2),e.name==="Dew"&&(e.envMapIntensity=1.9,e.metalness=.71,e.roughness=.113,e.emissive.setRGB(.144,.185,.249)),["Chrome","Satin gold","Music wire","Ebony","Aged brass","Ivory keys"].includes(e.name)&&(e.envMapIntensity=1.44),e.name==="Leather"&&(e.roughness=.48,e.envMapIntensity=.59);let t=e.name.startsWith("Leaf ");(t||e.name.startsWith("Silk "))&&(e.roughness=t?.47:.565,t?e.color.multiply(new Ne(.57,.84,.94)):e.color.multiply(new Ne(1.14,.83,.85)),e.customProgramCacheKey=()=>t?"fine-leaf":"fine-rose",e.onBeforeCompile=n=>{n.uniforms.swayTime=bi,n.vertexShader=`uniform float swayTime; varying vec2 detailUV;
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
        #include <opaque_fragment>`)})}var Nh=[{name:"\u82B1\u85E4",start:0,view:10,portrait:1.85,from:[[1.36,1.28,1.49],[.658,1.055,.32],76],to:zi[10]},{name:"\u94A2\u7434",start:6,view:4,portrait:1.38,from:[[-3.5,1.48,3.18],[-.09,.94,.08],46],to:[[-4.48,1.77,5.95],[-.1,.89,0],48]},{name:"\u76DB\u653E",start:13,view:0,portrait:1.05,from:[[0,.65,20.2],[0,2.35,0],26],to:zi[0]},{name:"\u56DE\u671B",start:19,view:8,portrait:1.46,from:zi[7],to:zi[8]}];function Gx(s,e,t,n){let[i,r,o]=t.from,[a,l,c]=t.to,u=Ze.smoothstep(n,0,1),h=(g,_)=>Ze.lerp(g,_,u),f=s.position;if(f.set(h(i[0],a[0]),h(i[1],a[1]),h(i[2],a[2])),t.view===8){let g=h(Math.hypot(i[0],i[2]),Math.hypot(a[0],a[2])),_=h(Math.atan2(i[2],i[0]),Math.atan2(a[2],a[0]));f.x=g*Math.cos(_),f.z=g*Math.sin(_)}e.set(h(r[0],l[0]),h(r[1],l[1]),h(r[2],l[2])),s.lookAt(e);let d=1-Ze.smoothstep(s.aspect,.55,1.35);return h(o,c)*Ze.lerp(1,t.portrait,d)}function kd(){let s=new sr({antialias:!0,alpha:!1,powerPreference:"default"});document.body.prepend(s.domElement),s.toneMapping=ma,s.toneMappingExposure=1.04,s.setClearColor(328456),s.shadowMap.enabled=!0,s.shadowMap.type=aa,s.shadowMap.autoUpdate=!1;let e=new li,t=new St(40,1,.04,160);t.layers.enable(1);let n=new fl(t,s.domElement);n.minDistance=.26,n.maxDistance=65,n.maxPolarAngle=Math.PI*.91,n.zoomSpeed=1.25;let i=new Zs(16771816,6570822,.49),r=new ts(16771287,1.22);r.position.set(-4,8,6),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-5.5,right:5.5,top:5,bottom:-5,near:1,far:21}),r.shadow.mapSize.set(1024,1024),r.shadow.normalBias=.007;let o=new Di(14344191,47,9);o.position.set(1,4,-2);let a=new Di(16767942,34,8);a.position.set(-2,4,2),e.add(i,r,o,a);let c=s.extensions.has("EXT_color_buffer_float")&&s.extensions.has("OES_texture_float_linear")?Bx(s,e,t,n):null;function u(){let d=t.position,g=Math.max(Math.abs(d.x)-5,Math.abs(d.z)-3);if(t.userData.here)return;let _=Ze.lerp(.078,-2,Ze.smoothstep(g,0,1.35));d.y<_&&(d.y=_,t.lookAt(n.target))}function h(d){u(),d!=null&&d.userData.modern&&c?c():s.render(e,t)}function f(d,g,_,m,p){return d.userData.detail=m,d.userData.modern=_,d.userData.live=g,d.traverse(S=>{if(!S.isMesh)return;let v=S.material;if(S.name.startsWith("S10_Shaft")){S.material=p?Fx(S):Ox(v,g,_);return}if(_){if(v.name==="Riser satin"||v.name==="Riser foil"){S.material=Vx(v,S.name==="S01_Deck");return}if(v.name==="Footlights"){S.material=new It({color:16772071});return}if(v.name==="Lift line"&&(v.emissive.setRGB(1,.88,.82),v.emissiveIntensity=2.7),v.name==="Apron slate"){S.material=kx();return}v.name==="Stage rail"&&(v.emissiveIntensity=.36),v.name==="Stage line"&&(v.emissiveIntensity=.55),v.name==="Stage skirt"&&(v.emissive.setRGB(.012,.004,.012),v.emissiveIntensity=.6)}if(g){if(v.name==="Paper"){S.visible=!1;return}if(v.name.startsWith("LED_")){S.material=Nx(v);return}if(v.name==="Dew"&&(v.emissive.setRGB(.26,.29,.4),v.roughness=.19,v.metalness=.43),v.name==="Lid"&&(v.color.setRGB(.41,.52,.67),v.emissive.setRGB(.18,.22,.32),v.roughness=.16,v.opacity=.118,S.renderOrder=4),v.name==="Balcony"){S.material=new it({side:at,vertexShader:`varying vec3 p;
              void main(){p=(modelMatrix*vec4(position,1.)).xyz;
              gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,uniforms:{modernLighting:{value:_}},fragmentShader:`varying vec3 p;
              uniform bool modernLighting;
              void main(){
                float az=atan(p.x,(p.z-2.)/1.14);
                float beams=pow(max(.0,cos(az*58.)),13.);
                float canopy=smoothstep(15.5,17.,p.y);
                float value=p.y>15.?(.12+.78*(1.-canopy))*(1.-.73*beams):.31;
                gl_FragColor=vec4((modernLighting?vec3(.057,.0003,.0011):vec3(.30,.035,.066))*value,1.);
              }`});return}if(S.name==="S01_Floor"||v.name==="Seat"||v.name==="Terrace"){S.material=new It({color:v.name==="Seat"?1574671:591115,side:at});return}}v.side=at,v.transparent&&(v.depthWrite=!1,v.forceSinglePass=!0),v.name==="Acrylic | proxy"&&(v.opacity=g?.104:.18,v.emissive.setRGB(.28,.33,.43),v.polygonOffset=!0,v.polygonOffsetFactor=-1,v.polygonOffsetUnits=-1),v.name==="Bell glass"&&(v.opacity=.042),v.name==="Rose | LED"&&(v.color.setRGB(.68,.001,.006),v.roughness=.44,v.metalness=.1),v.name==="Petal crimson"&&(v.emissive.setRGB(.46,.009,.004),v.color.setRGB(.26,.002,.003)),(v.name==="Ruby"||v.name.startsWith("Red dots"))&&(v.toneMapped=!1),v.name==="Poppy | lacquer"&&(v.metalness=.22,v.roughness=.32,v.color.setRGB(.4,.003,.008)),(v.name==="Obsidian"||v.name==="Display velvet")&&(v.roughness=.72),v.name==="Aged brass"&&(v.metalness=.43,v.emissive.setRGB(.036,.013,.002)),v.name==="Footlights"&&(v.emissive.setRGB(1,.61,.26),v.emissiveIntensity=1.2,v.color.setRGB(.34,.15,.05)),v.name==="Gold leaf"&&v.emissive.setRGB(.029,.038,.008),v.name==="Ruby"&&(v.emissiveIntensity=1.4),v.name==="Brushed copper"&&(v.metalness=.15),v.name==="Paper"&&(v.emissiveIntensity=.64),m&&/^S0[234]/.test(S.name)&&Hx(S,v),/^S0[234]/.test(S.name)&&!v.transparent&&(S.castShadow=!0),S.receiveShadow=/^S0[1234]/.test(S.name)}),g&&(Px(d),Lx(d,_),Dx(d,_),Ux(d)),_&&zx(d),m&&zd(d,s),d}return{r:s,scene:e,camera:t,controls:n,paint:h,prepare:f}}function Wx(){let{r:s,scene:e,camera:t,controls:n,paint:i,prepare:r}=kd(),o=()=>i(c),a,l=0,c,u=0,h=0,f=document.querySelector("#pause"),d=!matchMedia("(prefers-reduced-motion: reduce)").matches;function g(){f.textContent=d?"\u6682\u505C\u52A8\u6001":"\u64AD\u653E\u52A8\u6001",f.hidden=l>3}let _=document.querySelector("#watch"),m=document.querySelector("#film"),p=document.querySelector("#playFilm"),S=document.querySelector("#seekFilm"),v=document.querySelector("#chapter"),y=document.querySelector("#filmTime"),T=Number(S.max),R=B=>"0:"+String(Math.floor(B)).padStart(2,"0"),w=null,I;function b(){m.classList.remove("quiet"),clearTimeout(I),w!=null&&w.running&&(I=setTimeout(()=>m.classList.add("quiet"),2400))}function M(B){w.running=B,h=0,p.textContent=B?"\u6682\u505C":w.at===T?"\u91CD\u64AD":"\u7EE7\u7EED",b(),z()}function P(B){t.fov=360/Math.PI*Math.atan(18/B/Math.min(t.aspect,1.65)*1.055),t.updateProjectionMatrix()}function N(){var C,Me;let{at:B}=w,W=Nh.findLastIndex(Ie=>Ie.start<=B),D=Nh[W],Z=(Me=(C=Nh[W+1])==null?void 0:C.start)!=null?Me:T,te=(B-D.start)/(Z-D.start),ce=Gx(t,n.target,D,te);P(ce),bi.value=B,s.domElement.style.opacity=B<1.1?String(.18+.82*Ze.smoothstep(B,0,1.1)):"",v.textContent!==D.name&&(v.textContent=D.name),S.value=String(B),S.style.setProperty("--at",100*B/T+"%");let we=R(B)+" / "+R(T);y.textContent!==we&&(y.textContent=we,S.setAttribute("aria-valuetext",we)),w.focal=ce,w.view=D.view}_.onclick=()=>{w||l!==0||!dr.hidden||(w={at:0,eye:t.position.clone(),target:n.target.clone(),time:bi.value},n.enabled=!1,document.body.classList.add("screening"),m.hidden=!1,M(!0),N(),_.matches(":focus-visible")&&p.focus({preventScroll:!0}))};function O(B){if(!w)return;B&&N();let W=w;w=null,clearTimeout(I),m.hidden=!0,document.body.classList.remove("screening"),s.domElement.style.opacity="",B?($(W.view),k=W.focal):(t.position.copy(W.eye),n.target.copy(W.target),bi.value=W.time),n.enabled=!0,n.update(),h=0,J(),_.focus({preventScroll:!0})}document.querySelector("#exitFilm").onclick=()=>O(!1),document.querySelector("#stay").onclick=()=>O(!0),p.onclick=()=>{w.at===T&&(w.at=0),M(!w.running)},S.oninput=()=>{w.at=S.valueAsNumber,M(!1)},s.domElement.addEventListener("click",()=>{w&&p.click()}),document.addEventListener("pointermove",()=>{w&&b()}),document.addEventListener("keydown",B=>{w&&(b(),B.key==="Escape"&&O(!1),B.code==="Space"&&B.target.tagName!=="BUTTON"&&(B.preventDefault(),B.repeat||p.click()))});function H(B){a=0,!document.hidden&&(w?(w.running&&(h&&(w.at=Math.min(T,w.at+(B-h)*.001)),h=B,w.at===T?M(!1):z()),N()):d&&l<4&&(c!=null&&c.userData.live)?(bi.value+=h?Math.min(.5,(B-h)*.001):0,h=B,z()):h=0,o())}f.onclick=()=>{d=!d,g(),z()},document.addEventListener("visibilitychange",()=>{h=0,document.hidden||z()});function z(){a||(a=requestAnimationFrame(H))}let k;function J(){s.setPixelRatio(Math.min(devicePixelRatio,1.55,Math.sqrt(19e5/(innerWidth*innerHeight)))),s.setSize(innerWidth,innerHeight,!1),t.aspect=innerWidth/innerHeight,w||P(k),z()}let V=[...document.querySelectorAll("#view button")];function $(B){u=B,V.forEach((W,D)=>W.setAttribute("aria-pressed",D===B))}function se(B){$(B);let[W,D]=zi[B];k=zi[B][2],t.position.fromArray(W),n.target.fromArray(D),n.update(),J()}V.forEach((B,W)=>B.onclick=()=>se(W===zi.length?u:W)),n.addEventListener("change",z),addEventListener("resize",J),matchMedia("(pointer:coarse)").matches&&(document.querySelector("#info").textContent="\u5355\u6307\u65CB\u8F6C\u3000\xB7\u3000\u53CC\u6307\u7F29\u653E\u6216\u79FB\u52A8"),se(4);let he=[],ge=new po,Ce=["M4.1","M4","M3","M2","M1.1","M1"],ze=[...document.querySelectorAll("#version button")];async function Ae(B){var W;_.hidden=!0,l=B,h=0,g(),dr.hidden=!1,dr.textContent="\u6B63\u5728\u6253\u5F00\u821E\u53F0\u2026",ze.forEach((D,Z)=>D.setAttribute("aria-pressed",Z===B));try{(W=he[B])!=null||(he[B]=ge.loadAsync("/stage-"+Ce[B]+".glb").then(Z=>r(Z.scene,B<4,B<3,B<2,B===0)));let D=await he[B];if(B!==l)return;c&&e.remove(c),c=D,e.add(D),s.shadowMap.needsUpdate=!0,o(),dr.hidden=!0,_.hidden=B!==0,document.body.dataset.model=Ce[B],z()}catch(D){he[B]=null,console.error(D),B===l&&Fh()}}ze.forEach((B,W)=>B.onclick=()=>Ae(W)),Ae(0),s.domElement.addEventListener("webglcontextlost",()=>{O(!1),_.hidden=!0,Fh()}),s.domElement.addEventListener("webglcontextrestored",async()=>{var B;for(let W of he){let D=await(W==null?void 0:W.catch(()=>null));D&&(D.traverse(Z=>{Z.isReflector&&(Z.forceUpdate=!0)}),D.userData.detail&&((B=D.userData.environment)==null||B.dispose(),zd(D,s)))}Ae(l)})}if(document.body.id==="story")Cd({createStage:kd,GLTFLoader:po,presets:zi,time:bi,sea:Bd});else try{Wx()}catch(s){console.error(s),Fh()}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.2
  *)
*/
