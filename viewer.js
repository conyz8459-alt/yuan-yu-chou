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
(()=>{var Xh=Uint8Array.fromBase64||(()=>{for(var s=new Uint8Array(128),e=0;e<64;e++)s[e<26?e+65:e<52?e+71:e<62?e-4:e*4-205]=e;return t=>{for(var n=t.length,i=new Uint8Array((n-(t[n-1]=="=")-(t[n-2]=="="))*3/4|0),r=0,o=0;r<n;){var a=s[t.charCodeAt(r++)],l=s[t.charCodeAt(r++)],c=s[t.charCodeAt(r++)],u=s[t.charCodeAt(r++)];i[o++]=a<<2|l>>4,i[o++]=l<<4|c>>2,i[o++]=c<<6|u}return i}})();var Fi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Oi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Pu=0,oc=1,Du=2;var ac=1,ha=2,Kn=3,Ln=0,Wt=1,at=2,gi=0,ci=1,vi=2,lc=3,cc=4,Iu=5,Ii=100,Lu=101,Uu=102,Nu=103,Fu=104,Ou=200,Bu=201,zu=202,ku=203,qo=204,Yo=205,Vu=206,Hu=207,Gu=208,Wu=209,Xu=210,qu=211,Yu=212,Zu=213,$u=214,ua=0,fa=1,da=2,Zi=3,pa=4,ma=5,ga=6,va=7,hc=0,ju=1,Ku=2,xi=0,Ju=1,Qu=2,ef=3,tf=4,nf=5,sf=6,xa=7,Zl="attached",rf="detached",uc=300,is=301,ss=302,_a=303,ya=304,Jr=306,Li=1e3,Vn=1001,Us=1002,Ht=1003,Ma=1004;var rs=1005;var nn=1006,Js=1007;var Nn=1008;var mn=1009,fc=1010,dc=1011,Qs=1012,ba=1013,Jn=1014,Sn=1015,Fn=1016,Sa=1017,Ta=1018,er=1020,pc=35902,mc=35899,gc=1021,vc=1022,gn=1023,Ns=1026,tr=1027,wa=1028,Ea=1029,xc=1030,Aa=1031;var Ra=1033,Qr=33776,eo=33777,to=33778,no=33779,Ca=35840,Pa=35841,Da=35842,Ia=35843,La=36196,Ua=37492,Na=37496,Fa=37808,Oa=37809,Ba=37810,za=37811,ka=37812,Va=37813,Ha=37814,Ga=37815,Wa=37816,Xa=37817,qa=37818,Ya=37819,Za=37820,$a=37821,ja=36492,Ka=36494,Ja=36495,Qa=36283,el=36284,tl=36285,nl=36286;var $i=2300,ji=2301,Xo=2302,$l=2400,jl=2401,Kl=2402,of=2500;var _c=0,io=1,nr=2,af=3200,lf=3201;var yc=0,cf=1,_i="",xt="srgb",Gt="srgb-linear",Rr="linear",ht="srgb";var Yi=7680;var Jl=519,hf=512,uf=513,ff=514,Mc=515,df=516,pf=517,mf=518,gf=519,Zo=35044,bc=35048;var Sc="300 es",Dn=2e3,Cr=2001;var Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qh=1234567,Er=Math.PI/180,Ki=180/Math.PI;function In(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[s&255]+qt[s>>8&255]+qt[s>>16&255]+qt[s>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function Ze(s,e,t){return Math.max(e,Math.min(t,s))}function Tc(s,e){return(s%e+e)%e}function $d(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function jd(s,e,t){return s!==e?(t-s)/(e-s):0}function Ar(s,e,t){return(1-t)*s+t*e}function Kd(s,e,t,n){return Ar(s,e,1-Math.exp(-t*n))}function Jd(s,e=1){return e-Math.abs(Tc(s,e*2)-e)}function Qd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function ep(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function tp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function np(s,e){return s+Math.random()*(e-s)}function ip(s){return s*(.5-Math.random())}function sp(s){s!==void 0&&(qh=s);let e=qh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function rp(s){return s*Er}function op(s){return s*Ki}function ap(s){return(s&s-1)===0&&s!==0}function lp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function cp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function hp(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*h,l*f,a*c);break;case"YZY":s.set(l*f,a*u,l*h,a*c);break;case"ZXZ":s.set(l*h,l*f,a*u,a*c);break;case"XZX":s.set(a*u,l*g,l*d,a*c);break;case"YXY":s.set(l*d,a*u,l*g,a*c);break;case"ZYZ":s.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Pn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ct(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var $e={DEG2RAD:Er,RAD2DEG:Ki,generateUUID:In,clamp:Ze,euclideanModulo:Tc,mapLinear:$d,inverseLerp:jd,lerp:Ar,damp:Kd,pingpong:Jd,smoothstep:Qd,smootherstep:ep,randInt:tp,randFloat:np,randFloatSpread:ip,seededRandom:sp,degToRad:rp,radToDeg:op,isPowerOfTwo:ap,ceilPowerOfTwo:lp,floorPowerOfTwo:cp,setQuaternionFromProperEuler:hp,normalize:ct,denormalize:Pn},Oe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==f||c!==d||u!==g){let m=1-a,p=l*f+c*d+u*g+h*x,S=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let w=Math.sqrt(v),E=Math.atan2(w,p*S);m=Math.sin(m*E)/w,a=Math.sin(a*E)/w}let y=a*S;if(l=l*m+f*y,c=c*m+d*y,u=u*m+g*y,h=h*m+x*y,m===1-a){let w=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=w,c*=w,u*=w,h*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-a*d,e[t+2]=c*g+u*d+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xl.copy(this).projectOnVector(e),this.sub(xl)}reflect(e){return this.sub(xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xl=new U,Yh=new yt,qe=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],x=i[0],m=i[3],p=i[6],S=i[1],v=i[4],y=i[7],w=i[2],E=i[5],A=i[8];return r[0]=o*x+a*S+l*w,r[3]=o*m+a*v+l*E,r[6]=o*p+a*y+l*A,r[1]=c*x+u*S+h*w,r[4]=c*m+u*v+h*E,r[7]=c*p+u*y+h*A,r[2]=f*x+d*S+g*w,r[5]=f*m+d*v+g*E,r[8]=f*p+d*y+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,g=t*h+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(i*c-u*n)*x,e[2]=(a*n-i*o)*x,e[3]=f*x,e[4]=(u*t-i*l)*x,e[5]=(i*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(_l.makeScale(e,t)),this}rotate(e){return this.premultiply(_l.makeRotation(-e)),this}translate(e,t){return this.premultiply(_l.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_l=new qe;function wc(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Fs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function vf(){let s=Fs("canvas");return s.style.display="block",s}var Zh={};function Os(s){s in Zh||(Zh[s]=!0,console.warn(s))}function xf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var $h=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jh=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function up(){let s={enabled:!0,workingColorSpace:Gt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ht&&(i.r=li(i.r),i.g=li(i.g),i.b=li(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(i.r=Ls(i.r),i.g=Ls(i.g),i.b=Ls(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===_i?Rr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Os("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Os("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Gt]:{primaries:e,whitePoint:n,transfer:Rr,toXYZ:$h,fromXYZ:jh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:$h,fromXYZ:jh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}}),s}var tt=up();function li(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ls(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var _s,$o=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_s===void 0&&(_s=Fs("canvas")),_s.width=e.width,_s.height=e.height;let i=_s.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=_s}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Fs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=li(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(li(t[n]/255)*255):t[n]=li(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},fp=0,Bs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=In(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(yl(i[o].image)):r.push(yl(i[o]))}else r=yl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function yl(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?$o.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var dp=0,Ml=new U,Rt=class s extends Gn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Vn,i=Vn,r=nn,o=Nn,a=gn,l=mn,c=s.DEFAULT_ANISOTROPY,u=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=In(),this.name="",this.source=new Bs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ml).x}get height(){return this.source.getSize(Ml).y}get depth(){return this.source.getSize(Ml).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Li:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case Us:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Li:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case Us:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=uc;Rt.DEFAULT_ANISOTROPY=1;var Je=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,y=(d+1)/2,w=(p+1)/2,E=(u+f)/4,A=(h+x)/4,P=(g+m)/4;return v>y&&v>w?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=E/n,r=A/n):y>w?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=E/i,r=P/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=A/r,i=P/r),this.set(n,i,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(h-x)/S,this.z=(f-u)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jo=class extends Gn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Je(0,0,e,t),this.scissorTest=!1,this.viewport=new Je(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Rt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Bs(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends jo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Pr=class extends Rt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ko=class extends Rt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yo.copy(n.boundingBox)),yo.applyMatrix4(e.matrixWorld),this.union(yo)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xr),Mo.subVectors(this.max,xr),ys.subVectors(e.a,xr),Ms.subVectors(e.b,xr),bs.subVectors(e.c,xr),wi.subVectors(Ms,ys),Ei.subVectors(bs,Ms),Gi.subVectors(ys,bs);let t=[0,-wi.z,wi.y,0,-Ei.z,Ei.y,0,-Gi.z,Gi.y,wi.z,0,-wi.x,Ei.z,0,-Ei.x,Gi.z,0,-Gi.x,-wi.y,wi.x,0,-Ei.y,Ei.x,0,-Gi.y,Gi.x,0];return!bl(t,ys,Ms,bs,Mo)||(t=[1,0,0,0,1,0,0,0,1],!bl(t,ys,Ms,bs,Mo))?!1:(bo.crossVectors(wi,Ei),t=[bo.x,bo.y,bo.z],bl(t,ys,Ms,bs,Mo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ni=[new U,new U,new U,new U,new U,new U,new U,new U],An=new U,yo=new pn,ys=new U,Ms=new U,bs=new U,wi=new U,Ei=new U,Gi=new U,xr=new U,Mo=new U,bo=new U,Wi=new U;function bl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Wi.fromArray(s,r);let a=i.x*Math.abs(Wi.x)+i.y*Math.abs(Wi.y)+i.z*Math.abs(Wi.z),l=e.dot(Wi),c=t.dot(Wi),u=n.dot(Wi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var pp=new pn,_r=new U,Sl=new U,Zt=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):pp.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_r.subVectors(e,this.center);let t=_r.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(_r,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_r.copy(e.center).add(Sl)),this.expandByPoint(_r.copy(e.center).sub(Sl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ii=new U,Tl=new U,So=new U,Ai=new U,wl=new U,To=new U,El=new U,Wn=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Tl.copy(e).add(t).multiplyScalar(.5),So.copy(t).sub(e).normalize(),Ai.copy(this.origin).sub(Tl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(So),a=Ai.dot(this.direction),l=-Ai.dot(So),c=Ai.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Tl).addScaledVector(So,f),d}intersectSphere(e,t){ii.subVectors(e.center,this.origin);let n=ii.dot(this.direction),i=ii.dot(ii)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,i,r){wl.subVectors(t,e),To.subVectors(n,e),El.crossVectors(wl,To);let o=this.direction.dot(El),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ai.subVectors(this.origin,e);let l=a*this.direction.dot(To.crossVectors(Ai,To));if(l<0)return null;let c=a*this.direction.dot(wl.cross(Ai));if(c<0||l+c>o)return null;let u=-a*Ai.dot(El);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class s{constructor(e,t,n,i,r,o,a,l,c,u,h,f,d,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,h,f,d,g,x,m)}set(e,t,n,i,r,o,a,l,c,u,h,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ss.setFromMatrixColumn(e,0).length(),r=1/Ss.setFromMatrixColumn(e,1).length(),o=1/Ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,x=c*h;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mp,e,gp)}lookAt(e,t,n){let i=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Ri.crossVectors(n,fn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Ri.crossVectors(n,fn)),Ri.normalize(),wo.crossVectors(fn,Ri),i[0]=Ri.x,i[4]=wo.x,i[8]=fn.x,i[1]=Ri.y,i[5]=wo.y,i[9]=fn.y,i[2]=Ri.z,i[6]=wo.z,i[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],S=n[3],v=n[7],y=n[11],w=n[15],E=i[0],A=i[4],P=i[8],b=i[12],M=i[1],R=i[5],N=i[9],B=i[13],G=i[2],z=i[6],k=i[10],K=i[14],H=i[3],J=i[7],se=i[11],ae=i[15];return r[0]=o*E+a*M+l*G+c*H,r[4]=o*A+a*R+l*z+c*J,r[8]=o*P+a*N+l*k+c*se,r[12]=o*b+a*B+l*K+c*ae,r[1]=u*E+h*M+f*G+d*H,r[5]=u*A+h*R+f*z+d*J,r[9]=u*P+h*N+f*k+d*se,r[13]=u*b+h*B+f*K+d*ae,r[2]=g*E+x*M+m*G+p*H,r[6]=g*A+x*R+m*z+p*J,r[10]=g*P+x*N+m*k+p*se,r[14]=g*b+x*B+m*K+p*ae,r[3]=S*E+v*M+y*G+w*H,r[7]=S*A+v*R+y*z+w*J,r[11]=S*P+v*N+y*k+w*se,r[15]=S*b+v*B+y*K+w*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*h-i*c*h-r*a*f+n*c*f+i*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-i*o*d+i*c*u-r*l*u)+m*(+t*c*h-t*a*d-r*o*h+n*o*d+r*a*u-n*c*u)+p*(-i*a*u-t*l*h+t*a*f+i*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],S=h*m*c-x*f*c+x*l*d-a*m*d-h*l*p+a*f*p,v=g*f*c-u*m*c-g*l*d+o*m*d+u*l*p-o*f*p,y=u*x*c-g*h*c+g*a*d-o*x*d-u*a*p+o*h*p,w=g*h*l-u*x*l-g*a*f+o*x*f+u*a*m-o*h*m,E=t*S+n*v+i*y+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=S*A,e[1]=(x*f*r-h*m*r-x*i*d+n*m*d+h*i*p-n*f*p)*A,e[2]=(a*m*r-x*l*r+x*i*c-n*m*c-a*i*p+n*l*p)*A,e[3]=(h*l*r-a*f*r-h*i*c+n*f*c+a*i*d-n*l*d)*A,e[4]=v*A,e[5]=(u*m*r-g*f*r+g*i*d-t*m*d-u*i*p+t*f*p)*A,e[6]=(g*l*r-o*m*r-g*i*c+t*m*c+o*i*p-t*l*p)*A,e[7]=(o*f*r-u*l*r+u*i*c-t*f*c-o*i*d+t*l*d)*A,e[8]=y*A,e[9]=(g*h*r-u*x*r-g*n*d+t*x*d+u*n*p-t*h*p)*A,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*p+t*a*p)*A,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*d-t*a*d)*A,e[12]=w*A,e[13]=(u*x*i-g*h*i+g*n*f-t*x*f-u*n*m+t*h*m)*A,e[14]=(g*a*i-o*x*i-g*n*l+t*x*l+o*n*m-t*a*m)*A,e[15]=(o*h*i-u*a*i+u*n*l-t*h*l-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,g=r*h,x=o*u,m=o*h,p=a*h,S=l*c,v=l*u,y=l*h,w=n.x,E=n.y,A=n.z;return i[0]=(1-(x+p))*w,i[1]=(d+y)*w,i[2]=(g-v)*w,i[3]=0,i[4]=(d-y)*E,i[5]=(1-(f+p))*E,i[6]=(m+S)*E,i[7]=0,i[8]=(g+v)*A,i[9]=(m-S)*A,i[10]=(1-(f+x))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Ss.set(i[0],i[1],i[2]).length(),o=Ss.set(i[4],i[5],i[6]).length(),a=Ss.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Rn.copy(this);let c=1/r,u=1/o,h=1/a;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=u,Rn.elements[5]*=u,Rn.elements[6]*=u,Rn.elements[8]*=h,Rn.elements[9]*=h,Rn.elements[10]*=h,t.setFromRotationMatrix(Rn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Dn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Dn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Cr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Dn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Dn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Cr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ss=new U,Rn=new Ne,mp=new U(0,0,0),gp=new U(1,1,1),Ri=new U,wo=new U,fn=new U,Kh=new Ne,Jh=new yt,$t=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jh.setFromEuler(this),this.setFromQuaternion(Jh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$t.DEFAULT_ORDER="XYZ";var zs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vp=0,Qh=new U,Ts=new yt,si=new Ne,Eo=new U,yr=new U,xp=new U,_p=new yt,eu=new U(1,0,0),tu=new U(0,1,0),nu=new U(0,0,1),iu={type:"added"},yp={type:"removed"},ws={type:"childadded",child:null},Al={type:"childremoved",child:null},Mt=class s extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=In(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new U,t=new $t,n=new yt,i=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ne},normalMatrix:{value:new qe}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.premultiply(Ts),this}rotateX(e){return this.rotateOnAxis(eu,e)}rotateY(e){return this.rotateOnAxis(tu,e)}rotateZ(e){return this.rotateOnAxis(nu,e)}translateOnAxis(e,t){return Qh.copy(e).applyQuaternion(this.quaternion),this.position.add(Qh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(eu,e)}translateY(e){return this.translateOnAxis(tu,e)}translateZ(e){return this.translateOnAxis(nu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Eo.copy(e):Eo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(yr,Eo,this.up):si.lookAt(Eo,yr,this.up),this.quaternion.setFromRotationMatrix(si),i&&(si.extractRotation(i.matrixWorld),Ts.setFromRotationMatrix(si),this.quaternion.premultiply(Ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(iu),ws.child=e,this.dispatchEvent(ws),ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yp),Al.child=e,this.dispatchEvent(Al),Al.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(iu),ws.child=e,this.dispatchEvent(ws),ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,e,xp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,_p,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Mt.DEFAULT_UP=new U(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cn=new U,ri=new U,Rl=new U,oi=new U,Es=new U,As=new U,su=new U,Cl=new U,Pl=new U,Dl=new U,Il=new Je,Ll=new Je,Ul=new Je,Di=class s{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Cn.subVectors(e,t),i.cross(Cn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Cn.subVectors(i,t),ri.subVectors(n,t),Rl.subVectors(e,t);let o=Cn.dot(Cn),a=Cn.dot(ri),l=Cn.dot(Rl),c=ri.dot(ri),u=ri.dot(Rl),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(o,oi.y),l.addScaledVector(a,oi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Il.setScalar(0),Ll.setScalar(0),Ul.setScalar(0),Il.fromBufferAttribute(e,t),Ll.fromBufferAttribute(e,n),Ul.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Il,r.x),o.addScaledVector(Ll,r.y),o.addScaledVector(Ul,r.z),o}static isFrontFacing(e,t,n,i){return Cn.subVectors(n,t),ri.subVectors(e,t),Cn.cross(ri).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Cn.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Es.subVectors(i,n),As.subVectors(r,n),Cl.subVectors(e,n);let l=Es.dot(Cl),c=As.dot(Cl);if(l<=0&&c<=0)return t.copy(n);Pl.subVectors(e,i);let u=Es.dot(Pl),h=As.dot(Pl);if(u>=0&&h<=u)return t.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Es,o);Dl.subVectors(e,r);let d=Es.dot(Dl),g=As.dot(Dl);if(g>=0&&d<=g)return t.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(As,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return su.subVectors(r,i),a=(h-u)/(h-u+(d-g)),t.copy(i).addScaledVector(su,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(Es,o).addScaledVector(As,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},Ao={h:0,s:0,l:0};function Nl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=tt.workingColorSpace){if(e=Tc(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Nl(o,r,e+1/3),this.g=Nl(o,r,e),this.b=Nl(o,r,e-1/3)}return tt.colorSpaceToWorking(this,i),this}setStyle(e,t=xt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let n=_f[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return tt.workingToColorSpace(Yt.copy(this),e),Math.round(Ze(Yt.r*255,0,255))*65536+Math.round(Ze(Yt.g*255,0,255))*256+Math.round(Ze(Yt.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,i=Yt.g,r=Yt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=xt){tt.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,i=Yt.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(Ao);let n=Ar(Ci.h,Ao.h,t),i=Ar(Ci.s,Ao.s,t),r=Ar(Ci.l,Ao.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new Fe;Fe.NAMES=_f;var Mp=0,an=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=In(),this.name="",this.type="Material",this.blending=ci,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qo,this.blendDst=Yo,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ci&&(n.blending=this.blending),this.side!==Ln&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qo&&(n.blendSrc=this.blendSrc),this.blendDst!==Yo&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Lt=class extends an{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ct=new U,Ro=new Oe,bp=0,Pt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zo,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ro.fromBufferAttribute(this,t),Ro.applyMatrix3(e),this.setXY(t,Ro.x,Ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Pn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Pn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Pn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Pn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Zo&&(e.usage=this.usage),e}};var Dr=class extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ir=class extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Et=class extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sp=0,Mn=new Ne,Fl=new Mt,Rs=new U,dn=new pn,Mr=new pn,zt=new U,jt=class s extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=In(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wc(e)?Ir:Dr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return Fl.lookAt(e),Fl.updateMatrix(),this.applyMatrix4(Fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Et(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Mr.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(dn.min,Mr.min),dn.expandByPoint(zt),zt.addVectors(dn.max,Mr.max),dn.expandByPoint(zt)):(dn.expandByPoint(Mr.min),dn.expandByPoint(Mr.max))}dn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)zt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(zt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)zt.fromBufferAttribute(a,c),l&&(Rs.fromBufferAttribute(e,c),zt.add(Rs)),i=Math.max(i,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new U,l[P]=new U;let c=new U,u=new U,h=new U,f=new Oe,d=new Oe,g=new Oe,x=new U,m=new U;function p(P,b,M){c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,M),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),u.sub(c),h.sub(c),d.sub(f),g.sub(f);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(R),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(R),a[P].add(x),a[b].add(x),a[M].add(x),l[P].add(m),l[b].add(m),l[M].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,b=S.length;P<b;++P){let M=S[P],R=M.start,N=M.count;for(let B=R,G=R+N;B<G;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let v=new U,y=new U,w=new U,E=new U;function A(P){w.fromBufferAttribute(i,P),E.copy(w);let b=a[P];v.copy(b),v.sub(w.multiplyScalar(w.dot(b))).normalize(),y.crossVectors(E,b);let R=y.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,R)}for(let P=0,b=S.length;P<b;++P){let M=S[P],R=M.start,N=M.count;for(let B=R,G=R+N;B<G;B+=3)A(e.getX(B+0)),A(e.getX(B+1)),A(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new U,r=new U,o=new U,a=new U,l=new U,c=new U,u=new U,h=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let p=0;p<u;p++)f[g++]=c[d++]}return new Pt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ru=new Ne,Xi=new Wn,Co=new Zt,ou=new U,Po=new U,Do=new U,Io=new U,Ol=new U,Lo=new U,au=new U,Uo=new U,Ke=class extends Mt{constructor(e=new jt,t=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Lo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Ol.fromBufferAttribute(h,e),o?Lo.addScaledVector(Ol,u):Lo.addScaledVector(Ol.sub(t),u))}t.add(Lo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(r),Xi.copy(e.ray).recast(e.near),!(Co.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Co,ou)===null||Xi.origin.distanceToSquared(ou)>(e.far-e.near)**2))&&(ru.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(ru),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=S,w=v;y<w;y+=3){let E=a.getX(y),A=a.getX(y+1),P=a.getX(y+2);i=No(this,p,e,n,c,u,h,E,A,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let S=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);i=No(this,o,e,n,c,u,h,S,v,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=S,w=v;y<w;y+=3){let E=y,A=y+1,P=y+2;i=No(this,p,e,n,c,u,h,E,A,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let S=m,v=m+1,y=m+2;i=No(this,o,e,n,c,u,h,S,v,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Tp(s,e,t,n,i,r,o,a){let l;if(e.side===Wt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Ln,a),l===null)return null;Uo.copy(a),Uo.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Uo);return c<t.near||c>t.far?null:{distance:c,point:Uo.clone(),object:s}}function No(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Po),s.getVertexPosition(l,Do),s.getVertexPosition(c,Io);let u=Tp(s,e,t,n,Po,Do,Io,au);if(u){let h=new U;Di.getBarycoord(au,Po,Do,Io,h),i&&(u.uv=Di.getInterpolatedAttribute(i,a,l,c,h,new Oe)),r&&(u.uv1=Di.getInterpolatedAttribute(r,a,l,c,h,new Oe)),o&&(u.normal=Di.getInterpolatedAttribute(o,a,l,c,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};Di.getNormal(Po,Do,Io,f.normal),u.face=f,u.barycoord=h}return u}var Xn=class s extends jt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(h,2));function g(x,m,p,S,v,y,w,E,A,P,b){let M=y/A,R=w/P,N=y/2,B=w/2,G=E/2,z=A+1,k=P+1,K=0,H=0,J=new U;for(let se=0;se<k;se++){let ae=se*R-B;for(let be=0;be<z;be++){let Pe=be*M-N;J[x]=Pe*S,J[m]=ae*v,J[p]=G,c.push(J.x,J.y,J.z),J[x]=0,J[m]=0,J[p]=E>0?1:-1,u.push(J.x,J.y,J.z),h.push(be/A),h.push(1-se/P),K+=1}}for(let se=0;se<P;se++)for(let ae=0;ae<A;ae++){let be=f+ae+z*se,Pe=f+ae+z*(se+1),Ie=f+(ae+1)+z*(se+1),Le=f+(ae+1)+z*se;l.push(be,Pe,Le),l.push(Pe,Ie,Le),H+=6}a.addGroup(d,H,b),d+=H,f+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function os(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Jt(s){let e={};for(let t=0;t<s.length;t++){let n=os(s[t]);for(let i in n)e[i]=n[i]}return e}function wp(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ec(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var il={clone:os,merge:Jt},Ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,it=class extends an{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ep,this.fragmentShader=Ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=wp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Lr=class extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pi=new U,lu=new Oe,cu=new Oe,wt=class extends Lr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ki*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ki*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,lu,cu),t.subVectors(cu,lu)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Er*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cs=-90,Ps=1,ks=class extends Mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new wt(Cs,Ps,e,t);i.layers=this.layers,this.add(i);let r=new wt(Cs,Ps,e,t);r.layers=this.layers,this.add(r);let o=new wt(Cs,Ps,e,t);o.layers=this.layers,this.add(o);let a=new wt(Cs,Ps,e,t);a.layers=this.layers,this.add(a);let l=new wt(Cs,Ps,e,t);l.layers=this.layers,this.add(l);let c=new wt(Cs,Ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ur=class extends Rt{constructor(e=[],t=is,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vs=class extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ur(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Xn(5,5,5),r=new it({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:gi});r.uniforms.tEquirect.value=t;let o=new Ke(i,r),a=t.minFilter;return t.minFilter===Nn&&(t.minFilter=nn),new ks(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},kt=class extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rp={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var hi=class extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $t,this.environmentIntensity=1,this.environmentRotation=new $t,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zo,this.updateRanges=[],this.version=0,this.uuid=In()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},tn=new U,Ws=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Pn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Pn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Pn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Pn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var hu=new U,uu=new Je,fu=new Je,Cp=new U,du=new Ne,Fo=new U,Bl=new Zt,pu=new Ne,zl=new Wn,Nr=class extends Ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zl,this.bindMatrix=new Ne,this.bindMatrixInverse=new Ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fo),this.boundingBox.expandByPoint(Fo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fo),this.boundingSphere.expandByPoint(Fo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bl.copy(this.boundingSphere),Bl.applyMatrix4(i),e.ray.intersectsSphere(Bl)!==!1&&(pu.copy(i).invert(),zl.copy(e.ray).applyMatrix4(pu),!(this.boundingBox!==null&&zl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,zl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Je,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===rf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;uu.fromBufferAttribute(i.attributes.skinIndex,e),fu.fromBufferAttribute(i.attributes.skinWeight,e),hu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=fu.getComponent(r);if(o!==0){let a=uu.getComponent(r);du.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Cp.copy(hu).applyMatrix4(du),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Xs=class extends Mt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Fr=class extends Rt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Ht,u=Ht,h,f){super(null,o,a,l,c,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mu=new Ne,Pp=new Ne,Or=class s{constructor(e=[],t=[]){this.uuid=In(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ne)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ne;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Pp;mu.multiplyMatrices(a,t[r]),mu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Fr(t,e,e,gn,Sn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Xs),this.bones.push(o),this.boneInverses.push(new Ne().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Dt=class extends Pt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ds=new Ne,gu=new Ne,Oo=[],vu=new pn,Dp=new Ne,br=new Ke,Sr=new Zt,Ui=class extends Ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Dt(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Dp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ds),vu.copy(e.boundingBox).applyMatrix4(Ds),this.boundingBox.union(vu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ds),Sr.copy(e.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(Sr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sr.copy(this.boundingSphere),Sr.applyMatrix4(n),e.ray.intersectsSphere(Sr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ds),gu.multiplyMatrices(n,Ds),br.matrixWorld=gu,br.raycast(e,Oo);for(let o=0,a=Oo.length;o<a;o++){let l=Oo[o];l.instanceId=r,l.object=this,t.push(l)}Oo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Dt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fr(new Float32Array(i*this.count),i,this.count,wa,Sn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},kl=new U,Ip=new U,Lp=new qe,rn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=kl.subVectors(n,t).cross(Ip.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(kl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Lp.getNormalMatrix(e),i=this.coplanarPoint(kl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new Zt,Up=new Oe(.5,.5),Bo=new U,qs=class{constructor(e=new rn,t=new rn,n=new rn,i=new rn,r=new rn,o=new rn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],S=r[12],v=r[13],y=r[14],w=r[15];if(i[0].setComponents(c-o,d-u,p-g,w-S).normalize(),i[1].setComponents(c+o,d+u,p+g,w+S).normalize(),i[2].setComponents(c+a,d+h,p+x,w+v).normalize(),i[3].setComponents(c-a,d-h,p-x,w-v).normalize(),n)i[4].setComponents(l,f,m,y).normalize(),i[5].setComponents(c-l,d-f,p-m,w-y).normalize();else if(i[4].setComponents(c-l,d-f,p-m,w-y).normalize(),t===Dn)i[5].setComponents(c+l,d+f,p+m,w+y).normalize();else if(t===Cr)i[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);let t=Up.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Bo.x=i.normal.x>0?e.max.x:e.min.x,Bo.y=i.normal.y>0?e.max.y:e.min.y,Bo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ys=class extends an{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Jo=new U,Qo=new U,xu=new Ne,Tr=new Wn,zo=new Zt,Vl=new U,_u=new U,Ji=class extends Mt{constructor(e=new jt,t=new Ys){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Jo.fromBufferAttribute(t,i-1),Qo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Jo.distanceTo(Qo);e.setAttribute("lineDistance",new Et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(i),zo.radius+=r,e.ray.intersectsSphere(zo)===!1)return;xu.copy(i).invert(),Tr.copy(e.ray).applyMatrix4(xu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=u.getX(x),S=u.getX(x+1),v=ko(this,e,Tr,l,p,S,x);v&&t.push(v)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(d),p=ko(this,e,Tr,l,x,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=ko(this,e,Tr,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=ko(this,e,Tr,l,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ko(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Jo.fromBufferAttribute(a,i),Qo.fromBufferAttribute(a,r),t.distanceSqToSegment(Jo,Qo,Vl,_u)>n)return;Vl.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Vl);if(!(c<e.near||c>e.far))return{distance:c,point:_u.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var yu=new U,Mu=new U,Br=class extends Ji{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)yu.fromBufferAttribute(t,i),Mu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+yu.distanceTo(Mu);e.setAttribute("lineDistance",new Et(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},zr=class extends Ji{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Zs=class extends an{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bu=new Ne,Ql=new Wn,Vo=new Zt,Ho=new U,kr=class extends Mt{constructor(e=new jt,t=new Zs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(i),Vo.radius+=r,e.ray.intersectsSphere(Vo)===!1)return;bu.copy(i).invert(),Ql.copy(e.ray).applyMatrix4(bu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=c.getX(g);Ho.fromBufferAttribute(h,m),Su(Ho,m,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Ho.fromBufferAttribute(h,g),Su(Ho,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Su(s,e,t,n,i,r,o){let a=Ql.distanceSqToPoint(s);if(a<t){let l=new U;Ql.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Vr=class extends Rt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qi=class extends Rt{constructor(e,t,n=Jn,i,r,o,a=Ht,l=Ht,c,u=Ns,h=1){if(u!==Ns&&u!==tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Hr=class extends Rt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Gr=class s extends jt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,x=[],m=n/2,p=0;S(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Et(h,3)),this.setAttribute("normal",new Et(f,3)),this.setAttribute("uv",new Et(d,2));function S(){let y=new U,w=new U,E=0,A=(t-e)/n;for(let P=0;P<=r;P++){let b=[],M=P/r,R=M*(t-e)+e;for(let N=0;N<=i;N++){let B=N/i,G=B*l+a,z=Math.sin(G),k=Math.cos(G);w.x=R*z,w.y=-M*n+m,w.z=R*k,h.push(w.x,w.y,w.z),y.set(z,A,k).normalize(),f.push(y.x,y.y,y.z),d.push(B,1-M),b.push(g++)}x.push(b)}for(let P=0;P<i;P++)for(let b=0;b<r;b++){let M=x[b][P],R=x[b+1][P],N=x[b+1][P+1],B=x[b][P+1];(e>0||b!==0)&&(u.push(M,R,B),E+=3),(t>0||b!==r-1)&&(u.push(R,N,B),E+=3)}c.addGroup(p,E,0),p+=E}function v(y){let w=g,E=new Oe,A=new U,P=0,b=y===!0?e:t,M=y===!0?1:-1;for(let N=1;N<=i;N++)h.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let R=g;for(let N=0;N<=i;N++){let G=N/i*l+a,z=Math.cos(G),k=Math.sin(G);A.x=b*k,A.y=m*M,A.z=b*z,h.push(A.x,A.y,A.z),f.push(0,M,0),E.x=z*.5+.5,E.y=k*.5*M+.5,d.push(E.x,E.y),g++}for(let N=0;N<i;N++){let B=w+N,G=R+N;y===!0?u.push(G,G+1,B):u.push(G+1,G,B),P+=3}c.addGroup(p,P,y===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ea=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],f=n[i+1]-u,d=(o-u)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new Oe:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,i=[],r=[],o=[],a=new U,l=new Ne;for(let d=0;d<=e;d++){let g=d/e;i[d]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ze(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(Ze(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Ac(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Go=new U,Hl=new Ac,Gl=new Ac,Wl=new Ac,Wr=class extends ea{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(Go.subVectors(i[0],i[1]).add(i[0]),c=Go);let h=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Go.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Go),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Hl.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,x,m),Gl.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,x,m),Wl.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Hl.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Gl.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Wl.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Hl.calc(l),Gl.calc(l),Wl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var _t=class s extends jt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,f=t/l,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let S=p*f-o;for(let v=0;v<c;v++){let y=v*h-r;g.push(y,-S,0),x.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let v=S+c*p,y=S+c*(p+1),w=S+1+c*(p+1),E=S+1+c*p;d.push(v,y,E),d.push(y,w,E)}this.setIndex(d),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(x,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var es=class s extends jt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new U,f=new U,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let S=[],v=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let E=w/t;h.x=-e*Math.cos(i+E*r)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(i+E*r)*Math.sin(o+v*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(E+y,1-v),S.push(c++)}u.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let v=u[p][S+1],y=u[p][S],w=u[p+1][S],E=u[p+1][S+1];(p!==0||o>0)&&d.push(v,y,E),(p!==n-1||l<Math.PI)&&d.push(y,w,E)}this.setIndex(d),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(x,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var bn=class extends an{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yc,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Kt=class extends bn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Oe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ta=class extends an{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},na=class extends an{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wo(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Np(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Fp(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Tu(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function yf(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var ui=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ia=class extends ui{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case jl:r=e,a=2*t-n;break;case Kl:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case jl:o=e,l=2*n-t;break;case Kl:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,S=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*x+.5*g,y=d*m-d*x;for(let w=0;w!==a;++w)r[w]=p*o[u+w]+S*o[c+w]+v*o[l+w]+y*o[h+w];return r}},sa=class extends ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},ra=class extends ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ln=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wo(t,this.TimeBufferType),this.values=Wo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wo(e.times,Array),values:Wo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ia(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case $i:t=this.InterpolantFactoryMethodDiscrete;break;case ji:t=this.InterpolantFactoryMethodLinear;break;case Xo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $i;case this.InterpolantFactoryMethodLinear:return ji;case this.InterpolantFactoryMethodSmooth:return Xo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Np(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Xo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=ji;var fi=class extends ln{constructor(e,t,n){super(e,t,n)}};fi.prototype.ValueTypeName="bool";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=$i;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xr=class extends ln{constructor(e,t,n,i){super(e,t,n,i)}};Xr.prototype.ValueTypeName="color";var qn=class extends ln{constructor(e,t,n,i){super(e,t,n,i)}};qn.prototype.ValueTypeName="number";var oa=class extends ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)yt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Yn=class extends ln{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new oa(this.times,this.values,this.getValueSize(),e)}};Yn.prototype.ValueTypeName="quaternion";Yn.prototype.InterpolantFactoryMethodSmooth=void 0;var di=class extends ln{constructor(e,t,n){super(e,t,n)}};di.prototype.ValueTypeName="string";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=$i;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var Zn=class extends ln{constructor(e,t,n,i){super(e,t,n,i)}};Zn.prototype.ValueTypeName="vector";var qr=class{constructor(e="",t=-1,n=[],i=of){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=In(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Bp(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(ln.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Fp(l);l=Tu(l,1,u),c=Tu(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new qn(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,g,x){if(d.length!==0){let m=[],p=[];yf(d,m,p,g),m.length!==0&&x.push(new h(f,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let S=0;S!==f[g].morphTargets.length;++S){let v=f[g];m.push(v.time),p.push(v.morphTarget===x?1:0)}i.push(new qn(".morphTargetInfluence["+x+"]",m,p))}l=d.length*o}else{let d=".bones["+t[h].name+"]";n(Zn,d+".position",f,"pos",i),n(Yn,d+".quaternion",f,"rot",i),n(Zn,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Op(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return qn;case"vector":case"vector2":case"vector3":case"vector4":return Zn;case"color":return Xr;case"quaternion":return Yn;case"bool":case"boolean":return fi;case"string":return di}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Bp(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Op(s.type);if(s.times===void 0){let t=[],n=[];yf(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Hn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},aa=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Mf=new aa,$n=class{constructor(e){this.manager=e!==void 0?e:Mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};$n.DEFAULT_MATERIAL_NAME="__DEFAULT";var ai={},ec=class extends Error{constructor(e,t){super(e),this.response=t}},$s=class extends $n{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Hn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ai[e]!==void 0){ai[e].push({onLoad:t,onProgress:n,onError:i});return}ai[e]=[],ai[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let u=ai[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){S();function S(){h.read().then(({done:v,value:y})=>{if(v)p.close();else{x+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let E=0,A=u.length;E<A;E++){let P=u[E];P.onProgress&&P.onProgress(w)}p.enqueue(y),S()}},v=>{p.error(v)})}}});return new Response(m)}else throw new ec(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Hn.add(`file:${e}`,c);let u=ai[e];delete ai[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=ai[e];if(u===void 0)throw this.manager.itemError(e),c;delete ai[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Is=new WeakMap,la=class extends $n{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Hn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Is.get(o);h===void 0&&(h=[],Is.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=Fs("img");function l(){u(),t&&t(this);let h=Is.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Is.delete(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),Hn.remove(`image:${e}`);let f=Is.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}Is.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Hn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var pi=class extends $n{constructor(e){super(e)}load(e,t,n,i){let r=new Rt,o=new la(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ts=class extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},js=class extends ts{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Xl=new Ne,wu=new U,Eu=new U,Yr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qs,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;wu.setFromMatrixPosition(e.matrixWorld),t.position.copy(wu),Eu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Eu),t.updateMatrixWorld(),Xl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},tc=class extends Yr{constructor(){super(new wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ki*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Zr=class extends ts{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new tc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Au=new Ne,wr=new U,ql=new U,nc=class extends Yr{constructor(){super(new wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Oe(4,2),this._viewportCount=6,this._viewports=[new Je(2,1,1,1),new Je(0,1,1,1),new Je(3,1,1,1),new Je(1,1,1,1),new Je(3,0,1,1),new Je(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),wr.setFromMatrixPosition(e.matrixWorld),n.position.copy(wr),ql.copy(n.position),ql.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ql),n.updateMatrixWorld(),i.makeTranslation(-wr.x,-wr.y,-wr.z),Au.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Au,n.coordinateSystem,n.reversedDepth)}},Ni=class extends ts{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new nc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Un=class extends Lr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ic=class extends Yr{constructor(){super(new Un(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ns=class extends ts{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new ic}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var mi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},jn=class extends jt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Yl=new WeakMap,$r=class extends $n{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Hn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Yl.has(o)===!0)i&&i(Yl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Hn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Yl.set(l,c),Hn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Hn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ca=class extends wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Rc="\\[\\]\\.:\\/",zp=new RegExp("["+Rc+"]","g"),Cc="[^"+Rc+"]",kp="[^"+Rc.replace("\\.","")+"]",Vp=/((?:WC+[\/:])*)/.source.replace("WC",Cc),Hp=/(WCOD+)?/.source.replace("WCOD",kp),Gp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cc),Wp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cc),Xp=new RegExp("^"+Vp+Hp+Gp+Wp+"$"),qp=["material","materials","bones","map"],sc=class{constructor(e,t,n){let i=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zp,"")}static parseTrackName(e){let t=Xp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);qp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=sc;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J_=new Float32Array(1);var Ru=new Ne,jr=class{constructor(e,t,n=0,i=1/0){this.ray=new Wn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new zs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ru.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ru),this}intersectObject(e,t=!0,n=[]){return rc(e,this,n,t),n.sort(Cu),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)rc(e[i],this,n,t);return n.sort(Cu),n}};function Cu(s,e){return s.distance-e.distance}function rc(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)rc(r[o],e,t,!0)}}var Ks=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ze(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Kr=class extends Gn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Pc(s,e,t,n){let i=Yp(n);switch(t){case gc:return s*e;case wa:return s*e/i.components*i.byteLength;case Ea:return s*e/i.components*i.byteLength;case xc:return s*e*2/i.components*i.byteLength;case Aa:return s*e*2/i.components*i.byteLength;case vc:return s*e*3/i.components*i.byteLength;case gn:return s*e*4/i.components*i.byteLength;case Ra:return s*e*4/i.components*i.byteLength;case Qr:case eo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case to:case no:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Pa:case Ia:return Math.max(s,16)*Math.max(e,8)/4;case Ca:case Da:return Math.max(s,8)*Math.max(e,8)/2;case La:case Ua:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Na:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ba:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case za:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ka:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Va:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ga:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Wa:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case qa:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ya:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Za:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case $a:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ja:case Ka:case Ja:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Qa:case el:return Math.ceil(s/4)*Math.ceil(e/4)*8;case tl:case nl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yp(s){switch(s){case mn:case fc:return{byteLength:1,components:1};case Qs:case dc:case Fn:return{byteLength:2,components:1};case Sa:case Ta:return{byteLength:2,components:4};case Jn:case ba:case Sn:return{byteLength:4,components:1};case pc:case mc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Xf(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function $p(s){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let x=h[d];s.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var jp=`#ifdef USE_ALPHAHASH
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
#endif`,Jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nm=`#ifdef USE_AOMAP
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
#endif`,im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sm=`#ifdef USE_BATCHING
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
#endif`,rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cm=`#ifdef USE_IRIDESCENCE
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
#endif`,hm=`#ifdef USE_BUMPMAP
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_m=`#define PI 3.141592653589793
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
} // validated`,ym=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mm=`vec3 transformedNormal = objectNormal;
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
#endif`,bm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Em="gl_FragColor = linearToOutputTexel( gl_FragColor );",Am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Om=`#ifdef USE_GRADIENTMAP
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
}`,Bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vm=`uniform bool receiveShadow;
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
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ym=`PhysicalMaterial material;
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
#endif`,Zm=`struct PhysicalMaterial {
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
}`,$m=`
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
#endif`,jm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rg=`#if defined( USE_POINTS_UV )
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
#endif`,og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ug=`#ifdef USE_MORPHTARGETS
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
#endif`,fg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xg=`#ifdef USE_NORMALMAP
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
#endif`,_g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ag=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ug=`float getShadowMask() {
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
}`,Ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fg=`#ifdef USE_SKINNING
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
#endif`,Og=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bg=`#ifdef USE_SKINNING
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
#endif`,zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#ifdef USE_TRANSMISSION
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$g=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jg=`uniform sampler2D t2D;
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
}`,Jg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`#include <common>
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
}`,n0=`#if DEPTH_PACKING == 3200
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
}`,i0=`#define DISTANCE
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
}`,s0=`#define DISTANCE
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
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a0=`uniform float scale;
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
}`,l0=`uniform vec3 diffuse;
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
}`,c0=`#include <common>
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
}`,h0=`uniform vec3 diffuse;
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
}`,u0=`#define LAMBERT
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
}`,f0=`#define LAMBERT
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
}`,d0=`#define MATCAP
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
}`,p0=`#define MATCAP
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
}`,m0=`#define NORMAL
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
}`,g0=`#define NORMAL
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
}`,v0=`#define PHONG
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
}`,x0=`#define PHONG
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
}`,_0=`#define STANDARD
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
}`,y0=`#define STANDARD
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
}`,M0=`#define TOON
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
}`,b0=`#define TOON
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
}`,S0=`uniform float size;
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
}`,T0=`uniform vec3 diffuse;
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
}`,w0=`#include <common>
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
}`,E0=`uniform vec3 color;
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
}`,A0=`uniform float rotation;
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
}`,R0=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:jp,alphahash_pars_fragment:Kp,alphamap_fragment:Jp,alphamap_pars_fragment:Qp,alphatest_fragment:em,alphatest_pars_fragment:tm,aomap_fragment:nm,aomap_pars_fragment:im,batching_pars_vertex:sm,batching_vertex:rm,begin_vertex:om,beginnormal_vertex:am,bsdfs:lm,iridescence_fragment:cm,bumpmap_pars_fragment:hm,clipping_planes_fragment:um,clipping_planes_pars_fragment:fm,clipping_planes_pars_vertex:dm,clipping_planes_vertex:pm,color_fragment:mm,color_pars_fragment:gm,color_pars_vertex:vm,color_vertex:xm,common:_m,cube_uv_reflection_fragment:ym,defaultnormal_vertex:Mm,displacementmap_pars_vertex:bm,displacementmap_vertex:Sm,emissivemap_fragment:Tm,emissivemap_pars_fragment:wm,colorspace_fragment:Em,colorspace_pars_fragment:Am,envmap_fragment:Rm,envmap_common_pars_fragment:Cm,envmap_pars_fragment:Pm,envmap_pars_vertex:Dm,envmap_physical_pars_fragment:Hm,envmap_vertex:Im,fog_vertex:Lm,fog_pars_vertex:Um,fog_fragment:Nm,fog_pars_fragment:Fm,gradientmap_pars_fragment:Om,lightmap_pars_fragment:Bm,lights_lambert_fragment:zm,lights_lambert_pars_fragment:km,lights_pars_begin:Vm,lights_toon_fragment:Gm,lights_toon_pars_fragment:Wm,lights_phong_fragment:Xm,lights_phong_pars_fragment:qm,lights_physical_fragment:Ym,lights_physical_pars_fragment:Zm,lights_fragment_begin:$m,lights_fragment_maps:jm,lights_fragment_end:Km,logdepthbuf_fragment:Jm,logdepthbuf_pars_fragment:Qm,logdepthbuf_pars_vertex:eg,logdepthbuf_vertex:tg,map_fragment:ng,map_pars_fragment:ig,map_particle_fragment:sg,map_particle_pars_fragment:rg,metalnessmap_fragment:og,metalnessmap_pars_fragment:ag,morphinstance_vertex:lg,morphcolor_vertex:cg,morphnormal_vertex:hg,morphtarget_pars_vertex:ug,morphtarget_vertex:fg,normal_fragment_begin:dg,normal_fragment_maps:pg,normal_pars_fragment:mg,normal_pars_vertex:gg,normal_vertex:vg,normalmap_pars_fragment:xg,clearcoat_normal_fragment_begin:_g,clearcoat_normal_fragment_maps:yg,clearcoat_pars_fragment:Mg,iridescence_pars_fragment:bg,opaque_fragment:Sg,packing:Tg,premultiplied_alpha_fragment:wg,project_vertex:Eg,dithering_fragment:Ag,dithering_pars_fragment:Rg,roughnessmap_fragment:Cg,roughnessmap_pars_fragment:Pg,shadowmap_pars_fragment:Dg,shadowmap_pars_vertex:Ig,shadowmap_vertex:Lg,shadowmask_pars_fragment:Ug,skinbase_vertex:Ng,skinning_pars_vertex:Fg,skinning_vertex:Og,skinnormal_vertex:Bg,specularmap_fragment:zg,specularmap_pars_fragment:kg,tonemapping_fragment:Vg,tonemapping_pars_fragment:Hg,transmission_fragment:Gg,transmission_pars_fragment:Wg,uv_pars_fragment:Xg,uv_pars_vertex:qg,uv_vertex:Yg,worldpos_vertex:Zg,background_vert:$g,background_frag:jg,backgroundCube_vert:Kg,backgroundCube_frag:Jg,cube_vert:Qg,cube_frag:e0,depth_vert:t0,depth_frag:n0,distanceRGBA_vert:i0,distanceRGBA_frag:s0,equirect_vert:r0,equirect_frag:o0,linedashed_vert:a0,linedashed_frag:l0,meshbasic_vert:c0,meshbasic_frag:h0,meshlambert_vert:u0,meshlambert_frag:f0,meshmatcap_vert:d0,meshmatcap_frag:p0,meshnormal_vert:m0,meshnormal_frag:g0,meshphong_vert:v0,meshphong_frag:x0,meshphysical_vert:_0,meshphysical_frag:y0,meshtoon_vert:M0,meshtoon_frag:b0,points_vert:S0,points_frag:T0,shadow_vert:w0,shadow_frag:E0,sprite_vert:A0,sprite_frag:R0},Se={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Qn={basic:{uniforms:Jt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Jt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Fe(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Jt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Jt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Jt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Fe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Jt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Jt([Se.points,Se.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Jt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Jt([Se.common,Se.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Jt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Jt([Se.sprite,Se.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Jt([Se.common,Se.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Jt([Se.lights,Se.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Qn.physical={uniforms:Jt([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var sl={r:0,b:0,g:0},as=new $t,C0=new Ne;function P0(s,e,t,n,i,r,o){let a=new Fe(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,w=g(v);w===null?p(a,l):w&&w.isColor&&(p(w,1),y=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,y){let w=g(y);w&&(w.isCubeTexture||w.mapping===Jr)?(u===void 0&&(u=new Ke(new Xn(1,1,1),new it({name:"BackgroundCubeMaterial",uniforms:os(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),as.copy(y.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(C0.makeRotationFromEuler(as)),u.material.toneMapped=tt.getTransfer(w.colorSpace)!==ht,(h!==w||f!==w.version||d!==s.toneMapping)&&(u.material.needsUpdate=!0,h=w,f=w.version,d=s.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Ke(new _t(2,2),new it({name:"BackgroundMaterial",uniforms:os(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=tt.getTransfer(w.colorSpace)!==ht,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||f!==w.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=w,f=w.version,d=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,y){v.getRGB(sl,Ec(s)),n.buffers.color.setClear(sl.r,sl.g,sl.b,y,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:x,addToRenderList:m,dispose:S}}function D0(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(M,R,N,B,G){let z=!1,k=h(B,N,R);r!==k&&(r=k,c(r.object)),z=d(M,B,N,G),z&&g(M,B,N,G),G!==null&&e.update(G,s.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,y(M,R,N,B),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function u(M){return s.deleteVertexArray(M)}function h(M,R,N){let B=N.wireframe===!0,G=n[M.id];G===void 0&&(G={},n[M.id]=G);let z=G[R.id];z===void 0&&(z={},G[R.id]=z);let k=z[B];return k===void 0&&(k=f(l()),z[B]=k),k}function f(M){let R=[],N=[],B=[];for(let G=0;G<t;G++)R[G]=0,N[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:B,object:M,attributes:{},index:null}}function d(M,R,N,B){let G=r.attributes,z=R.attributes,k=0,K=N.getAttributes();for(let H in K)if(K[H].location>=0){let se=G[H],ae=z[H];if(ae===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(ae=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(ae=M.instanceColor)),se===void 0||se.attribute!==ae||ae&&se.data!==ae.data)return!0;k++}return r.attributesNum!==k||r.index!==B}function g(M,R,N,B){let G={},z=R.attributes,k=0,K=N.getAttributes();for(let H in K)if(K[H].location>=0){let se=z[H];se===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(se=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(se=M.instanceColor));let ae={};ae.attribute=se,se&&se.data&&(ae.data=se.data),G[H]=ae,k++}r.attributes=G,r.attributesNum=k,r.index=B}function x(){let M=r.newAttributes;for(let R=0,N=M.length;R<N;R++)M[R]=0}function m(M){p(M,0)}function p(M,R){let N=r.newAttributes,B=r.enabledAttributes,G=r.attributeDivisors;N[M]=1,B[M]===0&&(s.enableVertexAttribArray(M),B[M]=1),G[M]!==R&&(s.vertexAttribDivisor(M,R),G[M]=R)}function S(){let M=r.newAttributes,R=r.enabledAttributes;for(let N=0,B=R.length;N<B;N++)R[N]!==M[N]&&(s.disableVertexAttribArray(N),R[N]=0)}function v(M,R,N,B,G,z,k){k===!0?s.vertexAttribIPointer(M,R,N,G,z):s.vertexAttribPointer(M,R,N,B,G,z)}function y(M,R,N,B){x();let G=B.attributes,z=N.getAttributes(),k=R.defaultAttributeValues;for(let K in z){let H=z[K];if(H.location>=0){let J=G[K];if(J===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),J!==void 0){let se=J.normalized,ae=J.itemSize,be=e.get(J);if(be===void 0)continue;let Pe=be.buffer,Ie=be.type,Le=be.bytesPerElement,O=Ie===s.INT||Ie===s.UNSIGNED_INT||J.gpuType===ba;if(J.isInterleavedBufferAttribute){let Y=J.data,I=Y.stride,j=J.offset;if(Y.isInstancedInterleavedBuffer){for(let te=0;te<H.locationSize;te++)p(H.location+te,Y.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let te=0;te<H.locationSize;te++)m(H.location+te);s.bindBuffer(s.ARRAY_BUFFER,Pe);for(let te=0;te<H.locationSize;te++)v(H.location+te,ae/H.locationSize,Ie,se,I*Le,(j+ae/H.locationSize*te)*Le,O)}else{if(J.isInstancedBufferAttribute){for(let Y=0;Y<H.locationSize;Y++)p(H.location+Y,J.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Y=0;Y<H.locationSize;Y++)m(H.location+Y);s.bindBuffer(s.ARRAY_BUFFER,Pe);for(let Y=0;Y<H.locationSize;Y++)v(H.location+Y,ae/H.locationSize,Ie,se,ae*Le,ae/H.locationSize*Y*Le,O)}}else if(k!==void 0){let se=k[K];if(se!==void 0)switch(se.length){case 2:s.vertexAttrib2fv(H.location,se);break;case 3:s.vertexAttrib3fv(H.location,se);break;case 4:s.vertexAttrib4fv(H.location,se);break;default:s.vertexAttrib1fv(H.location,se)}}}}S()}function w(){P();for(let M in n){let R=n[M];for(let N in R){let B=R[N];for(let G in B)u(B[G].object),delete B[G];delete R[N]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let R=n[M.id];for(let N in R){let B=R[N];for(let G in B)u(B[G].object),delete B[G];delete R[N]}delete n[M.id]}function A(M){for(let R in n){let N=n[R];if(N[M.id]===void 0)continue;let B=N[M.id];for(let G in B)u(B[G].object),delete B[G];delete N[M.id]}}function P(){b(),o=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function I0(s,e,t){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(s.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function L0(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==gn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let P=A===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==mn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Sn&&!P)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:w,maxSamples:E}}function U0(s){let e=this,t=null,n=0,i=!1,r=!1,o=new rn,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?u(null):c();else{let S=r?0:n,v=S*4,y=p.clippingState||null;l.value=y,y=u(g,f,v,d);for(let w=0;w!==v;++w)y[w]=t[w];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=d;v!==x;++v,y+=4)o.copy(h[v]).applyMatrix4(S,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function N0(s){let e=new WeakMap;function t(o,a){return a===_a?o.mapping=is:a===ya&&(o.mapping=ss),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===_a||a===ya)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Vs(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var sr=4,bf=[.125,.215,.35,.446,.526,.582],hs=20,Dc=new Un,Sf=new Fe,Ic=null,Lc=0,Uc=0,Nc=!1,cs=(1+Math.sqrt(5))/2,ir=1/cs,Tf=[new U(-cs,ir,0),new U(cs,ir,0),new U(-ir,0,cs),new U(ir,0,cs),new U(0,cs,-ir),new U(0,cs,ir),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],F0=new U,al=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=F0}=r;Ic=this._renderer.getRenderTarget(),Lc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),Nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Af(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ef(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ic,Lc,Uc),this._renderer.xr.enabled=Nc,e.scissorTest=!1,rl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===is||e.mapping===ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ic=this._renderer.getRenderTarget(),Lc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),Nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:Fn,format:gn,colorSpace:Gt,depthBuffer:!1},i=wf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=O0(r)),this._blurMaterial=B0(r,e,t)}return i}_compileMaterial(e){let t=new Ke(this._lodPlanes[0],e);this._renderer.compile(t,Dc)}_sceneToCubeUV(e,t,n,i,r){let l=new wt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Sf),h.toneMapping=xi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let x=new Lt({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),m=new Ke(new Xn,x),p=!1,S=e.background;S?S.isColor&&(x.color.copy(S),e.background=null,p=!0):(x.color.copy(Sf),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[v],r.y,r.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[v]));let w=this._cubeSize;rl(i,y*w,v>2?w:0,w,w),h.setRenderTarget(i),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===is||e.mapping===ss;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Af()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ef());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ke(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;rl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Dc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Tf[(i-r-1)%Tf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ke(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*hs-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):hs;m>hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hs}`);let p=[],S=0;for(let A=0;A<hs;++A){let P=A/x,b=Math.exp(-P*P/2);p.push(b),A===0?S+=b:A<m&&(S+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/S;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let y=this._sizeLods[i],w=3*y*(i>v-sr?i-v+sr:0),E=4*(this._cubeSize-y);rl(t,w,E,3*y,2*y),l.setRenderTarget(t),l.render(h,Dc)}};function O0(s){let e=[],t=[],n=[],i=s,r=s-sr+1+bf.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-sr?l=bf[o-s+sr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,m=2,p=1,S=new Float32Array(x*g*d),v=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let E=0;E<d;E++){let A=E%3*2/3-1,P=E>2?0:-1,b=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];S.set(b,x*g*E),v.set(f,m*g*E);let M=[E,E,E,E,E,E];y.set(M,p*g*E)}let w=new jt;w.setAttribute("position",new Pt(S,x)),w.setAttribute("uv",new Pt(v,m)),w.setAttribute("faceIndex",new Pt(y,p)),e.push(w),i>sr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function wf(s,e,t){let n=new on(s,e,t);return n.texture.mapping=Jr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rl(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function B0(s,e,t){let n=new Float32Array(hs),i=new U(0,1,0);return new it({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Ef(){return new it({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Af(){return new it({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Xc(){return`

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
	`}function z0(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===_a||l===ya,u=l===is||l===ss;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new al(s)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&i(d)?(t===null&&(t=new al(s)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function k0(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Os("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function V0(s,e,t,n){let i={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let S=d.array;x=d.version;for(let v=0,y=S.length;v<y;v+=3){let w=S[v+0],E=S[v+1],A=S[v+2];f.push(w,E,E,A,A,w)}}else if(g!==void 0){let S=g.array;x=g.version;for(let v=0,y=S.length/3-1;v<y;v+=3){let w=v+0,E=v+1,A=v+2;f.push(w,E,E,A,A,w)}}else return;let m=new(wc(f)?Ir:Dr)(f,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function H0(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let S=0;S<g;S++)p+=d[S]*x[S];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function G0(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function W0(s,e,t){let n=new WeakMap,i=new Je;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*w*4*h),A=new Pr(E,y,w,h);A.type=Sn,A.needsUpdate=!0;let P=v*4;for(let M=0;M<h;M++){let R=m[M],N=p[M],B=S[M],G=y*w*4*M;for(let z=0;z<R.count;z++){let k=z*P;d===!0&&(i.fromBufferAttribute(R,z),E[G+k+0]=i.x,E[G+k+1]=i.y,E[G+k+2]=i.z,E[G+k+3]=0),g===!0&&(i.fromBufferAttribute(N,z),E[G+k+4]=i.x,E[G+k+5]=i.y,E[G+k+6]=i.z,E[G+k+7]=0),x===!0&&(i.fromBufferAttribute(B,z),E[G+k+8]=i.x,E[G+k+9]=i.y,E[G+k+10]=i.z,E[G+k+11]=B.itemSize===4?i.w:1)}}f={count:h,texture:A,size:new Oe(y,w)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function X0(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return h}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var qf=new Rt,Rf=new Qi(1,1),Yf=new Pr,Zf=new Ko,$f=new Ur,Cf=[],Pf=[],Df=new Float32Array(16),If=new Float32Array(9),Lf=new Float32Array(4);function ar(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Cf[i];if(r===void 0&&(r=new Float32Array(i),Cf[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Ut(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Nt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ll(s,e){let t=Pf[e];t===void 0&&(t=new Int32Array(e),Pf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function q0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Y0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;s.uniform2fv(this.addr,e),Nt(t,e)}}function Z0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;s.uniform3fv(this.addr,e),Nt(t,e)}}function $0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;s.uniform4fv(this.addr,e),Nt(t,e)}}function j0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,n))return;Lf.set(n),s.uniformMatrix2fv(this.addr,!1,Lf),Nt(t,n)}}function K0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,n))return;If.set(n),s.uniformMatrix3fv(this.addr,!1,If),Nt(t,n)}}function J0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,n))return;Df.set(n),s.uniformMatrix4fv(this.addr,!1,Df),Nt(t,n)}}function Q0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function ev(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;s.uniform2iv(this.addr,e),Nt(t,e)}}function tv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;s.uniform3iv(this.addr,e),Nt(t,e)}}function nv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;s.uniform4iv(this.addr,e),Nt(t,e)}}function iv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function sv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;s.uniform2uiv(this.addr,e),Nt(t,e)}}function rv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;s.uniform3uiv(this.addr,e),Nt(t,e)}}function ov(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;s.uniform4uiv(this.addr,e),Nt(t,e)}}function av(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Rf.compareFunction=Mc,r=Rf):r=qf,t.setTexture2D(e||r,i)}function lv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Zf,i)}function cv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||$f,i)}function hv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Yf,i)}function uv(s){switch(s){case 5126:return q0;case 35664:return Y0;case 35665:return Z0;case 35666:return $0;case 35674:return j0;case 35675:return K0;case 35676:return J0;case 5124:case 35670:return Q0;case 35667:case 35671:return ev;case 35668:case 35672:return tv;case 35669:case 35673:return nv;case 5125:return iv;case 36294:return sv;case 36295:return rv;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return lv;case 35680:case 36300:case 36308:case 36293:return cv;case 36289:case 36303:case 36311:case 36292:return hv}}function fv(s,e){s.uniform1fv(this.addr,e)}function dv(s,e){let t=ar(e,this.size,2);s.uniform2fv(this.addr,t)}function pv(s,e){let t=ar(e,this.size,3);s.uniform3fv(this.addr,t)}function mv(s,e){let t=ar(e,this.size,4);s.uniform4fv(this.addr,t)}function gv(s,e){let t=ar(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function vv(s,e){let t=ar(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function xv(s,e){let t=ar(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function _v(s,e){s.uniform1iv(this.addr,e)}function yv(s,e){s.uniform2iv(this.addr,e)}function Mv(s,e){s.uniform3iv(this.addr,e)}function bv(s,e){s.uniform4iv(this.addr,e)}function Sv(s,e){s.uniform1uiv(this.addr,e)}function Tv(s,e){s.uniform2uiv(this.addr,e)}function wv(s,e){s.uniform3uiv(this.addr,e)}function Ev(s,e){s.uniform4uiv(this.addr,e)}function Av(s,e,t){let n=this.cache,i=e.length,r=ll(t,i);Ut(n,r)||(s.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||qf,r[o])}function Rv(s,e,t){let n=this.cache,i=e.length,r=ll(t,i);Ut(n,r)||(s.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Zf,r[o])}function Cv(s,e,t){let n=this.cache,i=e.length,r=ll(t,i);Ut(n,r)||(s.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||$f,r[o])}function Pv(s,e,t){let n=this.cache,i=e.length,r=ll(t,i);Ut(n,r)||(s.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Yf,r[o])}function Dv(s){switch(s){case 5126:return fv;case 35664:return dv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return vv;case 35676:return xv;case 5124:case 35670:return _v;case 35667:case 35671:return yv;case 35668:case 35672:return Mv;case 35669:case 35673:return bv;case 5125:return Sv;case 36294:return Tv;case 36295:return wv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return Rv;case 35680:case 36300:case 36308:case 36293:return Cv;case 36289:case 36303:case 36311:case 36292:return Pv}}var Oc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=uv(t.type)}},Bc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Dv(t.type)}},zc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Fc=/(\w+)(\])?(\[|\.)?/g;function Uf(s,e){s.seq.push(e),s.map[e.id]=e}function Iv(s,e,t){let n=s.name,i=n.length;for(Fc.lastIndex=0;;){let r=Fc.exec(n),o=Fc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Uf(t,c===void 0?new Oc(a,s,e):new Bc(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new zc(a),Uf(t,h)),t=h}}}var rr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Iv(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Nf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Lv=37297,Uv=0;function Nv(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ff=new qe;function Fv(s){tt._getMatrix(Ff,tt.workingColorSpace,s);let e=`mat3( ${Ff.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(s)){case Rr:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Of(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Nv(s.getShaderSource(e),a)}else return r}function Ov(s,e){let t=Fv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Bv(s,e){let t;switch(e){case Ju:t="Linear";break;case Qu:t="Reinhard";break;case ef:t="Cineon";break;case tf:t="ACESFilmic";break;case sf:t="AgX";break;case xa:t="Neutral";break;case nf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ol=new U;function zv(){tt.getLuminanceCoefficients(ol);let s=ol.x.toFixed(4),e=ol.y.toFixed(4),t=ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function Vv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Hv(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function so(s){return s!==""}function Bf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function zf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function kc(s){return s.replace(Gv,Xv)}var Wv=new Map;function Xv(s,e){let t=je[e];if(t===void 0){let n=Wv.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return kc(t)}var qv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kf(s){return s.replace(qv,Yv)}function Yv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Vf(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Zv(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ac?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ha?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Kn&&(e="SHADOWMAP_TYPE_VSM"),e}function $v(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case is:case ss:e="ENVMAP_TYPE_CUBE";break;case Jr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function jv(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ss&&(e="ENVMAP_MODE_REFRACTION"),e}function Kv(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case hc:e="ENVMAP_BLENDING_MULTIPLY";break;case ju:e="ENVMAP_BLENDING_MIX";break;case Ku:e="ENVMAP_BLENDING_ADD";break}return e}function Jv(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Qv(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Zv(t),c=$v(t),u=jv(t),h=Kv(t),f=Jv(t),d=kv(t),g=Vv(r),x=i.createProgram(),m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(so).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(so).join(`
`),p.length>0&&(p+=`
`)):(m=[Vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),p=[Vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?je.tonemapping_pars_fragment:"",t.toneMapping!==xi?Bv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Ov("linearToOutputTexel",t.outputColorSpace),zv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(so).join(`
`)),o=kc(o),o=Bf(o,t),o=zf(o,t),a=kc(a),a=Bf(a,t),a=zf(a,t),o=kf(o),a=kf(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=S+m+o,y=S+p+a,w=Nf(i,i.VERTEX_SHADER,v),E=Nf(i,i.FRAGMENT_SHADER,y);i.attachShader(x,w),i.attachShader(x,E),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function A(R){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(x)||"",B=i.getShaderInfoLog(w)||"",G=i.getShaderInfoLog(E)||"",z=N.trim(),k=B.trim(),K=G.trim(),H=!0,J=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,w,E);else{let se=Of(i,w,"vertex"),ae=Of(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+se+`
`+ae)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(k===""||K==="")&&(J=!1);J&&(R.diagnostics={runnable:H,programLog:z,vertexShader:{log:k,prefix:m},fragmentShader:{log:K,prefix:p}})}i.deleteShader(w),i.deleteShader(E),P=new rr(i,x),b=Hv(i,x)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(x,Lv)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Uv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=E,this}var ex=0,Vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hc(e),t.set(e,n)),n}},Hc=class{constructor(e){this.id=ex++,this.code=e,this.usedTimes=0}};function tx(s,e,t,n,i,r,o){let a=new zs,l=new Vc,c=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,R,N,B){let G=N.fog,z=B.geometry,k=b.isMeshStandardMaterial?N.environment:null,K=(b.isMeshStandardMaterial?t:e).get(b.envMap||k),H=K&&K.mapping===Jr?K.image.height:null,J=g[b.type];b.precision!==null&&(d=i.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let se=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ae=se!==void 0?se.length:0,be=0;z.morphAttributes.position!==void 0&&(be=1),z.morphAttributes.normal!==void 0&&(be=2),z.morphAttributes.color!==void 0&&(be=3);let Pe,Ie,Le,O;if(J){let Ge=Qn[J];Pe=Ge.vertexShader,Ie=Ge.fragmentShader}else Pe=b.vertexShader,Ie=b.fragmentShader,l.update(b),Le=l.getVertexShaderID(b),O=l.getFragmentShaderID(b);let Y=s.getRenderTarget(),I=s.state.buffers.depth.getReversed(),j=B.isInstancedMesh===!0,te=B.isBatchedMesh===!0,le=!!b.map,Te=!!b.matcap,C=!!K,De=!!b.aoMap,xe=!!b.lightMap,ye=!!b.bumpMap,ge=!!b.normalMap,Be=!!b.displacementMap,Me=!!b.emissiveMap,ze=!!b.metalnessMap,rt=!!b.roughnessMap,nt=b.anisotropy>0,D=b.clearcoat>0,_=b.dispersion>0,F=b.iridescence>0,W=b.sheen>0,$=b.transmission>0,Z=nt&&!!b.anisotropyMap,re=D&&!!b.clearcoatMap,ie=D&&!!b.clearcoatNormalMap,de=D&&!!b.clearcoatRoughnessMap,ve=F&&!!b.iridescenceMap,oe=F&&!!b.iridescenceThicknessMap,pe=W&&!!b.sheenColorMap,Ee=W&&!!b.sheenRoughnessMap,Re=!!b.specularMap,_e=!!b.specularColorMap,Ye=!!b.specularIntensityMap,V=$&&!!b.transmissionMap,ue=$&&!!b.thicknessMap,me=!!b.gradientMap,Ae=!!b.alphaMap,ce=b.alphaTest>0,L=!!b.alphaHash,ne=!!b.extensions,he=xi;b.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(he=s.toneMapping);let Ve={shaderID:J,shaderType:b.type,shaderName:b.name,vertexShader:Pe,fragmentShader:Ie,defines:b.defines,customVertexShaderID:Le,customFragmentShaderID:O,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:te,batchingColor:te&&B._colorsTexture!==null,instancing:j,instancingColor:j&&B.instanceColor!==null,instancingMorph:j&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Y===null?s.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Gt,alphaToCoverage:!!b.alphaToCoverage,map:le,matcap:Te,envMap:C,envMapMode:C&&K.mapping,envMapCubeUVHeight:H,aoMap:De,lightMap:xe,bumpMap:ye,normalMap:ge,displacementMap:f&&Be,emissiveMap:Me,normalMapObjectSpace:ge&&b.normalMapType===cf,normalMapTangentSpace:ge&&b.normalMapType===yc,metalnessMap:ze,roughnessMap:rt,anisotropy:nt,anisotropyMap:Z,clearcoat:D,clearcoatMap:re,clearcoatNormalMap:ie,clearcoatRoughnessMap:de,dispersion:_,iridescence:F,iridescenceMap:ve,iridescenceThicknessMap:oe,sheen:W,sheenColorMap:pe,sheenRoughnessMap:Ee,specularMap:Re,specularColorMap:_e,specularIntensityMap:Ye,transmission:$,transmissionMap:V,thicknessMap:ue,gradientMap:me,opaque:b.transparent===!1&&b.blending===ci&&b.alphaToCoverage===!1,alphaMap:Ae,alphaTest:ce,alphaHash:L,combine:b.combine,mapUv:le&&x(b.map.channel),aoMapUv:De&&x(b.aoMap.channel),lightMapUv:xe&&x(b.lightMap.channel),bumpMapUv:ye&&x(b.bumpMap.channel),normalMapUv:ge&&x(b.normalMap.channel),displacementMapUv:Be&&x(b.displacementMap.channel),emissiveMapUv:Me&&x(b.emissiveMap.channel),metalnessMapUv:ze&&x(b.metalnessMap.channel),roughnessMapUv:rt&&x(b.roughnessMap.channel),anisotropyMapUv:Z&&x(b.anisotropyMap.channel),clearcoatMapUv:re&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ie&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&x(b.sheenRoughnessMap.channel),specularMapUv:Re&&x(b.specularMap.channel),specularColorMapUv:_e&&x(b.specularColorMap.channel),specularIntensityMapUv:Ye&&x(b.specularIntensityMap.channel),transmissionMapUv:V&&x(b.transmissionMap.channel),thicknessMapUv:ue&&x(b.thicknessMap.channel),alphaMapUv:Ae&&x(b.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ge||nt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!z.attributes.uv&&(le||Ae),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:I,skinning:B.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:be,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:he,decodeVideoTexture:le&&b.map.isVideoTexture===!0&&tt.getTransfer(b.map.colorSpace)===ht,decodeVideoTextureEmissive:Me&&b.emissiveMap.isVideoTexture===!0&&tt.getTransfer(b.emissiveMap.colorSpace)===ht,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===at,flipSided:b.side===Wt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ne&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&b.extensions.multiDraw===!0||te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ve.vertexUv1s=c.has(1),Ve.vertexUv2s=c.has(2),Ve.vertexUv3s=c.has(3),c.clear(),Ve}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)M.push(R),M.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(S(M,b),v(M,b),M.push(s.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function S(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let M=g[b.type],R;if(M){let N=Qn[M];R=il.clone(N.uniforms)}else R=b.uniforms;return R}function w(b,M){let R;for(let N=0,B=u.length;N<B;N++){let G=u[N];if(G.cacheKey===M){R=G,++R.usedTimes;break}}return R===void 0&&(R=new Qv(s,M,b,r),u.push(R)),R}function E(b){if(--b.usedTimes===0){let M=u.indexOf(b);u[M]=u[u.length-1],u.pop(),b.destroy()}}function A(b){l.remove(b)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:w,releaseProgram:E,releaseShaderCache:A,programs:u,dispose:P}}function nx(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function ix(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Hf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Gf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,f,d,g,x,m){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},s[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function l(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||ix),n.length>1&&n.sort(f||Hf),i.length>1&&i.sort(f||Hf)}function u(){for(let h=e,f=s.length;h<f;h++){let d=s[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function sx(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Gf,s.set(n,[o])):i>=r.length?(o=new Gf,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function rx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Fe};break;case"SpotLight":t={position:new U,direction:new U,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=t,t}}}function ox(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var ax=0;function lx(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function cx(s){let e=new rx,t=ox(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let i=new U,r=new Ne,o=new Ne;function a(c){let u=0,h=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,S=0,v=0,y=0,w=0,E=0,A=0;c.sort(lx);for(let b=0,M=c.length;b<M;b++){let R=c[b],N=R.color,B=R.intensity,G=R.distance,z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=N.r*B,h+=N.g*B,f+=N.b*B;else if(R.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(R.sh.coefficients[k],B);A++}else if(R.isDirectionalLight){let k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,H=t.get(R);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=R.shadow.matrix,S++}n.directional[d]=k,d++}else if(R.isSpotLight){let k=e.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(N).multiplyScalar(B),k.distance=G,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,n.spot[x]=k;let K=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,K.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[x]=K.matrix,R.castShadow){let H=t.get(R);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=z,y++}x++}else if(R.isRectAreaLight){let k=e.get(R);k.color.copy(N).multiplyScalar(B),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=k,m++}else if(R.isPointLight){let k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){let K=R.shadow,H=t.get(R);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,H.shadowCameraNear=K.camera.near,H.shadowCameraFar=K.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=R.shadow.matrix,v++}n.point[g]=k,g++}else if(R.isHemisphereLight){let k=e.get(R);k.skyColor.copy(R.color).multiplyScalar(B),k.groundColor.copy(R.groundColor).multiplyScalar(B),n.hemi[p]=k,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==S||P.numPointShadows!==v||P.numSpotShadows!==y||P.numSpotMaps!==w||P.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,P.directionalLength=d,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=S,P.numPointShadows=v,P.numSpotShadows=y,P.numSpotMaps=w,P.numLightProbes=A,n.version=ax++)}function l(c,u){let h=0,f=0,d=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let v=c[p];if(v.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),h++}else if(v.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Wf(s){let e=new cx(s),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function hx(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Wf(s),e.set(i,[a])):r>=o.length?(a=new Wf(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fx=`uniform sampler2D shadow_pass;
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
}`;function dx(s,e,t){let n=new qs,i=new Oe,r=new Oe,o=new Je,a=new ta({depthPacking:lf}),l=new na,c={},u=t.maxTextureSize,h={[Ln]:Wt,[Wt]:Ln,[at]:at},f=new it({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:ux,fragmentShader:fx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new jt;g.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ke(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ac;let p=this.type;this.render=function(E,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let b=s.getRenderTarget(),M=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),N=s.state;N.setBlending(gi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let B=p!==Kn&&this.type===Kn,G=p===Kn&&this.type!==Kn;for(let z=0,k=E.length;z<k;z++){let K=E[z],H=K.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let J=H.getFrameExtents();if(i.multiply(J),r.copy(H.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/J.x),i.x=r.x*J.x,H.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/J.y),i.y=r.y*J.y,H.mapSize.y=r.y)),H.map===null||B===!0||G===!0){let ae=this.type!==Kn?{minFilter:Ht,magFilter:Ht}:{};H.map!==null&&H.map.dispose(),H.map=new on(i.x,i.y,ae),H.map.texture.name=K.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();let se=H.getViewportCount();for(let ae=0;ae<se;ae++){let be=H.getViewport(ae);o.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),N.viewport(o),H.updateMatrices(K,ae),n=H.getFrustum(),y(A,P,H.camera,K,this.type)}H.isPointLightShadow!==!0&&this.type===Kn&&S(H,P),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(b,M,R)};function S(E,A){let P=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new on(i.x,i.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(A,null,P,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(A,null,P,d,x,null)}function v(E,A,P,b){let M=null,R=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)M=R;else if(M=P.isPointLight===!0?l:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let N=M.uuid,B=A.uuid,G=c[N];G===void 0&&(G={},c[N]=G);let z=G[B];z===void 0&&(z=M.clone(),G[B]=z,A.addEventListener("dispose",w)),M=z}if(M.visible=A.visible,M.wireframe=A.wireframe,b===Kn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:h[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=s.properties.get(M);N.light=P}return M}function y(E,A,P,b,M){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Kn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let B=e.update(E),G=E.material;if(Array.isArray(G)){let z=B.groups;for(let k=0,K=z.length;k<K;k++){let H=z[k],J=G[H.materialIndex];if(J&&J.visible){let se=v(E,J,b,M);E.onBeforeShadow(s,E,A,P,B,se,H),s.renderBufferDirect(P,null,B,se,E,H),E.onAfterShadow(s,E,A,P,B,se,H)}}}else if(G.visible){let z=v(E,G,b,M);E.onBeforeShadow(s,E,A,P,B,z,null),s.renderBufferDirect(P,null,B,z,E,null),E.onAfterShadow(s,E,A,P,B,z,null)}}let N=E.children;for(let B=0,G=N.length;B<G;B++)y(N[B],A,P,b,M)}function w(E){E.target.removeEventListener("dispose",w);for(let P in c){let b=c[P],M=E.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var px={[ua]:fa,[da]:ga,[pa]:va,[Zi]:ma,[fa]:ua,[ga]:da,[va]:pa,[ma]:Zi};function mx(s,e){function t(){let V=!1,ue=new Je,me=null,Ae=new Je(0,0,0,0);return{setMask:function(ce){me!==ce&&!V&&(s.colorMask(ce,ce,ce,ce),me=ce)},setLocked:function(ce){V=ce},setClear:function(ce,L,ne,he,Ve){Ve===!0&&(ce*=he,L*=he,ne*=he),ue.set(ce,L,ne,he),Ae.equals(ue)===!1&&(s.clearColor(ce,L,ne,he),Ae.copy(ue))},reset:function(){V=!1,me=null,Ae.set(-1,0,0,0)}}}function n(){let V=!1,ue=!1,me=null,Ae=null,ce=null;return{setReversed:function(L){if(ue!==L){let ne=e.get("EXT_clip_control");L?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),ue=L;let he=ce;ce=null,this.setClear(he)}},getReversed:function(){return ue},setTest:function(L){L?Y(s.DEPTH_TEST):I(s.DEPTH_TEST)},setMask:function(L){me!==L&&!V&&(s.depthMask(L),me=L)},setFunc:function(L){if(ue&&(L=px[L]),Ae!==L){switch(L){case ua:s.depthFunc(s.NEVER);break;case fa:s.depthFunc(s.ALWAYS);break;case da:s.depthFunc(s.LESS);break;case Zi:s.depthFunc(s.LEQUAL);break;case pa:s.depthFunc(s.EQUAL);break;case ma:s.depthFunc(s.GEQUAL);break;case ga:s.depthFunc(s.GREATER);break;case va:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ae=L}},setLocked:function(L){V=L},setClear:function(L){ce!==L&&(ue&&(L=1-L),s.clearDepth(L),ce=L)},reset:function(){V=!1,me=null,Ae=null,ce=null,ue=!1}}}function i(){let V=!1,ue=null,me=null,Ae=null,ce=null,L=null,ne=null,he=null,Ve=null;return{setTest:function(Ge){V||(Ge?Y(s.STENCIL_TEST):I(s.STENCIL_TEST))},setMask:function(Ge){ue!==Ge&&!V&&(s.stencilMask(Ge),ue=Ge)},setFunc:function(Ge,At,dt){(me!==Ge||Ae!==At||ce!==dt)&&(s.stencilFunc(Ge,At,dt),me=Ge,Ae=At,ce=dt)},setOp:function(Ge,At,dt){(L!==Ge||ne!==At||he!==dt)&&(s.stencilOp(Ge,At,dt),L=Ge,ne=At,he=dt)},setLocked:function(Ge){V=Ge},setClear:function(Ge){Ve!==Ge&&(s.clearStencil(Ge),Ve=Ge)},reset:function(){V=!1,ue=null,me=null,Ae=null,ce=null,L=null,ne=null,he=null,Ve=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,S=null,v=null,y=null,w=null,E=null,A=new Fe(0,0,0),P=0,b=!1,M=null,R=null,N=null,B=null,G=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,K=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=K>=2);let J=null,se={},ae=s.getParameter(s.SCISSOR_BOX),be=s.getParameter(s.VIEWPORT),Pe=new Je().fromArray(ae),Ie=new Je().fromArray(be);function Le(V,ue,me,Ae){let ce=new Uint8Array(4),L=s.createTexture();s.bindTexture(V,L),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ne=0;ne<me;ne++)V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?s.texImage3D(ue,0,s.RGBA,1,1,Ae,0,s.RGBA,s.UNSIGNED_BYTE,ce):s.texImage2D(ue+ne,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ce);return L}let O={};O[s.TEXTURE_2D]=Le(s.TEXTURE_2D,s.TEXTURE_2D,1),O[s.TEXTURE_CUBE_MAP]=Le(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[s.TEXTURE_2D_ARRAY]=Le(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),O[s.TEXTURE_3D]=Le(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(s.DEPTH_TEST),o.setFunc(Zi),ye(!1),ge(oc),Y(s.CULL_FACE),De(gi);function Y(V){u[V]!==!0&&(s.enable(V),u[V]=!0)}function I(V){u[V]!==!1&&(s.disable(V),u[V]=!1)}function j(V,ue){return h[V]!==ue?(s.bindFramebuffer(V,ue),h[V]=ue,V===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ue),V===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ue),!0):!1}function te(V,ue){let me=d,Ae=!1;if(V){me=f.get(ue),me===void 0&&(me=[],f.set(ue,me));let ce=V.textures;if(me.length!==ce.length||me[0]!==s.COLOR_ATTACHMENT0){for(let L=0,ne=ce.length;L<ne;L++)me[L]=s.COLOR_ATTACHMENT0+L;me.length=ce.length,Ae=!0}}else me[0]!==s.BACK&&(me[0]=s.BACK,Ae=!0);Ae&&s.drawBuffers(me)}function le(V){return g!==V?(s.useProgram(V),g=V,!0):!1}let Te={[Ii]:s.FUNC_ADD,[Lu]:s.FUNC_SUBTRACT,[Uu]:s.FUNC_REVERSE_SUBTRACT};Te[Nu]=s.MIN,Te[Fu]=s.MAX;let C={[Ou]:s.ZERO,[Bu]:s.ONE,[zu]:s.SRC_COLOR,[qo]:s.SRC_ALPHA,[Xu]:s.SRC_ALPHA_SATURATE,[Gu]:s.DST_COLOR,[Vu]:s.DST_ALPHA,[ku]:s.ONE_MINUS_SRC_COLOR,[Yo]:s.ONE_MINUS_SRC_ALPHA,[Wu]:s.ONE_MINUS_DST_COLOR,[Hu]:s.ONE_MINUS_DST_ALPHA,[qu]:s.CONSTANT_COLOR,[Yu]:s.ONE_MINUS_CONSTANT_COLOR,[Zu]:s.CONSTANT_ALPHA,[$u]:s.ONE_MINUS_CONSTANT_ALPHA};function De(V,ue,me,Ae,ce,L,ne,he,Ve,Ge){if(V===gi){x===!0&&(I(s.BLEND),x=!1);return}if(x===!1&&(Y(s.BLEND),x=!0),V!==Iu){if(V!==m||Ge!==b){if((p!==Ii||y!==Ii)&&(s.blendEquation(s.FUNC_ADD),p=Ii,y=Ii),Ge)switch(V){case ci:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vi:s.blendFunc(s.ONE,s.ONE);break;case lc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case cc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case ci:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case lc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}S=null,v=null,w=null,E=null,A.set(0,0,0),P=0,m=V,b=Ge}return}ce=ce||ue,L=L||me,ne=ne||Ae,(ue!==p||ce!==y)&&(s.blendEquationSeparate(Te[ue],Te[ce]),p=ue,y=ce),(me!==S||Ae!==v||L!==w||ne!==E)&&(s.blendFuncSeparate(C[me],C[Ae],C[L],C[ne]),S=me,v=Ae,w=L,E=ne),(he.equals(A)===!1||Ve!==P)&&(s.blendColor(he.r,he.g,he.b,Ve),A.copy(he),P=Ve),m=V,b=!1}function xe(V,ue){V.side===at?I(s.CULL_FACE):Y(s.CULL_FACE);let me=V.side===Wt;ue&&(me=!me),ye(me),V.blending===ci&&V.transparent===!1?De(gi):De(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Ae=V.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Me(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Y(s.SAMPLE_ALPHA_TO_COVERAGE):I(s.SAMPLE_ALPHA_TO_COVERAGE)}function ye(V){M!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),M=V)}function ge(V){V!==Pu?(Y(s.CULL_FACE),V!==R&&(V===oc?s.cullFace(s.BACK):V===Du?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):I(s.CULL_FACE),R=V}function Be(V){V!==N&&(k&&s.lineWidth(V),N=V)}function Me(V,ue,me){V?(Y(s.POLYGON_OFFSET_FILL),(B!==ue||G!==me)&&(s.polygonOffset(ue,me),B=ue,G=me)):I(s.POLYGON_OFFSET_FILL)}function ze(V){V?Y(s.SCISSOR_TEST):I(s.SCISSOR_TEST)}function rt(V){V===void 0&&(V=s.TEXTURE0+z-1),J!==V&&(s.activeTexture(V),J=V)}function nt(V,ue,me){me===void 0&&(J===null?me=s.TEXTURE0+z-1:me=J);let Ae=se[me];Ae===void 0&&(Ae={type:void 0,texture:void 0},se[me]=Ae),(Ae.type!==V||Ae.texture!==ue)&&(J!==me&&(s.activeTexture(me),J=me),s.bindTexture(V,ue||O[V]),Ae.type=V,Ae.texture=ue)}function D(){let V=se[J];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function _(){try{s.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function F(){try{s.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function W(){try{s.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $(){try{s.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Z(){try{s.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function re(){try{s.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ie(){try{s.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function de(){try{s.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ve(){try{s.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function oe(){try{s.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pe(V){Pe.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),Pe.copy(V))}function Ee(V){Ie.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),Ie.copy(V))}function Re(V,ue){let me=c.get(ue);me===void 0&&(me=new WeakMap,c.set(ue,me));let Ae=me.get(V);Ae===void 0&&(Ae=s.getUniformBlockIndex(ue,V.name),me.set(V,Ae))}function _e(V,ue){let Ae=c.get(ue).get(V);l.get(ue)!==Ae&&(s.uniformBlockBinding(ue,Ae,V.__bindingPointIndex),l.set(ue,Ae))}function Ye(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},J=null,se={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,S=null,v=null,y=null,w=null,E=null,A=new Fe(0,0,0),P=0,b=!1,M=null,R=null,N=null,B=null,G=null,Pe.set(0,0,s.canvas.width,s.canvas.height),Ie.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:I,bindFramebuffer:j,drawBuffers:te,useProgram:le,setBlending:De,setMaterial:xe,setFlipSided:ye,setCullFace:ge,setLineWidth:Be,setPolygonOffset:Me,setScissorTest:ze,activeTexture:rt,bindTexture:nt,unbindTexture:D,compressedTexImage2D:_,compressedTexImage3D:F,texImage2D:ve,texImage3D:oe,updateUBOMapping:Re,uniformBlockBinding:_e,texStorage2D:ie,texStorage3D:de,texSubImage2D:W,texSubImage3D:$,compressedTexSubImage2D:Z,compressedTexSubImage3D:re,scissor:pe,viewport:Ee,reset:Ye}}function gx(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,_){return d?new OffscreenCanvas(D,_):Fs("canvas")}function x(D,_,F){let W=1,$=nt(D);if(($.width>F||$.height>F)&&(W=F/Math.max($.width,$.height)),W<1)if(typeof HTMLImageElement!="undefined"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&D instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&D instanceof ImageBitmap||typeof VideoFrame!="undefined"&&D instanceof VideoFrame){let Z=Math.floor(W*$.width),re=Math.floor(W*$.height);h===void 0&&(h=g(Z,re));let ie=_?g(Z,re):h;return ie.width=Z,ie.height=re,ie.getContext("2d").drawImage(D,0,0,Z,re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+Z+"x"+re+")."),ie}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){s.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(D,_,F,W,$=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Z=_;if(_===s.RED&&(F===s.FLOAT&&(Z=s.R32F),F===s.HALF_FLOAT&&(Z=s.R16F),F===s.UNSIGNED_BYTE&&(Z=s.R8)),_===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(Z=s.R8UI),F===s.UNSIGNED_SHORT&&(Z=s.R16UI),F===s.UNSIGNED_INT&&(Z=s.R32UI),F===s.BYTE&&(Z=s.R8I),F===s.SHORT&&(Z=s.R16I),F===s.INT&&(Z=s.R32I)),_===s.RG&&(F===s.FLOAT&&(Z=s.RG32F),F===s.HALF_FLOAT&&(Z=s.RG16F),F===s.UNSIGNED_BYTE&&(Z=s.RG8)),_===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(Z=s.RG8UI),F===s.UNSIGNED_SHORT&&(Z=s.RG16UI),F===s.UNSIGNED_INT&&(Z=s.RG32UI),F===s.BYTE&&(Z=s.RG8I),F===s.SHORT&&(Z=s.RG16I),F===s.INT&&(Z=s.RG32I)),_===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),F===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),F===s.UNSIGNED_INT&&(Z=s.RGB32UI),F===s.BYTE&&(Z=s.RGB8I),F===s.SHORT&&(Z=s.RGB16I),F===s.INT&&(Z=s.RGB32I)),_===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),F===s.UNSIGNED_INT&&(Z=s.RGBA32UI),F===s.BYTE&&(Z=s.RGBA8I),F===s.SHORT&&(Z=s.RGBA16I),F===s.INT&&(Z=s.RGBA32I)),_===s.RGB&&(F===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),F===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),_===s.RGBA){let re=$?Rr:tt.getTransfer(W);F===s.FLOAT&&(Z=s.RGBA32F),F===s.HALF_FLOAT&&(Z=s.RGBA16F),F===s.UNSIGNED_BYTE&&(Z=re===ht?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(D,_){let F;return D?_===null||_===Jn||_===er?F=s.DEPTH24_STENCIL8:_===Sn?F=s.DEPTH32F_STENCIL8:_===Qs&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Jn||_===er?F=s.DEPTH_COMPONENT24:_===Sn?F=s.DEPTH_COMPONENT32F:_===Qs&&(F=s.DEPTH_COMPONENT16),F}function w(D,_){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ht&&D.minFilter!==nn?Math.log2(Math.max(_.width,_.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?_.mipmaps.length:1}function E(D){let _=D.target;_.removeEventListener("dispose",E),P(_),_.isVideoTexture&&u.delete(_)}function A(D){let _=D.target;_.removeEventListener("dispose",A),M(_)}function P(D){let _=n.get(D);if(_.__webglInit===void 0)return;let F=D.source,W=f.get(F);if(W){let $=W[_.__cacheKey];$.usedTimes--,$.usedTimes===0&&b(D),Object.keys(W).length===0&&f.delete(F)}n.remove(D)}function b(D){let _=n.get(D);s.deleteTexture(_.__webglTexture);let F=D.source,W=f.get(F);delete W[_.__cacheKey],o.memory.textures--}function M(D){let _=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(_.__webglFramebuffer[W]))for(let $=0;$<_.__webglFramebuffer[W].length;$++)s.deleteFramebuffer(_.__webglFramebuffer[W][$]);else s.deleteFramebuffer(_.__webglFramebuffer[W]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[W])}else{if(Array.isArray(_.__webglFramebuffer))for(let W=0;W<_.__webglFramebuffer.length;W++)s.deleteFramebuffer(_.__webglFramebuffer[W]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let W=0;W<_.__webglColorRenderbuffer.length;W++)_.__webglColorRenderbuffer[W]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[W]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let F=D.textures;for(let W=0,$=F.length;W<$;W++){let Z=n.get(F[W]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(F[W])}n.remove(D)}let R=0;function N(){R=0}function B(){let D=R;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),R+=1,D}function G(D){let _=[];return _.push(D.wrapS),_.push(D.wrapT),_.push(D.wrapR||0),_.push(D.magFilter),_.push(D.minFilter),_.push(D.anisotropy),_.push(D.internalFormat),_.push(D.format),_.push(D.type),_.push(D.generateMipmaps),_.push(D.premultiplyAlpha),_.push(D.flipY),_.push(D.unpackAlignment),_.push(D.colorSpace),_.join()}function z(D,_){let F=n.get(D);if(D.isVideoTexture&&ze(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&F.__version!==D.version){let W=D.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(F,D,_);return}}else D.isExternalTexture&&(F.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+_)}function k(D,_){let F=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&F.__version!==D.version){O(F,D,_);return}t.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+_)}function K(D,_){let F=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&F.__version!==D.version){O(F,D,_);return}t.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+_)}function H(D,_){let F=n.get(D);if(D.version>0&&F.__version!==D.version){Y(F,D,_);return}t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+_)}let J={[Li]:s.REPEAT,[Vn]:s.CLAMP_TO_EDGE,[Us]:s.MIRRORED_REPEAT},se={[Ht]:s.NEAREST,[Ma]:s.NEAREST_MIPMAP_NEAREST,[rs]:s.NEAREST_MIPMAP_LINEAR,[nn]:s.LINEAR,[Js]:s.LINEAR_MIPMAP_NEAREST,[Nn]:s.LINEAR_MIPMAP_LINEAR},ae={[hf]:s.NEVER,[gf]:s.ALWAYS,[uf]:s.LESS,[Mc]:s.LEQUAL,[ff]:s.EQUAL,[mf]:s.GEQUAL,[df]:s.GREATER,[pf]:s.NOTEQUAL};function be(D,_){if(_.type===Sn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===nn||_.magFilter===Js||_.magFilter===rs||_.magFilter===Nn||_.minFilter===nn||_.minFilter===Js||_.minFilter===rs||_.minFilter===Nn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,J[_.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,J[_.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,J[_.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,se[_.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,se[_.minFilter]),_.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,ae[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ht||_.minFilter!==rs&&_.minFilter!==Nn||_.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,i.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Pe(D,_){let F=!1;D.__webglInit===void 0&&(D.__webglInit=!0,_.addEventListener("dispose",E));let W=_.source,$=f.get(W);$===void 0&&($={},f.set(W,$));let Z=G(_);if(Z!==D.__cacheKey){$[Z]===void 0&&($[Z]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,F=!0),$[Z].usedTimes++;let re=$[D.__cacheKey];re!==void 0&&($[D.__cacheKey].usedTimes--,re.usedTimes===0&&b(_)),D.__cacheKey=Z,D.__webglTexture=$[Z].texture}return F}function Ie(D,_,F){return Math.floor(Math.floor(D/F)/_)}function Le(D,_,F,W){let Z=D.updateRanges;if(Z.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,_.width,_.height,F,W,_.data);else{Z.sort((oe,pe)=>oe.start-pe.start);let re=0;for(let oe=1;oe<Z.length;oe++){let pe=Z[re],Ee=Z[oe],Re=pe.start+pe.count,_e=Ie(Ee.start,_.width,4),Ye=Ie(pe.start,_.width,4);Ee.start<=Re+1&&_e===Ye&&Ie(Ee.start+Ee.count-1,_.width,4)===_e?pe.count=Math.max(pe.count,Ee.start+Ee.count-pe.start):(++re,Z[re]=Ee)}Z.length=re+1;let ie=s.getParameter(s.UNPACK_ROW_LENGTH),de=s.getParameter(s.UNPACK_SKIP_PIXELS),ve=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,_.width);for(let oe=0,pe=Z.length;oe<pe;oe++){let Ee=Z[oe],Re=Math.floor(Ee.start/4),_e=Math.ceil(Ee.count/4),Ye=Re%_.width,V=Math.floor(Re/_.width),ue=_e,me=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ye),s.pixelStorei(s.UNPACK_SKIP_ROWS,V),t.texSubImage2D(s.TEXTURE_2D,0,Ye,V,ue,me,F,W,_.data)}D.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ie),s.pixelStorei(s.UNPACK_SKIP_PIXELS,de),s.pixelStorei(s.UNPACK_SKIP_ROWS,ve)}}function O(D,_,F){let W=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(W=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&(W=s.TEXTURE_3D);let $=Pe(D,_),Z=_.source;t.bindTexture(W,D.__webglTexture,s.TEXTURE0+F);let re=n.get(Z);if(Z.version!==re.__version||$===!0){t.activeTexture(s.TEXTURE0+F);let ie=tt.getPrimaries(tt.workingColorSpace),de=_.colorSpace===_i?null:tt.getPrimaries(_.colorSpace),ve=_.colorSpace===_i||ie===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let oe=x(_.image,!1,i.maxTextureSize);oe=rt(_,oe);let pe=r.convert(_.format,_.colorSpace),Ee=r.convert(_.type),Re=v(_.internalFormat,pe,Ee,_.colorSpace,_.isVideoTexture);be(W,_);let _e,Ye=_.mipmaps,V=_.isVideoTexture!==!0,ue=re.__version===void 0||$===!0,me=Z.dataReady,Ae=w(_,oe);if(_.isDepthTexture)Re=y(_.format===tr,_.type),ue&&(V?t.texStorage2D(s.TEXTURE_2D,1,Re,oe.width,oe.height):t.texImage2D(s.TEXTURE_2D,0,Re,oe.width,oe.height,0,pe,Ee,null));else if(_.isDataTexture)if(Ye.length>0){V&&ue&&t.texStorage2D(s.TEXTURE_2D,Ae,Re,Ye[0].width,Ye[0].height);for(let ce=0,L=Ye.length;ce<L;ce++)_e=Ye[ce],V?me&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,_e.width,_e.height,pe,Ee,_e.data):t.texImage2D(s.TEXTURE_2D,ce,Re,_e.width,_e.height,0,pe,Ee,_e.data);_.generateMipmaps=!1}else V?(ue&&t.texStorage2D(s.TEXTURE_2D,Ae,Re,oe.width,oe.height),me&&Le(_,oe,pe,Ee)):t.texImage2D(s.TEXTURE_2D,0,Re,oe.width,oe.height,0,pe,Ee,oe.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){V&&ue&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ae,Re,Ye[0].width,Ye[0].height,oe.depth);for(let ce=0,L=Ye.length;ce<L;ce++)if(_e=Ye[ce],_.format!==gn)if(pe!==null)if(V){if(me)if(_.layerUpdates.size>0){let ne=Pc(_e.width,_e.height,_.format,_.type);for(let he of _.layerUpdates){let Ve=_e.data.subarray(he*ne/_e.data.BYTES_PER_ELEMENT,(he+1)*ne/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,he,_e.width,_e.height,1,pe,Ve)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,_e.width,_e.height,oe.depth,pe,_e.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ce,Re,_e.width,_e.height,oe.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?me&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,_e.width,_e.height,oe.depth,pe,Ee,_e.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ce,Re,_e.width,_e.height,oe.depth,0,pe,Ee,_e.data)}else{V&&ue&&t.texStorage2D(s.TEXTURE_2D,Ae,Re,Ye[0].width,Ye[0].height);for(let ce=0,L=Ye.length;ce<L;ce++)_e=Ye[ce],_.format!==gn?pe!==null?V?me&&t.compressedTexSubImage2D(s.TEXTURE_2D,ce,0,0,_e.width,_e.height,pe,_e.data):t.compressedTexImage2D(s.TEXTURE_2D,ce,Re,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?me&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,_e.width,_e.height,pe,Ee,_e.data):t.texImage2D(s.TEXTURE_2D,ce,Re,_e.width,_e.height,0,pe,Ee,_e.data)}else if(_.isDataArrayTexture)if(V){if(ue&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ae,Re,oe.width,oe.height,oe.depth),me)if(_.layerUpdates.size>0){let ce=Pc(oe.width,oe.height,_.format,_.type);for(let L of _.layerUpdates){let ne=oe.data.subarray(L*ce/oe.data.BYTES_PER_ELEMENT,(L+1)*ce/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,L,oe.width,oe.height,1,pe,Ee,ne)}_.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,pe,Ee,oe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Re,oe.width,oe.height,oe.depth,0,pe,Ee,oe.data);else if(_.isData3DTexture)V?(ue&&t.texStorage3D(s.TEXTURE_3D,Ae,Re,oe.width,oe.height,oe.depth),me&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,pe,Ee,oe.data)):t.texImage3D(s.TEXTURE_3D,0,Re,oe.width,oe.height,oe.depth,0,pe,Ee,oe.data);else if(_.isFramebufferTexture){if(ue)if(V)t.texStorage2D(s.TEXTURE_2D,Ae,Re,oe.width,oe.height);else{let ce=oe.width,L=oe.height;for(let ne=0;ne<Ae;ne++)t.texImage2D(s.TEXTURE_2D,ne,Re,ce,L,0,pe,Ee,null),ce>>=1,L>>=1}}else if(Ye.length>0){if(V&&ue){let ce=nt(Ye[0]);t.texStorage2D(s.TEXTURE_2D,Ae,Re,ce.width,ce.height)}for(let ce=0,L=Ye.length;ce<L;ce++)_e=Ye[ce],V?me&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,pe,Ee,_e):t.texImage2D(s.TEXTURE_2D,ce,Re,pe,Ee,_e);_.generateMipmaps=!1}else if(V){if(ue){let ce=nt(oe);t.texStorage2D(s.TEXTURE_2D,Ae,Re,ce.width,ce.height)}me&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,pe,Ee,oe)}else t.texImage2D(s.TEXTURE_2D,0,Re,pe,Ee,oe);m(_)&&p(W),re.__version=Z.version,_.onUpdate&&_.onUpdate(_)}D.__version=_.version}function Y(D,_,F){if(_.image.length!==6)return;let W=Pe(D,_),$=_.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+F);let Z=n.get($);if($.version!==Z.__version||W===!0){t.activeTexture(s.TEXTURE0+F);let re=tt.getPrimaries(tt.workingColorSpace),ie=_.colorSpace===_i?null:tt.getPrimaries(_.colorSpace),de=_.colorSpace===_i||re===ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let ve=_.isCompressedTexture||_.image[0].isCompressedTexture,oe=_.image[0]&&_.image[0].isDataTexture,pe=[];for(let L=0;L<6;L++)!ve&&!oe?pe[L]=x(_.image[L],!0,i.maxCubemapSize):pe[L]=oe?_.image[L].image:_.image[L],pe[L]=rt(_,pe[L]);let Ee=pe[0],Re=r.convert(_.format,_.colorSpace),_e=r.convert(_.type),Ye=v(_.internalFormat,Re,_e,_.colorSpace),V=_.isVideoTexture!==!0,ue=Z.__version===void 0||W===!0,me=$.dataReady,Ae=w(_,Ee);be(s.TEXTURE_CUBE_MAP,_);let ce;if(ve){V&&ue&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ae,Ye,Ee.width,Ee.height);for(let L=0;L<6;L++){ce=pe[L].mipmaps;for(let ne=0;ne<ce.length;ne++){let he=ce[ne];_.format!==gn?Re!==null?V?me&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+L,ne,0,0,he.width,he.height,Re,he.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+L,ne,Ye,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+L,ne,0,0,he.width,he.height,Re,_e,he.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+L,ne,Ye,he.width,he.height,0,Re,_e,he.data)}}}else{if(ce=_.mipmaps,V&&ue){ce.length>0&&Ae++;let L=nt(pe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ae,Ye,L.width,L.height)}for(let L=0;L<6;L++)if(oe){V?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,0,0,pe[L].width,pe[L].height,Re,_e,pe[L].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,Ye,pe[L].width,pe[L].height,0,Re,_e,pe[L].data);for(let ne=0;ne<ce.length;ne++){let Ve=ce[ne].image[L].image;V?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+L,ne+1,0,0,Ve.width,Ve.height,Re,_e,Ve.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+L,ne+1,Ye,Ve.width,Ve.height,0,Re,_e,Ve.data)}}else{V?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,0,0,Re,_e,pe[L]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,Ye,Re,_e,pe[L]);for(let ne=0;ne<ce.length;ne++){let he=ce[ne];V?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+L,ne+1,0,0,Re,_e,he.image[L]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+L,ne+1,Ye,Re,_e,he.image[L])}}}m(_)&&p(s.TEXTURE_CUBE_MAP),Z.__version=$.version,_.onUpdate&&_.onUpdate(_)}D.__version=_.version}function I(D,_,F,W,$,Z){let re=r.convert(F.format,F.colorSpace),ie=r.convert(F.type),de=v(F.internalFormat,re,ie,F.colorSpace),ve=n.get(_),oe=n.get(F);if(oe.__renderTarget=_,!ve.__hasExternalTextures){let pe=Math.max(1,_.width>>Z),Ee=Math.max(1,_.height>>Z);$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?t.texImage3D($,Z,de,pe,Ee,_.depth,0,re,ie,null):t.texImage2D($,Z,de,pe,Ee,0,re,ie,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),Me(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,W,$,oe.__webglTexture,0,Be(_)):($===s.TEXTURE_2D||$>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,W,$,oe.__webglTexture,Z),t.bindFramebuffer(s.FRAMEBUFFER,null)}function j(D,_,F){if(s.bindRenderbuffer(s.RENDERBUFFER,D),_.depthBuffer){let W=_.depthTexture,$=W&&W.isDepthTexture?W.type:null,Z=y(_.stencilBuffer,$),re=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ie=Be(_);Me(_)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ie,Z,_.width,_.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,ie,Z,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,Z,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,D)}else{let W=_.textures;for(let $=0;$<W.length;$++){let Z=W[$],re=r.convert(Z.format,Z.colorSpace),ie=r.convert(Z.type),de=v(Z.internalFormat,re,ie,Z.colorSpace),ve=Be(_);F&&Me(_)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ve,de,_.width,_.height):Me(_)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ve,de,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,de,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function te(D,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=n.get(_.depthTexture);W.__renderTarget=_,(!W.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),z(_.depthTexture,0);let $=W.__webglTexture,Z=Be(_);if(_.depthTexture.format===Ns)Me(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,$,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,$,0);else if(_.depthTexture.format===tr)Me(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,$,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function le(D){let _=n.get(D),F=D.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==D.depthTexture){let W=D.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),W){let $=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,W.removeEventListener("dispose",$)};W.addEventListener("dispose",$),_.__depthDisposeCallback=$}_.__boundDepthTexture=W}if(D.depthTexture&&!_.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let W=D.texture.mipmaps;W&&W.length>0?te(_.__webglFramebuffer[0],D):te(_.__webglFramebuffer,D)}else if(F){_.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[W]),_.__webglDepthbuffer[W]===void 0)_.__webglDepthbuffer[W]=s.createRenderbuffer(),j(_.__webglDepthbuffer[W],D,!1);else{let $=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=_.__webglDepthbuffer[W];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,Z)}}else{let W=D.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),j(_.__webglDepthbuffer,D,!1);else{let $=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,Z)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Te(D,_,F){let W=n.get(D);_!==void 0&&I(W.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&le(D)}function C(D){let _=D.texture,F=n.get(D),W=n.get(_);D.addEventListener("dispose",A);let $=D.textures,Z=D.isWebGLCubeRenderTarget===!0,re=$.length>1;if(re||(W.__webglTexture===void 0&&(W.__webglTexture=s.createTexture()),W.__version=_.version,o.memory.textures++),Z){F.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer[ie]=[];for(let de=0;de<_.mipmaps.length;de++)F.__webglFramebuffer[ie][de]=s.createFramebuffer()}else F.__webglFramebuffer[ie]=s.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer=[];for(let ie=0;ie<_.mipmaps.length;ie++)F.__webglFramebuffer[ie]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(re)for(let ie=0,de=$.length;ie<de;ie++){let ve=n.get($[ie]);ve.__webglTexture===void 0&&(ve.__webglTexture=s.createTexture(),o.memory.textures++)}if(D.samples>0&&Me(D)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ie=0;ie<$.length;ie++){let de=$[ie];F.__webglColorRenderbuffer[ie]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[ie]);let ve=r.convert(de.format,de.colorSpace),oe=r.convert(de.type),pe=v(de.internalFormat,ve,oe,de.colorSpace,D.isXRRenderTarget===!0),Ee=Be(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ee,pe,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ie,s.RENDERBUFFER,F.__webglColorRenderbuffer[ie])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),j(F.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture),be(s.TEXTURE_CUBE_MAP,_);for(let ie=0;ie<6;ie++)if(_.mipmaps&&_.mipmaps.length>0)for(let de=0;de<_.mipmaps.length;de++)I(F.__webglFramebuffer[ie][de],D,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,de);else I(F.__webglFramebuffer[ie],D,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);m(_)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(re){for(let ie=0,de=$.length;ie<de;ie++){let ve=$[ie],oe=n.get(ve),pe=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(pe=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(pe,oe.__webglTexture),be(pe,ve),I(F.__webglFramebuffer,D,ve,s.COLOR_ATTACHMENT0+ie,pe,0),m(ve)&&p(pe)}t.unbindTexture()}else{let ie=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ie=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ie,W.__webglTexture),be(ie,_),_.mipmaps&&_.mipmaps.length>0)for(let de=0;de<_.mipmaps.length;de++)I(F.__webglFramebuffer[de],D,_,s.COLOR_ATTACHMENT0,ie,de);else I(F.__webglFramebuffer,D,_,s.COLOR_ATTACHMENT0,ie,0);m(_)&&p(ie),t.unbindTexture()}D.depthBuffer&&le(D)}function De(D){let _=D.textures;for(let F=0,W=_.length;F<W;F++){let $=_[F];if(m($)){let Z=S(D),re=n.get($).__webglTexture;t.bindTexture(Z,re),p(Z),t.unbindTexture()}}}let xe=[],ye=[];function ge(D){if(D.samples>0){if(Me(D)===!1){let _=D.textures,F=D.width,W=D.height,$=s.COLOR_BUFFER_BIT,Z=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=n.get(D),ie=_.length>1;if(ie)for(let ve=0;ve<_.length;ve++)t.bindFramebuffer(s.FRAMEBUFFER,re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer);let de=D.texture.mipmaps;de&&de.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let ve=0;ve<_.length;ve++){if(D.resolveDepthBuffer&&(D.depthBuffer&&($|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&($|=s.STENCIL_BUFFER_BIT)),ie){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,re.__webglColorRenderbuffer[ve]);let oe=n.get(_[ve]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,oe,0)}s.blitFramebuffer(0,0,F,W,0,0,F,W,$,s.NEAREST),l===!0&&(xe.length=0,ye.length=0,xe.push(s.COLOR_ATTACHMENT0+ve),D.depthBuffer&&D.resolveDepthBuffer===!1&&(xe.push(Z),ye.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ye)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ie)for(let ve=0;ve<_.length;ve++){t.bindFramebuffer(s.FRAMEBUFFER,re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,re.__webglColorRenderbuffer[ve]);let oe=n.get(_[ve]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.TEXTURE_2D,oe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let _=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function Be(D){return Math.min(i.maxSamples,D.samples)}function Me(D){let _=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ze(D){let _=o.render.frame;u.get(D)!==_&&(u.set(D,_),D.update())}function rt(D,_){let F=D.colorSpace,W=D.format,$=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||F!==Gt&&F!==_i&&(tt.getTransfer(F)===ht?(W!==gn||$!==mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),_}function nt(D){return typeof HTMLImageElement!="undefined"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame!="undefined"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=z,this.setTexture2DArray=k,this.setTexture3D=K,this.setTextureCube=H,this.rebindTextures=Te,this.setupRenderTarget=C,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=I,this.useMultisampledRTT=Me}function vx(s,e){function t(n,i=_i){let r,o=tt.getTransfer(i);if(n===mn)return s.UNSIGNED_BYTE;if(n===Sa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ta)return s.UNSIGNED_SHORT_5_5_5_1;if(n===pc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===mc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===fc)return s.BYTE;if(n===dc)return s.SHORT;if(n===Qs)return s.UNSIGNED_SHORT;if(n===ba)return s.INT;if(n===Jn)return s.UNSIGNED_INT;if(n===Sn)return s.FLOAT;if(n===Fn)return s.HALF_FLOAT;if(n===gc)return s.ALPHA;if(n===vc)return s.RGB;if(n===gn)return s.RGBA;if(n===Ns)return s.DEPTH_COMPONENT;if(n===tr)return s.DEPTH_STENCIL;if(n===wa)return s.RED;if(n===Ea)return s.RED_INTEGER;if(n===xc)return s.RG;if(n===Aa)return s.RG_INTEGER;if(n===Ra)return s.RGBA_INTEGER;if(n===Qr||n===eo||n===to||n===no)if(o===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ca||n===Pa||n===Da||n===Ia)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ca)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===La||n===Ua||n===Na)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===La||n===Ua)return o===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Na)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ha||n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===$a)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ba)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===za)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ka)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Va)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ha)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ga)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ya)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Za)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$a)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ja||n===Ka||n===Ja)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ja)return o===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qa||n===el||n===tl||n===nl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var xx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_x=`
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

}`,Gc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Hr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new it({vertexShader:xx,fragmentShader:_x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new _t(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wc=class extends Gn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,x=typeof XRWebGLBinding!="undefined",m=new Gc,p={},S=t.getContextAttributes(),v=null,y=null,w=[],E=[],A=new Oe,P=null,b=new wt;b.viewport=new Je;let M=new wt;M.viewport=new Je;let R=[b,M],N=new ca,B=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let Y=w[O];return Y===void 0&&(Y=new Hs,w[O]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(O){let Y=w[O];return Y===void 0&&(Y=new Hs,w[O]=Y),Y.getGripSpace()},this.getHand=function(O){let Y=w[O];return Y===void 0&&(Y=new Hs,w[O]=Y),Y.getHandSpace()};function z(O){let Y=E.indexOf(O.inputSource);if(Y===-1)return;let I=w[Y];I!==void 0&&(I.update(O.inputSource,O.frame,c||o),I.dispatchEvent({type:O.type,data:O.inputSource}))}function k(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",K);for(let O=0;O<w.length;O++){let Y=E[O];Y!==null&&(E[O]=null,w[O].disconnect(Y))}B=null,G=null,m.reset();for(let O in p)delete p[O];e.setRenderTarget(v),d=null,f=null,h=null,i=null,y=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(O){if(i=O,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",k),i.addEventListener("inputsourceschange",K),S.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let I=null,j=null,te=null;S.depth&&(te=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,I=S.stencil?tr:Ns,j=S.stencil?er:Jn);let le={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(le),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new on(f.textureWidth,f.textureHeight,{format:gn,type:mn,depthTexture:new Qi(f.textureWidth,f.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,I),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let I={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,I),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new on(d.framebufferWidth,d.framebufferHeight,{format:gn,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Le.setContext(i),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(O){for(let Y=0;Y<O.removed.length;Y++){let I=O.removed[Y],j=E.indexOf(I);j>=0&&(E[j]=null,w[j].disconnect(I))}for(let Y=0;Y<O.added.length;Y++){let I=O.added[Y],j=E.indexOf(I);if(j===-1){for(let le=0;le<w.length;le++)if(le>=E.length){E.push(I),j=le;break}else if(E[le]===null){E[le]=I,j=le;break}if(j===-1)break}let te=w[j];te&&te.connect(I)}}let H=new U,J=new U;function se(O,Y,I){H.setFromMatrixPosition(Y.matrixWorld),J.setFromMatrixPosition(I.matrixWorld);let j=H.distanceTo(J),te=Y.projectionMatrix.elements,le=I.projectionMatrix.elements,Te=te[14]/(te[10]-1),C=te[14]/(te[10]+1),De=(te[9]+1)/te[5],xe=(te[9]-1)/te[5],ye=(te[8]-1)/te[0],ge=(le[8]+1)/le[0],Be=Te*ye,Me=Te*ge,ze=j/(-ye+ge),rt=ze*-ye;if(Y.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(rt),O.translateZ(ze),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),te[10]===-1)O.projectionMatrix.copy(Y.projectionMatrix),O.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let nt=Te+ze,D=C+ze,_=Be-rt,F=Me+(j-rt),W=De*C/D*nt,$=xe*C/D*nt;O.projectionMatrix.makePerspective(_,F,W,$,nt,D),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function ae(O,Y){Y===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(Y.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(i===null)return;let Y=O.near,I=O.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&(I=m.depthFar)),N.near=M.near=b.near=Y,N.far=M.far=b.far=I,(B!==N.near||G!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,G=N.far),N.layers.mask=O.layers.mask|6,b.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;let j=O.parent,te=N.cameras;ae(N,j);for(let le=0;le<te.length;le++)ae(te[le],j);te.length===2?se(N,b,M):N.projectionMatrix.copy(b.projectionMatrix),be(O,N,j)};function be(O,Y,I){I===null?O.matrix.copy(Y.matrixWorld):(O.matrix.copy(I.matrixWorld),O.matrix.invert(),O.matrix.multiply(Y.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(Y.projectionMatrix),O.projectionMatrixInverse.copy(Y.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Ki*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(O){l=O,f!==null&&(f.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(O){return p[O]};let Pe=null;function Ie(O,Y){if(u=Y.getViewerPose(c||o),g=Y,u!==null){let I=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let j=!1;I.length!==N.cameras.length&&(N.cameras.length=0,j=!0);for(let C=0;C<I.length;C++){let De=I[C],xe=null;if(d!==null)xe=d.getViewport(De);else{let ge=h.getViewSubImage(f,De);xe=ge.viewport,C===0&&(e.setRenderTargetTextures(y,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(y))}let ye=R[C];ye===void 0&&(ye=new wt,ye.layers.enable(C),ye.viewport=new Je,R[C]=ye),ye.matrix.fromArray(De.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(De.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(xe.x,xe.y,xe.width,xe.height),C===0&&(N.matrix.copy(ye.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),j===!0&&N.cameras.push(ye)}let te=i.enabledFeatures;if(te&&te.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let C=h.getDepthInformation(I[0]);C&&C.isValid&&C.texture&&m.init(C,i.renderState)}if(te&&te.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let C=0;C<I.length;C++){let De=I[C].camera;if(De){let xe=p[De];xe||(xe=new Hr,p[De]=xe);let ye=h.getCameraImage(De);xe.sourceTexture=ye}}}}for(let I=0;I<w.length;I++){let j=E[I],te=w[I];j!==null&&te!==void 0&&te.update(j,Y,c||o)}Pe&&Pe(O,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}let Le=new Xf;Le.setAnimationLoop(Ie),this.setAnimationLoop=function(O){Pe=O},this.dispose=function(){}}},ls=new $t,yx=new Ne;function Mx(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ec(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,S,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Wt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Wt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=e.get(p),v=S.envMap,y=S.envMapRotation;v&&(m.envMap.value=v,ls.copy(y),ls.x*=-1,ls.y*=-1,ls.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),m.envMapRotation.value.setFromMatrix4(yx.makeRotationFromEuler(ls)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Wt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function bx(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,v){let y=v.program;n.uniformBlockBinding(S,y)}function c(S,v){let y=i[S.id];y===void 0&&(g(S),y=u(S),i[S.id]=y,S.addEventListener("dispose",m));let w=v.program;n.updateUBOMapping(S,w);let E=e.render.frame;r[S.id]!==E&&(f(S),r[S.id]=E)}function u(S){let v=h();S.__bindingPointIndex=v;let y=s.createBuffer(),w=S.__size,E=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,w,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,y),y}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let v=i[S.id],y=S.uniforms,w=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let E=0,A=y.length;E<A;E++){let P=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,M=P.length;b<M;b++){let R=P[b];if(d(R,E,b,w)===!0){let N=R.__offset,B=Array.isArray(R.value)?R.value:[R.value],G=0;for(let z=0;z<B.length;z++){let k=B[z],K=x(k);typeof k=="number"||typeof k=="boolean"?(R.__data[0]=k,s.bufferSubData(s.UNIFORM_BUFFER,N+G,R.__data)):k.isMatrix3?(R.__data[0]=k.elements[0],R.__data[1]=k.elements[1],R.__data[2]=k.elements[2],R.__data[3]=0,R.__data[4]=k.elements[3],R.__data[5]=k.elements[4],R.__data[6]=k.elements[5],R.__data[7]=0,R.__data[8]=k.elements[6],R.__data[9]=k.elements[7],R.__data[10]=k.elements[8],R.__data[11]=0):(k.toArray(R.__data,G),G+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(S,v,y,w){let E=S.value,A=v+"_"+y;if(w[A]===void 0)return typeof E=="number"||typeof E=="boolean"?w[A]=E:w[A]=E.clone(),!0;{let P=w[A];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return w[A]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(S){let v=S.uniforms,y=0,w=16;for(let A=0,P=v.length;A<P;A++){let b=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,R=b.length;M<R;M++){let N=b[M],B=Array.isArray(N.value)?N.value:[N.value];for(let G=0,z=B.length;G<z;G++){let k=B[G],K=x(k),H=y%w,J=H%K.boundary,se=H+J;y+=J,se!==0&&w-se<K.storage&&(y+=w-se),N.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=K.storage}}}let E=y%w;return E>0&&(y+=w-E),S.__size=y,S.__cache={},this}function x(S){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function m(S){let v=S.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(let S in i)s.deleteBuffer(i[S]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var or=class{constructor(e={}){let{canvas:t=vf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,S=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=xt;let E=0,A=0,P=null,b=-1,M=null,R=new Je,N=new Je,B=null,G=new Fe(0),z=0,k=t.width,K=t.height,H=1,J=null,se=null,ae=new Je(0,0,k,K),be=new Je(0,0,k,K),Pe=!1,Ie=new qs,Le=!1,O=!1,Y=new Ne,I=new U,j=new Je,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function Te(){return P===null?H:1}let C=n;function De(T,X){return t.getContext(T,X)}try{let T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",ce,!1),C===null){let X="webgl2";if(C=De(X,T),C===null)throw De(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let xe,ye,ge,Be,Me,ze,rt,nt,D,_,F,W,$,Z,re,ie,de,ve,oe,pe,Ee,Re,_e,Ye;function V(){xe=new k0(C),xe.init(),Re=new vx(C,xe),ye=new L0(C,xe,e,Re),ge=new mx(C,xe),ye.reversedDepthBuffer&&f&&ge.buffers.depth.setReversed(!0),Be=new G0(C),Me=new nx,ze=new gx(C,xe,ge,Me,ye,Re,Be),rt=new N0(y),nt=new z0(y),D=new $p(C),_e=new D0(C,D),_=new V0(C,D,Be,_e),F=new X0(C,_,D,Be),oe=new W0(C,ye,ze),ie=new U0(Me),W=new tx(y,rt,nt,xe,ye,_e,ie),$=new Mx(y,Me),Z=new sx,re=new hx(xe),ve=new P0(y,rt,nt,ge,F,d,l),de=new dx(y,F,ye),Ye=new bx(C,Be,ye,ge),pe=new I0(C,xe,Be),Ee=new H0(C,xe,Be),Be.programs=W.programs,y.capabilities=ye,y.extensions=xe,y.properties=Me,y.renderLists=Z,y.shadowMap=de,y.state=ge,y.info=Be}V();let ue=new Wc(y,C);this.xr=ue,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let T=xe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=xe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(T){T!==void 0&&(H=T,this.setSize(k,K,!1))},this.getSize=function(T){return T.set(k,K)},this.setSize=function(T,X,Q=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=T,K=X,t.width=Math.floor(T*H),t.height=Math.floor(X*H),Q===!0&&(t.style.width=T+"px",t.style.height=X+"px"),this.setViewport(0,0,T,X)},this.getDrawingBufferSize=function(T){return T.set(k*H,K*H).floor()},this.setDrawingBufferSize=function(T,X,Q){k=T,K=X,H=Q,t.width=Math.floor(T*Q),t.height=Math.floor(X*Q),this.setViewport(0,0,T,X)},this.getCurrentViewport=function(T){return T.copy(R)},this.getViewport=function(T){return T.copy(ae)},this.setViewport=function(T,X,Q,ee){T.isVector4?ae.set(T.x,T.y,T.z,T.w):ae.set(T,X,Q,ee),ge.viewport(R.copy(ae).multiplyScalar(H).round())},this.getScissor=function(T){return T.copy(be)},this.setScissor=function(T,X,Q,ee){T.isVector4?be.set(T.x,T.y,T.z,T.w):be.set(T,X,Q,ee),ge.scissor(N.copy(be).multiplyScalar(H).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(T){ge.setScissorTest(Pe=T)},this.setOpaqueSort=function(T){J=T},this.setTransparentSort=function(T){se=T},this.getClearColor=function(T){return T.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(T=!0,X=!0,Q=!0){let ee=0;if(T){let q=!1;if(P!==null){let fe=P.texture.format;q=fe===Ra||fe===Aa||fe===Ea}if(q){let fe=P.texture.type,we=fe===mn||fe===Jn||fe===Qs||fe===er||fe===Sa||fe===Ta,Ue=ve.getClearColor(),Ce=ve.getClearAlpha(),We=Ue.r,Xe=Ue.g,ke=Ue.b;we?(g[0]=We,g[1]=Xe,g[2]=ke,g[3]=Ce,C.clearBufferuiv(C.COLOR,0,g)):(x[0]=We,x[1]=Xe,x[2]=ke,x[3]=Ce,C.clearBufferiv(C.COLOR,0,x))}else ee|=C.COLOR_BUFFER_BIT}X&&(ee|=C.DEPTH_BUFFER_BIT),Q&&(ee|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),ve.dispose(),Z.dispose(),re.dispose(),Me.dispose(),rt.dispose(),nt.dispose(),F.dispose(),_e.dispose(),Ye.dispose(),W.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",dt),ue.removeEventListener("sessionend",Xt),gt.stop()};function me(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let T=Be.autoReset,X=de.enabled,Q=de.autoUpdate,ee=de.needsUpdate,q=de.type;V(),Be.autoReset=T,de.enabled=X,de.autoUpdate=Q,de.needsUpdate=ee,de.type=q}function ce(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function L(T){let X=T.target;X.removeEventListener("dispose",L),ne(X)}function ne(T){he(T),Me.remove(T)}function he(T){let X=Me.get(T).programs;X!==void 0&&(X.forEach(function(Q){W.releaseProgram(Q)}),T.isShaderMaterial&&W.releaseShaderCache(T))}this.renderBufferDirect=function(T,X,Q,ee,q,fe){X===null&&(X=te);let we=q.isMesh&&q.matrixWorld.determinant()<0,Ue=Gd(T,X,Q,ee,q);ge.setMaterial(ee,we);let Ce=Q.index,We=1;if(ee.wireframe===!0){if(Ce=_.getWireframeAttribute(Q),Ce===void 0)return;We=2}let Xe=Q.drawRange,ke=Q.attributes.position,et=Xe.start*We,ut=(Xe.start+Xe.count)*We;fe!==null&&(et=Math.max(et,fe.start*We),ut=Math.min(ut,(fe.start+fe.count)*We)),Ce!==null?(et=Math.max(et,0),ut=Math.min(ut,Ce.count)):ke!=null&&(et=Math.max(et,0),ut=Math.min(ut,ke.count));let Tt=ut-et;if(Tt<0||Tt===1/0)return;_e.setup(q,ee,Ue,Q,Ce);let vt,pt=pe;if(Ce!==null&&(vt=D.get(Ce),pt=Ee,pt.setIndex(vt)),q.isMesh)ee.wireframe===!0?(ge.setLineWidth(ee.wireframeLinewidth*Te()),pt.setMode(C.LINES)):pt.setMode(C.TRIANGLES);else if(q.isLine){let He=ee.linewidth;He===void 0&&(He=1),ge.setLineWidth(He*Te()),q.isLineSegments?pt.setMode(C.LINES):q.isLineLoop?pt.setMode(C.LINE_LOOP):pt.setMode(C.LINE_STRIP)}else q.isPoints?pt.setMode(C.POINTS):q.isSprite&&pt.setMode(C.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Os("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))pt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let He=q._multiDrawStarts,bt=q._multiDrawCounts,st=q._multiDrawCount,hn=Ce?D.get(Ce).bytesPerElement:1,xs=Me.get(ee).currentProgram.getUniforms();for(let un=0;un<st;un++)xs.setValue(C,"_gl_DrawID",un),pt.render(He[un]/hn,bt[un])}else if(q.isInstancedMesh)pt.renderInstances(et,Tt,q.count);else if(Q.isInstancedBufferGeometry){let He=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,bt=Math.min(Q.instanceCount,He);pt.renderInstances(et,Tt,bt)}else pt.render(et,Tt)};function Ve(T,X,Q){T.transparent===!0&&T.side===at&&T.forceSinglePass===!1?(T.side=Wt,T.needsUpdate=!0,_o(T,X,Q),T.side=Ln,T.needsUpdate=!0,_o(T,X,Q),T.side=at):_o(T,X,Q)}this.compile=function(T,X,Q=null){Q===null&&(Q=T),p=re.get(Q),p.init(X),v.push(p),Q.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),T!==Q&&T.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let ee=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let fe=q.material;if(fe)if(Array.isArray(fe))for(let we=0;we<fe.length;we++){let Ue=fe[we];Ve(Ue,Q,q),ee.add(Ue)}else Ve(fe,Q,q),ee.add(fe)}),p=v.pop(),ee},this.compileAsync=function(T,X,Q=null){let ee=this.compile(T,X,Q);return new Promise(q=>{function fe(){if(ee.forEach(function(we){Me.get(we).currentProgram.isReady()&&ee.delete(we)}),ee.size===0){q(T);return}setTimeout(fe,10)}xe.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Ge=null;function At(T){Ge&&Ge(T)}function dt(){gt.stop()}function Xt(){gt.start()}let gt=new Xf;gt.setAnimationLoop(At),typeof self!="undefined"&&gt.setContext(self),this.setAnimationLoop=function(T){Ge=T,ue.setAnimationLoop(T),T===null?gt.stop():gt.start()},ue.addEventListener("sessionstart",dt),ue.addEventListener("sessionend",Xt),this.render=function(T,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(X),X=ue.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,X,P),p=re.get(T,v.length),p.init(X),v.push(p),Y.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Ie.setFromProjectionMatrix(Y,Dn,X.reversedDepth),O=this.localClippingEnabled,Le=ie.init(this.clippingPlanes,O),m=Z.get(T,S.length),m.init(),S.push(m),ue.enabled===!0&&ue.isPresenting===!0){let fe=y.xr.getDepthSensingMesh();fe!==null&&gr(fe,X,-1/0,y.sortObjects)}gr(T,X,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(J,se),le=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,le&&ve.addToRenderList(m,T),this.info.render.frame++,Le===!0&&ie.beginShadows();let Q=p.state.shadowsArray;de.render(Q,T,X),Le===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=m.opaque,q=m.transmissive;if(p.setupLights(),X.isArrayCamera){let fe=X.cameras;if(q.length>0)for(let we=0,Ue=fe.length;we<Ue;we++){let Ce=fe[we];Vh(ee,q,T,Ce)}le&&ve.render(T);for(let we=0,Ue=fe.length;we<Ue;we++){let Ce=fe[we];vs(m,T,Ce,Ce.viewport)}}else q.length>0&&Vh(ee,q,T,X),le&&ve.render(T),vs(m,T,X);P!==null&&A===0&&(ze.updateMultisampleRenderTarget(P),ze.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(y,T,X),_e.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],Le===!0&&ie.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function gr(T,X,Q,ee){if(T.visible===!1)return;if(T.layers.test(X.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(X);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Ie.intersectsSprite(T)){ee&&j.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Y);let we=F.update(T),Ue=T.material;Ue.visible&&m.push(T,we,Ue,Q,j.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Ie.intersectsObject(T))){let we=F.update(T),Ue=T.material;if(ee&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),j.copy(T.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),j.copy(we.boundingSphere.center)),j.applyMatrix4(T.matrixWorld).applyMatrix4(Y)),Array.isArray(Ue)){let Ce=we.groups;for(let We=0,Xe=Ce.length;We<Xe;We++){let ke=Ce[We],et=Ue[ke.materialIndex];et&&et.visible&&m.push(T,we,et,Q,j.z,ke)}}else Ue.visible&&m.push(T,we,Ue,Q,j.z,null)}}let fe=T.children;for(let we=0,Ue=fe.length;we<Ue;we++)gr(fe[we],X,Q,ee)}function vs(T,X,Q,ee){let q=T.opaque,fe=T.transmissive,we=T.transparent;p.setupLightsView(Q),Le===!0&&ie.setGlobalState(y.clippingPlanes,Q),ee&&ge.viewport(R.copy(ee)),q.length>0&&xo(q,X,Q),fe.length>0&&xo(fe,X,Q),we.length>0&&xo(we,X,Q),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Vh(T,X,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ee.id]===void 0&&(p.state.transmissionRenderTarget[ee.id]=new on(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float")?Fn:mn,minFilter:Nn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let fe=p.state.transmissionRenderTarget[ee.id],we=ee.viewport||R;fe.setSize(we.z*y.transmissionResolutionScale,we.w*y.transmissionResolutionScale);let Ue=y.getRenderTarget(),Ce=y.getActiveCubeFace(),We=y.getActiveMipmapLevel();y.setRenderTarget(fe),y.getClearColor(G),z=y.getClearAlpha(),z<1&&y.setClearColor(16777215,.5),y.clear(),le&&ve.render(Q);let Xe=y.toneMapping;y.toneMapping=xi;let ke=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),p.setupLightsView(ee),Le===!0&&ie.setGlobalState(y.clippingPlanes,ee),xo(T,Q,ee),ze.updateMultisampleRenderTarget(fe),ze.updateRenderTargetMipmap(fe),xe.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let ut=0,Tt=X.length;ut<Tt;ut++){let vt=X[ut],pt=vt.object,He=vt.geometry,bt=vt.material,st=vt.group;if(bt.side===at&&pt.layers.test(ee.layers)){let hn=bt.side;bt.side=Wt,bt.needsUpdate=!0,Hh(pt,Q,ee,He,bt,st),bt.side=hn,bt.needsUpdate=!0,et=!0}}et===!0&&(ze.updateMultisampleRenderTarget(fe),ze.updateRenderTargetMipmap(fe))}y.setRenderTarget(Ue,Ce,We),y.setClearColor(G,z),ke!==void 0&&(ee.viewport=ke),y.toneMapping=Xe}function xo(T,X,Q){let ee=X.isScene===!0?X.overrideMaterial:null;for(let q=0,fe=T.length;q<fe;q++){let we=T[q],Ue=we.object,Ce=we.geometry,We=we.group,Xe=we.material;Xe.allowOverride===!0&&ee!==null&&(Xe=ee),Ue.layers.test(Q.layers)&&Hh(Ue,X,Q,Ce,Xe,We)}}function Hh(T,X,Q,ee,q,fe){T.onBeforeRender(y,X,Q,ee,q,fe),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(y,X,Q,ee,T,fe),q.transparent===!0&&q.side===at&&q.forceSinglePass===!1?(q.side=Wt,q.needsUpdate=!0,y.renderBufferDirect(Q,X,ee,q,T,fe),q.side=Ln,q.needsUpdate=!0,y.renderBufferDirect(Q,X,ee,q,T,fe),q.side=at):y.renderBufferDirect(Q,X,ee,q,T,fe),T.onAfterRender(y,X,Q,ee,q,fe)}function _o(T,X,Q){X.isScene!==!0&&(X=te);let ee=Me.get(T),q=p.state.lights,fe=p.state.shadowsArray,we=q.state.version,Ue=W.getParameters(T,q.state,fe,X,Q),Ce=W.getProgramCacheKey(Ue),We=ee.programs;ee.environment=T.isMeshStandardMaterial?X.environment:null,ee.fog=X.fog,ee.envMap=(T.isMeshStandardMaterial?nt:rt).get(T.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&T.envMap===null?X.environmentRotation:T.envMapRotation,We===void 0&&(T.addEventListener("dispose",L),We=new Map,ee.programs=We);let Xe=We.get(Ce);if(Xe!==void 0){if(ee.currentProgram===Xe&&ee.lightsStateVersion===we)return Wh(T,Ue),Xe}else Ue.uniforms=W.getUniforms(T),T.onBeforeCompile(Ue,y),Xe=W.acquireProgram(Ue,Ce),We.set(Ce,Xe),ee.uniforms=Ue.uniforms;let ke=ee.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ke.clippingPlanes=ie.uniform),Wh(T,Ue),ee.needsLights=Xd(T),ee.lightsStateVersion=we,ee.needsLights&&(ke.ambientLightColor.value=q.state.ambient,ke.lightProbe.value=q.state.probe,ke.directionalLights.value=q.state.directional,ke.directionalLightShadows.value=q.state.directionalShadow,ke.spotLights.value=q.state.spot,ke.spotLightShadows.value=q.state.spotShadow,ke.rectAreaLights.value=q.state.rectArea,ke.ltc_1.value=q.state.rectAreaLTC1,ke.ltc_2.value=q.state.rectAreaLTC2,ke.pointLights.value=q.state.point,ke.pointLightShadows.value=q.state.pointShadow,ke.hemisphereLights.value=q.state.hemi,ke.directionalShadowMap.value=q.state.directionalShadowMap,ke.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ke.spotShadowMap.value=q.state.spotShadowMap,ke.spotLightMatrix.value=q.state.spotLightMatrix,ke.spotLightMap.value=q.state.spotLightMap,ke.pointShadowMap.value=q.state.pointShadowMap,ke.pointShadowMatrix.value=q.state.pointShadowMatrix),ee.currentProgram=Xe,ee.uniformsList=null,Xe}function Gh(T){if(T.uniformsList===null){let X=T.currentProgram.getUniforms();T.uniformsList=rr.seqWithValue(X.seq,T.uniforms)}return T.uniformsList}function Wh(T,X){let Q=Me.get(T);Q.outputColorSpace=X.outputColorSpace,Q.batching=X.batching,Q.batchingColor=X.batchingColor,Q.instancing=X.instancing,Q.instancingColor=X.instancingColor,Q.instancingMorph=X.instancingMorph,Q.skinning=X.skinning,Q.morphTargets=X.morphTargets,Q.morphNormals=X.morphNormals,Q.morphColors=X.morphColors,Q.morphTargetsCount=X.morphTargetsCount,Q.numClippingPlanes=X.numClippingPlanes,Q.numIntersection=X.numClipIntersection,Q.vertexAlphas=X.vertexAlphas,Q.vertexTangents=X.vertexTangents,Q.toneMapping=X.toneMapping}function Gd(T,X,Q,ee,q){X.isScene!==!0&&(X=te),ze.resetTextureUnits();let fe=X.fog,we=ee.isMeshStandardMaterial?X.environment:null,Ue=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Gt,Ce=(ee.isMeshStandardMaterial?nt:rt).get(ee.envMap||we),We=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Xe=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),ke=!!Q.morphAttributes.position,et=!!Q.morphAttributes.normal,ut=!!Q.morphAttributes.color,Tt=xi;ee.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Tt=y.toneMapping);let vt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,pt=vt!==void 0?vt.length:0,He=Me.get(ee),bt=p.state.lights;if(Le===!0&&(O===!0||T!==M)){let en=T===M&&ee.id===b;ie.setState(ee,T,en)}let st=!1;ee.version===He.__version?(He.needsLights&&He.lightsStateVersion!==bt.state.version||He.outputColorSpace!==Ue||q.isBatchedMesh&&He.batching===!1||!q.isBatchedMesh&&He.batching===!0||q.isBatchedMesh&&He.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&He.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&He.instancing===!1||!q.isInstancedMesh&&He.instancing===!0||q.isSkinnedMesh&&He.skinning===!1||!q.isSkinnedMesh&&He.skinning===!0||q.isInstancedMesh&&He.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&He.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&He.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&He.instancingMorph===!1&&q.morphTexture!==null||He.envMap!==Ce||ee.fog===!0&&He.fog!==fe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ie.numPlanes||He.numIntersection!==ie.numIntersection)||He.vertexAlphas!==We||He.vertexTangents!==Xe||He.morphTargets!==ke||He.morphNormals!==et||He.morphColors!==ut||He.toneMapping!==Tt||He.morphTargetsCount!==pt)&&(st=!0):(st=!0,He.__version=ee.version);let hn=He.currentProgram;st===!0&&(hn=_o(ee,X,q));let xs=!1,un=!1,vr=!1,St=hn.getUniforms(),_n=He.uniforms;if(ge.useProgram(hn.program)&&(xs=!0,un=!0,vr=!0),ee.id!==b&&(b=ee.id,un=!0),xs||M!==T){ge.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),St.setValue(C,"projectionMatrix",T.projectionMatrix),St.setValue(C,"viewMatrix",T.matrixWorldInverse);let sn=St.map.cameraPosition;sn!==void 0&&sn.setValue(C,I.setFromMatrixPosition(T.matrixWorld)),ye.logarithmicDepthBuffer&&St.setValue(C,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&St.setValue(C,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,un=!0,vr=!0)}if(q.isSkinnedMesh){St.setOptional(C,q,"bindMatrix"),St.setOptional(C,q,"bindMatrixInverse");let en=q.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),St.setValue(C,"boneTexture",en.boneTexture,ze))}q.isBatchedMesh&&(St.setOptional(C,q,"batchingTexture"),St.setValue(C,"batchingTexture",q._matricesTexture,ze),St.setOptional(C,q,"batchingIdTexture"),St.setValue(C,"batchingIdTexture",q._indirectTexture,ze),St.setOptional(C,q,"batchingColorTexture"),q._colorsTexture!==null&&St.setValue(C,"batchingColorTexture",q._colorsTexture,ze));let yn=Q.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&oe.update(q,Q,hn),(un||He.receiveShadow!==q.receiveShadow)&&(He.receiveShadow=q.receiveShadow,St.setValue(C,"receiveShadow",q.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(_n.envMap.value=Ce,_n.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&X.environment!==null&&(_n.envMapIntensity.value=X.environmentIntensity),un&&(St.setValue(C,"toneMappingExposure",y.toneMappingExposure),He.needsLights&&Wd(_n,vr),fe&&ee.fog===!0&&$.refreshFogUniforms(_n,fe),$.refreshMaterialUniforms(_n,ee,H,K,p.state.transmissionRenderTarget[T.id]),rr.upload(C,Gh(He),_n,ze)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(rr.upload(C,Gh(He),_n,ze),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&St.setValue(C,"center",q.center),St.setValue(C,"modelViewMatrix",q.modelViewMatrix),St.setValue(C,"normalMatrix",q.normalMatrix),St.setValue(C,"modelMatrix",q.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let en=ee.uniformsGroups;for(let sn=0,vl=en.length;sn<vl;sn++){let Hi=en[sn];Ye.update(Hi,hn),Ye.bind(Hi,hn)}}return hn}function Wd(T,X){T.ambientLightColor.needsUpdate=X,T.lightProbe.needsUpdate=X,T.directionalLights.needsUpdate=X,T.directionalLightShadows.needsUpdate=X,T.pointLights.needsUpdate=X,T.pointLightShadows.needsUpdate=X,T.spotLights.needsUpdate=X,T.spotLightShadows.needsUpdate=X,T.rectAreaLights.needsUpdate=X,T.hemisphereLights.needsUpdate=X}function Xd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,X,Q){let ee=Me.get(T);ee.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Me.get(T.texture).__webglTexture=X,Me.get(T.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Q,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,X){let Q=Me.get(T);Q.__webglFramebuffer=X,Q.__useDefaultFramebuffer=X===void 0};let qd=C.createFramebuffer();this.setRenderTarget=function(T,X=0,Q=0){P=T,E=X,A=Q;let ee=!0,q=null,fe=!1,we=!1;if(T){let Ce=Me.get(T);if(Ce.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(C.FRAMEBUFFER,null),ee=!1;else if(Ce.__webglFramebuffer===void 0)ze.setupRenderTarget(T);else if(Ce.__hasExternalTextures)ze.rebindTextures(T,Me.get(T.texture).__webglTexture,Me.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ke=T.depthTexture;if(Ce.__boundDepthTexture!==ke){if(ke!==null&&Me.has(ke)&&(T.width!==ke.image.width||T.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(T)}}let We=T.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(we=!0);let Xe=Me.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Xe[X])?q=Xe[X][Q]:q=Xe[X],fe=!0):T.samples>0&&ze.useMultisampledRTT(T)===!1?q=Me.get(T).__webglMultisampledFramebuffer:Array.isArray(Xe)?q=Xe[Q]:q=Xe,R.copy(T.viewport),N.copy(T.scissor),B=T.scissorTest}else R.copy(ae).multiplyScalar(H).floor(),N.copy(be).multiplyScalar(H).floor(),B=Pe;if(Q!==0&&(q=qd),ge.bindFramebuffer(C.FRAMEBUFFER,q)&&ee&&ge.drawBuffers(T,q),ge.viewport(R),ge.scissor(N),ge.setScissorTest(B),fe){let Ce=Me.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ce.__webglTexture,Q)}else if(we){let Ce=X;for(let We=0;We<T.textures.length;We++){let Xe=Me.get(T.textures[We]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+We,Xe.__webglTexture,Q,Ce)}}else if(T!==null&&Q!==0){let Ce=Me.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ce.__webglTexture,Q)}b=-1},this.readRenderTargetPixels=function(T,X,Q,ee,q,fe,we,Ue=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Me.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&we!==void 0&&(Ce=Ce[we]),Ce){ge.bindFramebuffer(C.FRAMEBUFFER,Ce);try{let We=T.textures[Ue],Xe=We.format,ke=We.type;if(!ye.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ye.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=T.width-ee&&Q>=0&&Q<=T.height-q&&(T.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ue),C.readPixels(X,Q,ee,q,Re.convert(Xe),Re.convert(ke),fe))}finally{let We=P!==null?Me.get(P).__webglFramebuffer:null;ge.bindFramebuffer(C.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(T,X,Q,ee,q,fe,we,Ue=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Me.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&we!==void 0&&(Ce=Ce[we]),Ce)if(X>=0&&X<=T.width-ee&&Q>=0&&Q<=T.height-q){ge.bindFramebuffer(C.FRAMEBUFFER,Ce);let We=T.textures[Ue],Xe=We.format,ke=We.type;if(!ye.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ye.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,et),C.bufferData(C.PIXEL_PACK_BUFFER,fe.byteLength,C.STREAM_READ),T.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ue),C.readPixels(X,Q,ee,q,Re.convert(Xe),Re.convert(ke),0);let ut=P!==null?Me.get(P).__webglFramebuffer:null;ge.bindFramebuffer(C.FRAMEBUFFER,ut);let Tt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await xf(C,Tt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,et),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,fe),C.deleteBuffer(et),C.deleteSync(Tt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,X=null,Q=0){let ee=Math.pow(2,-Q),q=Math.floor(T.image.width*ee),fe=Math.floor(T.image.height*ee),we=X!==null?X.x:0,Ue=X!==null?X.y:0;ze.setTexture2D(T,0),C.copyTexSubImage2D(C.TEXTURE_2D,Q,0,0,we,Ue,q,fe),ge.unbindTexture()};let Yd=C.createFramebuffer(),Zd=C.createFramebuffer();this.copyTextureToTexture=function(T,X,Q=null,ee=null,q=0,fe=null){fe===null&&(q!==0?(Os("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),fe=q,q=0):fe=0);let we,Ue,Ce,We,Xe,ke,et,ut,Tt,vt=T.isCompressedTexture?T.mipmaps[fe]:T.image;if(Q!==null)we=Q.max.x-Q.min.x,Ue=Q.max.y-Q.min.y,Ce=Q.isBox3?Q.max.z-Q.min.z:1,We=Q.min.x,Xe=Q.min.y,ke=Q.isBox3?Q.min.z:0;else{let yn=Math.pow(2,-q);we=Math.floor(vt.width*yn),Ue=Math.floor(vt.height*yn),T.isDataArrayTexture?Ce=vt.depth:T.isData3DTexture?Ce=Math.floor(vt.depth*yn):Ce=1,We=0,Xe=0,ke=0}ee!==null?(et=ee.x,ut=ee.y,Tt=ee.z):(et=0,ut=0,Tt=0);let pt=Re.convert(X.format),He=Re.convert(X.type),bt;X.isData3DTexture?(ze.setTexture3D(X,0),bt=C.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(ze.setTexture2DArray(X,0),bt=C.TEXTURE_2D_ARRAY):(ze.setTexture2D(X,0),bt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,X.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,X.unpackAlignment);let st=C.getParameter(C.UNPACK_ROW_LENGTH),hn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),xs=C.getParameter(C.UNPACK_SKIP_PIXELS),un=C.getParameter(C.UNPACK_SKIP_ROWS),vr=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,vt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,vt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,We),C.pixelStorei(C.UNPACK_SKIP_ROWS,Xe),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ke);let St=T.isDataArrayTexture||T.isData3DTexture,_n=X.isDataArrayTexture||X.isData3DTexture;if(T.isDepthTexture){let yn=Me.get(T),en=Me.get(X),sn=Me.get(yn.__renderTarget),vl=Me.get(en.__renderTarget);ge.bindFramebuffer(C.READ_FRAMEBUFFER,sn.__webglFramebuffer),ge.bindFramebuffer(C.DRAW_FRAMEBUFFER,vl.__webglFramebuffer);for(let Hi=0;Hi<Ce;Hi++)St&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Me.get(T).__webglTexture,q,ke+Hi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Me.get(X).__webglTexture,fe,Tt+Hi)),C.blitFramebuffer(We,Xe,we,Ue,et,ut,we,Ue,C.DEPTH_BUFFER_BIT,C.NEAREST);ge.bindFramebuffer(C.READ_FRAMEBUFFER,null),ge.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||Me.has(T)){let yn=Me.get(T),en=Me.get(X);ge.bindFramebuffer(C.READ_FRAMEBUFFER,Yd),ge.bindFramebuffer(C.DRAW_FRAMEBUFFER,Zd);for(let sn=0;sn<Ce;sn++)St?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,yn.__webglTexture,q,ke+sn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,yn.__webglTexture,q),_n?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,en.__webglTexture,fe,Tt+sn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,en.__webglTexture,fe),q!==0?C.blitFramebuffer(We,Xe,we,Ue,et,ut,we,Ue,C.COLOR_BUFFER_BIT,C.NEAREST):_n?C.copyTexSubImage3D(bt,fe,et,ut,Tt+sn,We,Xe,we,Ue):C.copyTexSubImage2D(bt,fe,et,ut,We,Xe,we,Ue);ge.bindFramebuffer(C.READ_FRAMEBUFFER,null),ge.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else _n?T.isDataTexture||T.isData3DTexture?C.texSubImage3D(bt,fe,et,ut,Tt,we,Ue,Ce,pt,He,vt.data):X.isCompressedArrayTexture?C.compressedTexSubImage3D(bt,fe,et,ut,Tt,we,Ue,Ce,pt,vt.data):C.texSubImage3D(bt,fe,et,ut,Tt,we,Ue,Ce,pt,He,vt):T.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,fe,et,ut,we,Ue,pt,He,vt.data):T.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,fe,et,ut,vt.width,vt.height,pt,vt.data):C.texSubImage2D(C.TEXTURE_2D,fe,et,ut,we,Ue,pt,He,vt);C.pixelStorei(C.UNPACK_ROW_LENGTH,st),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,hn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,xs),C.pixelStorei(C.UNPACK_SKIP_ROWS,un),C.pixelStorei(C.UNPACK_SKIP_IMAGES,vr),fe===0&&X.generateMipmaps&&C.generateMipmap(bt),ge.unbindTexture()},this.initRenderTarget=function(T){Me.get(T).__webglFramebuffer===void 0&&ze.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ze.setTextureCube(T,0):T.isData3DTexture?ze.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ze.setTexture2DArray(T,0):ze.setTexture2D(T,0),ge.unbindTexture()},this.resetState=function(){E=0,A=0,P=null,ge.reset(),_e.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var ro=new U;function Tn(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;ro.copy(e),ro[n]=0,ro.normalize();let c=.5*o/(o+a),u=1-ro.angleTo(s)/l;return Math.sign(ro[t])===1?u*c:a/(o+a)+c+c*(1-u)}var cl=class s extends Xn{constructor(e=1,t=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new U,c=new U,u=new U(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,x=new U,m=.5/o;for(let p=0,S=0;p<h.length;p+=3,S+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[S+0]=Tn(x,c,"z","y",r,n),d[S+1]=1-Tn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[S+0]=1-Tn(x,c,"z","y",r,n),d[S+1]=1-Tn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[S+0]=1-Tn(x,c,"x","z",r,e),d[S+1]=Tn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[S+0]=1-Tn(x,c,"x","z",r,e),d[S+1]=1-Tn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[S+0]=1-Tn(x,c,"x","y",r,e),d[S+1]=1-Tn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[S+0]=Tn(x,c,"x","y",r,e),d[S+1]=1-Tn(x,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};var lr=.44;function It(s,e,t){return[Math.sin(s)*e,t,2+Math.cos(s)*e*1.14]}function oo(s){return 40.9+.69*s}var Bi=s=>4.42-1.48+.426*s;function jf(){let s=Math.floor(4.02*oo(2)/.55),e=(Math.ceil((lr+.041+2.01)*s/4.02-.5)+.5)*4.02/s-2.01;return It(e,oo(2)+.33,Bi(2)+1.225)}function Sx(s){let e=s.getObjectByName("S07_Seat");if(e!=null&&e.geometry.index){let{index:n,attributes:{position:i}}=e.geometry,r=new U,o=new U,a=[];e.updateWorldMatrix(!0,!1);for(let l=0;l<n.count;l+=3){r.set(0,0,0);for(let h=0;h<3;h++)r.add(o.fromBufferAttribute(i,n.getX(l+h)));r.multiplyScalar(1/3).applyMatrix4(e.matrixWorld);let c=Math.atan2(r.x,(r.z-2)/1.14),u=Math.hypot(r.x,(r.z-2)/1.14);u>40.9&&u<46.42&&Math.abs(c-lr)<.146||a.push(n.getX(l),n.getX(l+1),n.getX(l+2))}e.geometry.setIndex(a)}let t=s.getObjectByName("S07_Balcony");t&&(t.material.fragmentShader=`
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
      }`,t.material.needsUpdate=!0)}function Tx(s,e){let t=[],n=[],i=[],r=new U(0,1,0),o=new U,a=new U,l=new Ne,c=new Ne;function u(h,f,d,g,x,m){let p=c.makeRotationX(x).setPosition(f,d,g);h.push([l.clone().multiply(p),new Fe(m)])}for(let h=0;h<8;h++){let f=oo(h),d=Bi(h),g=Math.floor(4.02*f/.55);for(let x=0;x<g;x++){let m=(x+.5)*4.02/g-2.01;if(!(Math.abs(m-lr)>.146||Math.abs(m-lr)<(h<4?.041:.016))){o.set(Math.cos(m),0,-Math.sin(m)*1.14).normalize(),a.crossVectors(o,r),l.makeBasis(o,r,a).setPosition(...It(m,f+.33,d)),u(t,0,.636,.178,.131,4595762),u(n,0,.41,-.044,-.074,4461863);for(let p of[-1,1]){u(i,p*.218,.57,-.03,.028,4400693);let S=It(m+p*.0044,f+.4,d),v=It(m+p*.0044,f+.475,d+.633);e(...S,...v,.024,3682105,!1,!0)}}}}for(let[h,f,d,g,x]of[[t,.441,.476,.088,.041],[n,.411,.091,.373,.038],[i,.038,.041,.315,.016]]){let m=new Ui(new cl(f,d,g,1,x),new bn({roughness:.63,metalness:.062}),h.length);h.forEach(([p,S],v)=>{m.setMatrixAt(v,p),m.setColorAt(v,S)}),s.add(m)}}function Kf(s){Sx(s);let e=[],t=[],n=[];function i(r,o,a,l,c,u,h,f,d=!1,g=!1){let x=new U(r,o,a),m=new U(l,c,u),p=m.clone().sub(x),S=new Ne().compose(x.lerp(m,.5),new yt().setFromUnitVectors(new U(0,1,0),p.clone().normalize()),new U(h,p.length(),h));(g?n:d?t:e).push([S,new Fe(f)])}Tx(s,i);for(let r=-8;r<=7;r++){let o=lr+r*.026,a=o+.026,l=Bi(0)+1.236,c=40.28;i(...It(o,c,l),...It(a,c,l),.047,8611188,!1,!0),i(...It(o,c,l+.017),...It(a,c,l+.017),.009,11302014,!1,!0),i(...It(o,c,l-.37),...It(a,c,l-.37),.024,3681081,!1,!0),i(...It(o,c,l),...It(o,c,Bi(0)-.2),.031,3942969,!1,!0),i(...It(o,c,Bi(0)-.15),...It(a,c,Bi(0)-.15),.13,2627875)}for(let r of[-1,1]){let o=lr+r*.023;for(let a=0;a<7;a++){let l=oo(a),c=oo(a+1),u=Bi(a);i(...It(o,l,u),...It(o,l,u+.91),.04,4206659,!1,!0),i(...It(o,l,u+.91),...It(o,c,Bi(a+1)+.91),.041,5981774,!1,!0),i(...It(o,l,u+.124),...It(o,l,u+.187),.046,7951445,!0)}}for(let r=-5;r<=5;r++){let o=r*3.8,a=Math.abs(r)<1?15:Math.abs(r)<3?12:10;if(i(o,-2.1,-14.65,o,a,-14.65,.19,3354686),r<5)for(let l=-2;l<a-2.8;l+=3)i(o,l,-14.62,o+3.8,l,-14.62,.11,4341834),i(o,l,-14.65,o+3.8,l+3,-14.65,.09,2565169),i(o,l+3,-14.65,o+3.8,l,-14.65,.09,2565169);i(o,-1.52,-14.88,o+.34,-1.52,-14.88,.045,9601677,!0)}for(let r=0;r<120;r++){let o=r*Math.PI/60,a=(r+1)*Math.PI/60,l=(c,u)=>[54*Math.sin(c),u,2+61*Math.cos(c)];i(...l(o,-4),...l(o,14),.26,1447458);for(let c of[2.4,10.9,14.7])i(...l(o,c),...l(a,c),.23,2170410);r%3===1&&i(...l(o,10.74),...l(o+.009,10.74),.063,5853284,!0)}for(let r of[e,t,n]){let o=new Ui(r===n?new Gr(.5,.5,1,12):new Xn,r===n?new bn({roughness:.39,metalness:.34}):new Lt,r.length);r.forEach(([a,l],c)=>{o.setMatrixAt(c,a),o.setColorAt(c,l)}),s.add(o)}}var{atan2:hl,sin:ao,cos:zi,hypot:Jf,log:wx,exp:Ex,PI:Ax}=Math,{lerp:Yc,smoothstep:Rx,degToRad:Cx,radToDeg:Px}=$e,qc=s=>new U(...s),vn=(s,e,t,n)=>({eye:s,look:e,wide:t,tall:n}),ei={audience:vn([0,1.53,21.25],[0,2.69,0],39.75,49.8),rest:vn([-3.24,1.74,1.61],[-.24,1.03,.095],42.5,66.5),back:vn([-1.86,1.63,-.92],[.43,1.42,4.44],50,73),stand:vn(jf(),[.12,1.6,-4.46],34.5,56.4),front:vn([0,2.05,30.9],[0,3.12,-.47],40.5,78),keys:vn([-2.22,1.59,.44],[-.72,.89,.21],33,56),garden:vn([2.38,1.37,2.18],[.65,.78,.66],38,59),rose:vn([1.26,6.5,-1.11],[5.98,7.67,-11.21],32.3,57.8)};function ur(s,e=1.65){let t=[-5.42,1.49,10.15],n=hl(5.98-t[0],t[2]+11.21),i=Cx(Yc(3.82,12.93,.5-.5*zi(Ax*s))),r=[ao(n)*zi(i),ao(i),-zi(n)*zi(i)],o=t.map((a,l)=>a+11.46*r[l]);return vn(t,o,30.5,42.8)}ei.piano=ur(0);ei.roses=ur(1);var hr=[-.2,0,.12];function cr(s,e){let[t,n,i]=e.eye,r=qc(e.look).sub(qc(e.eye));return[s,wx(Jf(t-hr[0],i-hr[2])),hl(t-hr[0],i-hr[2]),n,hl(r.x,-r.z),hl(r.y,Jf(r.x,r.z)),r.length(),e.wide,e.tall]}var us=[cr(0,ei.audience),cr(2.25,vn([-3.36,1.91,9.56],[-.15,1.31,.05],40,55)),cr(4.78,ei.rest),cr(6.27,vn([-2.79,1.73,.71],[-.31,1.02,.27],44.4,68.2)),cr(7.63,vn([-2.41,1.68,-.24],[-.28,1.14,1.46],47.4,71)),cr(9.65,ei.back)];function Qf(s,e){if(s===0||s===us.length-1)return 0;let[t,n,i]=us.slice(s-1,s+2),r=(n[e]-t[e])/(n[0]-t[0]),o=(i[e]-n[e])/(i[0]-n[0]);return r*o<=0?0:2*r*o/(r+o)}var Zc=us.at(-1)[0];function ed(s){let e=$e.clamp(s,0,1)*Zc,t=0;for(;t<us.length-2&&us[t+1][0]<e;)t++;let n=us[t],i=us[t+1],r=i[0]-n[0],o=(e-n[0])/r,[,a,l,c,u,h,f,d,g]=n.map((S,v)=>Yc(S,i[v],o*o*(3-2*o))+r*o*(1-o)*((1-o)*Qf(t,v)-o*Qf(t+1,v))),x=Ex(a),m=[hr[0]+x*ao(l),c,hr[2]+x*zi(l)],p=qc(m).addScaledVector(new U(ao(u)*zi(h),ao(h),-zi(u)*zi(h)),f);return vn(m,p.toArray(),d,g)}function td(s,e){let t=1-Rx(e,.48,1.62),n=Yc(s.wide,s.tall,t);return s===ei.rose&&(n=Math.max(n,2*Px(Math.atan(.24/e)))),Math.min(91,n)}function Dx(){let s=document.createElement("canvas");s.width=512,s.height=256;let e=s.getContext("2d");e.fillStyle="#fff",e.font='400 176px Georgia, "Times New Roman", serif',e.textAlign="left";let t=["S","U"],n=13,i=t.map(c=>e.measureText(c).width),o=(512-(i.reduce((c,u)=>c+u,0)+n))/2,a=e.measureText("S"),l=128+(a.actualBoundingBoxAscent-a.actualBoundingBoxDescent)/2;return t.forEach((c,u)=>{e.fillText(c,o,l),o+=i[u]+n}),new Vr(s)}function nd(s,e,t,n){let i=s.getObjectByName("AudienceLights"),{centre:r,lamp:o}=i.geometry.attributes,a=i.material.uniforms.time,l=new _t(2,2),c=Dx(),u=new U,h=new U,f=new Ne,d=[],g=[];for(let v=0;v<r.count;v++)o.getY(v)>.102&&d.push(v);function x(v,y){let w=o.getX(v)+a.value*(.72+o.getZ(v)*.62);return y.set(r.getX(v)+.046*Math.sin(w),r.getY(v)+.052*Math.sin(w*1.31),r.getZ(v)+.012*Math.cos(w)).applyMatrix4(i.matrixWorld)}function m(v,y,w=!1){e.updateMatrixWorld(),f.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);let E=null,A=w?1/0:Math.max(14,Math.min(23,innerHeight*.032))**2;for(let P of d){x(P,u);let b=h.copy(u).applyMatrix4(f);if(Math.abs(b.z)>1||Math.abs(b.x)>1||Math.abs(b.y)>1)continue;let M=(1+b.x)*innerWidth/2,R=(1-b.y)*innerHeight/2,N=(M-v)**2+(R-y)**2;N>=A||w&&(o.getW(P)<.62||M<38||R<70||R>innerHeight-70)||u.distanceToSquared(e.position)<12||(A=N,E={type:"light",i:P,x:M,y:R})}return E}function p(){let v=new it({uniforms:{glyph:{value:c},age:{value:0},quiet:{value:t}},transparent:!0,depthWrite:!1,vertexShader:`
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
        }`}),y=new Ke(l,v);return y.name="LitAudienceCard",y.renderOrder=4,s.add(y),g.push(y),y}function S(v,y){let{i:w,x:E}=v,A=[67,69,71,74,76][Math.min(4,Math.floor(E/innerWidth*5))];n(A);let P=g.find(R=>R.visible&&R.userData.card===w)||g.find(R=>!R.visible);P||(P=g.length<4?p():g[0]);let b=y.findIndex(R=>R.mesh===P);b>=0&&y.splice(b,1),P.userData.card=w,g.push(g.splice(g.indexOf(P),1)[0]);let M=x(w,new U);y.push({tag:"light",mesh:P,len:t?6.6:2.96,run(R){if(P.visible=R<1,!P.visible)return;P.material.uniforms.age.value=R;let N=$e.smoothstep,B=t?1:N(R,0,.2)*(1-N(R,.79,1)),G=P.position.copy(M).lerp(e.position,.73*B),z=-h.copy(G).applyMatrix4(e.matrixWorldInverse).z;if(z<=0){P.scale.setScalar(0);return}let k=2*z/(e.projectionMatrix.elements[5]*innerHeight),K=$e.clamp(Math.min(innerHeight*.114,innerWidth*.208),58,126),H=$e.lerp(.115,K*k*.5,B);P.quaternion.copy(e.quaternion);let J=h.copy(G).project(e),se=Math.min(.8,1.07*K/innerWidth),ae=$e.clamp(J.x,-1+se,1-se)-J.x;P.translateX(ae*innerWidth*.5*k*B),P.scale.set(1.47*H,1.76*H,1)}})}return{pick:m,press:S}}var{sin:wn,cos:fs,exp:ds,min:lo,max:$c,PI:co}=Math,{lerp:ul,clamp:Mi,smoothstep:On}=$e,Qt=30,fl=(s,e,t)=>new U(s,e,t);function id(s,e,t,n,i,r){let{scene:o,r:a,camera:l}=s,c=a.domElement,u=new kt;u.name="Silk",u.visible=!1,u.renderOrder=15,o.add(u),l.layers.enable(2);let h=4607,f=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296,d=fl(),g=fl(),x=fl(),m=new Ne,p=new Ne,S=null,v=null,y="",w=0,E=0,A=null;function P(I){let j=new _t(1,1,Qt,2);j.attributes.position.setUsage(bc);let te=new it({transparent:!0,depthWrite:!1,depthTest:!1,side:at,forceSinglePass:!0,uniforms:{fade:{value:0},grip:{value:0},phase:{value:I}},vertexShader:`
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
        }`}),le=new Ke(j,te);return le.name="Silk"+I,le.frustumCulled=!1,le.layers.set(2),le.renderOrder=15+I,u.add(le),{mesh:le,i:I,spine:Array.from({length:Qt+1},()=>fl()),samples:Array.from({length:Qt+1},()=>new Oe)}}let b=[P(0),P(1),P(2)],M=e.children.find(I=>{var j,te;return((j=I.geometry)==null?void 0:j.attributes.motion)&&((te=I.material.uniforms)==null?void 0:te.time)}),R=M==null?void 0:M.geometry.attributes.start,N=M==null?void 0:M.geometry.attributes.motion,B=R==null?void 0:R.array.slice(),G=[P(3),P(4)],z=b.concat(G),k=()=>M.material.uniforms.time.value;function K(I){if(!M||!M.visible||!M.layers.test(l.layers)||l.position.length()>14||y==="keys"||y==="garden"||y==="rose"&&Math.abs(I.clientX/innerWidth-.5)<.33&&I.clientY<innerHeight*.69)return null;let j=k(),te=innerHeight/(2*Math.tan(l.fov*co/360)),le=new Ne().multiplyMatrices(l.matrixWorldInverse,M.matrixWorld),Te=1/0,C=-1,De;for(let ye=0;ye<R.count;ye++){let ge=R.getY(ye)-j*N.getX(ye)/8.4,Be=8.4*(ge-Math.floor(ge));if(Be<.16||Be>8.15)continue;let Me=N.getY(ye)+j*(1.45+R.getW(ye)*1.54),ze=R.getZ(ye),rt=wn(.66*j+.42*Be+.52*ze),nt=R.getX(ye)+.39*rt+.22*wn(Me),D=Be+.12*fs(Me*1.34),_=(1-On(Be,2.1,3.8))*(1-On(Math.abs(nt),1.79,2.52)),F=Math.sign(ze),W=ze+.28*wn(.6*Me)+.17*rt;W+=F*_*$c(0,1.48+.12*wn(Me)-F*W),d.set(nt,D,W).applyMatrix4(le);let $=-d.z;if($<.56||$>7.8)continue;let Z=innerWidth/2+d.x*te/$-I.clientX,re=innerHeight/2-d.y*te/$-I.clientY;if(Math.abs(Z)>50||Math.abs(re)>50)continue;let ie=.075-.185*On($c(Math.abs(nt)-5,Math.abs(W)-3),0,.26)+.75*(1-On(Math.hypot((nt-.25)*.74,W),1.64,2.33)),de=On(Be,0,.32)*On(D,ie,ie+.37)*(1-On(Be,7.3,8.4)),ve=N.getZ(ye)*de*On($,.46,1.8)*te/$;if(ve<lo(8,innerHeight*.011))continue;let oe=Math.hypot(Z,re);oe>ve*.39+(I.pointerType==="mouse"?5:11)||oe>=Te||(Te=oe,C=ye,De=ve)}if(C<0)return null;let xe=G.find(ye=>!ye.live)||G.reduce((ye,ge)=>ye.glide>ge.glide?ye:ge);return H(xe,!0),xe.live=xe.mesh.visible=!0,xe.size=Mi(De/Mi(lo(innerWidth,innerHeight)*.101,38,90),.38,1.22),R.setY(C,j*N.getX(C)/8.4%1),R.needsUpdate=!0,{s:xe,j:Qt/2}}function H(I,j=!1){let te=I.i,le=te===1?-1:1;I.x=innerWidth*(.5+le*(.19+f()*.19)),y==="back"&&j&&te===0&&(I.x=innerWidth*(.68+.07*f())),I.y=innerHeight*(j?[.265,.493,.039,.32,.32][te]:-.075),I.size=[1,.79,.66,.6,.6][te]*(.91+.18*f()),I.speed=.056+f()*.032,I.bias=le*(.22+f()*.38),I.phase=f()*2*co,I.vx=I.vy=I.tugX=I.tugY=I.pull=0,I.depth=.65+.48*f(),I.pin=.5,I.age=0,I.glide=-1,I.alpha=0,I.live=te<3,I.mesh.visible=I.live}let J=()=>y!=="stand"&&y!=="front";function se(I){O(),A=S=null,c.removeAttribute("data-silk"),w=E=0,y=I;for(let j of G)j.mesh.visible=!1,j.live=!1;if(!I&&B&&(R.array.set(B),R.needsUpdate=!0),u.visible=t()&&J(),u.visible)for(let j of b)H(j,!0)}function ae(I,j,te){let le=innerWidth,Te=innerHeight,C=(v==null?void 0:v.s)===I,De=I.pull,xe=C?1:A===I?.28:0,ye=te?1-ds(-j*(C?8:3.6)):1;I.pull=ul(De,xe,ye);let ge=I.phase,Be=I.pull,Me=Mi(lo(le,Te)*.101,38,90),ze=Me*(I.size+Be*1.43),rt=Me*(.139*I.size+Be*.12),nt=Mi(.72*wn(ge*.58)+I.bias,-1,1)*(1-.66*Be),D=I.depth*(1-.24*Be),_=2*D*Math.tan(l.fov*co/360)/Te,F=Math.round(I.pin*Qt),W=I.mesh.geometry.attributes.position,{spine:$}=I;$[0].set(0,0,0);for(let ie=1;ie<=Qt;ie++){let de=(ie-.5)/Qt,ve=de-I.pin,oe=Be*Math.atan(7*ve)*.89,pe=nt+.56*wn(5.54*de+ge)+.32*fs(7.3*de-ge*.67)+oe,Ee=.39*fs(5*de+ge*.87);g.set(fs(pe)*fs(Ee),wn(pe)*fs(Ee),wn(Ee)),g.x-=I.tugX*ve*2.1,g.y-=I.tugY*ve*2.1,$[ie].copy($[ie-1]).addScaledVector(g.normalize(),ze/Qt)}let Z=$[F];for(let ie=0;ie<=Qt;ie++){let de=ie/Qt;g.subVectors($[lo(Qt,ie+1)],$[$c(0,ie-1)]).normalize();let ve=1.16*wn(de*4.46-ge*.78)+.58*fs(ge*1.31+.72*de);x.set(-g.y,g.x,0).normalize().applyAxisAngle(g,ve);let oe=rt*(.52+.046*wn(ge+6*de)-.076*(2*de-1)**4);for(let pe=-1;pe<=1;pe++){d.subVectors($[ie],Z).addScaledVector(x,pe*oe),d.z-=pe*pe*oe*.11;let Ee=(I.x-le/2+d.x)*_,Re=(Te/2-I.y-d.y)*_,_e=d.z*_-D;W.setXYZ((pe+1)*(Qt+1)+ie,Ee,Re,_e),pe===0&&I.samples[ie].set(le/2-Ee*D/_e/_,Te/2+Re*D/_e/_)}}W.needsUpdate=!0,I.mesh.geometry.computeVertexNormals();let re=I.mesh.material.uniforms;re.fade.value=I.alpha,re.grip.value=Be,re.phase.value=ge}function be(I,j,te,le){let Te=innerHeight,C=innerWidth,De=(v==null?void 0:v.s)===I;if(te&&(I.age+=j,I.phase+=j*(De?1.04:1.69+I.speed*5)),De)I.x=v.x,I.y=v.y,I.vx=v.vx,I.vy=v.vy,performance.now()-v.time>65&&(v.vx*=ds(-j*16),v.vy*=ds(-j*16));else{if(le){let Be=2*Math.tan(E*co/360)/Te;d.set((I.x-C/2)*Be,(Te/2-I.y)*Be,-1).transformDirection(p);let Me=Te/(-2*d.z*Math.tan(l.fov*co/360));I.x=C/2+d.x*Me,I.y=Te/2-d.y*Me,(d.z>=0||I.x<-.13*C||I.x>1.13*C||I.y<-.18*Te||I.y>Te)&&H(I,!0)}if(te){let Be=lo(Te,C*1.25)*(.059*wn(I.phase*.63)-.011);I.x+=j*(I.vx+Be),I.y+=j*(I.vy+Te*(I.speed+.037*wn(I.phase*1.12))),I.vx*=ds(-j*3.05),I.vy*=ds(-j*3.62),I.glide>=0&&(I.glide+=j),(I.glide>2.68||I.y>1.02*Te||I.x<-.14*C||I.x>C*1.14)&&H(I)}}let xe=te?1-ds(-j*7.6):1;I.tugX=ul(I.tugX,Mi(I.vx/Te,-1,1),xe),I.tugY=ul(I.tugY,Mi(I.vy/Te,-1,1),xe);let ye=1-On(I.y/Te,.72,.932),ge=I.glide<0?1:1-On(I.glide,.96,2.62);I.alpha=De?1:(te?On(I.age,0,.82):1)*ye*ge,ae(I,j,te)}function Pe(I,j){if(!t()||!J())return u.visible=!1,!1;u.visible||se(y);let te=w?Mi((I-w)*.001,0,.12):0;w=I,l.updateMatrixWorld(),u.position.copy(l.position),u.quaternion.copy(l.quaternion);let le=E&&(!m.equals(l.matrixWorld)||E!==l.fov);le&&p.multiplyMatrices(l.matrixWorldInverse,m);for(let Te of z)Te.live&&be(Te,te,j,le);return m.copy(l.matrixWorld),E=l.fov,!!v&&j}function Ie(I=!0){if(!u.visible||v)return null;let j=te=>te&&te.alpha>.45&&te.glide<0&&te.x>44&&te.x<innerWidth-44&&te.y>64&&te.y<Math.min(innerHeight*.66,innerHeight-(innerHeight<=560?105:155));if(!j(S)&&(S=null,I)){let te=le=>j(le)&&le.y<innerHeight*.47&&le.x>innerWidth*.19&&le.x<innerWidth*.81;S=b.find(te)||b.find(j)}return(S==null?void 0:S.samples[Qt/2])||null}function Le(I){let j=I.pointerType==="mouse"?12:21,te=y==="back"&&Ie(!1);if(te&&Math.hypot(I.clientX-te.x,I.clientY-te.y)<30)return{s:S,j:Qt/2};let le=j*j,Te=null;for(let C of z)if(!(!C.live||C.alpha<.41))for(let De=0;De<=Qt;De++){let xe=C.samples[De],ye=(xe.x-I.clientX)**2+(xe.y-I.clientY)**2;ye<le&&(le=ye,Te={s:C,j:De})}return Te}function O(){if(v){let{id:I,s:j,vx:te,vy:le}=v;clearTimeout(v.ring),v=null,j.glide=0,j.vx=te*.67,j.vy=le*.67,c.hasPointerCapture(I)&&c.releasePointerCapture(I),c.removeAttribute("data-held"),n()}}function Y(I){I.stopImmediatePropagation(),I.cancelable&&I.preventDefault()}c.addEventListener("pointerdown",I=>{if(!t()||!J()||I.button!==0)return;if(v){Y(I);return}if(!I.isPrimary)return;let j=Le(I)||K(I);if(!j)return;Y(I),c.setPointerCapture(I.pointerId);let{s:te,j:le}=j;te.pin=le/Qt,te.glide=-1,te.age=1,v={s:te,id:I.pointerId,x:I.clientX,y:I.clientY,time:I.timeStamp,vx:0,vy:0,start:I.timeStamp,fromX:I.clientX,fromY:I.clientY,moved:!1},c.setAttribute("data-held",""),c.removeAttribute("data-hit"),A=null,v.ring=setTimeout(()=>{v&&i()},145),n()},!0),c.addEventListener("pointermove",I=>{var le;if(!t()||!J())return;if(!v){if(I.pointerType==="mouse"&&!I.buttons){let Te=((le=Le(I))==null?void 0:le.s)||null;A!==Te&&(A=Te,c.toggleAttribute("data-silk",!!A),n())}return}if(Y(I),v.id!==I.pointerId)return;let j=Mi((I.timeStamp-v.time)*.001,.008,.15),te=innerHeight*1.72;for(let[Te,C]of[["x",I.clientX],["y",I.clientY]]){let De=Mi((C-v[Te])/j,-te,te);v["v"+Te]=ul(v["v"+Te],De,1-ds(-j*28)),v[Te]=C}Math.hypot(v.fromX-v.x,v.fromY-v.y)>7&&(v.moved=!0),v.time=I.timeStamp,n()},!0);for(let I of["pointerup","pointercancel","lostpointercapture"])c.addEventListener(I,j=>{j.pointerId===(v==null?void 0:v.id)&&(Y(j),j.timeStamp-v.time>120&&(v.vx=v.vy=0),v.s.x=v.x,v.s.y=v.y,I==="pointerup"&&j.timeStamp-v.start<145&&(v.moved||!r(j.clientX,j.clientY))&&i(),O())},!0);return c.addEventListener("wheel",I=>{v&&Y(I)},{passive:!1,capture:!0}),c.addEventListener("pointerleave",()=>{A=null,c.removeAttribute("data-silk")}),window.addEventListener("blur",O),document.addEventListener("visibilitychange",()=>{document.hidden&&O()}),{reset:se,tick:Pe,cancel:O,guide:Ie}}var ps=$e.clamp,Bn=(...s)=>new U(...s);function Ix(s){let e=[],t=new _t(1,1,24,22),n=t.attributes.position;for(let r=0;r<n.count;r++){let o=n.getX(r)*2,a=n.getY(r)+.5,l=.51*Math.pow(Math.sin(a*Math.PI),.44)*(.73+.47*a);n.setXYZ(r,o*l,a-.44+.1*o*o*a-.046*Math.cos(o*6)*a*a,-.21*(1-o*o)*Math.sin(a*Math.PI)+.13*a*a*o+.046*Math.sin(a*5+o))}n.needsUpdate=!0,t.computeVertexNormals(),t.computeBoundingSphere();let i=new it({side:at,vertexShader:`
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
     }`});for(let r=0;r<4;r++){let o=new Ke(t,i);o.visible=!1,s.add(o),e.push(o)}return(r,o,a)=>{let l=r.point.clone(),c=o.position.clone().sub(l).normalize(),u=Bn(1,0,0).applyQuaternion(o.quaternion),h=r.face.normal.clone().transformDirection(r.object.matrixWorld),f=r.object.userData.screen.n===2&&r.uv.y>.548,d=ps(r.distance/12,.78,1.62)*(f?.42:1);for(let[g,x]of e.entries()){let m=[-1,1,1,-1][g],p=g*1.82,S=[.05,.16,.27,.34][g];a.push({tag:"bloom",len:3.62,run(v){let y=ps((v-S)/(.87-S*.56),0,1);if(x.visible=y>0&&y<1,!x.visible)return;let w=Math.sin(Math.PI*y),E=(.74+.31*g)*w-2.91*y*y-.57*y,A=m*((.92+.365*g)*(1-Math.exp(-5*y))+.55*y)+.31*w*Math.sin(y*7+p),P=(.74+.11*g)*y*y+.18*y;x.position.copy(l).addScaledVector(h,.05+.38*w),x.position.addScaledVector(c,Math.min(7,r.distance*.55)*P),x.position.addScaledVector(u,A*d),x.position.y+=E*d,x.rotation.set(.39+p+y*5.1,.74*Math.sin(7*y+p),m*y*4+p);let b=$e.smoothstep(y,0,.17)*(1-$e.smoothstep(y,.65,1));x.scale.setScalar(d*b*(.236+.081*Math.cos(1.5*g)))}})}}}function sd(s,e,t,n,i,r,o,a,l,c,u){let h=l?null:Ix(e),{camera:f,controls:d,r:g}=s,x=g.domElement,m=nd(e,f,l,o),p=!1,S=!1,v=0,y=0,w=id(s,e,n,i,()=>{p=!0,O(),u()},nt);function E(_=860){clearTimeout(v),S=!1,!(B!=="back"||p||P.size)&&(v=setTimeout(()=>{B!=="back"||p||P.size||(S=!0,se=!0,be=!1,i())},_))}let A=new jr,P=new Map,b=[],M=[],R=[],N=[],B="",G=null,z=0,k=0,K=0,H=0,J=null,se=!0,ae=0,be=!1,Pe=e.getObjectByName("S02_Ivorykeys")||e.children.find(_=>{var F;return((F=_.material)==null?void 0:F.name)==="Ivory keys"}),Ie={value:Bn()},Le={value:0};e.traverse(_=>{var W;if(!_.isMesh)return;let F=_.material.name;if(((W=_.userData.screen)==null?void 0:W.n)>0&&R.push(_),/^S02/.test(_.name)&&["Ivory keys","Ebony"].includes(F)&&b.push(_),/^S04/.test(_.name)&&/^(Silk|Leaf)/.test(F)){M.push(_);let $=_.material,Z=$.onBeforeCompile;$.onBeforeCompile=(re,ie)=>{Z(re,ie),Object.assign(re.uniforms,{gardenAt:Ie,gardenWind:Le}),re.vertexShader=`uniform vec3 gardenAt; uniform float gardenWind;
`+re.vertexShader.replace("#include <project_vertex>",`
         float proximity=length(position-gardenAt);
         transformed.x+=gardenWind*exp(-proximity*proximity*4.)*.069*smoothstep(.14,.55,position.y);
         #include <project_vertex>`)}}});function O(){clearTimeout(ae),be=!0,t.hidden=!0,J=null}function Y(_){for(let F=N.length-1;F>=0;F--)N[F].tag===_&&(N[F].run(1),N.splice(F,1))}let I=[];if(!l){let _=new es(.028,12,7,0,2*Math.PI,0,1.12),F=new bn({color:11667746,emissive:4849668,side:at,roughness:.44});for(let W=0;W<2;W++){let $=new Ke(_,F);$.visible=!1,$.scale.set(1.15,.57,.87),e.add($),I.push($)}}let j=()=>["stand","back","rose"].includes(B);function te(_){O(),w.reset(_),B=_,be=!1,se=!0,P.clear(),G=null,_||(p=!1),y=0,E(),Y("bloom"),Y("garden"),Y("light"),x.removeAttribute("data-hit"),d.enablePan=!1,f.userData.here=j(),d.enabled=n()&&!j();let F=f.getWorldDirection(Bn());z=Math.atan2(F.x,F.z),k=Math.asin(F.y),K=f.fov}function le(_,F,W=1){z+=_*f.fov*.022/innerHeight,k=ps(k+F*f.fov*.018/innerHeight,-1.42,1.37),f.fov=ps(f.fov*W,K*.52,Math.min(100,K*1.3)),f.updateProjectionMatrix();let $=Bn(Math.sin(z)*Math.cos(k),Math.sin(k),Math.cos(z)*Math.cos(k));d.target.copy(f.position).addScaledVector($,5),f.lookAt(d.target),se=!0,i()}function Te(_,F,W){return A.setFromCamera({x:_/innerWidth*2-1,y:1-F/innerHeight*2},f),A.intersectObjects(W,!1)[0]}function C(_,F,W){let $=Te(F,W,_==="rose"?R:_==="keys"?b:M);if(!$)return null;let Z=$.object.worldToLocal($.point.clone());if(_==="keys"&&($.distance>5||Z.x<-1.19||Z.x>-.89||Z.y<.76||Math.abs(Z.z)>.645))return null;if(_==="rose"){let re=$.uv,ie=$.object.userData.screen.n;if(ie===1&&(re.y<.135||re.y>.86||re.x<.166||re.x>.78)||ie===2&&(re.y<.058||re.y>.94||re.x<.2||re.x>.85||re.y<.55&&re.x<.29))return null}return _==="garden"&&$.distance>10?null:{type:_,h:$,local:Z}}function De(_){let{type:F,h:W,local:$}=_;if(O(),F==="light"){m.press(_,N),i();return}if(F==="keys"){let Z=W.object.material.name==="Ebony",re=Math.round($.z/.0247+25.5-(Z?.5:0)),ie=21+Math.floor(re/7)*12+[0,2,3,5,7,8,10][re%7]+(Z?1:0);o(ie);let de=W.object.geometry.attributes.position,ve=(re-25.5+(Z?.5:0))*.0247,oe=[];for(let Ee=0;Ee<de.count;Ee++)Math.abs(de.getZ(Ee)-ve)<(Z?.007:.0122)&&de.getX(Ee)<-.886&&de.getY(Ee)>.758&&oe.push(Ee);let pe=0;Y("note"+ie),N.push({tag:"note"+ie,len:.5,run(Ee){let Re=.01*Math.min(1,Ee*6)*(1-$e.smoothstep(Ee,.4,1));for(let _e of oe)de.setY(_e,de.getY(_e)-Re+pe);de.needsUpdate=!0,pe=Re}})}else if(F==="rose"){Y("bloom");let Z=Math.sign(W.point.x)*W.object.userData.screen.n;a.value.set(W.uv.x,W.uv.y,0,Z),h==null||h(W,f,N),c(),N.push({tag:"bloom",len:2.86,run(re){a.value.z=re}})}else{Y("garden"),Ie.value.copy($);for(let[Z,re]of I.entries()){let ie=W.point.clone();N.push({tag:"garden",len:2.3+Z*.32,run(de){let ve=ps(de*1.16-Z*.16,0,1);re.visible=ve>0&&ve<1,re.position.copy(ie),re.position.x+=(Z?-1:1)*(.32*ve+.044*Math.sin(ve*8)),re.position.z+=.14*ve,re.position.y+=.39*ve-.25*ve*ve,re.rotation.set(ve*7,Z*2+ve*5,ve*2);let oe=Math.min(1,ve*12,(1-ve)*5);re.scale.set(1.15*oe,.57*oe,.87*oe)}})}N.push({tag:"garden",len:2.25,run(Z){Le.value=Math.sin(12*Z)*(1-Z)**2*1.95}})}i()}function xe(_,F,W){if(F<34||F>innerWidth-34||W<58||W>innerHeight-(_==="light"?66:innerHeight<=560?90:140)){t.hidden=!0;return}t.style.left=F+"px",t.style.top=W+"px",!(!t.hidden&&t.dataset.kind===_)&&(t.dataset.kind=_,t.firstElementChild.textContent=_==="silk"?"\u6293\u4E2A\u98D8\u5E26":"",t.setAttribute("aria-label",{light:"\u8F7B\u89E6\u7EA2\u8272\u706F\u724C",rose:"\u73AB\u7470",keys:"\u5F39\u594F\u94A2\u7434",garden:"\u8F7B\u89E6\u82B1\u4E1B",silk:"\u6293\u4E2A\u98D8\u5E26"}[_]),t.tabIndex=_==="silk"?-1:0,t.hidden=!1,clearTimeout(ae),ae=setTimeout(O,_==="silk"?5900:5650))}function ye(){if(!n()||be)return;if(B==="stand"){J=m.pick(innerWidth*.265,innerHeight*(innerWidth<innerHeight?.67:.74),!0),J?xe("light",J.x,J.y):t.hidden=!0;return}if(B==="back"){if(!S||P.size)return;let W=w.guide(!p);W?(xe("silk",W.x,W.y),!t.hidden&&!p&&(p=!0,y=performance.now())):p&&O();return}let _=B==="keys"||B==="garden"?B:"rose",F=_==="keys"?[Pe.localToWorld(Bn(-1.076,.792,.025))]:_==="garden"?[Bn(.89,1.06,.82),Bn(.88,.89,.82),Bn(1.29,.83,.7),Bn(.43,.72,1.16)]:[Bn(6.16,8.52,-11.18),Bn(-6.16,8.52,-11.18)];f.updateMatrixWorld(),J=null;for(let W of F){let $=W.project(f);if(Math.abs($.x)>.95||Math.abs($.y)>.84||Math.abs($.z)>1)continue;let Z=innerWidth*($.x+1)/2,re=innerHeight*(1-$.y)/2;if(J=C(_,Z,re),J&&(xe(_,Z,re),!t.hidden))return}J=null,t.hidden=!0}function ge(_,F){var Z;let W=w.tick(_,F);if(!n())return t.hidden=!0,se=!0,!1;(se||B==="back")&&(se=!1,ye());let $=performance.now();for(let re=N.length-1;re>=0;re--){let ie=N[re];(Z=ie.start)!=null||(ie.start=$);let de=ps(($-ie.start)/(ie.len*(l?266:1e3)),0,1);ie.run(de),de===1&&N.splice(re,1)}return W||!!N.length}let Be=()=>{let[_,F]=P.values();return Math.hypot(_.x-F.x,_.y-F.y)};function Me(_){if(!n()||_.button!==0)return;let F={x:_.clientX,y:_.clientY};G=P.size?null:{...F},P.set(_.pointerId,F),B==="back"&&!p&&E(),P.size===2&&(H=Be()),j()&&x.setPointerCapture(_.pointerId)}function ze(_){let F=P.get(_.pointerId);if(!n())return;if(!F){if(_.pointerType==="mouse"&&!_.buttons){let de=C(B==="keys"||B==="garden"?B:"rose",_.clientX,_.clientY)||B==="stand"&&m.pick(_.clientX,_.clientY);x.toggleAttribute("data-hit",!!de)}return}let W=_.clientX,$=_.clientY,Z=W-F.x,re=$-F.y;if(F.x=W,F.y=$,G&&Math.hypot(G.x-W,G.y-$)>6&&(G=null,B==="back"&&y&&performance.now()-y<2050&&(p=!1),r(B==="back"&&!p?5800:350),O()),!!j())if(P.size===2){let ie=Be();Math.abs(ie-H)>2&&r(350),le(0,0,H/Math.max(ie,1)),H=ie}else le(Z,re)}function rt(_){if(!P.delete(_.pointerId)||!n()||(B==="back"&&!p&&E(95),!G))return;let F=_.clientX,W=_.clientY;if(Math.hypot(G.x-F,G.y-W)>7){G=null;return}G=null,nt(F,W)}function nt(_,F){let $=Math.hypot(f.position.x,f.position.z)<9&&(B==="garden"&&C("garden",_,F)||C("keys",_,F)||C("garden",_,F))||C("rose",_,F)||B==="stand"&&m.pick(_,F);return $?(De($),!0):J&&!t.hidden&&Math.hypot(_-parseFloat(t.style.left),F-parseFloat(t.style.top))<30?(De(J),!0):!1}x.addEventListener("pointerdown",Me),x.addEventListener("pointermove",ze),x.addEventListener("pointerup",rt);let D=_=>{P.delete(_.pointerId)&&E(),G=null};return x.addEventListener("pointercancel",D),x.addEventListener("lostpointercapture",D),t.onclick=_=>{_.stopPropagation(),J&&n()&&De(J)},x.addEventListener("wheel",_=>{n()&&j()&&(_.preventDefault(),r(350),le(0,0,Math.exp(ps(_.deltaY*.001,-.25,.25))))},{passive:!1}),d.addEventListener("change",()=>se=!0),{reset:te,tick:ge,pinned:j,release:w.cancel,resize(){se=!0,K=f.fov,w.reset(B)},replay(){for(let _ of N)_.run(1);N.length=0,te("")}}}var cd=["M46 37C34 36 24 27 25 15Q29 16 33 15C34 6 44 4 50 8Q63 5 69 16L76 15C73 22 74 30 60 35Q54 38 46 37Z","M25 15C40 17 36 31 59 35M33 15C42 8 55 16 60 22M50 8C55 9 65 14 62 22M41 12C48 5 64 13 54 17M47 12C51 10 56 12 55 14","M34 19C47 19 55 30 63 19L69 16M39 22C48 31 59 27 68 19M76 15C63 25 66 33 54 35M26 16C30 29 43 35 50 36","M32 32Q43 33 47 40L54 39Q55 36 66 35M47 39C51 52 43 68 45 91M51 39C54 52 47 69 45 91","M50 62C56 47 65 52 77 41C74 55 66 63 50 62ZM50 62Q63 56 73 46M48 74C41 56 28 64 18 53C25 71 36 73 48 74ZM23 58Q31 65 46 72","M45 82L42 78M61 55L67 55M66 51L67 48M34 66L31 67M54 56L53 53"],Lx='StorySerif,"Noto Serif SC","Songti SC",STSong,SimSun,serif',Ux='"Kaiti SC",STKaiti,KaiTi,"Noto Serif SC","Songti SC",STSong,SimSun,serif',rd="#852b37",Nx="#3c2d29",od="#d8c4b3",ad="wishes.letter.v1",Ft=s=>document.getElementById(s);function ld(s,e,t){let n=typeof Intl.Segmenter=="function"?new Intl.Segmenter("zh",{granularity:"grapheme"}):null,i=[];for(let r of e.split(/\r\n?|\n/)){let o=n?Array.from(n.segment(r),l=>l.segment):Array.from(r),a="";for(let l of o){if(a&&s.measureText(a+l).width>t){if(/^[。，、！；：？）》」』”’…,.!?:;]/u.test(l)&&s.measureText(a+l).width<=t+18){i.push(a+l),a="";continue}i.push(a),a=""}a+=l}(a||!o.length)&&i.push(a)}return i}function Fx(s,e,t){let a=document.createElement("canvas"),l=a.getContext("2d"),c="17px "+Ux;l.font=c;let u=ld(l,s,393),h=e.trim()?ld(l,e.trim(),406):[],f=137,d=u.map(M=>({text:M}));h.length&&d.push({space:!0},...h.map(M=>({text:M,sign:!0})));let g=Math.ceil(d.length/342),x=Math.ceil((d.length+(g-1)*Math.floor((f-54)/34))/g),m=t?86:60,p=Math.ceil(f+34*x+m),S=Math.ceil(Math.sqrt(g*p/504/3)),v=Math.min(S,g),y=Math.ceil(g/v),w=504*v,E=p*y,A=Math.min(2.25,Math.sqrt(125e5/(w*E)),15e3/E,15e3/w);a.width=Math.floor(w*A),a.height=Math.floor(E*A),l.scale(A,A),l.textBaseline="middle",l.fillStyle="#faf5ea",l.fillRect(0,0,w,E);function P(M,R,N){l.strokeStyle=od,l.lineWidth=.6,l.beginPath(),l.moveTo(M,N),l.lineTo(R,N),l.stroke()}let b=0;for(let M=0;M<g;M++){l.save(),l.translate(M%v*504,Math.floor(M/v)*p);let R=l.createLinearGradient(0,0,504,0);if(R.addColorStop(0,"#f6eddf"),R.addColorStop(.47,"#fffbf2"),R.addColorStop(1,"#f9f1e5"),l.fillStyle=R,l.fillRect(0,0,504,p),l.lineWidth=.75,l.strokeStyle=od,l.strokeRect(17,17,470,p-34),!M){l.save(),l.translate(209,38),l.scale(.86,.86),l.strokeStyle=rd,l.lineWidth=1.35,l.lineJoin="round",l.lineCap="round";for(let G of cd)l.stroke(new Path2D(G));l.restore()}l.font=c;let N=M?54:f,B=Math.floor((p-m-N)/34);for(let G=0;G<B&&b<d.length;G++,b++){let z=d[b],k=N+G*34;z.space||(l.textAlign=z.sign?"right":"left",l.fillStyle=z.sign?rd:Nx,z.sign||P(49,455,k+32),l.fillText(z.text,z.sign?455:49,k+16,411))}t&&M===g-1&&(l.textAlign="center",l.font="12px "+Lx,l.fillStyle="#886d5e",l.fillText("\u6295\u7A3F\u7F16\u53F7 "+t,252,p-42,406)),l.restore()}return new Promise((M,R)=>{a.toBlob(N=>{a.width=a.height=1,N?M(URL.createObjectURL(N)):R(Error("PNG unavailable"))},"image/png")})}function jc(s,e,t){let n=Ft("paper"),i=Ft("notice"),r=n.querySelector("[type=submit]"),o=n.elements.namedItem("message"),a=n.elements.namedItem("author"),l=Ft("keepsake"),c=Ft("print"),u=Ft("download"),h=n.querySelector(".engraving");h.innerHTML='<svg viewBox="0 0 100 98" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">'+cd.map(B=>'<path d="'+B+'"/>').join("")+"</svg>";let f,d,g=0;function x(){n.hidden=!1,l.hidden=!0,Ft("close").setAttribute("aria-label","\u56DE\u5230\u821E\u53F0"),f&&(URL.revokeObjectURL(f),f=null,c.removeAttribute("src"),u.removeAttribute("href"))}let m=Ft("send-confirm"),p=Ft("local-print"),S=Ft("another"),v=null,y=null,w=!1,E=!1;try{let B=JSON.parse(localStorage.getItem(ad)||"{}");o.value=B.message||"",a.value=B.author||"",v=B.requestId||null,y=B.receipt||null,E=!0}catch{}function A(){try{localStorage.setItem(ad,JSON.stringify({message:o.value,author:a.value,requestId:v,receipt:y})),E=!0}catch{E=!1}}function P(){return y?"\u5DF2\u5BC4\u51FA\u3002\u6295\u7A3F\u7F16\u53F7 "+y:v?"\u5C1A\u672A\u786E\u8BA4\u662F\u5426\u5BC4\u8FBE\u3002\u8BF7\u4FDD\u6301\u539F\u6587\u91CD\u8BD5\uFF0C\u540C\u4E00\u5C01\u4FE1\u53EA\u6536\u4E00\u6B21\u3002":E?"":"\u672C\u673A\u65E0\u6CD5\u4FDD\u5B58\u8349\u7A3F\uFF0C\u8BF7\u590D\u5236\u6587\u5B57\u7559\u5B58\u3002"}function b(B){w=B,o.readOnly=a.readOnly=w||!!y,r.hidden=!!y,S.hidden=!y,r.disabled=p.disabled=S.disabled=w,Ft("edit").textContent=y?"\u8FD4\u56DE\u4FE1\u7EB8":"\u7EE7\u7EED\u5199"}b(!1),(v||y||o.value||a.value)&&(i.textContent=P()),Ft("letter").onclick=()=>{d||(d=document.fonts.load("12px StorySerif","\u6295\u7A3F\u7F16\u53F7").catch(()=>null)),e(),x(),s.showModal(),n.scrollTop=0,Ft("close").focus({preventScroll:!0})};function M(){x(),p.focus({preventScroll:!0})}Ft("close").onclick=()=>l.hidden?s.close():M(),s.oncancel=B=>{l.hidden||(B.preventDefault(),M())},s.onclose=()=>{g++,m.close(),x(),t()},Ft("edit").onclick=()=>{x(),(y?S:o).focus()},S.onclick=()=>{!y||w||(o.value=a.value="",v=y=null,A(),b(!1),i.textContent=P(),o.focus())};for(let B of[o,a])B.oninput=()=>{g++,o.setCustomValidity(""),a.setCustomValidity(""),v=null,A(),i.textContent=P()};function R(){return o.setCustomValidity(o.value.trim()?"":"\u8BF7\u5148\u5199\u4E0B\u4F60\u7684\u6545\u4E8B\u3002"),a.setCustomValidity(a.value.trim()?"":"\u8BF7\u586B\u5199\u7F72\u540D\u3002"),n.reportValidity()}async function N(B){await d;let G=await Fx(o.value,a.value,y);if(B!==g){URL.revokeObjectURL(G);return}f=G,c.src=u.href=G,n.hidden=!0,l.hidden=!1,l.scrollTop=0,Ft("close").setAttribute("aria-label","\u8FD4\u56DE\u4FE1\u7EB8"),Ft("saved").textContent=y?"":P(),Ft("edit").focus({preventScroll:!0}),u.click()}p.onclick=async()=>{if(!(w||!R())){A(),b(!0),i.textContent="\u6B63\u5728\u751F\u6210\u4FE1\u4EF6\u957F\u56FE\u2026";try{await N(++g),i.textContent=P()}catch{i.textContent=P()+" \u957F\u56FE\u751F\u6210\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002"}finally{b(!1)}}},n.onsubmit=B=>{B.preventDefault(),!(w||y||!R())&&m.showModal()},Ft("revise").onclick=()=>m.close(),Ft("consent").onclick=async()=>{if(!m.open||w||y||(m.close(),!R()))return;let B=++g;b(!0),i.textContent="\u6B63\u5728\u5BC4\u51FA\uFF0C\u8BF7\u7A0D\u5019\u2026";let G=new AbortController,z=setTimeout(()=>G.abort(),15e3);try{v=v||crypto.randomUUID(),A();let k=await fetch("https://egqkulfgsqfprscszhcz.supabase.co/rest/v1/rpc/yyc_submit_letter",{method:"POST",headers:{apikey:"sb_publishable_oOLmWOWgUqJEayaJXg0QBQ_Iqm6aFIb","Content-Type":"application/json"},signal:G.signal,credentials:"omit",referrerPolicy:"no-referrer",body:JSON.stringify({p_request_id:v,p_message:o.value,p_author:a.value.trim(),p_consent:!0})}),K=await k.json();if(!k.ok){let H=["PT400","PT409","PT429"].includes(K.code);i.textContent=(H?K.message:"\u6682\u65F6\u65E0\u6CD5\u786E\u8BA4\u5BC4\u8FBE\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002")+(E?" \u8349\u7A3F\u5DF2\u5B58\u672C\u673A\u3002":" \u8BF7\u590D\u5236\u6587\u5B57\u7559\u5B58\u3002");return}if(typeof(K==null?void 0:K.id)!="string"||!/^[0-9a-f-]{36}$/i.test(K.id))throw Error("No receipt");y=K.id,A(),i.textContent=P()}catch{i.textContent="\u672A\u786E\u8BA4\u5BC4\u8FBE\uFF0C\u8BF7\u4FDD\u6301\u539F\u6587\u91CD\u8BD5\u3002"+(E?"\u8349\u7A3F\u5DF2\u5B58\u672C\u673A\u3002":"\u8BF7\u590D\u5236\u6587\u5B57\u7559\u5B58\u3002");return}finally{clearTimeout(z),b(!1)}if(B===g){b(!0);try{await N(B)}catch{i.textContent=P()+" \u957F\u56FE\u751F\u6210\u5931\u8D25\uFF0C\u53EF\u5355\u72EC\u4FDD\u5B58\u957F\u56FE\u3002"}finally{b(!1)}}}}var ho=!1;function Ox(s,e){let t=(i,r,o=.44,a=2.35)=>e(i,r,o,a),n=(i,r,o=.54,a=2.8,l=.083)=>{i.forEach((c,u)=>t(c,r+u*l,o*(u===i.length-1?1.07:u===0?.93:.86),a))};switch(s){case"rose":t(76,.63,.42,3.2),t(71,1.63,.36),n([52,59,66],2.72,.43,3.3,.19),t(74,3.87,.41),t(78,5.01,.34),n([55,62,71,79],5.92,.41,3.7,.119),t(74,7.33,.35,2.9);break;case"wilt":n([52,59,66],.49,.44,3.5,.12),t(74,1.87,.37),t(71,3.22,.41),n([47,59,66],4.43,.41,3.2,.091),t(64,5.78,.39,3.7),t(52,7.68,.34,3.6);break;case"answer":break;case"dawn":if(ho){n([43,55,62,67],.79,.49,3.56,.163),t(71,2.32,.43,1.8),n([48,55,64,72],3.08,.476,2.9,.092),t(71,4.23,.47),t(67,5.19,.44,3.45);break}t(79,.67,.38,.54),t(78,.746,.42,1.76),t(74,.83,.55,2.38),n([71,64,52],.91,.48,3.29,.07),t(74,2.99,.49,1.13),t(69,3.34,.39,1.56),t(74,3.83,.45,1.3),t(67,4.26,.37),t(74,4.77,.51,2.9),t(66,5.06,.45,3.27);break;case"lift":n([48,60,64,67,71],.26,.48,3.38,.092),t(72,1.59,.42),t(71,2.23,.39),t(67,2.93,.43),n([43,55,62,69,74],4.14,.47,3.6,.124),t(67,5.91,.38),t(66,7.22,.31,3.3);break;case"light":t(40,.18,.33,4.35),t(47,.44,.31,3.94),n([59,66,74],2.28,.595,2.56,.076),t(71,3.18,.54,2.24),n([40,52,59,67,76],4.01,.645,2.95,.061),t(74,4.92,.57,2.2),n([36,48,55,64,71,79],5.74,.689,2.81,.06),t(76,6.52,.605,1.83),n([38,50,57,62,69,78],7.31,.73,2.86,.053),t(74,8.17,.62,2.16),n([31,43,55,62,71,79],8.89,.79,4.31,.052),t(74,9.92,.54,3.58);break;case"snow":{if(ho){t(71,1.32,.35,3.1);break}let i=[[.69,71],[.96,72],[1.19,71],[1.43,67],[1.71,64],[1.92,67],[2.16,71],[2.39,72],[2.64,66],[3.89,67],[4.12,69],[4.38,71],[4.86,74],[5.35,76]],r=[.514,.523,.487,.466,.427,.455,.487,.516,.502,.432,.453,.502,.516,.526];i.forEach(([o,a],l)=>{let c=l===8?1.01:l===13?2.78:i[l+1][0]-o+.024;t(a,o,r[l],c)}),n([48,55],.54,.38,1.93,.161),t(52,1.79,.286,.65),n([50,57],2.57,.385,1.61,.145),t(62,3.37,.31,.84),n([40,52,59],4.34,.394,2.71,.173),t(55,5.49,.3,1.98);break}case"stage":n([36,48,55,64,71],.48,ho?.57:.495,4.07,.153),t(74,1.93,.53,3),n([43,55,62,67],2.61,.5,3.7,.106),t(71,3.81,.44),t(69,4.48,.42),n([38,50,57,66,74],5.58,.57,3.3,.091),t(79,6.68,.42),t(78,7.61,.42);break;case"passage":n([40,52,59,67],.16,.51,3.7,.126),t(71,1.75,.42),t(74,2.46,.45),t(76,3.13,.36),n([48,55,64],4.11,.47,3.35,.127),t(71,4.82,.44),t(67,5.63,.38),n([43,55,62],6.71,.43,3.5,.19),t(66,7.91,.38,2.9),t(69,8.41,.37,3.18);break;case"reverse":t(67,.53,.36),n([36,48,55,64,71],1.68,.54,4.14,.138),t(74,3.08,.47,3.25),t(76,3.84,.41),n([31,43,55,62,71,79],5.08,.55,4,.123),t(74,6.78,.38,3.1),t(67,7.64,.34,3.1);break}}var Kc=[[[43,55,62,71],[1.29,74],[2.16,71]],[[50,57,66],[.83,69],[1.77,67],[2.54,66]],[[40,52,59,67],[1.42,71],[2.11,74]],[[47,54,62],[1.03,66],[2.38,62]],[[48,55,64],[.86,67],[1.67,71],[2.5,72]],[[43,55,62,71],[1.24,67]],[[45,52,60],[.97,64],[1.78,71],[2.65,69]],[[38,50,57,64],[1.77,66]],[[43,55,62,67],[1.33,71],[2.24,74]],[[50,57,66],[.83,69],[1.63,74],[2.36,78]],[[40,52,59,67],[.89,76],[2.01,71]],[[47,54,62],[1.01,74],[2.08,71],[2.58,67]],[[48,55,64],[.91,67],[1.59,72],[2.35,71]],[[43,55,62],[1.27,69],[2.2,67]],[[45,52,60,64],[1.41,67],[2.36,64]],[[38,50,57,66],[1.52,62]]],hd=3.28,Jc=[[0,.18],[.93,.25],[2.13,.53],[2.82,.277],[3.67,.585],[4.39,.238],[5.3,.56],[6.15,.2],[6.94,.476],[7.75,.22],[8.37,.39],[9.35,.197],[10.65,0]];function Bx(s){for(let e=1;e<Jc.length;e++){let[t,n]=Jc[e-1],[i,r]=Jc[e];if(s<=i)return n+(r-n)*(.5-.5*Math.cos(Math.PI*(s-t)/(i-t)))}return 0}async function ud(s,e,t){let n=typeof DecompressionStream=="function";for(let i=0;;i++){let r=n&&i===0;try{let o=await fetch(s+(r?".dat":""),{cache:i?"reload":"default"});if(!o.ok)throw Error(s+" "+o.status);let a=o.body;if(r&&(a=a.pipeThrough(new DecompressionStream("gzip"))),a&&t&&typeof TransformStream=="function"){let c=0;a=a.pipeThrough(new TransformStream({transform(u,h){c+=u.byteLength,t(c/e),h.enqueue(u)}}))}let l=await(a?new Response(a):o).arrayBuffer();if(l.byteLength!==e)throw Error("Incomplete "+s);return t==null||t(1),l}catch(o){if(r)continue;if(!t&&i>=2)throw o;await new Promise(a=>setTimeout(a,Math.min(8e3,1200*(i+1))))}}}function zx(s){let e=s.createBuffer(2,Math.round(s.sampleRate*2.74),s.sampleRate),t=961110;for(let n=0;n<2;n++){let i=e.getChannelData(n),r=0;for(let o=0;o<i.length;o++){let a=o/s.sampleRate-.035;a<0||(t=Math.imul(t,1664525)+1013904223>>>0,r+=(t/2147483648-1-r)*.42,i[o]=r*(1-Math.exp(-a*42))*Math.exp(-a*2.72))}}return e}function Qc(s,e,t){let n=s.createGain(),i=s.createGain(),r=s.createGain(),o=s.createConvolver(),a=s.createDynamicsCompressor(),l=s.createGain(),c=s.createGain();l.connect(i),c.connect(n),o.buffer=zx(s),r.gain.value=.31,i.connect(o).connect(r).connect(n),i.connect(n),a.threshold.value=-14,a.knee.value=9,a.ratio.value=4,a.attack.value=.004,a.release.value=.24,n.gain.value=.97,n.connect(a).connect(s.destination);let u,h,f,d=0;function g(v,y=s.currentTime,w=.59,E=1.8,A=i,P=0,b=.24){let M=[...e.keys()].reduce((K,H)=>Math.abs(v-K)<=Math.abs(v-H)?K:H),R=e.get(M),N=2**((v-M)/12);if(P>E+.6||P*N>=R.duration)return;let B=s.createBufferSource(),G=s.createGain(),z=s.createStereoPanner();B.buffer=R,B.playbackRate.value=N;let k=.42*w*w*Math.exp(Math.min(0,E-P)/.24);G.gain.setValueAtTime(P?0:k,y),P&&G.gain.linearRampToValueAtTime(k,y+.03),G.gain.setTargetAtTime(1e-5,y+Math.max(.035,E-P),b),z.pan.value=Math.max(-.34,Math.min(.34,(v-64)*.009)),B.connect(G).connect(z).connect(A),B.start(y,P*N),B.stop(y+E-P+Math.max(.72,b*6.34))}function x(v,y,w,E){let A=hd*Kc.length;function P(N){for(let[B,[G,...z]]of Kc.entries()){let k=N+B*hd;if(k<y-.24)continue;let K=.371-.034*Math.cos(2*Math.PI*B/Kc.length);G.forEach((H,J)=>g(H,k+J*.132,K*(J===0?.85:1),3.65,v)),z.forEach(([H,J],se)=>g(J,k+H,K*(se===0?1.16:1.045),2.86,v))}}let b=y+.74-w%A,M=b+A;if(P(b),s.startRendering){for(;M<s.length/s.sampleRate;)P(M),M+=A;return}function R(){if(u!==E)return;for(;M<s.currentTime+6;)P(M),M+=A;let N=s.createConstantSource();N.offset.value=0,N.connect(v),N.onended=()=>{N.disconnect(),R()},N.start(),N.stop(M-5.94)}R()}function m(v,y,w=0){h&&(y<h.end&&h.fade.gain.setTargetAtTime(0,y,.17),h=null);let E=!ho&&v==="stage"&&d>0,A=E?Math.max(y,d):y;d=!ho&&v==="snow"?y+6.56-w:0,u&&u.gain.setTargetAtTime(1e-5,A,v==="snow"?.41:E||v==="free"?.84:.32);let P=s.createGain();if(P.connect(l),u=P,f=null,v==="free"){let M=s.createGain();M.connect(P),f=M,x(M,y,w,P);return}let b=v==="light"?.96:1.09;if(Ox(v,(M,R,N,B)=>g(M,A+Math.max(0,R-w),N*b,B,P,Math.max(0,w-R),v==="snow"&&B<.6?.105:.24)),v==="light"&&t&&w<t.duration){let M=s.createBufferSource(),R=s.createGain(),N=s.createGain();h={fade:N,end:y+t.duration-w},M.buffer=t;let B=t.duration-w,G=Float32Array.from({length:480},(z,k)=>{let K=B*k/479;return Bx(w+K)*Math.min(1,K/.14)});R.gain.setValueCurveAtTime(G,y,B),M.connect(R).connect(N).connect(c),M.start(y,w)}}function p(v,y,w,E){if(f){let A=f.gain;A.cancelAndHoldAtTime?A.cancelAndHoldAtTime(y):A.cancelScheduledValues(y),A.setTargetAtTime(.41,y,.09),A.setTargetAtTime(1,y+1.13,.78)}g(v,y,w,E)}function S(v,y=!1){for(let{gain:w}of[l,c])y?w.value=v?1:0:w.setTargetAtTime(v?1:0,s.currentTime,.032)}return{play:p,scene:m,out:n,music:S}}var fd=Xh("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");var Vx=[21,27,33,36,39,42,45,48,51,54,57,60,63,66,69,72,75,78,81,87,93,99,105];function dd(s,e,t,n){let i=new Map,r=e.sampleRate,o=e.getChannelData(0);if(e.duration<t.length*n-.06)throw Error("Short sample bank");let l=e.length-Math.round(t.length*n*r)>r*.04?Math.round(1105*r/24e3):0;for(let[c,u]of t.entries()){let h=l+Math.round(c*n*r),f=s.createBuffer(1,Math.round((n-.1)*r),r);f.getChannelData(0).set(o.subarray(h,h+f.length)),i.set(u,f)}return i}async function Hx(s){let e=new Map,t=await window.startup.take("piano-v1.mp3");try{return dd(s,await s.decodeAudioData(t),Vx,6.1)}catch(n){console.warn("Using original piano",n);let i=await ud("piano.bin",6470796),r=new DataView(i);for(let o=0;o<i.byteLength;){let a=r.getUint32(o,!0),l=r.getUint32(o+4,!0),c=s.createBuffer(1,l,24e3),u=c.getChannelData(0),h=new Int16Array(i,o+8,l);for(let f=0;f<l;f++)u[f]=h[f]/32768;e.set(a,c),o+=8+l*2}}return e}function Gx(s){let e=["rose","wilt","dawn","lift","light","snow","stage","passage","reverse","free"],t=window.startup.player,n=!0,i=!1,r=0,o=!1;function a(){s.setAttribute("aria-pressed",String(n&&!i)),s.querySelector("span").textContent=i?"\u91CD\u8BD5\u914D\u4E50":n?"\u914D\u4E50\u5F00":"\u914D\u4E50\u5173"}async function l(){o=!t.error,window.startup.report("sound")}function c(){!n||document.hidden||(t.error&&t.load(),t.play().then(()=>{i=!1,a()}).catch(f=>{f.name!=="AbortError"&&(i=!0,a())}))}function u(f){let d=e.indexOf(f);d<0||(r=d,!(r===0&&t.currentTime<.5&&!t.paused)&&(t.currentTime=14*r,c()))}t.ontimeupdate=()=>{r===9?t.currentTime>=184&&(t.currentTime=126):t.currentTime>=14*r+13.6&&t.pause()},s.onclick=()=>{n=i||!n,i=!1,n?(r!==9&&t.currentTime>=14*r+13.6&&(t.currentTime=14*r),c()):t.pause(),a()};let h=!1;return document.addEventListener("visibilitychange",()=>{document.hidden?(h=!t.paused,t.pause()):h&&c()}),{ready:l(),cue:u,play(){},unlock:c,needsTap:()=>!0,available:()=>o,enabled:()=>n&&!i,phrase:!0}}function pd(s,e){let t=window.AudioContext||window.webkitAudioContext;if(!t)return Gx(s);let n=window.OfflineAudioContext||window.webkitOfflineAudioContext,i,r,o,a,l,c="",u=!0,h=!1,f=!1,d=s.querySelector("span");function g(){let M=u&&(i==null?void 0:i.state)==="running"&&!!r;s.setAttribute("aria-pressed",String(M)),d.textContent=h?"\u91CD\u8BD5\u914D\u4E50":u?M?"\u914D\u4E50\u5F00":"\u5F00\u542F\u914D\u4E50":"\u914D\u4E50\u5173"}function x(){return(!i||i.state==="closed")&&(i=new t,i.addEventListener("statechange",g),r=null),i}async function m(){try{l=n?new n(1,1,24e3):x();let M=await l.decodeAudioData(fd.slice().buffer);o=dd(l,M,[51,60,66,72,75,78],4.6),h=!1,e||x()}catch(M){h=!0,console.warn("Audio preparation failed",M)}g(),window.startup.report("sound")}let p=m();function S(){l&&(Hx(l).then(M=>{if(!o){o=M,h=!1,g();return}o.clear();for(let[R,N]of M)o.set(R,N)}).catch(M=>console.warn("Keeping opening piano",M)),window.startup.take("crowd.mp3").then(M=>l.decodeAudioData(M)).then(M=>{a=M,f=!!r}).catch(M=>console.warn("Crowd unavailable",M)))}function v(){!i||document.hidden||i.state==="running"||i.state==="closed"||i.resume().catch(g)}function y(){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}try{x(),v();let M=i.createBufferSource();M.buffer=i.createBuffer(1,1,i.sampleRate),M.connect(i.destination),M.start(),o&&!r&&(r=Qc(i,o,a),r.music(u,!0),c&&r.scene(c,i.currentTime)),h=!o}catch(M){h=!0,console.warn("Audio start failed",M)}g()}function w(M){c=M,f&&r&&(r.scene("reset",i.currentTime),r=Qc(i,o,a),r.music(u,!0),f=!1),r==null||r.scene(M,i.currentTime)}function E(M,R=0,N,B){v(),c==="free"&&(r==null||r.play(M,i.currentTime+R,N,B))}async function A(){h||!r||i.state!=="running"?(u=!0,y(),o||(s.disabled=!0,await m(),s.disabled=!1,y())):u=!u,r==null||r.music(u),g()}let P,b=-1/0;s.addEventListener("pointerdown",M=>{P=M.pointerType==="touch"&&M.isPrimary?M:null}),s.addEventListener("pointercancel",()=>{P=null}),s.addEventListener("pointerup",M=>{let R=P;P=null,!(!R||M.pointerId!==R.pointerId)&&(Math.hypot(M.clientX-R.clientX,M.clientY-R.clientY)>10||(b=M.timeStamp,A()))}),s.onclick=M=>{M.detail&&M.timeStamp-b<650&&M.pointerType!=="mouse"||A()};for(let M of["pointerup","touchend","keydown","click","WeixinJSBridgeReady"])document.addEventListener(M,R=>{s.contains(R.target)||v()},{capture:!0,passive:!0});return document.addEventListener("visibilitychange",()=>{document.hidden?i==null||i.suspend().catch(()=>{}):v()}),addEventListener("pageshow",v),{cue:w,play:E,ready:p,expand:S,unlock:y,needsTap:()=>e||(i==null?void 0:i.state)!=="running",available:()=>!!o,enabled:()=>u&&!h,phrase:!0}}var xn=Uint8Array,fr=Uint16Array,Wx=Int32Array,md=new xn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),gd=new xn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Xx=new xn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),vd=function(s,e){for(var t=new fr(31),n=0;n<31;++n)t[n]=e+=1<<s[n-1];for(var i=new Wx(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)i[r]=r-t[n]<<5|n;return{b:t,r:i}},xd=vd(md,2),_d=xd.b,qx=xd.r;_d[28]=258,qx[258]=28;var yd=vd(gd,0),Yx=yd.b,rb=yd.r,nh=new fr(32768);for(ot=0;ot<32768;++ot)bi=(ot&43690)>>1|(ot&21845)<<1,bi=(bi&52428)>>2|(bi&13107)<<2,bi=(bi&61680)>>4|(bi&3855)<<4,nh[ot]=((bi&65280)>>8|(bi&255)<<8)>>1;var bi,ot,uo=(function(s,e,t){for(var n=s.length,i=0,r=new fr(e);i<n;++i)s[i]&&++r[s[i]-1];var o=new fr(e);for(i=1;i<e;++i)o[i]=o[i-1]+r[i-1]<<1;var a;if(t){a=new fr(1<<e);var l=15-e;for(i=0;i<n;++i)if(s[i])for(var c=i<<4|s[i],u=e-s[i],h=o[s[i]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)a[nh[h]>>l]=c}else for(a=new fr(n),i=0;i<n;++i)s[i]&&(a[i]=nh[o[s[i]-1]++]>>15-s[i]);return a}),fo=new xn(288);for(ot=0;ot<144;++ot)fo[ot]=8;var ot;for(ot=144;ot<256;++ot)fo[ot]=9;var ot;for(ot=256;ot<280;++ot)fo[ot]=7;var ot;for(ot=280;ot<288;++ot)fo[ot]=8;var ot,Md=new xn(32);for(ot=0;ot<32;++ot)Md[ot]=5;var ot;var Zx=uo(fo,9,1);var $x=uo(Md,5,1),eh=function(s){for(var e=s[0],t=1;t<s.length;++t)s[t]>e&&(e=s[t]);return e},zn=function(s,e,t){var n=e/8|0;return(s[n]|s[n+1]<<8)>>(e&7)&t},th=function(s,e){var t=e/8|0;return(s[t]|s[t+1]<<8|s[t+2]<<16)>>(e&7)},jx=function(s){return(s+7)/8|0},Kx=function(s,e,t){return(e==null||e<0)&&(e=0),(t==null||t>s.length)&&(t=s.length),new xn(s.subarray(e,t))};var Jx=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],kn=function(s,e,t){var n=new Error(e||Jx[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,kn),!t)throw n;return n},Qx=function(s,e,t,n){var i=s.length,r=n?n.length:0;if(!i||e.f&&!e.l)return t||new xn(0);var o=!t,a=o||e.i!=2,l=e.i;o&&(t=new xn(i*3));var c=function(le){var Te=t.length;if(le>Te){var C=new xn(Math.max(Te*2,le));C.set(t),t=C}},u=e.f||0,h=e.p||0,f=e.b||0,d=e.l,g=e.d,x=e.m,m=e.n,p=i*8;do{if(!d){u=zn(s,h,1);var S=zn(s,h+1,3);if(h+=3,S)if(S==1)d=Zx,g=$x,x=9,m=5;else if(S==2){var E=zn(s,h,31)+257,A=zn(s,h+10,15)+4,P=E+zn(s,h+5,31)+1;h+=14;for(var b=new xn(P),M=new xn(19),R=0;R<A;++R)M[Xx[R]]=zn(s,h+R*3,7);h+=A*3;for(var N=eh(M),B=(1<<N)-1,G=uo(M,N,1),R=0;R<P;){var z=G[zn(s,h,B)];h+=z&15;var v=z>>4;if(v<16)b[R++]=v;else{var k=0,K=0;for(v==16?(K=3+zn(s,h,3),h+=2,k=b[R-1]):v==17?(K=3+zn(s,h,7),h+=3):v==18&&(K=11+zn(s,h,127),h+=7);K--;)b[R++]=k}}var H=b.subarray(0,E),J=b.subarray(E);x=eh(H),m=eh(J),d=uo(H,x,1),g=uo(J,m,1)}else kn(1);else{var v=jx(h)+4,y=s[v-4]|s[v-3]<<8,w=v+y;if(w>i){l&&kn(0);break}a&&c(f+y),t.set(s.subarray(v,w),f),e.b=f+=y,e.p=h=w*8,e.f=u;continue}if(h>p){l&&kn(0);break}}a&&c(f+131072);for(var se=(1<<x)-1,ae=(1<<m)-1,be=h;;be=h){var k=d[th(s,h)&se],Pe=k>>4;if(h+=k&15,h>p){l&&kn(0);break}if(k||kn(2),Pe<256)t[f++]=Pe;else if(Pe==256){be=h,d=null;break}else{var Ie=Pe-254;if(Pe>264){var R=Pe-257,Le=md[R];Ie=zn(s,h,(1<<Le)-1)+_d[R],h+=Le}var O=g[th(s,h)&ae],Y=O>>4;O||kn(3),h+=O&15;var J=Yx[Y];if(Y>3){var Le=gd[Y];J+=th(s,h)&(1<<Le)-1,h+=Le}if(h>p){l&&kn(0);break}a&&c(f+131072);var I=f+Ie;if(f<J){var j=r-J,te=Math.min(J,I);for(j+f<0&&kn(3);f<te;++f)t[f]=n[j+f]}for(;f<I;++f)t[f]=t[f-J]}}e.l=d,e.p=be,e.b=f,e.f=u,d&&(u=1,e.m=x,e.d=g,e.n=m)}while(!u);return f!=t.length&&o?Kx(t,0,f):t.subarray(0,f)};var e_=new xn(0);var t_=function(s){(s[0]!=31||s[1]!=139||s[2]!=8)&&kn(6,"invalid gzip data");var e=s[3],t=10;e&4&&(t+=(s[10]|s[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!s[t++]);return t+(e&2)},n_=function(s){var e=s.length;return(s[e-4]|s[e-3]<<8|s[e-2]<<16|s[e-1]<<24)>>>0};function bd(s,e){var t=t_(s);return t+8>s.length&&kn(6,"invalid gzip data"),Qx(s.subarray(t,-8),{i:2},e&&e.out||new xn(n_(s)),e&&e.dictionary)}var i_=typeof TextDecoder!="undefined"&&new TextDecoder,s_=0;try{i_.decode(e_,{stream:!0}),s_=1}catch{}function r_(s){let e=bd(new Uint8Array(s)),t=new DataView(e.buffer,e.byteOffset).getUint32(0,!0),[n,i]=JSON.parse(new TextDecoder().decode(e.subarray(4,4+t))),r=new TextEncoder().encode(JSON.stringify(n)),o=r.length+3&-4,a=28+o,l=n.buffers[0].byteLength,c=new ArrayBuffer(a+l);new Uint32Array(c,0,5).set([1179937895,2,c.byteLength,o,1313821514]);let u=new Uint8Array(c,20,o);u.fill(32),u.set(r),new Uint32Array(c,20+o,2).set([l,5130562]);let h=4+t;for(let[f,d]of n.accessors.entries()){let g=n.bufferViews[d.bufferView],x=i[f],m=x?x[0].length:1,p=d.count*m,S=x?new Float32Array(c,a+g.byteOffset,p):new Uint16Array(c,a+g.byteOffset,p);for(let v=0;v<m;v++){let y=0,w=x?x[0][v]:0,E=x?x[1][v]:1;for(let A=v;A<p;A+=m)y=y+e[h]+(e[h+p]<<8)&65535,S[A]=w+E*y,h++}h+=p}if(h!==e.length)throw Error("Incomplete stage");return c}async function Sd(s,e){let t=await window.startup.take("stage-v1.dat");await e;try{return await new s().parseAsync(r_(t),"./")}catch(n){console.warn("Using original stage",n);let i=await new s().loadAsync("stage-M4.1.glb");return window.startup.report("stage-v1.dat"),i}}var Td="data:image/webp;base64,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";var wd="data:image/webp;base64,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";var Vt=(s=0,e=0,t=0)=>new U(s,e,t),Ot=$e.smoothstep,{sin:lt,cos:ms,exp:Ed,PI:Si}=Math,ih=s=>new Wr(s.map(e=>Vt(...e)),!1,"centripetal"),po=s=>Vt(s.x-302.5,326-s.y,s.z),sh=Vt(278,234,0);async function rh(){let s=await new pi().loadAsync("bloom.webp");return s.colorSpace=xt,s.anisotropy=4,s}var l_=[[[[231,126,-18],[242,52,-21],[253,35,-15],[271,25,-9],[266,39,-18],[273,76,-38],[301,119,-51]],[[235,135,0],[246,175,-18],[255,201,-21],[273,225,0],[285,208,-32],[307,165,-42],[305,125,-48]],-32],[[[289,109,-52],[323,71,-55],[350,34,-55],[376,47,-39],[416,69,-29],[424,150,-12]],[[271,177,-40],[286,224,-24],[328,214,-47],[373,185,-47],[404,167,-32],[423,152,-14]],-30],[[[265,99,-26],[308,59,-17],[343,49,-33],[376,45,-41],[405,57,-34],[430,54,-22],[426,62,-18],[430,96,-13],[422,142,1]],[[278,219,-18],[306,230,-26],[329,226,-32],[355,224,-27],[398,191,-24],[419,159,-16],[425,134,-11]],-31,[3.69,1,467,.55]],[[[249,124,-5],[270,72,1],[287,58,-4],[323,54,-14],[364,62,-13],[398,83,-3],[416,95,7],[404,155,13]],[[268,213,3],[276,230,-7],[305,231,-13],[365,215,-19],[393,183,-9],[400,150,9]],9],[[[263,113,3],[278,66,3],[302,55,6],[326,56,9],[368,75,11],[384,109,16],[366,130,20]],[[269,150,8],[283,176,7],[325,166,3],[347,148,10],[369,132,19]],16],[[[231,137,-7],[235,55,5],[246,61,16],[269,75,23],[295,107,25],[311,163,30],[300,227,20]],[[240,176,-2],[250,202,8],[262,219,5],[280,234,5],[297,230,18]],19],[[[285,224,-8],[318,162,7],[366,124,24],[390,94,22],[407,96,23],[431,124,12],[438,153,5]],[[289,233,-4],[313,233,-3],[350,223,1],[385,203,11],[418,182,14],[438,153,5]],22,[4.93,1,372,.35]],[[[243,89,19],[276,100,26],[304,115,33],[345,131,37],[394,118,40],[411,107,17],[399,161,32]],[[268,212,18],[281,235,11],[316,233,23],[366,218,24],[399,161,32]],29],[[[240,207,2],[202,163,10],[182,146,15],[182,107,15],[184,84,24],[181,73,25],[200,80,32],[226,88,40],[249,111,41]],[[246,213,4],[262,221,9],[278,233,6],[281,209,18],[262,164,27],[249,111,42]],18,[2.77,-1,164,-.61]],[[[297,239,-2],[351,214,13],[404,171,21],[435,128,25],[452,144,30]],[[301,243,-3],[345,249,7],[396,220,11],[429,170,20],[452,144,25]],20],[[[286,231,9],[329,219,27],[362,218,30],[407,208,25],[454,194,21],[451,202,19],[451,219,17]],[[286,231,9],[306,243,10],[345,253,14],[400,264,32],[428,220,24],[451,219,16]],-19,[.91,1,390,.74]],[[[292,226,31],[334,143,43],[399,135,47],[421,109,37],[441,115,52],[464,133,46],[486,147,40]],[[305,234,25],[371,215,35],[405,181,39],[423,171,58],[446,172,62],[469,154,45],[486,147,40]],24,[2.36,1,491,.83]],[[[251,150,52],[308,136,50],[351,151,59],[395,167,62],[436,169,55]],[[277,231,22],[315,242,25],[362,224,36],[401,209,51],[436,169,55]],24],[[[238,86,43],[263,99,52],[296,110,57],[321,125,68],[350,142,69],[384,161,65]],[[258,182,41],[282,232,19],[311,231,44],[335,196,66],[384,161,65]],22,[4.34,-1,219,-.94]],[[[225,110,28],[235,80,38],[243,104,45],[265,153,67],[289,186,84],[321,196,79],[360,201,77],[374,211,71]],[[225,110,28],[237,165,35],[243,201,20],[275,234,19],[317,248,24],[343,248,27],[361,234,50],[374,211,71]],27,[1.89,-1,282,-.68]]],c_=[[[[279,233,-6],[240,205,5],[199,189,16],[165,213,30],[132,236,31],[118,252,33]],[[279,233,-6],[261,249,19],[227,266,26],[210,250,31],[154,237,40],[118,252,33]],18,0],[[[278,233,16],[288,255,20],[257,287,34],[232,329,45],[210,347,49]],[[278,233,16],[321,282,33],[299,307,48],[251,327,53],[210,347,49]],22,1],[[[279,235,-7],[315,259,-9],[345,291,-10],[347,323,-4]],[[279,235,-7],[312,274,-3],[338,296,-1],[347,323,-4]],5,2],[[[246,493,-14],[298,447,-27],[357,406,-37],[374,370,-24],[389,377,-27],[412,364,-13]],[[246,493,-14],[311,459,-15],[363,457,-12],[384,436,-10],[393,394,-9],[412,364,-13]],17,3],[[[247,496,2],[291,455,13],[329,427,10],[375,448,12],[399,481,17],[407,497,15]],[[247,496,2],[274,473,17],[316,472,36],[372,475,31],[407,497,15]],19,4],[[[245,498,0],[282,464,14],[330,461,28],[378,475,22],[406,497,17]],[[245,498,0],[274,476,12],[318,472,26],[372,477,23],[406,497,17]],4,5]];function dl(s,e,t,n,i,r){let o=ih(s),a=ih(e),l=46,c=16,u=new _t(1,1,l,c),{position:h,uv:f}=u.attributes,d=[];for(let g=0;g<=l;g++){let x=g/l,m=o.getPointAt(x),p=a.getPointAt(x);for(let S=0;S<=c;S++){let v=S/c,y=g+S*(l+1),w=m.clone().lerp(p,v),E=lt(Si*x)**.64;w.z+=E*(t*lt(v*Si)+5*(1-v)**2*lt(x*12+r)),i>0&&(w.z+=E*8*Ed(-((v-.55)**2)*95)),h.setXYZ(y,w.x-n.x,n.y-w.y,w.z-n.z),f.setXY(y,w.x/605.5,1-w.y/649.5),d[y*2]=x,d[y*2+1]=v}}return u.setAttribute("skin",new Et(d,2)),u.computeVertexNormals(),u}function h_(s){let e=65*Math.pow(.83,s),t=s*2.39996,n=[],i=[];for(let r=0;r<=20;r++){let o=r/20,a=t+(o-.5)*4.15,l=.84+.135*lt(o*Si)+.1*o,c=ms(a)*e*l,u=lt(a)*e*l,h=28-2*s+.54*u+lt(o*Si)*6;n.push([344+c*.94-u*.18,106+u*.49+c*.28,h]),i.push([333+c*.65-u*.18,125+u*.33+c*.19,h-25])}return dl(n,i,6,sh,0,s)}var u_=ih([[279,631,-32],[255,570,-20],[241,486,0],[244,452,-7],[268,396,-17],[294,343,-21],[304,301,-19],[301,269,-8],[278,234,0]]),mo=Array.from({length:85},(s,e)=>u_.getPointAt(e/84));function f_(s){let e=Ot(s,.38,7.26),t=[mo[0].clone()];for(let n=1;n<mo.length;n++){let i=mo[n].clone().sub(mo[n-1]),r=Ot(n/84,.57,.97),o=.33*e*r,a=i.x,l=i.y;i.x=a*ms(o)-l*lt(o),i.y=a*lt(o)+l*ms(o),t.push(i.add(t[n-1]))}return{out:t,tip:po(t.at(-1)),h:e}}function d_(){let s=new _t(1,1,16,84),{position:e,uv:t}=s.attributes,n=[],i=o=>8.83+1.55*lt(o*.18)+1.9*Ot(o,78,84);function r(o,a){for(let[l,c]of o.entries()){let u=o[Math.min(84,l+1)].clone().sub(o[Math.max(0,l-1)]).normalize(),h=Vt(-u.y,u.x,0).normalize(),f=h.clone().cross(u);for(let d=0;d<=16;d++){let g=l*17+d,x=d/8*Si,m=c.clone().addScaledVector(h,ms(x)*i(l)).addScaledVector(f,lt(x)*i(l));e.setXYZ(g,m.x-302.5,326-m.y,m.z),a&&(t.setXY(g,m.x/605.5,1-m.y/649.5),n.push(d/16,l/84))}}e.needsUpdate=!0,s.computeVertexNormals()}return r(mo,!0),s.setAttribute("skin",new Et(n,2)),{geo:s,place:r}}function Ad(s,e){let t=new or({antialias:!0,powerPreference:"default"});e.replaceChildren(t.domElement);let n=new hi,i=new Un(-450,450,450,-450,.01,4e3);i.position.z=1200;let r={value:0},o={value:0},a={value:0},l={value:0},c=new kt,u=new kt;n.add(c),c.add(u);function h(z,k,K,H){let J=new it({side:at,uniforms:{art:{value:s},lit:o,dry:a,clock:r,glint:l,seed:{value:H},kind:{value:K},shed:{value:0},curl:{value:0},rest:{value:0}},vertexShader:`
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
        }`}),se=new Ke(k,J);return se.frustumCulled=!1,z.add(se),se}let f=d_();h(c,f.geo,2,11);let d=c_.map(([z,k,K,H])=>{let J=Vt(...z[0]),se=h(c,dl(z,k,K,J,1,H),1,H);return se.position.copy(po(J)),{leaf:se,anchor:J}}),g=new Ke(new es(1,24,16),new Lt({color:4860184}));g.scale.set(18,17,18),g.position.set(4,4,-3),u.add(g);let x=[[Vt(265,388),Vt(251,391),Vt(255,405)],[Vt(243,551),Vt(234,553),Vt(247,566)]];for(let[z,k,K]of x){let H=Vt(z.x+3,z.y,0);h(c,dl([[z.x+4,z.y,-1],[z.x-3,z.y+3,1],k.toArray()],[K.toArray(),[K.x-2,K.y-6,1],k.toArray()],2,H,1,1),1,50).position.copy(po(H))}let m=l_.map(([z,k,K,H],J)=>{let se=dl(z,k,K,sh,0,J);se.computeBoundingBox();let ae=se.boundingBox.getCenter(Vt());se.translate(-ae.x,-ae.y,-ae.z);let be=h(u,se,0,J+1);return be.position.copy(ae),{mesh:be,drift:H,origin:ae,id:J}});for(let z=0;z<14;z++)h(u,h_(z),0,20+z);let p=0,S=0,v=null,y=0,w=-1,E=1.355,A=()=>{p=innerWidth,S=innerHeight,t.setPixelRatio(Math.min(matchMedia("(pointer:coarse)").matches?1.75:2.25,Math.max(1.2,devicePixelRatio),Math.sqrt(32e5/(p*S)))),t.setSize(p,S,!1);let z=p/S,k=Math.max(761,571/z);i.left=-k*z/2,i.right=-i.left,i.top=k/2,i.bottom=-i.top,i.updateProjectionMatrix()};function P(z,k){let{out:K,tip:H,h:J}=f_(z),se=new yt().setFromEuler(new $t(.13*lt(.54*k)*(1-J)+.34*J,-.078*ms(.72*k)*(1-J)-.22*J,.019*lt(.76*k)*(1-J)-.12*J+.023*Ot(z,4.2,7.65),"ZXY"));return{out:K,tip:H,h:J,q:se}}function b(z){return 1-.395*z}function M(z,k){return new yt().setFromEuler(new $t(-.23*z,.16*k*z,-k*.18*z))}let R={2:[166,-98,.81],6:[98,-245,1.31],8:[-146,-107,-.75],10:[63,42,.24],11:[219,91,1.38],13:[-89,139,.59],14:[-19,-215,-.48]};function N({mesh:z,id:k}){let[K,H,J]=R[k],se=z.geometry.attributes.position,ae=z.geometry.attributes.skin,be=[],Pe=Vt(),Ie=.73+.38*lt(k*5)+.53;for(let j=0;j<se.count;j++){let te=Vt().fromBufferAttribute(se,j),le=ae.getX(j),C=(1-ae.getY(j))**2*Ot(Math.hypot(te.x,te.y),7,72)*Ie,De=lt(le*17+k+1)+.54*lt(le*38+k+1);te.addScaledVector(Vt(6*ms(k+1),-12-2.9*De,22+4*De),C),be.push(te),Pe.add(te)}Pe.divideScalar(se.count);let Le=new qe;Le.elements.fill(0);for(let j of be){let te=j.clone().sub(Pe).toArray();for(let le=0;le<9;le++)Le.elements[le]+=te[le%3]*te[Math.floor(le/3)]}Le.invert();let O=Vt(0,0,1);for(let j=0;j<7;j++)O.applyMatrix3(Le).normalize();let Y=new yt().setFromUnitVectors(O,Vt(0,1,0));Y.premultiply(new yt().setFromEuler(new $t(.094,J,.036*lt(k*4),"XYZ")));let I=Math.min(...be.map(j=>j.applyQuaternion(Y).y));return{q:Y,x:K,z:H,bottom:I}}function B(z,k,K,H,J,se){var D;let{mesh:ae,origin:be,id:Pe}=z,Ie=P(K,y+K),Le=Ie.q.multiply(M(1,H)),O=be.clone().multiplyScalar(b(Ie.h)).applyQuaternion(Le).add(Ie.tip);ae.parent!==c&&c.add(ae);let Y=b(Ie.h),I=k-K,j=(D=z.landing)!=null?D:z.landing=N(z),te=Y*(.79+61e-5*j.z),le=-302-.128*j.z-j.bottom*te,Te=2.64+.26*lt(Pe*9),C=Math.min(1,I/Te),De=Ot(C,.68,1),xe=$e.lerp((C-.127*(1-Ed(-C/.127)))/.87305,1-2.86*(1-C)**2,De);ae.scale.setScalar($e.lerp(Y,te,Ot(C,.31,1)));let ye=lt(Si*C)*(1-De),ge=lt(C*2*Si+se),Be=H*ye*(43+30*ge)+23*ye*lt(11*C+Pe);ae.position.set($e.lerp(O.x,j.x,Ot(C,0,1))+Be+(J-302.5-j.x)*ye*.38,$e.lerp(O.y,le,xe)+ye*(10*ge+7*lt(14*C)),$e.lerp(O.z,j.z,Ot(C,.25,1))+ye*124);let Me=_=>new yt().setFromEuler(new $t(_*(Pe===10?-1:1)*3.4+.52*lt(Si*_)*lt(8*_),H*1.25*lt(5*_)*lt(Si*_),se*_*2.6+.31*lt(_*7))),ze=Me(1).multiply(Le).invert().multiply(j.q),rt=Math.max(0,(C-.66)/.34),nt=C+.34*rt*rt*(1-rt);ae.quaternion.copy(Me(Math.min(1,nt))).multiply(Le).multiply(new yt().slerp(ze,Ot(C,.55,1))),ae.material.uniforms.shed.value=Ot(C,0,.51),ae.material.uniforms.rest.value=Ot(C,.77,1)}function G(z,k){(innerWidth!==p||innerHeight!==S)&&A(),v===null&&(v=k);let K=k-v,H=Math.max(0,z-10);H===0&&(y=K);let J=Ot(z,0,7.95),{out:se,tip:ae,h:be,q:Pe}=P(H,H>0?y+H:K);r.value=K,o.value=.012+.98*J,a.value=Ot(H,.12,7.75),H||(E=z<10?.175+1.18*Ot(z,0,10):1.355-.49*(1-ms(Math.max(0,K-6.5)*.64))),l.value=$e.lerp(E,1.58,Ot(H,0,1.7)),g.material.color.setRGB(.055-.043*be,.019-.016*be,.009-.006*be);let Ie=1-Ot(p/S,.61,1.09);c.position.x=-28-35*Ie+(.5+Ie)*27*be,c.position.y=-10,c.rotation.z=.016*lt(K*.79)*(1-be),u.position.copy(ae),u.quaternion.copy(Pe),u.scale.setScalar(b(be)),H!==w&&(f.place(se,!1),w=H);let Le=po(sh);for(let[O,{leaf:Y,anchor:I}]of d.entries()){let j=O<3,te=po(I);j&&te.sub(Le).applyQuaternion(Pe).add(ae),Y.position.copy(te),Y.rotation.set(.07*lt(K*.6+O)*(1-be),.08*lt(K*.64+O)*(1-be),j?[.56,-.11,-.58][O]*be:-.84*Ot(H,.84+O*.38,7.2)),Y.material.uniforms.curl.value=.55*be}for(let O of m){let{mesh:Y,origin:I,drift:j,id:te}=O,le=Y.material.uniforms;if(le.curl.value=(.73+.38*lt(te*5))*be,!j)continue;let[Te,C]=j,De=Ot(H,Te-1.16,Te);le.curl.value+=De*.53,H<=Te?(Y.parent!==u&&u.add(Y),le.shed.value=le.rest.value=0,Y.quaternion.copy(M(De,C)),Y.position.copy(I).applyQuaternion(Y.quaternion),Y.scale.setScalar(1)):B(O,H,...j)}t.render(n,i)}return{show:G,dispose(){n.traverse(z=>{z.isMesh&&(z.geometry.dispose(),z.material.dispose())}),s.dispose(),t.dispose(),t.forceContextLoss(),e.replaceChildren()}}}async function Rd(){let s=new pi;return Promise.all(["window","arches","wings"].map(async e=>{let t=await s.loadAsync(e+".webp");return t.colorSpace=xt,t.flipY=!1,t}))}function Cd(s,e,t,n,i,r,o){return s.updateMatrixWorld(),s.traverse(a=>{var u;let l=(u=a.material)==null?void 0:u.name;if(!(l!=null&&l.startsWith("LED_")))return;let c=Number(l.slice(-1));a.material.emissiveMap=e[c],a.userData.screen={n:c}}),()=>{s.traverse(a=>{if(!a.userData.screen)return;let l=a.userData.screen.n,c=a.material;c.needsUpdate=!0,Object.assign(c.uniforms,{age:t,loss:n,shineAt:i,entry:r,wind:o,panel:{value:l}}),c.vertexShader=`varying float worldX;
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
        `)})}}function Pd(s){let e=new kt;e.name="SnowInterlude",e.visible=!1,e.renderOrder=20,s.scene.add(e);let t={seconds:{value:0},aspect:{value:1}},n=(c,u,h,f,d=ci)=>{let g=new it({uniforms:t,transparent:!0,depthTest:!1,depthWrite:!1,side:at,forceSinglePass:!0,blending:d,toneMapped:!1,vertexShader:u,fragmentShader:h}),x=new Ke(c,g);x.layers.set(2),x.frustumCulled=!1,x.renderOrder=f,e.add(x)};s.camera.layers.enable(2),n(new _t(2,2),`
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
    }`,21);let i=3554,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,o=new jn().copy(new _t(1,1,6,3)),a=[],l=[];for(let c=0;c<1670;c++)a.push(r(),r(),r(),r()),l.push(r(),r(),r(),r());return a.splice(0,12,.7,.85,.76,0,.81,.81,.44,.014,.86,.94,.27,.033),o.setAttribute("start",new Dt(new Float32Array(a),4)),o.setAttribute("beat",new Dt(new Float32Array(l),4)),o.instanceCount=a.length/4,n(o,`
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
    }`,22),c=>{e.visible=c>0&&c<11,t.seconds.value=c,t.aspect.value=innerWidth/innerHeight,o.instanceCount=Math.round(a.length*.25*$e.clamp(.58+t.aspect.value*.32,.68,1))}}function Dd({createStage:s,GLTFLoader:e,time:t,sea:n}){if(location.hash==="#letter"){let L=document.querySelector("dialog");document.getElementById("progress").hidden=!0,jc(L,()=>{},()=>location.replace(location.pathname+location.search)),document.getElementById("letter").click();return}let i=L=>document.getElementById(L),r=matchMedia("(prefers-reduced-motion: reduce)").matches,o=document.body,a=i("next"),l=i("words"),c=i("turn"),u=i("veil"),h=i("shade"),f=document.querySelector("dialog"),d=i("motion"),g=document.querySelector("nav"),x=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,m=pd(i("audio"),x),p={value:new Je(0,0,1,0)},{report:S}=window.startup,v,y,w={rose:["\u201C\u4E71\u4E16\u603B\u662F\u6700\u4E0D\u7F3A\u8033\u8BED","\u54EA\u79CD\u7F8E\u4E3D\u4F1A\u5524\u6765\u5992\u5FCC\u201D"],wilt:["\u201C\u4F60\u5E76\u6CA1\u6709\u7F6A","\u6709\u7F6A\u662F\u8FD9\u4E16\u754C\u201D"],answer:["\u201C\u54EA\u6735\u73AB\u7470\u6CA1\u6709\u8346\u68D8\uFF0C","\u6700\u597D\u7684\u62A5\u590D\u662F\u7F8E\u4E3D\u201D"],dawn:["\u5C81\u6708\u5728\u9ED8\u6570\u4E09\u3001\u56DB\u3001\u4E94\u3001\u516D","\u7B2C\u516D\u5929\u4EE5\u540E"],snow:["\u6F2B\u5929\u98CE\u96EA\u6211\u966A\u4F60\u98A4\u6296","\u6211\u4EEC\u522B\u56DE\u5934"],stage:["\u201C\u6700\u7F8E\u7684\u76DB\u5F00\u662F\u53CD\u51FB\u201D"],reverse:["\u201C\u7231\u8FC7\u5C31\u4E0D\u673D\u201D"]},E,A,P,b,M="piano",R=0,N={value:0},B={value:0},G={value:0},z={value:0},k=!1,K=!1,H=0,J=0,se=0,ae=!r,be,Pe=()=>o.dataset.page,Ie=(L,ne=0)=>{let he=L==="lift"?w.dawn:w[L];i("audio").hidden=["loading","black","error"].includes(L),["loading","black","reverse","error"].includes(L)||m.cue(L);let Ve=L==="snow"&&m.enabled()&&m.phrase;if(o.toggleAttribute("data-phrase",Ve),Ve&&(ne=5370),o.dataset.page=L,l.hidden=!he,l.style.opacity="",h.style.opacity="",he&&L!=="lift")for(let[Ge,At]of["poem","line"].entries()){let dt=i(At),Xt=he[Ge]||"";if(L==="rose"){let gt=document.createElement("span");gt.className="verse-quote",gt.textContent=Ge?"\u201D":"\u201C",Ge?dt.replaceChildren(Xt.slice(0,-1),gt):dt.replaceChildren(gt,Xt.slice(1))}else if(L==="answer"){let gt=gr=>{let vs=document.createElement("span");return vs.className="lyric-mark",vs.textContent=gr,vs};Ge?dt.replaceChildren(Xt.slice(0,-1),gt(Xt.slice(-1))):dt.replaceChildren(gt(Xt[0]),Xt.slice(1,-1),gt(Xt.slice(-1)))}else dt.textContent=Xt;for(let gt of dt.getAnimations())gt.cancel();dt.style.animationName="none",dt.offsetWidth,dt.style.animationName=""}o.removeAttribute("data-can-lift"),a.hidden=!["rose","wilt","answer","dawn","snow"].includes(L),i("read").hidden=!["rose","dawn"].includes(L),i("read").textContent=L==="dawn"?"\u5411\u4E0A\u8F7B\u6ED1\uFF0C\u6216\u8F7B\u89E6\u62AC\u5934":"\u8F7B\u89E6\u753B\u9762\uFF0C\u7EE7\u7EED\u9605\u8BFB",a.setAttribute("aria-label",L==="dawn"?"\u62AC\u5934\u770B\u73AB\u7470":"\u9605\u8BFB\u4E0B\u4E00\u9875"),c.hidden=L!=="stage",R=performance.now()+(r?0:ne),a.hidden||a.focus({preventScroll:!0,focusVisible:!1}),!c.hidden&&!c.disabled&&c.focus({preventScroll:!0,focusVisible:!1})},Le=L=>L*L*(3-2*L),O=(L,ne,he)=>Le(Math.min(1,Math.max(0,(L-ne)/(he-ne)))),Y=L=>new Promise(ne=>setTimeout(ne,r?0:L));function I(L,ne,he=!1){return r&&!he?(ne(1),Promise.resolve()):new Promise(Ve=>{let Ge,At=0;function dt(Xt){if(document.hidden){Ge=0,requestAnimationFrame(dt);return}Ge&&(At+=Xt-Ge),Ge=Xt;let gt=Math.min(1,At/L);ne(gt),gt<1?requestAnimationFrame(dt):Ve()}requestAnimationFrame(dt)})}let j=(L,ne)=>{u.style.background=L,u.style.opacity=ne},te=ei.piano;function le(){let{camera:L}=E;L.aspect=innerWidth/innerHeight,L.fov=td(te,L.aspect),L.updateProjectionMatrix()}function Te(){let{r:L}=E;M==="roses"&&Pe()!=="free"&&C(ur(1,innerWidth/innerHeight));let ne=innerWidth*innerHeight,he=Pe()==="dawn"||M==="piano",Ve=k?he?149e4:85e4:x?he?188e4:126e4:he?42e5:305e4,Ge=Math.min(k?he?1.85:1.35:x?he?2.1:1.85:2.45,Math.max(he?1.46:1,devicePixelRatio),Math.sqrt(Ve/ne));Math.abs(L.getPixelRatio()-Ge)>.01&&L.setPixelRatio(Ge),L.setSize(innerWidth,innerHeight,!1),le(),v==null||v.resize(),xe()}function C(L){te=L;let{camera:ne,controls:he}=E;ne.position.fromArray(L.eye),he.target.fromArray(L.look),ne.lookAt(he.target),le(),xe()}function De(L){if(!Object.prototype.hasOwnProperty.call(ei,L))return;M=L;let{camera:ne,controls:he}=E;ne.userData.here=["back","stand","rose"].includes(L),ne.userData.aperture={piano:.05,roses:.05,rose:.16,stand:1.36,back:.68,keys:2.14,audience:.26,rest:1.78}[L],C(L==="roses"?ur(1,innerWidth/innerHeight):ei[L]),he.update(),v==null||v.reset(L);for(let Ve of g.children)Ve.setAttribute("aria-pressed",String(Ve.dataset.camera===L))}function xe(){clearTimeout(H),!J&&A&&!document.hidden&&(J=requestAnimationFrame(ye))}function ye(L){if(J=0,!A||document.hidden||f.open||!["dawn","lift","light","stage","passage","reverse","free"].includes(Pe())){se=0;return}if(ae&&se){let he=Math.min(.24,(L-se)*.001);B.value+=he,["dawn","lift","light"].includes(Pe())||(t.value+=he)}se=ae?L:0;let ne=v==null?void 0:v.tick(L,ae);E.paint(A),ne?xe():ae&&!K&&Pe()!=="light"&&(k?H=setTimeout(xe,62):xe())}function ge(L){i("distance").style.opacity=L?1:0,A.traverse(ne=>{(ne.name.startsWith("S10_")||ne.name==="SpotlightHalos")&&(ne.visible=!L),ne.name==="AudienceLights"&&(ne.visible=!L),/^S05_/.test(ne.name)&&!ne.userData.screen&&(ne.visible=!L||!/(Footlights|Ruby)/.test(ne.name)),ne.isReflector&&(ne.forceUpdate=!0)}),L?E.camera.layers.disable(1):E.camera.layers.enable(1)}function Be(L){P=L,console.error(L);let ne=i("opening"),he=i("begin");ne.classList.remove("gone"),ne.classList.add("ready"),i("progress").hidden=!0,he.hidden=!1,he.textContent=/WebGL/i.test(String(L))?"\u4E09\u7EF4\u753B\u9762\u4E2D\u65AD\uFF0C\u8F7B\u89E6\u91CD\u8BD5":"\u52A0\u8F7D\u5931\u8D25\uFF0C\u8F7B\u89E6\u91CD\u8BD5",ne.onclick=()=>location.reload()}let Me=()=>new Promise(L=>setTimeout(L,0)),ze,rt=new Promise(L=>{ze=L});async function nt(){try{let[L,ne]=await Promise.all([Sd(e,rt),Rd()]);E=s(),E.r.toneMappingExposure=1.15;let{r:he,controls:Ve,scene:Ge}=E,At=he.getContext(),dt=At.getExtension("WEBGL_debug_renderer_info");k=dt&&/swiftshader|llvmpipe|software|basic render/i.test(At.getParameter(dt.UNMASKED_RENDERER_WEBGL)),k&&(he.shadowMap.enabled=!1),Ve.enabled=!1,he.domElement.addEventListener("webglcontextlost",gt=>{gt.preventDefault(),Be(new Error("WebGL context lost"))}),Te(),await Me();let Xt=Cd(L.scene,ne,B,N,p,G,z);A=E.prepare(L.scene,!0,!0,!0,!0),Xt(),Kf(A),await Me(),y=Pd(E),v=sd(E,A,i("touch"),()=>Pe()==="free"&&!f.open,xe,_e,gt=>m.play(gt),p,r,()=>{m.play(76,0,.32,2.6),m.play(81,.33,.27,2.7)},()=>m.play(79,0,.32,2.7)),Ge.add(A),n.value=0,ge(!0),De("piano"),he.shadowMap.needsUpdate=!0,E.paint(A),Ve.addEventListener("change",xe),addEventListener("resize",Te),document.addEventListener("visibilitychange",()=>{se=0,xe()}),o.dataset.model="M4.1"}catch(L){P=L}}function D(){let L=i("opening").querySelector("img");if(!L.src.startsWith("data:")||!L.complete||!L.naturalWidth)return rh();let ne=new Rt(L);return ne.colorSpace=xt,ne.anisotropy=4,ne.needsUpdate=!0,rh().then(he=>{ne.dispose(),ne.image=he.image,ne.needsUpdate=!0,F&&r&&F.show(W,0)}).catch(()=>{}),Promise.resolve(ne)}let _=D().then(L=>(S("rose"),L)),F,W=0,$=0,Z=0;function re(L){F&&(!document.hidden&&L*.001-$>(W===10?.04:.016)&&($=L*.001,F.show(W,r?0:$)),!r&&W<18&&(Z=requestAnimationFrame(re)))}async function ie(){var ne;i("rose").hidden=!1;let L=await _;if(F=Ad(L,i("rose")),$=0,W=r?10:0,F.show(W,0),Pe()==="loading"){let he=i("opening"),Ve=i("begin");if(i("progress").textContent="\u6B63\u5728\u52A0\u8F7D 100%",b=nt(),(ne=m.expand)==null||ne.call(m),m.needsTap()){i("progress").hidden=!0,Ve.textContent=m.available()?"\u8F7B\u89E6\u5F00\u542F\u914D\u4E50\uFF0C\u8FDB\u5165\u821E\u53F0":"\u8F7B\u89E6\u8FDB\u5165\u821E\u53F0",Ve.hidden=!1,he.classList.add("ready");let Ge=setTimeout(ze,1800);await new Promise(At=>{he.onclick=()=>{he.onclick=null,m.unlock(),At()}}),clearTimeout(Ge)}else m.unlock();he.classList.remove("ready"),he.classList.add("gone")}Ie("rose",8450),re(performance.now()),await I(6500,he=>{W=he*10}),F.show(10,$),ze()}async function de(){Ie("wilt",9290),await I(8e3,L=>W=10+8*L),F.show(18,$)}async function ve(){Ie("black"),await I(930,L=>j("#000",Le(L))),cancelAnimationFrame(Z),F.dispose(),F=null,i("rose").hidden=!0,await Y(750),Ie("answer",1950)}async function oe(){await I(600,Ve=>l.style.opacity=1-Ve),Ie("black");let L=i("piano-still"),ne=!o.dataset.model;ne&&(L.classList.remove("fade"),L.style.backgroundImage="url("+(innerWidth<innerHeight?Td:wd)+")",L.hidden=!1),K=!0,Ie("dawn",6200);let he=b.then(()=>{P||(ge(!0),G.value=0,De("piano"),Te(),E.r.domElement.style.visibility="visible",xe(),ne&&requestAnimationFrame(()=>requestAnimationFrame(()=>L.classList.add("fade"))))});if(await Y(820),await I(5400,Ve=>{j("#000",1-Le(Ve)),i("distance").style.opacity=1-O(Ve,.45,1)*.67,r&&(l.style.opacity=1)}),await he,P){Be(P);return}ne&&setTimeout(()=>{L.hidden=!0},500),o.dataset.canLift="yes",K=!1,xe()}async function pe(){Ie("lift"),K=k,await I(4560,ne=>{G.value=O(ne,.08,1),C(ur(ne,innerWidth/innerHeight))}),De("roses"),K=!1,await new Promise(ne=>setTimeout(ne,r?3800:3560)),await I(920,ne=>l.style.opacity=1-ne),Ie("light");let L=i("light");L.style.background="radial-gradient(ellipse 90% 110% at 76% 14%,#fffefc 4%,#f9f6ffee 48%,#edeefb33 96%)",r&&m.enabled()&&(N.value=.64,z.value=.85,y(6.48),xe(),await I(11e3,()=>{},!0)),await I(11600,ne=>{let he=11.6*ne;N.value=O(he,.18,4.28)*(1-O(he,5.5,9.16)),z.value=O(he,3.52,6.46)*(1-O(he,8.04,11)),y(he);let Ve=O(he,9.05,11.35),Ge=76-5*Ve,At=14+48*Ve;L.style.background=`radial-gradient(ellipse 90% 110% at ${Ge}% ${At}%,#fffefc 4%,#f9f6ffee 48%,#edeefb33 96%)`,L.style.opacity=Ve,j("#fffefa",O(he,10.03,11.55)),xe()}),L.style.opacity=0,y(0),Ie("snow",1850),G.value=2,ge(!1),De("audience"),Te(),E.paint(A)}async function Ee(){K=!1,c.disabled=!r,Ie("stage"),xe(),await I(2460,L=>j("#fffefa",1-Le(L))),await Y(4550),c.disabled=!1,c.focus({preventScroll:!0,focusVisible:!1})}async function Re(){K=!1,Ie("passage"),await I(Zc*1e3,L=>{E.camera.userData.aperture=.26+1.52*O(L,0,.4)-1.1*O(L,.6,.99),C(ed(L))}),De("back"),m.cue("reverse"),se=0,await I(1710,L=>{n.value=.228*L*L*(1.52-.52*L),xe()}),Ie("reverse"),r&&await new Promise(L=>setTimeout(L,2820)),await I(5390,L=>{n.value=.228+.772*(L+.39*L*(1-L)),l.style.opacity=1-O(L,.46,.95),xe()}),xe(),await Y(1620),V()}function _e(L=0){i("gesture").hidden||(i("gesture").hidden=!0,be=setTimeout(Ye,L))}function Ye(){clearTimeout(be),i("gesture").hidden=!0,i("letter").hidden=!1}function V(){K=!1,Ie("free"),v.reset(M),i("explore").hidden=!1,i("gesture").hidden=!1,i("letter").hidden=!0,clearTimeout(be),ue(),xe()}function ue(){d.textContent=ae?"\u6682\u505C\u52A8\u6001":"\u64AD\u653E\u52A8\u6001"}d.onclick=()=>{ae=!ae,ue(),se=0,xe()},g.onclick=L=>{let ne=L.target.closest("button[data-camera]");Pe()!=="free"||f.open||!ne||(L.stopPropagation(),De(ne.dataset.camera))},i("again").onclick=()=>{var L,ne;clearTimeout(be),(ne=(L=i("credits")).hidePopover)==null||ne.call(L),v.replay(),E.controls.enabled=!1,se=0,N.value=0,B.value=0,G.value=0,z.value=0,p.value.set(0,0,1,0),y(0),m.cue("reset"),i("explore").hidden=!0,E.r.domElement.style.visibility="hidden",i("rose").hidden=!1,n.value=0,t.value=0,me=!0,ie().catch(he=>{Ie("error"),Be(he)}).finally(()=>me=!1)};let me=!1;async function Ae(){if(!(me||performance.now()<R)){me=!0;try{switch(Pe()){case"rose":await de();break;case"wilt":await ve();break;case"answer":await oe();break;case"dawn":await pe();break;case"snow":await Ee();break;case"stage":await Re();break}}finally{me=!1}}}a.onclick=c.onclick=Ae,jc(f,()=>{v.release(),E.controls.enabled=!1},()=>{E.controls.enabled=!v.pinned(),se=0,xe()});let ce=null;a.addEventListener("pointerdown",L=>{Pe()==="dawn"&&(ce=L.clientY)}),a.addEventListener("pointerup",L=>{Pe()==="dawn"&&ce!==null&&ce-L.clientY>24&&Ae(),ce=null}),addEventListener("wheel",L=>{Pe()==="dawn"&&Math.abs(L.deltaY)>6&&Ae()},{passive:!0}),addEventListener("resize",()=>{F&&r&&F.show(W,0)}),Ie("loading"),me=!0,Promise.all([_,m.ready]).then(()=>{if(!P)return ie()}).catch(Be).finally(()=>me=!1)}var Id={type:"change"},ah={type:"start"},Ud={type:"end"},pl=new Wn,Ld=new rn,p_=Math.cos(70*$e.DEG2RAD),Bt=new U,cn=2*Math.PI,ft={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},oh=1e-6,ml=class extends Kr{constructor(e,t=null){super(e,t),this.state=ft.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Fi.ROTATE,MIDDLE:Fi.DOLLY,RIGHT:Fi.PAN},this.touches={ONE:Oi.ROTATE,TWO:Oi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new yt,this._lastTargetPosition=new U,this._quat=new yt().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ks,this._sphericalDelta=new Ks,this._scale=1,this._panOffset=new U,this._rotateStart=new Oe,this._rotateEnd=new Oe,this._rotateDelta=new Oe,this._panStart=new Oe,this._panEnd=new Oe,this._panDelta=new Oe,this._dollyStart=new Oe,this._dollyEnd=new Oe,this._dollyDelta=new Oe,this._dollyDirection=new U,this._mouse=new Oe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=g_.bind(this),this._onPointerDown=m_.bind(this),this._onPointerUp=v_.bind(this),this._onContextMenu=T_.bind(this),this._onMouseWheel=y_.bind(this),this._onKeyDown=M_.bind(this),this._onTouchStart=b_.bind(this),this._onTouchMove=S_.bind(this),this._onMouseDown=x_.bind(this),this._onMouseMove=__.bind(this),this._interceptControlDown=w_.bind(this),this._interceptControlUp=E_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Id),this.update(),this.state=ft.NONE}update(e=null){let t=this.object.position;Bt.copy(t).sub(this.target),Bt.applyQuaternion(this._quat),this._spherical.setFromVector3(Bt),this.autoRotate&&this.state===ft.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=cn:n>Math.PI&&(n-=cn),i<-Math.PI?i+=cn:i>Math.PI&&(i-=cn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Bt.setFromSpherical(this._spherical),Bt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Bt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Bt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new U(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Bt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(pl.origin.copy(this.object.position),pl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(pl.direction))<p_?this.object.lookAt(this.target):(Ld.setFromNormalAndCoplanarPoint(this.object.up,this.target),pl.intersectPlane(Ld,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>oh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>oh||this._lastTargetPosition.distanceToSquared(this.target)>oh?(this.dispatchEvent(Id),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?cn/60*this.autoRotateSpeed*e:cn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Bt.setFromMatrixColumn(t,0),Bt.multiplyScalar(-e),this._panOffset.add(Bt)}_panUp(e,t){this.screenSpacePanning===!0?Bt.setFromMatrixColumn(t,1):(Bt.setFromMatrixColumn(t,0),Bt.crossVectors(this.object.up,Bt)),Bt.multiplyScalar(e),this._panOffset.add(Bt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Bt.copy(i).sub(this.target);let r=Bt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(cn*this._rotateDelta.x/t.clientHeight),this._rotateUp(cn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(cn*this._rotateDelta.x/t.clientHeight),this._rotateUp(cn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Oe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function m_(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function g_(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function v_(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ud),this.state=ft.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function x_(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Fi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=ft.DOLLY;break;case Fi.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ft.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ft.ROTATE}break;case Fi.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ft.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ft.PAN}break;default:this.state=ft.NONE}this.state!==ft.NONE&&this.dispatchEvent(ah)}function __(s){switch(this.state){case ft.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case ft.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case ft.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function y_(s){this.enabled===!1||this.enableZoom===!1||this.state!==ft.NONE||(s.preventDefault(),this.dispatchEvent(ah),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Ud))}function M_(s){this.enabled!==!1&&this._handleKeyDown(s)}function b_(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Oi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=ft.TOUCH_ROTATE;break;case Oi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=ft.TOUCH_PAN;break;default:this.state=ft.NONE}break;case 2:switch(this.touches.TWO){case Oi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=ft.TOUCH_DOLLY_PAN;break;case Oi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=ft.TOUCH_DOLLY_ROTATE;break;default:this.state=ft.NONE}break;default:this.state=ft.NONE}this.state!==ft.NONE&&this.dispatchEvent(ah)}function S_(s){switch(this._trackPointer(s),this.state){case ft.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case ft.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case ft.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case ft.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=ft.NONE}}function T_(s){this.enabled!==!1&&s.preventDefault()}function w_(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function E_(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function lh(s,e){if(e===_c)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===nr||e===io){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===nr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var vo=class extends $n{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new mh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new Ch(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=mi.extractUrlBase(e);o=mi.resolveURL(c,this.path)}else o=mi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new $s(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===zd){try{o[Qe.KHR_BINARY_GLTF]=new Ph(e)}catch(h){i&&i(h);return}r=JSON.parse(o[Qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Oh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Qe.KHR_MATERIALS_UNLIT:o[h]=new dh;break;case Qe.KHR_DRACO_MESH_COMPRESSION:o[h]=new Dh(r,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:o[h]=new Ih;break;case Qe.KHR_MESH_QUANTIZATION:o[h]=new Lh;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function A_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},fh=class{constructor(e){this.parser=e,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Fe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Gt);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ns(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ni(u),c.distance=h;break;case"spot":c=new Zr(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ti(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},dh=class{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return Lt}extendParams(e,t,n){let i=[];e.color=new Fe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Gt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,xt))}return Promise.all(i)}},ph=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},mh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Oe(a,a)}return Promise.all(r)}},gh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},vh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},xh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Fe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Gt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,xt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},_h=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},yh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Fe().setRGB(a[0],a[1],a[2],Gt),Promise.all(r)}},Mh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},bh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Fe().setRGB(a[0],a[1],a[2],Gt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,xt)),Promise.all(r)}},Sh=class{constructor(e){this.parser=e,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Th=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},wh=class{constructor(e){this.parser=e,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Eh=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Ah=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Rh=class{constructor(e){this.name=Qe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}},Ch=class{constructor(e){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==En.TRIANGLES&&c.mode!==En.TRIANGLE_STRIP&&c.mode!==En.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let g of h){let x=new Ne,m=new U,p=new yt,S=new U(1,1,1),v=new Ui(g.geometry,g.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&S.fromBufferAttribute(l.SCALE,y),v.setMatrixAt(y,x.compose(m,p,S));for(let y in l)if(y==="_COLOR_0"){let w=l[y];v.instanceColor=new Dt(w.array,w.itemSize,w.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);Mt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),d.push(v)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},zd="glTF",go=12,Nd={JSON:1313821514,BIN:5130562},Ph=class{constructor(e){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,go),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==zd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-go,r=new DataView(e,go),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Nd.JSON){let c=new Uint8Array(e,go+o,a);this.content=n.decode(c)}else if(l===Nd.BIN){let c=go+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Dh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Nh[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Nh[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=dr[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(let g in d.attributes){let x=d.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}h(d)},a,c,Gt,f)})})}},Ih=class{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Lh=class{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}},gl=class extends ui{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,g=e*c,x=g-c,m=-2*d+3*f,p=d-f,S=1-m,v=p-f+h;for(let y=0;y!==a;y++){let w=o[x+y+a],E=o[x+y+l]*u,A=o[g+y+a],P=o[g+y]*u;r[y]=S*w+v*E+m*A+p*P}return r}},R_=new yt,Uh=class extends gl{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return R_.fromArray(r).normalize().toArray(r),r}},En={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},dr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Fd={9728:Ht,9729:nn,9984:Ma,9985:Js,9986:rs,9987:Nn},Od={33071:Vn,33648:Us,10497:Li},ch={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Nh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ki={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},C_={CUBICSPLINE:void 0,LINEAR:ji,STEP:$i},hh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function P_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new bn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ln})),s.DefaultMaterial}function gs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ti(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function D_(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function I_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function L_(s){let e,t=s.extensions&&s.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+uh(t.attributes):e=s.indices+":"+uh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+uh(s.targets[n]);return e}function uh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Fh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function U_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var N_=new Ne,Oh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new A_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator!="undefined"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||n&&i<17||r&&o<98?this.textureLoader=new pi(this.options.manager):this.textureLoader=new $r(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new $s(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return gs(r,a,i),ti(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(mi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=ch[i.type],a=dr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Pt(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=ch[i.type],c=dr[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(d&&d!==h){let p=Math.floor(f/d),S="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,v=t.cache.get(S);v||(x=new c(a,p*d,i.count*d/u),v=new Gs(x,d/u),t.cache.add(S,v)),m=new Ws(v,l,f%d/u,g)}else a===null?x=new c(i.count*l):x=new c(a,f,i.count*l),m=new Pt(x,l,g);if(i.sparse!==void 0){let p=ch.SCALAR,S=dr[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,w=new S(o[1],v,i.sparse.count*p),E=new c(o[2],y,i.sparse.count*l);a!==null&&(m=new Pt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,P=w.length;A<P;A++){let b=w[A];if(m.setX(b,E[A*l]),l>=2&&m.setY(b,E[A*l+1]),l>=3&&m.setZ(b,E[A*l+2]),l>=4&&m.setW(b,E[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=Fd[f.magFilter]||nn,u.minFilter=Fd[f.minFilter]||Nn,u.wrapS=Od[f.wrapS]||Li,u.wrapT=Od[f.wrapT]||Li,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ht&&u.minFilter!==nn,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Rt(x);m.needsUpdate=!0,f(m)}),t.load(mi.resolveURL(h,r.path),g,void 0,d)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),ti(h,o),h.userData.mimeType=o.mimeType||U_(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Qe.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Zs,an.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ys,an.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return bn}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Qe.KHR_MATERIALS_UNLIT]){let h=i[Qe.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Fe(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Gt),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,xt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=at);let u=r.alphaMode||hh.OPAQUE;if(u===hh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===hh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Lt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Oe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Lt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Lt){let h=r.emissiveFactor;a.emissive=new Fe().setRGB(h[0],h[1],h[2],Gt)}return r.emissiveTexture!==void 0&&o!==Lt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,xt)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),ti(h,r),t.associations.set(h,{materials:e}),r.extensions&&gs(i,h,r),h})}createUniqueName(e){let t=mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Bd(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=L_(c),h=i[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Bd(new jt,c,t),i[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?P_(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let x=u[d],m=o[d],p,S=c[d];if(m.mode===En.TRIANGLES||m.mode===En.TRIANGLE_STRIP||m.mode===En.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Nr(x,S):new Ke(x,S),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===En.TRIANGLE_STRIP?p.geometry=lh(p.geometry,io):m.mode===En.TRIANGLE_FAN&&(p.geometry=lh(p.geometry,nr));else if(m.mode===En.LINES)p=new Br(x,S);else if(m.mode===En.LINE_STRIP)p=new Ji(x,S);else if(m.mode===En.LINE_LOOP)p=new zr(x,S);else if(m.mode===En.POINTS)p=new kr(x,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&I_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ti(p,r),m.extensions&&gs(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&gs(i,h[0],r),h[0];let f=new kt;r.extensions&&gs(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new wt($e.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Un(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ti(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new Ne;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Or(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let d=i.channels[h],g=i.samplers[d.sampler],x=d.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,S=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",S)),c.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],x=h[3],m=h[4],p=[];for(let v=0,y=f.length;v<y;v++){let w=f[v],E=d[v],A=g[v],P=x[v],b=m[v];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let M=n._createAnimationTracks(w,E,A,P,b);if(M)for(let R=0;R<M.length;R++)p.push(M[R])}let S=new qr(r,void 0,p);return ti(S,i),S})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,N_)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Xs:c.length>1?u=new kt:c.length===1?u=c[0]:u=new Mt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),ti(u,r),r.extensions&&gs(n,u,r),r.matrix!==void 0){let h=new Ne;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new kt;n.name&&(r.name=i.createUniqueName(n.name)),ti(r,n),n.extensions&&gs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[f,d]of i.associations)(f instanceof an||f instanceof Rt)&&h.set(f,d);return u.traverse(f=>{let d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];ki[r.path]===ki.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(ki[r.path]){case ki.weights:c=qn;break;case ki.rotation:c=Yn;break;case ki.translation:case ki.scale:c=Zn;break;default:n.itemSize===1?c=qn:c=Zn;break}let u=i.interpolation!==void 0?C_[i.interpolation]:ji,h=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+ki[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Fh(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Yn?Uh:gl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function F_(s,e,t){let n=e.attributes,i=new pn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),a.normalized){let u=Fh(dr[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new U,l=new U;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=Fh(dr[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Zt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Bd(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Nh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return tt.workingColorSpace!==Gt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),ti(s,e),F_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?D_(s,e.targets,t):s})}var pr=class s extends Ke{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new wt;let n=this,i=t.color!==void 0?new Fe(t.color):new Fe(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||s.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new rn,h=new U,f=new U,d=new U,g=new Ne,x=new U(0,0,-1),m=new Je,p=new U,S=new U,v=new Je,y=new Ne,w=this.camera,E=new on(r,o,{samples:c,type:Fn}),A=new it({name:l.name!==void 0?l.name:"unspecified",uniforms:il.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});A.uniforms.tDiffuse.value=E.texture,A.uniforms.color.value=i,A.uniforms.textureMatrix.value=y,this.material=A,this.onBeforeRender=function(P,b,M){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(M.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(f,d),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(f),g.extractRotation(M.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(d),S.subVectors(f,x),S.reflect(h).negate(),S.add(f),w.position.copy(p),w.up.set(0,1,0),w.up.applyMatrix4(g),w.up.reflect(h),w.lookAt(S),w.far=M.far,w.updateMatrixWorld(),w.projectionMatrix.copy(M.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(w.projectionMatrix),y.multiply(w.matrixWorldInverse),y.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(w.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let N=w.projectionMatrix;v.x=(Math.sign(m.x)+N.elements[8])/N.elements[0],v.y=(Math.sign(m.y)+N.elements[9])/N.elements[5],v.z=-1,v.w=(1+N.elements[10])/N.elements[14],m.multiplyScalar(2/m.dot(v)),N.elements[2]=m.x,N.elements[6]=m.y,N.elements[10]=m.z+1-a,N.elements[14]=m.w,n.visible=!1;let B=P.getRenderTarget(),G=P.xr.enabled,z=P.shadowMap.autoUpdate;P.xr.enabled=!1,P.shadowMap.autoUpdate=!1,P.setRenderTarget(E),P.state.buffers.depth.setMask(!0),P.autoClear===!1&&P.clear(),P.render(b,w),P.xr.enabled=G,P.shadowMap.autoUpdate=z,P.setRenderTarget(B);let k=M.viewport;k!==void 0&&P.state.viewport(k),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),n.material.dispose()}}};pr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var mr=document.querySelector("#load"),Vi=[[[0,1.48,31.6],[0,2.65,0],29.1],[[23,2.1,16],[3.75,5.55,-7],24.5],[[-3,6.4,1],[-5.8,7.7,-10.6],43],[[12.7,2.9,21.3],[.14,-.72,0],35],[[-4.42,1.78,4.95],[-.09,.8,0],49],[[5.41,1.06,5.19],[.15,.89,0],53],[[13,33,15],[0,1,-1],25],[[-2.68,1.59,-1.02],[.45,1.02,.95],23.5],[[-1.72,2.16,-5.68],[.18,1.33,1],23.2],[[-2.18,3.08,1.77],[-.06,.89,.119],47],[[1.99,1.58,2.37],[.675,.831,.317],61],[[6.1,.37,-2.25],[-4.2,6.26,-6.3],24]],Ti={value:0},kd={value:1};function O_(s){let e=[];s.updateMatrixWorld(!0),s.traverse(r=>{if(!r.isMesh||!r.name.startsWith("S10_Shaft"))return;let o=r.getWorldPosition(new U);e.push(o.x,o.y,o.z)});let t=new jn().copy(new _t(2,2));t.setAttribute("fixture",new Dt(new Float32Array(e),3)),t.instanceCount=e.length/3;let n=new it({depthWrite:!1,transparent:!0,blending:vi,vertexShader:`attribute vec3 fixture;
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
    }`}),i=new Ke(t,n);i.frustumCulled=!1,i.name="SpotlightHalos",s.add(i)}var zh=()=>{mr.hidden=!1,mr.innerHTML='\u4E09\u7EF4\u753B\u9762\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u4F7F\u7528\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u7684 Edge \u6216 Chrome\u3002\u3000<a href="/front.png">\u770B\u6B63\u9762\u56FE</a>\u3000<a href="/stands.png">\u770B\u770B\u53F0\u56FE</a>'};function kh(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}function B_(s,e){let t=[],n=[],i=[],r=kh(81),o=e?[[.52,24e-5,.003],[.91,62e-5,.005],[1,.0011,.009],[1,.002,.011]]:[[.84,.026,.049],[1,.057,.075],[1,.175,.064],[1,.68,.35]];s.updateMatrixWorld(!0);let a=new U,l=new U;s.traverse(f=>{if(!f.isMesh||!f.material.name.startsWith("Lantern_"))return;f.visible=!1;let d=+f.material.name.slice(-1),{index:g,attributes:{position:x}}=f.geometry;for(let m=0;m<g.count;m+=6){let p=new Set(g.array.subarray(m,m+6));l.set(0,0,0);for(let v of p)l.add(a.fromBufferAttribute(x,v));l.multiplyScalar(1/p.size);let S=a.distanceTo(l);l.applyMatrix4(f.matrixWorld),t.push(...l.toArray()),n.push(...o[d]),i.push(r()*6.28,S,r(),(.48+.55*r())*(d===0?.76:1))}});let c=new jn().copy(new _t(2,2));c.setAttribute("centre",new Dt(new Float32Array(t),3)),c.setAttribute("tint",new Dt(new Float32Array(n),3)),c.setAttribute("lamp",new Dt(new Float32Array(i),4)),c.instanceCount=t.length/3;let u=new it({uniforms:{time:Ti,sea:kd,modern:{value:e}},depthWrite:!1,transparent:!0,blending:vi,vertexShader:`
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
      }`}),h=new Ke(c,u);h.frustumCulled=!1,h.renderOrder=2,h.name="AudienceLights",s.add(h)}function z_(s,e){let t=kh(1216),n=new jn().copy(new _t(1,1,6,2)),i=[],r=[];for(let l=0;l<(e?1280:885);l++){let c=(t()+t()+t()-1.5)*(e?5.4:4.98);i.push(c,t(),(t()-.49)*6.6,t()),r.push(.33+t()*.42,t()*6.28,e?.035+t()**2*.071:.048+t()**2*.089,t())}n.setAttribute("start",new Dt(new Float32Array(i),4)),n.setAttribute("motion",new Dt(new Float32Array(r),4)),n.instanceCount=i.length/4;let o=new it({side:at,uniforms:{time:Ti,modern:{value:e}},vertexShader:`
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
       }`}),a=new Ke(n,o);a.frustumCulled=!1,a.layers.set(1),s.add(a)}function k_(s){let e={...pr.ReflectorShader,vertexShader:`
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
      }`},t=new pr(new _t(9.916,5.916),{textureWidth:640,textureHeight:480,multisample:0,shader:e,clipBias:1e-4});t.rotation.x=-Math.PI/2,t.position.y=.001;let n=t.onBeforeRender.bind(t),i=new Ne,r=new Ne;t.onBeforeRender=(o,a,l)=>{i.equals(l.matrixWorld)&&r.equals(l.projectionMatrix)&&!t.forceUpdate||(i.copy(l.matrixWorld),r.copy(l.projectionMatrix),n(o,a,l))},s.add(t)}function V_(s){let e=s.emissiveMap;return e.anisotropy=8,new it({uniforms:{plate:{value:e},gain:{value:s.name==="LED_0"?1.34:1.2}},vertexShader:`varying vec2 v;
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
      }`})}function H_(s){let e=s.geometry;e.computeBoundingBox();let t=-e.boundingBox.min.y,n=s.material.name==="Pearl",i=n?t:t*1.32,r=n?2.42:.39;return e.boundingSphere=new Zt(new U(0,-i*.5,0),i*.5+r*2),new it({side:Wt,transparent:!0,depthWrite:!1,blending:vi,uniforms:{extent:{value:i},radius:{value:r},power:{value:n?.053:.152}},vertexShader:`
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
      }`})}function G_(s,e,t){return new it({transparent:!0,depthWrite:!1,blending:vi,uniforms:{modern:{value:t},amount:{value:s.name==="Pearl"?.045:.104},soft:{value:e}},vertexShader:`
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
      }`})}function W_(s,e,t,n){let i=s.getContext(),r=i.getInternalformatParameter(i.RENDERBUFFER,i.RGBA16F,i.SAMPLES),o=new on(1,1,{type:Fn,samples:r.length?2:0,depthTexture:new Qi(1,1,Jn)}),a=new Oe,l=new hi,c=new Un(-1,1,1,-1,0,1),u={picture:{value:o.texture},depthMap:{value:o.depthTexture},clip:{value:new Oe(t.near,t.far)},resolution:{value:a},focus:{value:7},aperture:{value:0}},h=new it({depthTest:!1,depthWrite:!1,uniforms:u,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
      }`});return l.add(new Ke(new _t(2,2),h)),()=>{var g;s.getDrawingBufferSize(a),o.setSize(a.x,a.y);let f=Math.max(.26,t.position.distanceTo(n.target));u.focus.value=f*(1-.14*$e.smoothstep(f,3.15,3.45)*(1-$e.smoothstep(f,3.85,4.6)));let d=$e.smoothstep;u.aperture.value=(g=t.userData.aperture)!=null?g:5+3.5*d(f,1.7,2.3)+3.5*d(f,3.7,4.3)-8*d(f,8,10),s.setRenderTarget(o);try{s.render(e,t)}finally{s.setRenderTarget(null)}s.render(l,c)}}function X_(s){let e=kh(722),t=[],n=[];function i(l,c,u,h,f,d,g){t.push(l,c,u,e()*6.28),n.push(h,f,d,g)}for(let l=0;l<24;l++)i(e()*14-7,-1.51+e()*.24,e()*8-4,1.55+e()*2.7,.29+e()*.32,.008+e()*.016,0);for(let l=0;l<16;l++){let c=e()*4.8;i((e()-.5)*4+c*.32,c+1.62,-1.8-c*.5,1.3+e()*2.35,1.35+e()*1.22,.012+e()*.029,1)}for(let l of[-1,1])for(let c=0;c<8;c++){let u=c*1.51;i(l*(u*.68+.55),u+1.4,-1.4-.55*u,2.34-u*.078,1.89,.031,1)}i(0,1.88,-2.3,2,2,.21,2),i(-.66,1.41,-2.45,.47,.45,.59,2);let r=new jn().copy(new _t(2,2));r.setAttribute("seed",new Dt(new Float32Array(t),4)),r.setAttribute("setting",new Dt(new Float32Array(n),4)),r.instanceCount=t.length/4;let o=new it({depthWrite:!1,transparent:!0,blending:vi,uniforms:{time:Ti},vertexShader:`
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
    }`}),a=new Ke(r,o);a.frustumCulled=!1,a.renderOrder=3,a.layers.set(1),s.add(a)}function q_(){return new it({side:at,vertexShader:`varying vec3 p;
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
      }`})}function Y_(s,e){return new it({side:at,uniforms:{deck:{value:e},edge:{value:s.name==="Riser foil"}},vertexShader:`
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
      }`})}function Vd(s,e){let t=new Vs(256,{type:e.extensions.has("EXT_color_buffer_float")?Fn:mn}),n=new ks(.1,130,t);n.position.set(0,1.1,0);let i=new hi;i.background=new Fe(1116952),i.add(new js(16771036,7682372,1.04)),s.updateMatrixWorld(!0);let r=[];s.traverse(o=>{if(!o.isMesh)return;if(/^S0[234]_/.test(o.name)){o.material.isMeshStandardMaterial&&o.material.envMapIntensity>0&&r.push(o.material);return}if(!o.visible||o.isReflector||!o.layers.test(n.layers))return;let a=new Ke(o.geometry,o.material);a.matrix.copy(o.matrixWorld),a.matrixAutoUpdate=!1,a.frustumCulled=o.frustumCulled,i.add(a)});for(let[o,a,l,c,u,h]of[[-2.5,4.8,-1,5,.19,4.2],[1,5,2,4,.38,2.2],[-3,2.4,3,.39,2,2.8],[3,2.1,-2,.31,2.7,3.1]]){let f=new Ke(new _t(c,u),new Lt({side:at}));f.material.color.setRGB(h,h*.94,h*.9),f.position.set(o,a,l),f.lookAt(n.position),i.add(f)}n.update(e,i);for(let o of r)o.envMap=t.texture,o.needsUpdate=!0;for(let o of i.children)o.isMesh&&o.geometry.type==="PlaneGeometry"&&(o.geometry.dispose(),o.material.dispose());s.userData.environment=t}function Z_(s,e){if(e.envMapIntensity=0,e.name==="Poppy | lacquer"&&(e=new Kt({color:12256279,metalness:.19,roughness:.23,clearcoat:1,clearcoatRoughness:.073,envMapIntensity:1.32,side:at}),s.material=e),e.name==="Lid"||e.name==="Acrylic | proxy"){let n=e.name==="Lid";e.color.setRGB(.32,.412,.59),e.emissive.setRGB(.032,.046,.057),e.opacity=n?.084:.131,e.metalness=.35,e.roughness=.094,e.envMapIntensity=1.55,e.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
        float fresnel=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),3.);
        float light=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
        diffuseColor.a=clamp(diffuseColor.a+fresnel*.42+.22*smoothstep(.44,1.5,light),0.,.82);
        outgoingLight+=vec3(.19,.24,.33)*fresnel;
        #include <opaque_fragment>`)},s.renderOrder=n?5:4}e.name==="Silver edge"&&(e.emissiveIntensity=.84,e.metalness=.62,e.envMapIntensity=2),e.name==="Dew"&&(e.envMapIntensity=1.9,e.metalness=.71,e.roughness=.113,e.emissive.setRGB(.144,.185,.249)),["Chrome","Satin gold","Music wire","Ebony","Aged brass","Ivory keys"].includes(e.name)&&(e.envMapIntensity=1.44),e.name==="Leather"&&(e.roughness=.48,e.envMapIntensity=.59);let t=e.name.startsWith("Leaf ");(t||e.name.startsWith("Silk "))&&(e.roughness=t?.47:.565,t?e.color.multiply(new Fe(.57,.84,.94)):e.color.multiply(new Fe(1.14,.83,.85)),e.customProgramCacheKey=()=>t?"fine-leaf":"fine-rose",e.onBeforeCompile=n=>{n.uniforms.swayTime=Ti,n.vertexShader=`uniform float swayTime; varying vec2 detailUV;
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
        #include <opaque_fragment>`)})}var Bh=[{name:"\u82B1\u85E4",start:0,view:10,portrait:1.85,from:[[1.36,1.28,1.49],[.658,1.055,.32],76],to:Vi[10]},{name:"\u94A2\u7434",start:6,view:4,portrait:1.38,from:[[-3.5,1.48,3.18],[-.09,.94,.08],46],to:[[-4.48,1.77,5.95],[-.1,.89,0],48]},{name:"\u76DB\u653E",start:13,view:0,portrait:1.05,from:[[0,.65,20.2],[0,2.35,0],26],to:Vi[0]},{name:"\u56DE\u671B",start:19,view:8,portrait:1.46,from:Vi[7],to:Vi[8]}];function $_(s,e,t,n){let[i,r,o]=t.from,[a,l,c]=t.to,u=$e.smoothstep(n,0,1),h=(g,x)=>$e.lerp(g,x,u),f=s.position;if(f.set(h(i[0],a[0]),h(i[1],a[1]),h(i[2],a[2])),t.view===8){let g=h(Math.hypot(i[0],i[2]),Math.hypot(a[0],a[2])),x=h(Math.atan2(i[2],i[0]),Math.atan2(a[2],a[0]));f.x=g*Math.cos(x),f.z=g*Math.sin(x)}e.set(h(r[0],l[0]),h(r[1],l[1]),h(r[2],l[2])),s.lookAt(e);let d=1-$e.smoothstep(s.aspect,.55,1.35);return h(o,c)*$e.lerp(1,t.portrait,d)}function Hd(){let s=new or({antialias:!0,alpha:!1,powerPreference:"default"});document.body.prepend(s.domElement),s.toneMapping=xa,s.toneMappingExposure=1.04,s.setClearColor(328456),s.shadowMap.enabled=!0,s.shadowMap.type=ha,s.shadowMap.autoUpdate=!1;let e=new hi,t=new wt(40,1,.04,160);t.layers.enable(1);let n=new ml(t,s.domElement);n.minDistance=.26,n.maxDistance=65,n.maxPolarAngle=Math.PI*.91,n.zoomSpeed=1.25;let i=new js(16771816,6570822,.49),r=new ns(16771287,1.22);r.position.set(-4,8,6),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-5.5,right:5.5,top:5,bottom:-5,near:1,far:21}),r.shadow.mapSize.set(1024,1024),r.shadow.normalBias=.007;let o=new Ni(14344191,47,9);o.position.set(1,4,-2);let a=new Ni(16767942,34,8);a.position.set(-2,4,2),e.add(i,r,o,a);let c=s.extensions.has("EXT_color_buffer_float")&&s.extensions.has("OES_texture_float_linear")?W_(s,e,t,n):null;function u(){let d=t.position,g=Math.max(Math.abs(d.x)-5,Math.abs(d.z)-3);if(t.userData.here)return;let x=$e.lerp(.078,-2,$e.smoothstep(g,0,1.35));d.y<x&&(d.y=x,t.lookAt(n.target))}function h(d){u(),d!=null&&d.userData.modern&&c?c():s.render(e,t)}function f(d,g,x,m,p){return d.userData.detail=m,d.userData.modern=x,d.userData.live=g,d.traverse(S=>{if(!S.isMesh)return;let v=S.material;if(S.name.startsWith("S10_Shaft")){S.material=p?H_(S):G_(v,g,x);return}if(x){if(v.name==="Riser satin"||v.name==="Riser foil"){S.material=Y_(v,S.name==="S01_Deck");return}if(v.name==="Footlights"){S.material=new Lt({color:16772071});return}if(v.name==="Lift line"&&(v.emissive.setRGB(1,.88,.82),v.emissiveIntensity=2.7),v.name==="Apron slate"){S.material=q_();return}v.name==="Stage rail"&&(v.emissiveIntensity=.36),v.name==="Stage line"&&(v.emissiveIntensity=.55),v.name==="Stage skirt"&&(v.emissive.setRGB(.012,.004,.012),v.emissiveIntensity=.6)}if(g){if(v.name==="Paper"){S.visible=!1;return}if(v.name.startsWith("LED_")){S.material=V_(v);return}if(v.name==="Dew"&&(v.emissive.setRGB(.26,.29,.4),v.roughness=.19,v.metalness=.43),v.name==="Lid"&&(v.color.setRGB(.41,.52,.67),v.emissive.setRGB(.18,.22,.32),v.roughness=.16,v.opacity=.118,S.renderOrder=4),v.name==="Balcony"){S.material=new it({side:at,vertexShader:`varying vec3 p;
              void main(){p=(modelMatrix*vec4(position,1.)).xyz;
              gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,uniforms:{modernLighting:{value:x}},fragmentShader:`varying vec3 p;
              uniform bool modernLighting;
              void main(){
                float az=atan(p.x,(p.z-2.)/1.14);
                float beams=pow(max(.0,cos(az*58.)),13.);
                float canopy=smoothstep(15.5,17.,p.y);
                float value=p.y>15.?(.12+.78*(1.-canopy))*(1.-.73*beams):.31;
                gl_FragColor=vec4((modernLighting?vec3(.057,.0003,.0011):vec3(.30,.035,.066))*value,1.);
              }`});return}if(S.name==="S01_Floor"||v.name==="Seat"||v.name==="Terrace"){S.material=new Lt({color:v.name==="Seat"?1574671:591115,side:at});return}}v.side=at,v.transparent&&(v.depthWrite=!1,v.forceSinglePass=!0),v.name==="Acrylic | proxy"&&(v.opacity=g?.104:.18,v.emissive.setRGB(.28,.33,.43),v.polygonOffset=!0,v.polygonOffsetFactor=-1,v.polygonOffsetUnits=-1),v.name==="Bell glass"&&(v.opacity=.042),v.name==="Rose | LED"&&(v.color.setRGB(.68,.001,.006),v.roughness=.44,v.metalness=.1),v.name==="Petal crimson"&&(v.emissive.setRGB(.46,.009,.004),v.color.setRGB(.26,.002,.003)),(v.name==="Ruby"||v.name.startsWith("Red dots"))&&(v.toneMapped=!1),v.name==="Poppy | lacquer"&&(v.metalness=.22,v.roughness=.32,v.color.setRGB(.4,.003,.008)),(v.name==="Obsidian"||v.name==="Display velvet")&&(v.roughness=.72),v.name==="Aged brass"&&(v.metalness=.43,v.emissive.setRGB(.036,.013,.002)),v.name==="Footlights"&&(v.emissive.setRGB(1,.61,.26),v.emissiveIntensity=1.2,v.color.setRGB(.34,.15,.05)),v.name==="Gold leaf"&&v.emissive.setRGB(.029,.038,.008),v.name==="Ruby"&&(v.emissiveIntensity=1.4),v.name==="Brushed copper"&&(v.metalness=.15),v.name==="Paper"&&(v.emissiveIntensity=.64),m&&/^S0[234]/.test(S.name)&&Z_(S,v),/^S0[234]/.test(S.name)&&!v.transparent&&(S.castShadow=!0),S.receiveShadow=/^S0[1234]/.test(S.name)}),g&&(O_(d),B_(d,x),z_(d,x),k_(d)),x&&X_(d),m&&Vd(d,s),d}return{r:s,scene:e,camera:t,controls:n,paint:h,prepare:f}}function j_(){let{r:s,scene:e,camera:t,controls:n,paint:i,prepare:r}=Hd(),o=()=>i(c),a,l=0,c,u=0,h=0,f=document.querySelector("#pause"),d=!matchMedia("(prefers-reduced-motion: reduce)").matches;function g(){f.textContent=d?"\u6682\u505C\u52A8\u6001":"\u64AD\u653E\u52A8\u6001",f.hidden=l>3}let x=document.querySelector("#watch"),m=document.querySelector("#film"),p=document.querySelector("#playFilm"),S=document.querySelector("#seekFilm"),v=document.querySelector("#chapter"),y=document.querySelector("#filmTime"),w=Number(S.max),E=O=>"0:"+String(Math.floor(O)).padStart(2,"0"),A=null,P;function b(){m.classList.remove("quiet"),clearTimeout(P),A!=null&&A.running&&(P=setTimeout(()=>m.classList.add("quiet"),2400))}function M(O){A.running=O,h=0,p.textContent=O?"\u6682\u505C":A.at===w?"\u91CD\u64AD":"\u7EE7\u7EED",b(),z()}function R(O){t.fov=360/Math.PI*Math.atan(18/O/Math.min(t.aspect,1.65)*1.055),t.updateProjectionMatrix()}function N(){var C,De;let{at:O}=A,Y=Bh.findLastIndex(xe=>xe.start<=O),I=Bh[Y],j=(De=(C=Bh[Y+1])==null?void 0:C.start)!=null?De:w,te=(O-I.start)/(j-I.start),le=$_(t,n.target,I,te);R(le),Ti.value=O,s.domElement.style.opacity=O<1.1?String(.18+.82*$e.smoothstep(O,0,1.1)):"",v.textContent!==I.name&&(v.textContent=I.name),S.value=String(O),S.style.setProperty("--at",100*O/w+"%");let Te=E(O)+" / "+E(w);y.textContent!==Te&&(y.textContent=Te,S.setAttribute("aria-valuetext",Te)),A.focal=le,A.view=I.view}x.onclick=()=>{A||l!==0||!mr.hidden||(A={at:0,eye:t.position.clone(),target:n.target.clone(),time:Ti.value},n.enabled=!1,document.body.classList.add("screening"),m.hidden=!1,M(!0),N(),x.matches(":focus-visible")&&p.focus({preventScroll:!0}))};function B(O){if(!A)return;O&&N();let Y=A;A=null,clearTimeout(P),m.hidden=!0,document.body.classList.remove("screening"),s.domElement.style.opacity="",O?(J(Y.view),k=Y.focal):(t.position.copy(Y.eye),n.target.copy(Y.target),Ti.value=Y.time),n.enabled=!0,n.update(),h=0,K(),x.focus({preventScroll:!0})}document.querySelector("#exitFilm").onclick=()=>B(!1),document.querySelector("#stay").onclick=()=>B(!0),p.onclick=()=>{A.at===w&&(A.at=0),M(!A.running)},S.oninput=()=>{A.at=S.valueAsNumber,M(!1)},s.domElement.addEventListener("click",()=>{A&&p.click()}),document.addEventListener("pointermove",()=>{A&&b()}),document.addEventListener("keydown",O=>{A&&(b(),O.key==="Escape"&&B(!1),O.code==="Space"&&O.target.tagName!=="BUTTON"&&(O.preventDefault(),O.repeat||p.click()))});function G(O){a=0,!document.hidden&&(A?(A.running&&(h&&(A.at=Math.min(w,A.at+(O-h)*.001)),h=O,A.at===w?M(!1):z()),N()):d&&l<4&&(c!=null&&c.userData.live)?(Ti.value+=h?Math.min(.5,(O-h)*.001):0,h=O,z()):h=0,o())}f.onclick=()=>{d=!d,g(),z()},document.addEventListener("visibilitychange",()=>{h=0,document.hidden||z()});function z(){a||(a=requestAnimationFrame(G))}let k;function K(){s.setPixelRatio(Math.min(devicePixelRatio,1.55,Math.sqrt(19e5/(innerWidth*innerHeight)))),s.setSize(innerWidth,innerHeight,!1),t.aspect=innerWidth/innerHeight,A||R(k),z()}let H=[...document.querySelectorAll("#view button")];function J(O){u=O,H.forEach((Y,I)=>Y.setAttribute("aria-pressed",I===O))}function se(O){J(O);let[Y,I]=Vi[O];k=Vi[O][2],t.position.fromArray(Y),n.target.fromArray(I),n.update(),K()}H.forEach((O,Y)=>O.onclick=()=>se(Y===Vi.length?u:Y)),n.addEventListener("change",z),addEventListener("resize",K),matchMedia("(pointer:coarse)").matches&&(document.querySelector("#info").textContent="\u5355\u6307\u65CB\u8F6C\u3000\xB7\u3000\u53CC\u6307\u7F29\u653E\u6216\u79FB\u52A8"),se(4);let ae=[],be=new vo,Pe=["M4.1","M4","M3","M2","M1.1","M1"],Ie=[...document.querySelectorAll("#version button")];async function Le(O){var Y;x.hidden=!0,l=O,h=0,g(),mr.hidden=!1,mr.textContent="\u6B63\u5728\u6253\u5F00\u821E\u53F0\u2026",Ie.forEach((I,j)=>I.setAttribute("aria-pressed",j===O));try{(Y=ae[O])!=null||(ae[O]=be.loadAsync("/stage-"+Pe[O]+".glb").then(j=>r(j.scene,O<4,O<3,O<2,O===0)));let I=await ae[O];if(O!==l)return;c&&e.remove(c),c=I,e.add(I),s.shadowMap.needsUpdate=!0,o(),mr.hidden=!0,x.hidden=O!==0,document.body.dataset.model=Pe[O],z()}catch(I){ae[O]=null,console.error(I),O===l&&zh()}}Ie.forEach((O,Y)=>O.onclick=()=>Le(Y)),Le(0),s.domElement.addEventListener("webglcontextlost",()=>{B(!1),x.hidden=!0,zh()}),s.domElement.addEventListener("webglcontextrestored",async()=>{var O;for(let Y of ae){let I=await(Y==null?void 0:Y.catch(()=>null));I&&(I.traverse(j=>{j.isReflector&&(j.forceUpdate=!0)}),I.userData.detail&&((O=I.userData.environment)==null||O.dispose(),Vd(I,s)))}Le(l)})}if(document.body.id==="story")Dd({createStage:Hd,GLTFLoader:vo,presets:Vi,time:Ti,sea:kd});else try{j_()}catch(s){console.error(s),zh()}})();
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
