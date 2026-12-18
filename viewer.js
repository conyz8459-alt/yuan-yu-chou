(()=>{async function Zh(e,t){if(typeof DecompressionStream=="function")try{const r=await fetch(e+".dat");if(!r.ok||!r.body)throw Error("Compressed asset unavailable");let a=r.body;const n=Number(r.headers.get("Content-Length"));if(t&&n&&typeof TransformStream=="function"){let o=0;a=a.pipeThrough(new TransformStream({transform(l,h){o+=l.length,window.stageProgress(Math.min(99,Math.floor(100*o/n))),h.enqueue(l)}}))}const s=await new Response(a.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();if(s.byteLength!==(t?18499956:6470796))throw Error("Incomplete download");return t&&window.stageProgress(100),s}catch{console.warn("Retrying original asset",e)}const i=await fetch(e);if(!i.ok)throw Error("Download failed: "+e);return i.arrayBuffer()}/*! The MIT License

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
 */var ea={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Zr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},gu=0,Ml=1,vu=2,$h=1,Qh=2,Bi=3,ji=0,kt=1,gt=2,or=0,wr=1,Rr=2,El=3,Tl=4,_u=5,Er=100,xu=101,yu=102,Mu=103,Eu=104,Tu=200,bu=201,Su=202,wu=203,Ks=204,Zs=205,Au=206,Ru=207,Cu=208,Pu=209,Lu=210,Iu=211,Du=212,Uu=213,Nu=214,$s=0,Qs=1,Js=2,aa=3,eo=4,to=5,io=6,ro=7,Jh=0,Ou=1,Fu=2,lr=0,Bu=1,zu=2,ku=3,Hu=4,Gu=5,Vu=6,ec=7,bl="attached",Wu="detached",tc=300,na=301,sa=302,ao=303,no=304,Qn=306,oa=1e3,ar=1001,jn=1002,Ht=1003,ic=1004,Ua=1005,Qt=1006,On=1007,ki=1008,Mi=1009,rc=1010,ac=1011,Va=1012,Zo=1013,hr=1014,_i=1015,cr=1016,$o=1017,Qo=1018,Wa=1020,nc=35902,sc=35899,oc=1021,lc=1022,si=1023,Xa=1026,ja=1027,Jo=1028,el=1029,hc=1030,tl=1031,il=1033,Fn=33776,Bn=33777,zn=33778,kn=33779,so=35840,oo=35841,lo=35842,ho=35843,co=36196,uo=37492,po=37496,fo=37808,mo=37809,go=37810,vo=37811,_o=37812,xo=37813,yo=37814,Mo=37815,Eo=37816,To=37817,bo=37818,So=37819,wo=37820,Ao=37821,Ro=36492,Co=36494,Po=36495,Lo=36283,Io=36284,Do=36285,Uo=36286,qa=2300,Ya=2301,rs=2302,Sl=2400,wl=2401,Al=2402,Xu=2500,ju=0,cc=1,No=2,qu=3200,Yu=3201,uc=0,Ku=1,rr="",bt="srgb",Vt="srgb-linear",qn="linear",nt="srgb",Lr=7680,Rl=519,Zu=512,$u=513,Qu=514,dc=515,Ju=516,ed=517,td=518,id=519,Oo=35044,rd=35048,Cl="300 es",Ri=2e3,Yn=2001,Cr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pl=1234567,Ba=Math.PI/180,la=180/Math.PI;function yi(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Dt[e&255]+Dt[e>>8&255]+Dt[e>>16&255]+Dt[e>>24&255]+"-"+Dt[t&255]+Dt[t>>8&255]+"-"+Dt[t>>16&15|64]+Dt[t>>24&255]+"-"+Dt[i&63|128]+Dt[i>>8&255]+"-"+Dt[i>>16&255]+Dt[i>>24&255]+Dt[r&255]+Dt[r>>8&255]+Dt[r>>16&255]+Dt[r>>24&255]).toLowerCase()}function qe(e,t,i){return Math.max(t,Math.min(i,e))}function rl(e,t){return(e%t+t)%t}function ad(e,t,i,r,a){return r+(e-t)*(a-r)/(i-t)}function nd(e,t,i){return e!==t?(i-e)/(t-e):0}function za(e,t,i){return(1-i)*e+i*t}function sd(e,t,i,r){return za(e,t,1-Math.exp(-i*r))}function od(e,t=1){return t-Math.abs(rl(e,t*2)-t)}function ld(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function hd(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function cd(e,t){return e+Math.floor(Math.random()*(t-e+1))}function ud(e,t){return e+Math.random()*(t-e)}function dd(e){return e*(.5-Math.random())}function pd(e){e!==void 0&&(Pl=e);let t=Pl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function fd(e){return e*Ba}function md(e){return e*la}function gd(e){return(e&e-1)===0&&e!==0}function vd(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function _d(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function xd(e,t,i,r,a){let n=Math.cos,s=Math.sin,o=n(i/2),l=s(i/2),h=n((t+r)/2),c=s((t+r)/2),u=n((t-r)/2),d=s((t-r)/2),f=n((r-t)/2),_=s((r-t)/2);switch(a){case"XYX":e.set(o*c,l*u,l*d,o*h);break;case"YZY":e.set(l*d,o*c,l*u,o*h);break;case"ZXZ":e.set(l*u,l*d,o*c,o*h);break;case"XZX":e.set(o*c,l*_,l*f,o*h);break;case"YXY":e.set(l*f,o*c,l*_,o*h);break;case"ZYZ":e.set(l*_,l*f,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function vi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function at(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var tt={DEG2RAD:Ba,RAD2DEG:la,generateUUID:yi,clamp:qe,euclideanModulo:rl,mapLinear:ad,inverseLerp:nd,lerp:za,damp:sd,pingpong:od,smoothstep:ld,smootherstep:hd,randInt:cd,randFloat:ud,randFloatSpread:dd,seededRandom:pd,degToRad:fd,radToDeg:md,isPowerOfTwo:gd,ceilPowerOfTwo:vd,floorPowerOfTwo:_d,setQuaternionFromProperEuler:xd,normalize:at,denormalize:vi},ze=class pc{constructor(t=0,i=0){pc.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=qe(this.x,t.x,i.x),this.y=qe(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=qe(this.x,t,i),this.y=qe(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(qe(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(qe(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,s=this.y-t.y;return this.x=n*r-s*a+t.x,this.y=n*a+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Lt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],h=i[r+2],c=i[r+3],u=a[n+0],d=a[n+1],f=a[n+2],_=a[n+3];if(s===0){e[t+0]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c;return}if(s===1){e[t+0]=u,e[t+1]=d,e[t+2]=f,e[t+3]=_;return}if(c!==_||o!==u||l!==d||h!==f){let g=1-s,m=o*u+l*d+h*f+c*_,p=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){let b=Math.sqrt(x),S=Math.atan2(b,m*p);g=Math.sin(g*S)/b,s=Math.sin(s*S)/b}let y=s*p;if(o=o*g+u*y,l=l*g+d*y,h=h*g+f*y,c=c*g+_*y,g===1-s){let b=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=b,l*=b,h*=b,c*=b}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],h=i[r+3],c=a[n],u=a[n+1],d=a[n+2],f=a[n+3];return e[t]=s*f+h*c+o*d-l*u,e[t+1]=o*f+h*u+l*c-s*d,e[t+2]=l*f+h*d+s*u-o*c,e[t+3]=h*f-s*c-o*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),h=s(r/2),c=s(a/2),u=o(i/2),d=o(r/2),f=o(a/2);switch(n){case"XYZ":this._x=u*h*c+l*d*f,this._y=l*d*c-u*h*f,this._z=l*h*f+u*d*c,this._w=l*h*c-u*d*f;break;case"YXZ":this._x=u*h*c+l*d*f,this._y=l*d*c-u*h*f,this._z=l*h*f-u*d*c,this._w=l*h*c+u*d*f;break;case"ZXY":this._x=u*h*c-l*d*f,this._y=l*d*c+u*h*f,this._z=l*h*f+u*d*c,this._w=l*h*c-u*d*f;break;case"ZYX":this._x=u*h*c-l*d*f,this._y=l*d*c+u*h*f,this._z=l*h*f-u*d*c,this._w=l*h*c+u*d*f;break;case"YZX":this._x=u*h*c+l*d*f,this._y=l*d*c+u*h*f,this._z=l*h*f-u*d*c,this._w=l*h*c-u*d*f;break;case"XZY":this._x=u*h*c-l*d*f,this._y=l*d*c-u*h*f,this._z=l*h*f+u*d*c,this._w=l*h*c+u*d*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10],u=i+s+c;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-o)*d,this._y=(a-l)*d,this._z=(n-r)*d}else if(i>s&&i>c){let d=2*Math.sqrt(1+i-s-c);this._w=(h-o)/d,this._x=.25*d,this._y=(r+n)/d,this._z=(a+l)/d}else if(s>c){let d=2*Math.sqrt(1+s-i-c);this._w=(a-l)/d,this._x=(r+n)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+c-i-s);this._w=(n-r)/d,this._x=(a+l)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+n*s+r*l-a*o,this._y=r*h+n*o+a*s-i*l,this._z=a*h+n*l+i*o-r*s,this._w=n*h-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,n=this._w,s=n*e._w+i*e._x+r*e._y+a*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=n,this._x=i,this._y=r,this._z=a,this;let o=1-s*s;if(o<=Number.EPSILON){let d=1-t;return this._w=d*n+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*a+t*this._z,this.normalize(),this}let l=Math.sqrt(o),h=Math.atan2(l,s),c=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=n*c+this._w*u,this._x=i*c+this._x*u,this._y=r*c+this._y*u,this._z=a*c+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class fc{constructor(t=0,i=0,r=0){fc.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Ll.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Ll.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=t.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,n=t.x,s=t.y,o=t.z,l=t.w,h=2*(s*a-o*r),c=2*(o*i-n*a),u=2*(n*r-s*i);return this.x=i+l*h+s*u-o*c,this.y=r+l*c+o*h-n*u,this.z=a+l*u+n*c-s*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=qe(this.x,t.x,i.x),this.y=qe(this.y,t.y,i.y),this.z=qe(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=qe(this.x,t,i),this.y=qe(this.y,t,i),this.z=qe(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(qe(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,n=t.z,s=i.x,o=i.y,l=i.z;return this.x=a*l-n*o,this.y=n*s-r*l,this.z=r*o-a*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return as.copy(this).projectOnVector(t),this.sub(as)}reflect(t){return this.sub(as.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(qe(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},as=new U,Ll=new Lt,Ze=class mc{constructor(t,i,r,a,n,s,o,l,h){mc.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h)}set(t,i,r,a,n,s,o,l,h){let c=this.elements;return c[0]=t,c[1]=a,c[2]=o,c[3]=i,c[4]=n,c[5]=l,c[6]=r,c[7]=s,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[3],l=r[6],h=r[1],c=r[4],u=r[7],d=r[2],f=r[5],_=r[8],g=a[0],m=a[3],p=a[6],x=a[1],y=a[4],b=a[7],S=a[2],w=a[5],R=a[8];return n[0]=s*g+o*x+l*S,n[3]=s*m+o*y+l*w,n[6]=s*p+o*b+l*R,n[1]=h*g+c*x+u*S,n[4]=h*m+c*y+u*w,n[7]=h*p+c*b+u*R,n[2]=d*g+f*x+_*S,n[5]=d*m+f*y+_*w,n[8]=d*p+f*b+_*R,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return i*s*c-i*o*h-r*n*c+r*o*l+a*n*h-a*s*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*s-o*h,d=o*l-c*n,f=h*n-s*l,_=i*u+r*d+a*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return t[0]=u*g,t[1]=(a*h-c*r)*g,t[2]=(o*r-a*s)*g,t[3]=d*g,t[4]=(c*i-a*l)*g,t[5]=(a*n-o*i)*g,t[6]=f*g,t[7]=(r*l-h*i)*g,t[8]=(s*i-r*n)*g,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,s,o){let l=Math.cos(n),h=Math.sin(n);return this.set(r*l,r*h,-r*(l*s+h*o)+s+t,-a*h,a*l,-a*(-h*s+l*o)+o+i,0,0,1),this}scale(t,i){return this.premultiply(ns.makeScale(t,i)),this}rotate(t){return this.premultiply(ns.makeRotation(-t)),this}translate(t,i){return this.premultiply(ns.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ns=new Ze;function gc(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ka(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function yd(){let e=Ka("canvas");return e.style.display="block",e}var Il={};function Za(e){e in Il||(Il[e]=!0,console.warn(e))}function Md(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}var Dl=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ul=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ed(){let e={enabled:!0,workingColorSpace:Vt,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===nt&&(a.r=Wi(a.r),a.g=Wi(a.g),a.b=Wi(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===nt&&(a.r=ta(a.r),a.g=ta(a.g),a.b=ta(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===rr?qn:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[n].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,n){return Za("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(a,n)},toWorkingColorSpace:function(a,n){return Za("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(a,n)}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Vt]:{primaries:t,whitePoint:r,transfer:qn,toXYZ:Dl,fromXYZ:Ul,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:t,whitePoint:r,transfer:nt,toXYZ:Dl,fromXYZ:Ul,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),e}var Qe=Ed();function Wi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ta(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Ir,Td=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ir===void 0&&(Ir=Ka("canvas")),Ir.width=e.width,Ir.height=e.height;let r=Ir.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ir}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ka("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=Wi(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Wi(t[i]/255)*255):t[i]=Wi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bd=0,al=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=yi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(ss(r[n].image)):a.push(ss(r[n]))}else a=ss(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function ss(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Td.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sd=0,os=new U,Wt=class Hn extends Cr{constructor(t=Hn.DEFAULT_IMAGE,i=Hn.DEFAULT_MAPPING,r=ar,a=ar,n=Qt,s=ki,o=si,l=Mi,h=Hn.DEFAULT_ANISOTROPY,c=rr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=yi(),this.name="",this.source=new al(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(os).x}get height(){return this.source.getSize(os).y}get depth(){return this.source.getSize(os).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oa:t.x=t.x-Math.floor(t.x);break;case ar:t.x=t.x<0?0:1;break;case jn:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oa:t.y=t.y-Math.floor(t.y);break;case ar:t.y=t.y<0?0:1;break;case jn:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=tc;Wt.DEFAULT_ANISOTROPY=1;var et=class vc{constructor(t=0,i=0,r=0,a=1){vc.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n,s=t.elements,o=s[0],l=s[4],h=s[8],c=s[1],u=s[5],d=s[9],f=s[2],_=s[6],g=s[10];if(Math.abs(l-c)<.01&&Math.abs(h-f)<.01&&Math.abs(d-_)<.01){if(Math.abs(l+c)<.1&&Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(o+u+g-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let p=(o+1)/2,x=(u+1)/2,y=(g+1)/2,b=(l+c)/4,S=(h+f)/4,w=(d+_)/4;return p>x&&p>y?p<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(p),a=b/r,n=S/r):x>y?x<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(x),r=b/a,n=w/a):y<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(y),r=S/n,a=w/n),this.set(r,a,n,i),this}let m=Math.sqrt((_-d)*(_-d)+(h-f)*(h-f)+(c-l)*(c-l));return Math.abs(m)<.001&&(m=1),this.x=(_-d)/m,this.y=(h-f)/m,this.z=(c-l)/m,this.w=Math.acos((o+u+g-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=qe(this.x,t.x,i.x),this.y=qe(this.y,t.y,i.y),this.z=qe(this.z,t.z,i.z),this.w=qe(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=qe(this.x,t,i),this.y=qe(this.y,t,i),this.z=qe(this.z,t,i),this.w=qe(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(qe(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wd=class extends Cr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t);let r={width:e,height:t,depth:i.depth},a=new Wt(r);this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new al(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qi=class extends wd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},_c=class extends Wt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ad=class extends Wt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,di):di.fromBufferAttribute(a,n),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),nn.copy(i.boundingBox)),nn.applyMatrix4(e.matrixWorld),this.union(nn)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ma),sn.subVectors(this.max,Ma),Dr.subVectors(e.a,Ma),Ur.subVectors(e.b,Ma),Nr.subVectors(e.c,Ma),Ki.subVectors(Ur,Dr),Zi.subVectors(Nr,Ur),dr.subVectors(Dr,Nr);let t=[0,-Ki.z,Ki.y,0,-Zi.z,Zi.y,0,-dr.z,dr.y,Ki.z,0,-Ki.x,Zi.z,0,-Zi.x,dr.z,0,-dr.x,-Ki.y,Ki.x,0,-Zi.y,Zi.x,0,-dr.y,dr.x,0];return!ls(t,Dr,Ur,Nr,sn)||(t=[1,0,0,0,1,0,0,0,1],!ls(t,Dr,Ur,Nr,sn))?!1:(on.crossVectors(Ki,Zi),t=[on.x,on.y,on.z],ls(t,Dr,Ur,Nr,sn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Li=[new U,new U,new U,new U,new U,new U,new U,new U],di=new U,nn=new Yi,Dr=new U,Ur=new U,Nr=new U,Ki=new U,Zi=new U,dr=new U,Ma=new U,sn=new U,on=new U,pr=new U;function ls(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){pr.fromArray(e,n);let o=a.x*Math.abs(pr.x)+a.y*Math.abs(pr.y)+a.z*Math.abs(pr.z),l=t.dot(pr),h=i.dot(pr),c=r.dot(pr);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Rd=new Yi,Ea=new U,hs=new U,Ei=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Rd.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ea.subVectors(e,this.center);let t=Ea.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ea,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ea.copy(e.center).add(hs)),this.expandByPoint(Ea.copy(e.center).sub(hs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ii=new U,cs=new U,ln=new U,$i=new U,us=new U,hn=new U,ds=new U,fa=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){cs.copy(e).add(t).multiplyScalar(.5),ln.copy(t).sub(e).normalize(),$i.copy(this.origin).sub(cs);let a=e.distanceTo(t)*.5,n=-this.direction.dot(ln),s=$i.dot(this.direction),o=-$i.dot(ln),l=$i.lengthSq(),h=Math.abs(1-n*n),c,u,d,f;if(h>0)if(c=n*o-s,u=n*s-o,f=a*h,c>=0)if(u>=-f)if(u<=f){let _=1/h;c*=_,u*=_,d=c*(c+n*u+2*s)+u*(n*c+u+2*o)+l}else u=a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;else u=-a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;else u<=-f?(c=Math.max(0,-(-n*a+s)),u=c>0?-a:Math.min(Math.max(-a,-o),a),d=-c*c+u*(u+2*o)+l):u<=f?(c=0,u=Math.min(Math.max(-a,-o),a),d=u*(u+2*o)+l):(c=Math.max(0,-(n*a+s)),u=c>0?a:Math.min(Math.max(-a,-o),a),d=-c*c+u*(u+2*o)+l);else u=n>0?-a:a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(cs).addScaledVector(ln,u),d}intersectSphere(e,t){Ii.subVectors(e.center,this.origin);let i=Ii.dot(this.direction),r=Ii.dot(Ii)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(a=(e.min.y-u.y)*h,n=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,n=(e.min.y-u.y)*h),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),c>=0?(s=(e.min.z-u.z)*c,o=(e.max.z-u.z)*c):(s=(e.max.z-u.z)*c,o=(e.min.z-u.z)*c),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,i,r,a){us.subVectors(t,e),hn.subVectors(i,e),ds.crossVectors(us,hn);let n=this.direction.dot(ds),s;if(n>0){if(r)return null;s=1}else if(n<0)s=-1,n=-n;else return null;$i.subVectors(this.origin,e);let o=s*this.direction.dot(hn.crossVectors($i,hn));if(o<0)return null;let l=s*this.direction.dot(us.cross($i));if(l<0||o+l>n)return null;let h=-s*$i.dot(ds);return h<0?null:this.at(h/n,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class Fo{constructor(t,i,r,a,n,s,o,l,h,c,u,d,f,_,g,m){Fo.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h,c,u,d,f,_,g,m)}set(t,i,r,a,n,s,o,l,h,c,u,d,f,_,g,m){let p=this.elements;return p[0]=t,p[4]=i,p[8]=r,p[12]=a,p[1]=n,p[5]=s,p[9]=o,p[13]=l,p[2]=h,p[6]=c,p[10]=u,p[14]=d,p[3]=f,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fo().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,r=t.elements,a=1/Or.setFromMatrixColumn(t,0).length(),n=1/Or.setFromMatrixColumn(t,1).length(),s=1/Or.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),c=Math.cos(n),u=Math.sin(n);if(t.order==="XYZ"){let d=s*c,f=s*u,_=o*c,g=o*u;i[0]=l*c,i[4]=-l*u,i[8]=h,i[1]=f+_*h,i[5]=d-g*h,i[9]=-o*l,i[2]=g-d*h,i[6]=_+f*h,i[10]=s*l}else if(t.order==="YXZ"){let d=l*c,f=l*u,_=h*c,g=h*u;i[0]=d+g*o,i[4]=_*o-f,i[8]=s*h,i[1]=s*u,i[5]=s*c,i[9]=-o,i[2]=f*o-_,i[6]=g+d*o,i[10]=s*l}else if(t.order==="ZXY"){let d=l*c,f=l*u,_=h*c,g=h*u;i[0]=d-g*o,i[4]=-s*u,i[8]=_+f*o,i[1]=f+_*o,i[5]=s*c,i[9]=g-d*o,i[2]=-s*h,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let d=s*c,f=s*u,_=o*c,g=o*u;i[0]=l*c,i[4]=_*h-f,i[8]=d*h+g,i[1]=l*u,i[5]=g*h+d,i[9]=f*h-_,i[2]=-h,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let d=s*l,f=s*h,_=o*l,g=o*h;i[0]=l*c,i[4]=g-d*u,i[8]=_*u+f,i[1]=u,i[5]=s*c,i[9]=-o*c,i[2]=-h*c,i[6]=f*u+_,i[10]=d-g*u}else if(t.order==="XZY"){let d=s*l,f=s*h,_=o*l,g=o*h;i[0]=l*c,i[4]=-u,i[8]=h*c,i[1]=d*u+g,i[5]=s*c,i[9]=f*u-_,i[2]=_*u-f,i[6]=o*c,i[10]=g*u+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cd,t,Pd)}lookAt(t,i,r){let a=this.elements;return Kt.subVectors(t,i),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),Qi.crossVectors(r,Kt),Qi.lengthSq()===0&&(Math.abs(r.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),Qi.crossVectors(r,Kt)),Qi.normalize(),cn.crossVectors(Kt,Qi),a[0]=Qi.x,a[4]=cn.x,a[8]=Kt.x,a[1]=Qi.y,a[5]=cn.y,a[9]=Kt.y,a[2]=Qi.z,a[6]=cn.z,a[10]=Kt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],h=r[12],c=r[1],u=r[5],d=r[9],f=r[13],_=r[2],g=r[6],m=r[10],p=r[14],x=r[3],y=r[7],b=r[11],S=r[15],w=a[0],R=a[4],L=a[8],E=a[12],M=a[1],A=a[5],F=a[9],H=a[13],G=a[2],O=a[6],X=a[10],Z=a[14],V=a[3],$=a[7],ae=a[11],ue=a[15];return n[0]=s*w+o*M+l*G+h*V,n[4]=s*R+o*A+l*O+h*$,n[8]=s*L+o*F+l*X+h*ae,n[12]=s*E+o*H+l*Z+h*ue,n[1]=c*w+u*M+d*G+f*V,n[5]=c*R+u*A+d*O+f*$,n[9]=c*L+u*F+d*X+f*ae,n[13]=c*E+u*H+d*Z+f*ue,n[2]=_*w+g*M+m*G+p*V,n[6]=_*R+g*A+m*O+p*$,n[10]=_*L+g*F+m*X+p*ae,n[14]=_*E+g*H+m*Z+p*ue,n[3]=x*w+y*M+b*G+S*V,n[7]=x*R+y*A+b*O+S*$,n[11]=x*L+y*F+b*X+S*ae,n[15]=x*E+y*H+b*Z+S*ue,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],_=t[3],g=t[7],m=t[11],p=t[15];return _*(+n*l*u-a*h*u-n*o*d+r*h*d+a*o*f-r*l*f)+g*(+i*l*f-i*h*d+n*s*d-a*s*f+a*h*c-n*l*c)+m*(+i*h*u-i*o*f-n*s*u+r*s*f+n*o*c-r*h*c)+p*(-a*o*c-i*l*u+i*o*d+a*s*u-r*s*d+r*l*c)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],_=t[12],g=t[13],m=t[14],p=t[15],x=u*m*h-g*d*h+g*l*f-o*m*f-u*l*p+o*d*p,y=_*d*h-c*m*h-_*l*f+s*m*f+c*l*p-s*d*p,b=c*g*h-_*u*h+_*o*f-s*g*f-c*o*p+s*u*p,S=_*u*l-c*g*l-_*o*d+s*g*d+c*o*m-s*u*m,w=i*x+r*y+a*b+n*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return t[0]=x*R,t[1]=(g*d*n-u*m*n-g*a*f+r*m*f+u*a*p-r*d*p)*R,t[2]=(o*m*n-g*l*n+g*a*h-r*m*h-o*a*p+r*l*p)*R,t[3]=(u*l*n-o*d*n-u*a*h+r*d*h+o*a*f-r*l*f)*R,t[4]=y*R,t[5]=(c*m*n-_*d*n+_*a*f-i*m*f-c*a*p+i*d*p)*R,t[6]=(_*l*n-s*m*n-_*a*h+i*m*h+s*a*p-i*l*p)*R,t[7]=(s*d*n-c*l*n+c*a*h-i*d*h-s*a*f+i*l*f)*R,t[8]=b*R,t[9]=(_*u*n-c*g*n-_*r*f+i*g*f+c*r*p-i*u*p)*R,t[10]=(s*g*n-_*o*n+_*r*h-i*g*h-s*r*p+i*o*p)*R,t[11]=(c*o*n-s*u*n-c*r*h+i*u*h+s*r*f-i*o*f)*R,t[12]=S*R,t[13]=(c*g*a-_*u*a+_*r*d-i*g*d-c*r*m+i*u*m)*R,t[14]=(_*o*a-s*g*a-_*r*l+i*g*l+s*r*m-i*o*m)*R,t[15]=(s*u*a-c*o*a+c*r*l-i*u*l-s*r*d+i*o*d)*R,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,h=n*s,c=n*o;return this.set(h*s+r,h*o-a*l,h*l+a*o,0,h*o+a*l,c*o+r,c*l-a*s,0,h*l-a*o,c*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,h=n+n,c=s+s,u=o+o,d=n*h,f=n*c,_=n*u,g=s*c,m=s*u,p=o*u,x=l*h,y=l*c,b=l*u,S=r.x,w=r.y,R=r.z;return a[0]=(1-(g+p))*S,a[1]=(f+b)*S,a[2]=(_-y)*S,a[3]=0,a[4]=(f-b)*w,a[5]=(1-(d+p))*w,a[6]=(m+x)*w,a[7]=0,a[8]=(_+y)*R,a[9]=(m-x)*R,a[10]=(1-(d+g))*R,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements,n=Or.set(a[0],a[1],a[2]).length(),s=Or.set(a[4],a[5],a[6]).length(),o=Or.set(a[8],a[9],a[10]).length();this.determinant()<0&&(n=-n),t.x=a[12],t.y=a[13],t.z=a[14],pi.copy(this);let l=1/n,h=1/s,c=1/o;return pi.elements[0]*=l,pi.elements[1]*=l,pi.elements[2]*=l,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=c,pi.elements[9]*=c,pi.elements[10]*=c,i.setFromRotationMatrix(pi),r.x=n,r.y=s,r.z=o,this}makePerspective(t,i,r,a,n,s,o=Ri,l=!1){let h=this.elements,c=2*n/(i-t),u=2*n/(r-a),d=(i+t)/(i-t),f=(r+a)/(r-a),_,g;if(l)_=n/(s-n),g=s*n/(s-n);else if(o===Ri)_=-(s+n)/(s-n),g=-2*s*n/(s-n);else if(o===Yn)_=-s/(s-n),g=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=_,h[14]=g,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=Ri,l=!1){let h=this.elements,c=2/(i-t),u=2/(r-a),d=-(i+t)/(i-t),f=-(r+a)/(r-a),_,g;if(l)_=1/(s-n),g=s/(s-n);else if(o===Ri)_=-2/(s-n),g=-(s+n)/(s-n);else if(o===Yn)_=-1/(s-n),g=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=_,h[14]=g,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},Or=new U,pi=new Be,Cd=new U(0,0,0),Pd=new U(1,1,1),Qi=new U,cn=new U,Kt=new U,Nl=new Be,Ol=new Lt,oi=class xc{constructor(t=0,i=0,r=0,a=xc.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],c=a[9],u=a[2],d=a[6],f=a[10];switch(i){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin(qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-qe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Nl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nl,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Ol.setFromEuler(this),this.setFromQuaternion(Ol,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var nl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ld=0,Fl=new U,Fr=new Lt,Di=new Be,un=new U,Ta=new U,Id=new U,Dd=new Lt,Bl=new U(1,0,0),zl=new U(0,1,0),kl=new U(0,0,1),Hl={type:"added"},Ud={type:"removed"},Br={type:"childadded",child:null},ps={type:"childremoved",child:null},Mt=class Gn extends Cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Gn.DEFAULT_UP.clone();let t=new U,i=new oi,r=new Lt,a=new U(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Be},normalMatrix:{value:new Ze}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=Gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Fr.setFromAxisAngle(t,i),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(t,i){return Fr.setFromAxisAngle(t,i),this.quaternion.premultiply(Fr),this}rotateX(t){return this.rotateOnAxis(Bl,t)}rotateY(t){return this.rotateOnAxis(zl,t)}rotateZ(t){return this.rotateOnAxis(kl,t)}translateOnAxis(t,i){return Fl.copy(t).applyQuaternion(this.quaternion),this.position.add(Fl.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Bl,t)}translateY(t){return this.translateOnAxis(zl,t)}translateZ(t){return this.translateOnAxis(kl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?un.copy(t):un.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Ta,un,this.up):Di.lookAt(un,Ta,this.up),this.quaternion.setFromRotationMatrix(Di),a&&(Di.extractRotation(a.matrixWorld),Fr.setFromRotationMatrix(Di),this.quaternion.premultiply(Fr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hl),Br.child=t,this.dispatchEvent(Br),Br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Ud),ps.child=t,this.dispatchEvent(ps),ps.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hl),Br.child=t,this.dispatchEvent(Br),Br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,t,Id),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,Dd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];n(t.shapes,u)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),c=s(t.images),u=s(t.shapes),d=s(t.skeletons),f=s(t.animations),_=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),u.length>0&&(r.shapes=u),d.length>0&&(r.skeletons=d),f.length>0&&(r.animations=f),_.length>0&&(r.nodes=_)}return r.object=a,r;function s(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}};Mt.DEFAULT_UP=new U(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=new U,Ui=new U,fs=new U,Ni=new U,zr=new U,kr=new U,Gl=new U,ms=new U,gs=new U,vs=new U,_s=new et,xs=new et,ys=new et,ba=class Yr{constructor(t=new U,i=new U,r=new U){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),fi.subVectors(t,i),a.cross(fi);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){fi.subVectors(a,i),Ui.subVectors(r,i),fs.subVectors(t,i);let s=fi.dot(fi),o=fi.dot(Ui),l=fi.dot(fs),h=Ui.dot(Ui),c=Ui.dot(fs),u=s*h-o*o;if(u===0)return n.set(0,0,0),null;let d=1/u,f=(h*l-o*c)*d,_=(s*c-o*l)*d;return n.set(1-f-_,_,f)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Ni.x),l.addScaledVector(s,Ni.y),l.addScaledVector(o,Ni.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return _s.setScalar(0),xs.setScalar(0),ys.setScalar(0),_s.fromBufferAttribute(t,i),xs.fromBufferAttribute(t,r),ys.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(_s,n.x),s.addScaledVector(xs,n.y),s.addScaledVector(ys,n.z),s}static isFrontFacing(t,i,r,a){return fi.subVectors(r,i),Ui.subVectors(t,i),fi.cross(Ui).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),fi.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Yr.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Yr.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return Yr.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return Yr.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Yr.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;zr.subVectors(a,r),kr.subVectors(n,r),ms.subVectors(t,r);let l=zr.dot(ms),h=kr.dot(ms);if(l<=0&&h<=0)return i.copy(r);gs.subVectors(t,a);let c=zr.dot(gs),u=kr.dot(gs);if(c>=0&&u<=c)return i.copy(a);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return s=l/(l-c),i.copy(r).addScaledVector(zr,s);vs.subVectors(t,n);let f=zr.dot(vs),_=kr.dot(vs);if(_>=0&&f<=_)return i.copy(n);let g=f*h-l*_;if(g<=0&&h>=0&&_<=0)return o=h/(h-_),i.copy(r).addScaledVector(kr,o);let m=c*_-f*u;if(m<=0&&u-c>=0&&f-_>=0)return Gl.subVectors(n,a),o=(u-c)/(u-c+(f-_)),i.copy(a).addScaledVector(Gl,o);let p=1/(m+g+d);return s=g*p,o=d*p,i.copy(r).addScaledVector(zr,s).addScaledVector(kr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},dn={h:0,s:0,l:0};function Ms(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var Fe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Qe.workingColorSpace){if(e=rl(e,1),t=qe(t,0,1),i=qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=Ms(n,a,e+1/3),this.g=Ms(n,a,e),this.b=Ms(n,a,e-1/3)}return Qe.colorSpaceToWorking(this,r),this}setStyle(e,t=bt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let i=yc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=ta(e.r),this.g=ta(e.g),this.b=ta(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return Qe.workingToColorSpace(Ut.copy(this),e),Math.round(qe(Ut.r*255,0,255))*65536+Math.round(qe(Ut.g*255,0,255))*256+Math.round(qe(Ut.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(Ut.copy(this),t);let i=Ut.r,r=Ut.g,a=Ut.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,h=(s+n)/2;if(s===n)o=0,l=0;else{let c=n-s;switch(l=h<=.5?c/(n+s):c/(2-n-s),n){case i:o=(r-a)/c+(r<a?6:0);break;case r:o=(a-i)/c+2;break;case a:o=(i-r)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=bt){Qe.workingToColorSpace(Ut.copy(this),e);let t=Ut.r,i=Ut.g,r=Ut.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+t,Ji.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ji),e.getHSL(dn);let i=za(Ji.h,dn.h,t),r=za(Ji.s,dn.s,t),a=za(Ji.l,dn.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ut=new Fe;Fe.NAMES=yc;var Nd=0,Ci=class extends Cr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=wr,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ks,this.blendDst=Zs,this.blendEquation=Er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=aa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lr,this.stencilZFail=Lr,this.stencilZPass=Lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==wr&&(i.blending=this.blending),this.side!==ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ks&&(i.blendSrc=this.blendSrc),this.blendDst!==Zs&&(i.blendDst=this.blendDst),this.blendEquation!==Er&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==aa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Lr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Lr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Lr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},li=class extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xt=new U,pn=new ze,Od=0,Gt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Od++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Oo,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXY(t,pn.x,pn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=vi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=at(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),i=at(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),i=at(i,this.array),r=at(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),i=at(i,this.array),r=at(r,this.array),a=at(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Oo&&(e.usage=this.usage),e}},Mc=class extends Gt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Ec=class extends Gt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},It=class extends Gt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Fd=0,ii=new Be,Es=new Mt,Hr=new U,Zt=new Yi,Sa=new Yi,At=new U,Ti=class Tc extends Cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gc(t)?Ec:Mc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new Ze().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,i,r){return ii.makeTranslation(t,i,r),this.applyMatrix4(ii),this}scale(t,i,r){return ii.makeScale(t,i,r),this.applyMatrix4(ii),this}lookAt(t){return Es.lookAt(t),Es.updateMatrix(),this.applyMatrix4(Es.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new It(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];Zt.setFromBufferAttribute(n),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,Zt.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let r=this.boundingSphere.center;if(Zt.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];Sa.setFromBufferAttribute(o),this.morphTargetsRelative?(At.addVectors(Zt.min,Sa.min),Zt.expandByPoint(At),At.addVectors(Zt.max,Sa.max),Zt.expandByPoint(At)):(Zt.expandByPoint(Sa.min),Zt.expandByPoint(Sa.max))}Zt.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)At.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(At));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)At.fromBufferAttribute(o,h),l&&(Hr.fromBufferAttribute(t,h),At.add(Hr)),a=Math.max(a,r.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*r.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<r.count;L++)o[L]=new U,l[L]=new U;let h=new U,c=new U,u=new U,d=new ze,f=new ze,_=new ze,g=new U,m=new U;function p(L,E,M){h.fromBufferAttribute(r,L),c.fromBufferAttribute(r,E),u.fromBufferAttribute(r,M),d.fromBufferAttribute(n,L),f.fromBufferAttribute(n,E),_.fromBufferAttribute(n,M),c.sub(h),u.sub(h),f.sub(d),_.sub(d);let A=1/(f.x*_.y-_.x*f.y);isFinite(A)&&(g.copy(c).multiplyScalar(_.y).addScaledVector(u,-f.y).multiplyScalar(A),m.copy(u).multiplyScalar(f.x).addScaledVector(c,-_.x).multiplyScalar(A),o[L].add(g),o[E].add(g),o[M].add(g),l[L].add(m),l[E].add(m),l[M].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let L=0,E=x.length;L<E;++L){let M=x[L],A=M.start,F=M.count;for(let H=A,G=A+F;H<G;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let y=new U,b=new U,S=new U,w=new U;function R(L){S.fromBufferAttribute(a,L),w.copy(S);let E=o[L];y.copy(E),y.sub(S.multiplyScalar(S.dot(E))).normalize(),b.crossVectors(w,E);let M=b.dot(l[L])<0?-1:1;s.setXYZW(L,y.x,y.y,y.z,M)}for(let L=0,E=x.length;L<E;++L){let M=x[L],A=M.start,F=M.count;for(let H=A,G=A+F;H<G;H+=3)R(t.getX(H+0)),R(t.getX(H+1)),R(t.getX(H+2))}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Gt(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,f=r.count;d<f;d++)r.setXYZ(d,0,0,0);let a=new U,n=new U,s=new U,o=new U,l=new U,h=new U,c=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let _=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);a.fromBufferAttribute(i,_),n.fromBufferAttribute(i,g),s.fromBufferAttribute(i,m),c.subVectors(s,n),u.subVectors(a,n),c.cross(u),o.fromBufferAttribute(r,_),l.fromBufferAttribute(r,g),h.fromBufferAttribute(r,m),o.add(c),l.add(c),h.add(c),r.setXYZ(_,o.x,o.y,o.z),r.setXYZ(g,l.x,l.y,l.z),r.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,f=i.count;d<f;d+=3)a.fromBufferAttribute(i,d+0),n.fromBufferAttribute(i,d+1),s.fromBufferAttribute(i,d+2),c.subVectors(s,n),u.subVectors(a,n),c.cross(u),r.setXYZ(d+0,c.x,c.y,c.z),r.setXYZ(d+1,c.x,c.y,c.z),r.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)At.fromBufferAttribute(t,i),At.normalize(),t.setXYZ(i,At.x,At.y,At.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c),f=0,_=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*c;for(let p=0;p<c;p++)d[_++]=h[f++]}return new Gt(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Tc,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,r);i.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let c=0,u=h.length;c<u;c++){let d=h[c],f=t(d,r);l.push(f)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(a[l]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(i))}let n=t.morphAttributes;for(let h in n){let c=[],u=n[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,c=s.length;h<c;h++){let u=s[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vl=new Be,fr=new fa,fn=new Ei,Wl=new U,mn=new U,gn=new U,vn=new U,Ts=new U,_n=new U,Xl=new U,xn=new U,ot=class extends Mt{constructor(e=new Ti,t=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(a&&s){_n.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let h=s[o],c=a[o];h!==0&&(Ts.fromBufferAttribute(c,e),n?_n.addScaledVector(Ts,h):_n.addScaledVector(Ts.sub(t),h))}t.add(_n)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fn.copy(i.boundingSphere),fn.applyMatrix4(a),fr.copy(e.ray).recast(e.near),!(fn.containsPoint(fr.origin)===!1&&(fr.intersectSphere(fn,Wl)===null||fr.origin.distanceToSquared(Wl)>(e.far-e.near)**2))&&(Vl.copy(a).invert(),fr.copy(e.ray).applyMatrix4(Vl),!(i.boundingBox!==null&&fr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fr)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,u=a.groups,d=a.drawRange;if(s!==null)if(Array.isArray(n))for(let f=0,_=u.length;f<_;f++){let g=u[f],m=n[g.materialIndex],p=Math.max(g.start,d.start),x=Math.min(s.count,Math.min(g.start+g.count,d.start+d.count));for(let y=p,b=x;y<b;y+=3){let S=s.getX(y),w=s.getX(y+1),R=s.getX(y+2);r=yn(this,m,e,i,l,h,c,S,w,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let f=Math.max(0,d.start),_=Math.min(s.count,d.start+d.count);for(let g=f,m=_;g<m;g+=3){let p=s.getX(g),x=s.getX(g+1),y=s.getX(g+2);r=yn(this,n,e,i,l,h,c,p,x,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let f=0,_=u.length;f<_;f++){let g=u[f],m=n[g.materialIndex],p=Math.max(g.start,d.start),x=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=p,b=x;y<b;y+=3){let S=y,w=y+1,R=y+2;r=yn(this,m,e,i,l,h,c,S,w,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let f=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=f,m=_;g<m;g+=3){let p=g,x=g+1,y=g+2;r=yn(this,n,e,i,l,h,c,p,x,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function Bd(e,t,i,r,a,n,s,o){let l;if(t.side===kt?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===ji,o),l===null)return null;xn.copy(o),xn.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(xn);return h<i.near||h>i.far?null:{distance:h,point:xn.clone(),object:e}}function yn(e,t,i,r,a,n,s,o,l,h){e.getVertexPosition(o,mn),e.getVertexPosition(l,gn),e.getVertexPosition(h,vn);let c=Bd(e,t,i,r,mn,gn,vn,Xl);if(c){let u=new U;ba.getBarycoord(Xl,mn,gn,vn,u),a&&(c.uv=ba.getInterpolatedAttribute(a,o,l,h,u,new ze)),n&&(c.uv1=ba.getInterpolatedAttribute(n,o,l,h,u,new ze)),s&&(c.normal=ba.getInterpolatedAttribute(s,o,l,h,u,new U),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new U,materialIndex:0};ba.getNormal(mn,gn,vn,d.normal),c.face=d,c.barycoord=u}return c}var Qa=class bc extends Ti{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],u=[],d=0,f=0;_("z","y","x",-1,-1,r,i,t,s,n,0),_("z","y","x",1,-1,r,i,-t,s,n,1),_("x","z","y",1,1,t,r,i,a,s,2),_("x","z","y",1,-1,t,r,-i,a,s,3),_("x","y","z",1,-1,t,i,r,a,n,4),_("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new It(h,3)),this.setAttribute("normal",new It(c,3)),this.setAttribute("uv",new It(u,2));function _(g,m,p,x,y,b,S,w,R,L,E){let M=b/R,A=S/L,F=b/2,H=S/2,G=w/2,O=R+1,X=L+1,Z=0,V=0,$=new U;for(let ae=0;ae<X;ae++){let ue=ae*A-H;for(let fe=0;fe<O;fe++){let He=fe*M-F;$[g]=He*x,$[m]=ue*y,$[p]=G,h.push($.x,$.y,$.z),$[g]=0,$[m]=0,$[p]=w>0?1:-1,c.push($.x,$.y,$.z),u.push(fe/R),u.push(1-ae/L),Z+=1}}for(let ae=0;ae<L;ae++)for(let ue=0;ue<R;ue++){let fe=d+ue+O*ae,He=d+ue+O*(ae+1),De=d+(ue+1)+O*(ae+1),J=d+(ue+1)+O*ae;l.push(fe,He,J),l.push(He,De,J),V+=6}o.addGroup(f,V,E),f+=V,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bc(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ha(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone():Array.isArray(a)?t[i][r]=a.slice():t[i][r]=a}}return t}function zt(e){let t={};for(let i=0;i<e.length;i++){let r=ha(e[i]);for(let a in r)t[a]=r[a]}return t}function zd(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function Sc(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qe.workingColorSpace}var wc={clone:ha,merge:zt},kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dt=class extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kd,this.fragmentShader=Hd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ha(e.uniforms),this.uniformsGroups=zd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ac=class extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},er=new U,jl=new ze,ql=new ze,Ot=class extends Ac{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=la*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return la*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(er.x,er.y).multiplyScalar(-e/er.z),er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(er.x,er.y).multiplyScalar(-e/er.z)}getViewSize(e,t){return this.getViewBounds(e,jl,ql),t.subVectors(ql,jl)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ba*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gr=-90,Vr=1,Rc=class extends Mt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ot(Gr,Vr,e,t);r.layers=this.layers,this.add(r);let a=new Ot(Gr,Vr,e,t);a.layers=this.layers,this.add(a);let n=new Ot(Gr,Vr,e,t);n.layers=this.layers,this.add(n);let s=new Ot(Gr,Vr,e,t);s.layers=this.layers,this.add(s);let o=new Ot(Gr,Vr,e,t);o.layers=this.layers,this.add(o);let l=new Ot(Gr,Vr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Yn)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,h]=this.children,c=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,n),e.setRenderTarget(i,2,r),e.render(t,s),e.setRenderTarget(i,3,r),e.render(t,o),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(c,u,d),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Cc=class extends Wt{constructor(e=[],t=na,i,r,a,n,s,o,l,h){super(e,t,i,r,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pc=class extends qi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Cc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Qa(5,5,5),a=new dt({name:"CubemapFromEquirect",uniforms:ha(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:kt,blending:or});a.uniforms.tEquirect.value=t;let n=new ot(r,a),s=t.minFilter;return t.minFilter===ki&&(t.minFilter=Qt),new Rc(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},xi=class extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gd={type:"move"},bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),m=this._getHandJoint(l,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],u=h.position.distanceTo(c.position),d=.02,f=.005;l.inputState.pinching&&u>d+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Gd)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new xi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Jn=class extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vd=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Oo,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Bt=new U,Wd=class Lc{constructor(t,i,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)Bt.fromBufferAttribute(this,i),Bt.applyMatrix4(t),this.setXYZ(i,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)Bt.fromBufferAttribute(this,i),Bt.applyNormalMatrix(t),this.setXYZ(i,Bt.x,Bt.y,Bt.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)Bt.fromBufferAttribute(this,i),Bt.transformDirection(t),this.setXYZ(i,Bt.x,Bt.y,Bt.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=vi(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=at(r,this.array)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=at(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=at(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=at(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=at(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=vi(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=vi(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=vi(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=vi(i,this.array)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=at(i,this.array),r=at(r,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=at(i,this.array),r=at(r,this.array),a=at(a,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this}setXYZW(t,i,r,a,n){return t=t*this.data.stride+this.offset,this.normalized&&(i=at(i,this.array),r=at(r,this.array),a=at(a,this.array),n=at(n,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this.data.array[t+3]=n,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return new Gt(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Lc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Yl=new U,Kl=new et,Zl=new et,Xd=new U,$l=new Be,Mn=new U,Ss=new Ei,Ql=new Be,ws=new fa,jd=class extends ot{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bl,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Yi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Mn),this.boundingBox.expandByPoint(Mn)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ei),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Mn),this.boundingSphere.expandByPoint(Mn)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(r),e.ray.intersectsSphere(Ss)!==!1&&(Ql.copy(r).invert(),ws.copy(e.ray).applyMatrix4(Ql),!(this.boundingBox!==null&&ws.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new et,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===bl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;Kl.fromBufferAttribute(r.attributes.skinIndex,e),Zl.fromBufferAttribute(r.attributes.skinWeight,e),Yl.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){let n=Zl.getComponent(a);if(n!==0){let s=Kl.getComponent(a);$l.multiplyMatrices(i.bones[s].matrixWorld,i.boneInverses[s]),t.addScaledVector(Xd.copy(Yl).applyMatrix4($l),n)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ic=class extends Mt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Dc=class extends Wt{constructor(e=null,t=1,i=1,r,a,n,s,o,l=Ht,h=Ht,c,u){super(null,n,s,o,l,h,r,a,c,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jl=new Be,qd=new Be,Yd=class Uc{constructor(t=[],i=[]){this.uuid=yi(),this.bones=t.slice(0),this.boneInverses=i,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,i=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),i.length===0)this.calculateInverses();else if(t.length!==i.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let r=0,a=this.bones.length;r<a;r++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,i=this.bones.length;t<i;t++){let r=new Be;this.bones[t]&&r.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(r)}}pose(){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];r&&r.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];r&&(r.parent&&r.parent.isBone?(r.matrix.copy(r.parent.matrixWorld).invert(),r.matrix.multiply(r.matrixWorld)):r.matrix.copy(r.matrixWorld),r.matrix.decompose(r.position,r.quaternion,r.scale))}}update(){let t=this.bones,i=this.boneInverses,r=this.boneMatrices,a=this.boneTexture;for(let n=0,s=t.length;n<s;n++){let o=t[n]?t[n].matrixWorld:qd;Jl.multiplyMatrices(o,i[n]),Jl.toArray(r,n*16)}a!==null&&(a.needsUpdate=!0)}clone(){return new Uc(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let i=new Float32Array(t*t*4);i.set(this.boneMatrices);let r=new Dc(i,t,t,si,_i);return r.needsUpdate=!0,this.boneMatrices=i,this.boneTexture=r,this}getBoneByName(t){for(let i=0,r=this.bones.length;i<r;i++){let a=this.bones[i];if(a.name===t)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,i){this.uuid=t.uuid;for(let r=0,a=t.bones.length;r<a;r++){let n=t.bones[r],s=i[n];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",n),s=new Ic),this.bones.push(s),this.boneInverses.push(new Be().fromArray(t.boneInverses[r]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let i=this.bones,r=this.boneInverses;for(let a=0,n=i.length;a<n;a++){let s=i[a];t.bones.push(s.uuid);let o=r[a];t.boneInverses.push(o.toArray())}return t}},Jt=class extends Gt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Wr=new Be,eh=new Be,En=[],th=new Yi,Kd=new Be,wa=new ot,Aa=new Ei,sl=class extends ot{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Jt(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Kd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Wr),th.copy(e.boundingBox).applyMatrix4(Wr),this.boundingBox.union(th)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Wr),Aa.copy(e.boundingSphere).applyMatrix4(Wr),this.boundingSphere.union(Aa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=e*a+1;for(let s=0;s<i.length;s++)i[s]=r[n+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(wa.geometry=this.geometry,wa.material=this.material,wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Aa.copy(this.boundingSphere),Aa.applyMatrix4(i),e.ray.intersectsSphere(Aa)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Wr),eh.multiplyMatrices(i,Wr),wa.matrixWorld=eh,wa.raycast(e,En);for(let n=0,s=En.length;n<s;n++){let o=En[n];o.instanceId=a,o.object=this,t.push(o)}En.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Jt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Dc(new Float32Array(r*this.count),r,this.count,Jo,_i));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<i.length;l++)n+=i[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=r*e;a[o]=s,a.set(i,o+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},As=new U,Zd=new U,$d=new Ze,zi=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=As.subVectors(i,t).cross(Zd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(As),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||$d.getNormalMatrix(e),r=this.coplanarPoint(As).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},mr=new Ei,Qd=new ze(.5,.5),Tn=new U,ol=class{constructor(e=new zi,t=new zi,i=new zi,r=new zi,a=new zi,n=new zi){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ri,i=!1){let r=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],h=a[4],c=a[5],u=a[6],d=a[7],f=a[8],_=a[9],g=a[10],m=a[11],p=a[12],x=a[13],y=a[14],b=a[15];if(r[0].setComponents(l-n,d-h,m-f,b-p).normalize(),r[1].setComponents(l+n,d+h,m+f,b+p).normalize(),r[2].setComponents(l+s,d+c,m+_,b+x).normalize(),r[3].setComponents(l-s,d-c,m-_,b-x).normalize(),i)r[4].setComponents(o,u,g,y).normalize(),r[5].setComponents(l-o,d-u,m-g,b-y).normalize();else if(r[4].setComponents(l-o,d-u,m-g,b-y).normalize(),t===Ri)r[5].setComponents(l+o,d+u,m+g,b+y).normalize();else if(t===Yn)r[5].setComponents(o,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(e){mr.center.set(0,0,0);let t=Qd.distanceTo(e.center);return mr.radius=.7071067811865476+t,mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Tn.x=r.normal.x>0?e.max.x:e.min.x,Tn.y=r.normal.y>0?e.max.y:e.min.y,Tn.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Tn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nc=class extends Ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Kn=new U,Zn=new U,ih=new Be,Ra=new fa,bn=new Ei,Rs=new U,rh=new U,ll=class extends Mt{constructor(e=new Ti,t=new Nc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)Kn.fromBufferAttribute(t,r-1),Zn.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Kn.distanceTo(Zn);e.setAttribute("lineDistance",new It(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bn.copy(i.boundingSphere),bn.applyMatrix4(r),bn.radius+=a,e.ray.intersectsSphere(bn)===!1)return;ih.copy(r).invert(),Ra.copy(e.ray).applyMatrix4(ih);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=this.isLineSegments?2:1,h=i.index,c=i.attributes.position;if(h!==null){let u=Math.max(0,n.start),d=Math.min(h.count,n.start+n.count);for(let f=u,_=d-1;f<_;f+=l){let g=h.getX(f),m=h.getX(f+1),p=Sn(this,e,Ra,o,g,m,f);p&&t.push(p)}if(this.isLineLoop){let f=h.getX(d-1),_=h.getX(u),g=Sn(this,e,Ra,o,f,_,d-1);g&&t.push(g)}}else{let u=Math.max(0,n.start),d=Math.min(c.count,n.start+n.count);for(let f=u,_=d-1;f<_;f+=l){let g=Sn(this,e,Ra,o,f,f+1,f);g&&t.push(g)}if(this.isLineLoop){let f=Sn(this,e,Ra,o,d-1,u,d-1);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function Sn(e,t,i,r,a,n,s){let o=e.geometry.attributes.position;if(Kn.fromBufferAttribute(o,a),Zn.fromBufferAttribute(o,n),i.distanceSqToSegment(Kn,Zn,Rs,rh)>r)return;Rs.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(Rs);if(!(l<t.near||l>t.far))return{distance:l,point:rh.clone().applyMatrix4(e.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:e}}var ah=new U,nh=new U,Jd=class extends ll{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)ah.fromBufferAttribute(t,r),nh.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+ah.distanceTo(nh);e.setAttribute("lineDistance",new It(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ep=class extends ll{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Oc=class extends Ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sh=new Be,Bo=new fa,wn=new Ei,An=new U,tp=class extends Mt{constructor(e=new Ti,t=new Oc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wn.copy(i.boundingSphere),wn.applyMatrix4(r),wn.radius+=a,e.ray.intersectsSphere(wn)===!1)return;sh.copy(r).invert(),Bo.copy(e.ray).applyMatrix4(sh);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=i.index,h=i.attributes.position;if(l!==null){let c=Math.max(0,n.start),u=Math.min(l.count,n.start+n.count);for(let d=c,f=u;d<f;d++){let _=l.getX(d);An.fromBufferAttribute(h,_),oh(An,_,o,r,e,t,this)}}else{let c=Math.max(0,n.start),u=Math.min(h.count,n.start+n.count);for(let d=c,f=u;d<f;d++)An.fromBufferAttribute(h,d),oh(An,d,o,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function oh(e,t,i,r,a,n,s){let o=Bo.distanceSqToPoint(e);if(o<i){let l=new U;Bo.closestPointToPoint(e,l),l.applyMatrix4(r);let h=a.ray.origin.distanceTo(l);if(h<a.near||h>a.far)return;n.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var ip=class extends Wt{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},hl=class extends Wt{constructor(e,t,i=hr,r,a,n,s=Ht,o=Ht,l,h=Xa,c=1){if(h!==Xa&&h!==ja)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:c};super(u,r,a,n,s,o,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new al(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Fc=class extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rp=class Bc extends Ti{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let c=[],u=[],d=[],f=[],_=0,g=[],m=r/2,p=0;x(),s===!1&&(t>0&&y(!0),i>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new It(u,3)),this.setAttribute("normal",new It(d,3)),this.setAttribute("uv",new It(f,2));function x(){let b=new U,S=new U,w=0,R=(i-t)/r;for(let L=0;L<=n;L++){let E=[],M=L/n,A=M*(i-t)+t;for(let F=0;F<=a;F++){let H=F/a,G=H*l+o,O=Math.sin(G),X=Math.cos(G);S.x=A*O,S.y=-M*r+m,S.z=A*X,u.push(S.x,S.y,S.z),b.set(O,R,X).normalize(),d.push(b.x,b.y,b.z),f.push(H,1-M),E.push(_++)}g.push(E)}for(let L=0;L<a;L++)for(let E=0;E<n;E++){let M=g[E][L],A=g[E+1][L],F=g[E+1][L+1],H=g[E][L+1];(t>0||E!==0)&&(c.push(M,A,H),w+=3),(i>0||E!==n-1)&&(c.push(A,F,H),w+=3)}h.addGroup(p,w,0),p+=w}function y(b){let S=_,w=new ze,R=new U,L=0,E=b===!0?t:i,M=b===!0?1:-1;for(let F=1;F<=a;F++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),_++;let A=_;for(let F=0;F<=a;F++){let H=F/a*l+o,G=Math.cos(H),O=Math.sin(H);R.x=E*O,R.y=m*M,R.z=E*G,u.push(R.x,R.y,R.z),d.push(0,M,0),w.x=G*.5+.5,w.y=O*.5*M+.5,f.push(w.x,w.y),_++}for(let F=0;F<a;F++){let H=S+F,G=A+F;b===!0?c.push(G,G+1,H):c.push(G+1,G,H),L+=3}h.addGroup(p,L,b===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bc(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ap=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,n;t?n=t:n=e*i[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=i[r]-n,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);let h=i[r],c=i[r+1]-h,u=(n-h)/c;return(r+u)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=t||(a.isVector2?new ze:new U);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new U,r=[],a=[],n=[],s=new U,o=new Be;for(let d=0;d<=e;d++){let f=d/e;r[d]=this.getTangentAt(f,new U)}a[0]=new U,n[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),c=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),c<=l&&(l=c,i.set(0,1,0)),u<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),n[d]=n[d-1].clone(),s.crossVectors(r[d-1],r[d]),s.length()>Number.EPSILON){s.normalize();let f=Math.acos(qe(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(o.makeRotationAxis(s,f))}n[d].crossVectors(r[d],a[d])}if(t===!0){let d=Math.acos(qe(a[0].dot(a[e]),-1,1));d/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(d=-d);for(let f=1;f<=e;f++)a[f].applyMatrix4(o.makeRotationAxis(r[f],d*f)),n[f].crossVectors(r[f],a[f])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function cl(){let e=0,t=0,i=0,r=0;function a(n,s,o,l){e=n,t=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,h){a(s,o,h*(o-n),h*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,h,c,u){let d=(s-n)/h-(o-n)/(h+c)+(o-s)/c,f=(o-s)/c-(l-s)/(c+u)+(l-o)/u;d*=c,f*=c,a(s,o,d,f)},calc:function(n){let s=n*n,o=s*n;return e+t*n+i*s+r*o}}}var Rn=new U,Cs=new cl,Ps=new cl,Ls=new cl,np=class extends ap{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new U){let i=t,r=this.points,a=r.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,h;this.closed||s>0?l=r[(s-1)%a]:(Rn.subVectors(r[0],r[1]).add(r[0]),l=Rn);let c=r[s%a],u=r[(s+1)%a];if(this.closed||s+2<a?h=r[(s+2)%a]:(Rn.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=Rn),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(c),d),_=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),f<1e-4&&(f=_),g<1e-4&&(g=_),Cs.initNonuniformCatmullRom(l.x,c.x,u.x,h.x,f,_,g),Ps.initNonuniformCatmullRom(l.y,c.y,u.y,h.y,f,_,g),Ls.initNonuniformCatmullRom(l.z,c.z,u.z,h.z,f,_,g)}else this.curveType==="catmullrom"&&(Cs.initCatmullRom(l.x,c.x,u.x,h.x,this.tension),Ps.initCatmullRom(l.y,c.y,u.y,h.y,this.tension),Ls.initCatmullRom(l.z,c.z,u.z,h.z,this.tension));return i.set(Cs.calc(o),Ps.calc(o),Ls.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},Ft=class zc extends Ti{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),h=o+1,c=l+1,u=t/o,d=i/l,f=[],_=[],g=[],m=[];for(let p=0;p<c;p++){let x=p*d-s;for(let y=0;y<h;y++){let b=y*u-n;_.push(b,-x,0),g.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let y=x+h*p,b=x+h*(p+1),S=x+1+h*(p+1),w=x+1+h*p;f.push(y,b,w),f.push(b,S,w)}this.setIndex(f),this.setAttribute("position",new It(_,3)),this.setAttribute("normal",new It(g,3)),this.setAttribute("uv",new It(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zc(t.width,t.height,t.widthSegments,t.heightSegments)}},kc=class Hc extends Ti{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),h=0,c=[],u=new U,d=new U,f=[],_=[],g=[],m=[];for(let p=0;p<=r;p++){let x=[],y=p/r,b=0;p===0&&s===0?b=.5/i:p===r&&l===Math.PI&&(b=-.5/i);for(let S=0;S<=i;S++){let w=S/i;u.x=-t*Math.cos(a+w*n)*Math.sin(s+y*o),u.y=t*Math.cos(s+y*o),u.z=t*Math.sin(a+w*n)*Math.sin(s+y*o),_.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(w+b,1-y),x.push(h++)}c.push(x)}for(let p=0;p<r;p++)for(let x=0;x<i;x++){let y=c[p][x+1],b=c[p][x],S=c[p+1][x],w=c[p+1][x+1];(p!==0||s>0)&&f.push(y,b,w),(p!==r-1||l<Math.PI)&&f.push(b,S,w)}this.setIndex(f),this.setAttribute("position",new It(_,3)),this.setAttribute("normal",new It(g,3)),this.setAttribute("uv",new It(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ma=class extends Ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uc,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bi=class extends ma{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},sp=class extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},op=class extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Cn(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function lp(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function hp(e){function t(a,n){return e[a]-e[n]}let i=e.length,r=new Array(i);for(let a=0;a!==i;++a)r[a]=a;return r.sort(t),r}function lh(e,t,i){let r=e.length,a=new e.constructor(r);for(let n=0,s=0;s!==r;++n){let o=i[n]*t;for(let l=0;l!==t;++l)a[s++]=e[o+l]}return a}function Gc(e,t,i,r){let a=1,n=e[0];for(;n!==void 0&&n[r]===void 0;)n=e[a++];if(n===void 0)return;let s=n[r];if(s!==void 0)if(Array.isArray(s))do s=n[r],s!==void 0&&(t.push(n.time),i.push(...s)),n=e[a++];while(n!==void 0);else if(s.toArray!==void 0)do s=n[r],s!==void 0&&(t.push(n.time),s.toArray(i,i.length)),n=e[a++];while(n!==void 0);else do s=n[r],s!==void 0&&(t.push(n.time),i.push(s)),n=e[a++];while(n!==void 0)}var Ja=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},cp=class extends Ja{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sl,endingEnd:Sl}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case wl:a=e,s=2*t-i;break;case Al:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case wl:n=e,o=2*i-t;break;case Al:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this._offsetPrev,c=this._offsetNext,u=this._weightPrev,d=this._weightNext,f=(i-t)/(r-t),_=f*f,g=_*f,m=-u*g+2*u*_-u*f,p=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*f+1,x=(-1-d)*g+(1.5+d)*_+.5*f,y=d*g-d*_;for(let b=0;b!==s;++b)a[b]=m*n[h+b]+p*n[l+b]+x*n[o+b]+y*n[c+b];return a}},up=class extends Ja{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=(i-t)/(r-t),c=1-h;for(let u=0;u!==s;++u)a[u]=n[l+u]*c+n[o+u]*h;return a}},dp=class extends Ja{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Si=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Cn(t,this.TimeBufferType),this.values=Cn(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Cn(e.times,Array),values:Cn(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new dp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new up(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cp(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case qa:t=this.InterpolantFactoryMethodDiscrete;break;case Ya:t=this.InterpolantFactoryMethodLinear;break;case rs:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qa;case this.InterpolantFactoryMethodLinear:return Ya;case this.InterpolantFactoryMethodSmooth:return rs}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&lp(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===rs,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],h=e[s+1];if(l!==h&&(s!==1||l!==e[0]))if(r)o=!0;else{let c=s*i,u=c-i,d=c+i;for(let f=0;f!==i;++f){let _=t[c+f];if(_!==t[u+f]||_!==t[d+f]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let c=s*i,u=n*i;for(let d=0;d!==i;++d)t[u+d]=t[c+d]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Si.prototype.ValueTypeName="";Si.prototype.TimeBufferType=Float32Array;Si.prototype.ValueBufferType=Float32Array;Si.prototype.DefaultInterpolation=Ya;var ga=class extends Si{constructor(e,t,i){super(e,t,i)}};ga.prototype.ValueTypeName="bool";ga.prototype.ValueBufferType=Array;ga.prototype.DefaultInterpolation=qa;ga.prototype.InterpolantFactoryMethodLinear=void 0;ga.prototype.InterpolantFactoryMethodSmooth=void 0;var Vc=class extends Si{constructor(e,t,i,r){super(e,t,i,r)}};Vc.prototype.ValueTypeName="color";var ca=class extends Si{constructor(e,t,i,r){super(e,t,i,r)}};ca.prototype.ValueTypeName="number";var pp=class extends Ja{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let h=l+s;l!==h;l+=4)Lt.slerpFlat(a,0,n,l-s,n,l,o);return a}},ua=class extends Si{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new pp(this.times,this.values,this.getValueSize(),e)}};ua.prototype.ValueTypeName="quaternion";ua.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends Si{constructor(e,t,i){super(e,t,i)}};va.prototype.ValueTypeName="string";va.prototype.ValueBufferType=Array;va.prototype.DefaultInterpolation=qa;va.prototype.InterpolantFactoryMethodLinear=void 0;va.prototype.InterpolantFactoryMethodSmooth=void 0;var da=class extends Si{constructor(e,t,i,r){super(e,t,i,r)}};da.prototype.ValueTypeName="vector";var fp=class{constructor(e="",t=-1,i=[],r=Xu){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=yi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let n=0,s=i.length;n!==s;++n)t.push(gp(i[n]).scale(r));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,n=i.length;a!==n;++a)t.push(Si.toJSON(i[a]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let a=t.length,n=[];for(let s=0;s<a;s++){let o=[],l=[];o.push((s+a-1)%a,s,(s+1)%a),l.push(0,1,0);let h=hp(o);o=lh(o,1,h),l=lh(l,1,h),!r&&o[0]===0&&(o.push(a),l.push(l[0])),n.push(new ca(".morphTargetInfluences["+t[s].name+"]",o,l).scale(1/i))}return new this(e,-1,n)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},a=/^([\w-]*?)([\d]+)$/;for(let s=0,o=e.length;s<o;s++){let l=e[s],h=l.name.match(a);if(h&&h.length>1){let c=h[1],u=r[c];u||(r[c]=u=[]),u.push(l)}}let n=[];for(let s in r)n.push(this.CreateFromMorphTargetSequence(s,r[s],t,i));return n}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,c,u,d,f){if(u.length!==0){let _=[],g=[];Gc(u,_,g,d),_.length!==0&&f.push(new h(c,_,g))}},r=[],a=e.name||"default",n=e.fps||30,s=e.blendMode,o=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let c=l[h].keys;if(!(!c||c.length===0))if(c[0].morphTargets){let u={},d;for(d=0;d<c.length;d++)if(c[d].morphTargets)for(let f=0;f<c[d].morphTargets.length;f++)u[c[d].morphTargets[f]]=-1;for(let f in u){let _=[],g=[];for(let m=0;m!==c[d].morphTargets.length;++m){let p=c[d];_.push(p.time),g.push(p.morphTarget===f?1:0)}r.push(new ca(".morphTargetInfluence["+f+"]",_,g))}o=u.length*n}else{let u=".bones["+t[h].name+"]";i(da,u+".position",c,"pos",r),i(ua,u+".quaternion",c,"rot",r),i(da,u+".scale",c,"scl",r)}}return r.length===0?null:new this(a,o,r,s)}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let a=this.tracks[i];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function mp(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ca;case"vector":case"vector2":case"vector3":case"vector4":return da;case"color":return Vc;case"quaternion":return ua;case"bool":case"boolean":return ga;case"string":return va}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+e)}function gp(e){if(e.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=mp(e.type);if(e.times===void 0){let i=[],r=[];Gc(e.keys,i,r,"value"),e.times=i,e.values=r}return t.parse!==void 0?t.parse(e):new t(e.name,e.times,e.values,e.interpolation)}var Hi={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},vp=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){s++,a===!1&&r.onStart!==void 0&&r.onStart(h,n,s),a=!0},this.itemEnd=function(h){n++,r.onProgress!==void 0&&r.onProgress(h,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,u=l.length;c<u;c+=2){let d=l[c],f=l[c+1];if(d.global&&(d.lastIndex=0),d.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},_p=new vp,_a=class{constructor(e){this.manager=e!==void 0?e:_p,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};_a.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oi={},xp=class extends Error{constructor(e,t){super(e),this.response=t}},Wc=class extends _a{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=Hi.get(`file:${e}`);if(a!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0),a;if(Oi[e]!==void 0){Oi[e].push({onLoad:t,onProgress:i,onError:r});return}Oi[e]=[],Oi[e].push({onLoad:t,onProgress:i,onError:r});let n=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),s=this.mimeType,o=this.responseType;fetch(n).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Oi[e],c=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,f=d!==0,_=0,g=new ReadableStream({start(m){p();function p(){c.read().then(({done:x,value:y})=>{if(x)m.close();else{_+=y.byteLength;let b=new ProgressEvent("progress",{lengthComputable:f,loaded:_,total:d});for(let S=0,w=h.length;S<w;S++){let R=h[S];R.onProgress&&R.onProgress(b)}m.enqueue(y),p()}},x=>{m.error(x)})}}});return new Response(g)}else throw new xp(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(o){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,s));case"json":return l.json();default:if(s==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(s),c=h&&h[1]?h[1].toLowerCase():void 0,u=new TextDecoder(c);return l.arrayBuffer().then(d=>u.decode(d))}}}).then(l=>{Hi.add(`file:${e}`,l);let h=Oi[e];delete Oi[e];for(let c=0,u=h.length;c<u;c++){let d=h[c];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Oi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Oi[e];for(let c=0,u=h.length;c<u;c++){let d=h[c];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Xr=new WeakMap,yp=class extends _a{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,n=Hi.get(`image:${e}`);if(n!==void 0){if(n.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(n),a.manager.itemEnd(e)},0);else{let c=Xr.get(n);c===void 0&&(c=[],Xr.set(n,c)),c.push({onLoad:t,onError:r})}return n}let s=Ka("img");function o(){h(),t&&t(this);let c=Xr.get(this)||[];for(let u=0;u<c.length;u++){let d=c[u];d.onLoad&&d.onLoad(this)}Xr.delete(this),a.manager.itemEnd(e)}function l(c){h(),r&&r(c),Hi.remove(`image:${e}`);let u=Xr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onError&&f.onError(c)}Xr.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){s.removeEventListener("load",o,!1),s.removeEventListener("error",l,!1)}return s.addEventListener("load",o,!1),s.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),Hi.add(`image:${e}`,s),a.manager.itemStart(e),s.src=e,s}},$n=class extends _a{constructor(e){super(e)}load(e,t,i,r){let a=new Wt,n=new yp(this.manager);return n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(e,function(s){a.image=s,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},es=class extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Xc=class extends es{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Is=new Be,hh=new U,ch=new U,ul=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ol,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;hh.setFromMatrixPosition(e.matrixWorld),t.position.copy(hh),ch.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ch),t.updateMatrixWorld(),Is.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Is,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Is)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Mp=class extends ul{constructor(){super(new Ot(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=la*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(i!==t.fov||r!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ep=class extends es{constructor(e,t,i=0,r=Math.PI/3,a=0,n=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.distance=i,this.angle=r,this.penumbra=a,this.decay=n,this.map=null,this.shadow=new Mp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},uh=new Be,Ca=new U,Ds=new U,Tp=class extends ul{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ze(4,2),this._viewportCount=6,this._viewports=[new et(2,1,1,1),new et(0,1,1,1),new et(3,1,1,1),new et(1,1,1,1),new et(3,0,1,1),new et(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),Ca.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ca),Ds.copy(i.position),Ds.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Ds),i.updateMatrixWorld(),r.makeTranslation(-Ca.x,-Ca.y,-Ca.z),uh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uh,i.coordinateSystem,i.reversedDepth)}},zo=class extends es{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Tp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},en=class extends Ac{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bp=class extends ul{constructor(){super(new en(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jc=class extends es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new bp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ka=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},tn=class extends Ti{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Us=new WeakMap,Sp=class extends _a{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,n=Hi.get(`image-bitmap:${e}`);if(n!==void 0){if(a.manager.itemStart(e),n.then){n.then(l=>{if(Us.has(n)===!0)r&&r(Us.get(n)),a.manager.itemError(e),a.manager.itemEnd(e);else return t&&t(l),a.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(n),a.manager.itemEnd(e)},0),n}let s={};s.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",s.headers=this.requestHeader,s.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,s).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(l){return Hi.add(`image-bitmap:${e}`,l),t&&t(l),a.manager.itemEnd(e),l}).catch(function(l){r&&r(l),Us.set(o,l),Hi.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});Hi.add(`image-bitmap:${e}`,o),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},wp=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},dl="\\[\\]\\.:\\/",Ap=new RegExp("["+dl+"]","g"),pl="[^"+dl+"]",Rp="[^"+dl.replace("\\.","")+"]",Cp=/((?:WC+[\/:])*)/.source.replace("WC",pl),Pp=/(WCOD+)?/.source.replace("WCOD",Rp),Lp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pl),Ip=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pl),Dp=new RegExp("^"+Cp+Pp+Lp+Ip+"$"),Up=["material","materials","bones","map"],Np=class{constructor(e,t,i){let r=i||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},mt=class Kr{constructor(t,i,r){this.path=i,this.parsedPath=r||Kr.parseTrackName(i),this.node=Kr.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new Kr.Composite(t,i,r):new Kr(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ap,"")}static parseTrackName(t){let i=Dp.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);Up.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=Kr.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){let h=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=Np;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var d1=new Float32Array(1),dh=new Be,Op=class{constructor(e,t,i=0,r=1/0){this.ray=new fa(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new nl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return dh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dh),this}intersectObject(e,t=!0,i=[]){return ko(e,this,i,t),i.sort(ph),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)ko(e[r],this,i,t);return i.sort(ph),i}};function ph(e,t){return e.distance-t.distance}function ko(e,t,i,r){let a=!0;if(e.layers.test(t.layers)&&e.raycast(t,i)===!1&&(a=!1),a===!0&&r===!0){let n=e.children;for(let s=0,o=n.length;s<o;s++)ko(n[s],t,i,!0)}}var fh=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Fp=class extends Cr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function mh(e,t,i,r){let a=Bp(r);switch(i){case oc:return e*t;case Jo:return e*t/a.components*a.byteLength;case el:return e*t/a.components*a.byteLength;case hc:return e*t*2/a.components*a.byteLength;case tl:return e*t*2/a.components*a.byteLength;case lc:return e*t*3/a.components*a.byteLength;case si:return e*t*4/a.components*a.byteLength;case il:return e*t*4/a.components*a.byteLength;case Fn:case Bn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case zn:case kn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case oo:case ho:return Math.max(e,16)*Math.max(t,8)/4;case so:case lo:return Math.max(e,8)*Math.max(t,8)/2;case co:case uo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case po:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case mo:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case go:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case vo:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _o:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case xo:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case yo:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Eo:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case To:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case bo:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case So:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case wo:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ao:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ro:case Co:case Po:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Lo:case Io:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Do:case Uo:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Bp(e){switch(e){case Mi:case rc:return{byteLength:1,components:1};case Va:case ac:case cr:return{byteLength:2,components:1};case $o:case Qo:return{byteLength:2,components:4};case hr:case Zo:case _i:return{byteLength:4,components:1};case nc:case sc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function qc(){let e=null,t=!1,i=null,r=null;function a(n,s){i(n,s),r=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&i!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function zp(e){let t=new WeakMap;function i(o,l){let h=o.array,c=o.usage,u=h.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,h,c),o.onUploadCallback();let f;if(h instanceof Float32Array)f=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=e.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=e.HALF_FLOAT:f=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=e.SHORT;else if(h instanceof Uint32Array)f=e.UNSIGNED_INT;else if(h instanceof Int32Array)f=e.INT;else if(h instanceof Int8Array)f=e.BYTE;else if(h instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function r(o,l,h){let c=l.array,u=l.updateRanges;if(e.bindBuffer(h,o),u.length===0)e.bufferSubData(h,0,c);else{u.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<u.length;f++){let _=u[d],g=u[f];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,_=u.length;f<_;f++){let g=u[f];e.bufferSubData(h,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,i(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,o,l),h.version=o.version}}return{get:a,remove:n,update:s}}var kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hp=`#ifdef USE_ALPHAHASH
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
#endif`,Gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jp=`#ifdef USE_AOMAP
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
#endif`,qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yp=`#ifdef USE_BATCHING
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
#endif`,Kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jp=`#ifdef USE_IRIDESCENCE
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
#endif`,ef=`#ifdef USE_BUMPMAP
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
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,of=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cf=`#define PI 3.141592653589793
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
#endif`,df=`vec3 transformedNormal = objectNormal;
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
#endif`,ff=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vf="gl_FragColor = linearToOutputTexel( gl_FragColor );",_f=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xf=`#ifdef USE_ENVMAP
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
#endif`,yf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mf=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_ENVMAP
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
#endif`,bf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Af=`#ifdef USE_FOG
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
#endif`,Pf=`LambertMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,If=`uniform bool receiveShadow;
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
#endif`,Df=`#ifdef USE_ENVMAP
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
#endif`,Uf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bf=`PhysicalMaterial material;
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
#endif`,zf=`struct PhysicalMaterial {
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
}`,kf=`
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
#endif`,Hf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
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
#endif`,Zf=`#if defined( USE_POINTS_UV )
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
#endif`,Jf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,em=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,im=`#ifdef USE_MORPHTARGETS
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
#endif`,rm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,am=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hm=`#ifdef USE_NORMALMAP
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
#endif`,cm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,um=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sm=`float getShadowMask() {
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
}`,wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Am=`#ifdef USE_SKINNING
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
#endif`,Rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Pm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Im=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Um=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hm=`uniform sampler2D t2D;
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
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`#include <common>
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
}`,qm=`#if DEPTH_PACKING == 3200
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
}`,Ym=`#define DISTANCE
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
}`,Km=`#define DISTANCE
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$m=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`uniform float scale;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,eg=`#include <common>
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
}`,tg=`uniform vec3 diffuse;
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
}`,ig=`#define LAMBERT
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
}`,rg=`#define LAMBERT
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
}`,ag=`#define MATCAP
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
}`,ng=`#define MATCAP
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
}`,sg=`#define NORMAL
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
}`,og=`#define NORMAL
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
}`,lg=`#define PHONG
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
}`,hg=`#define PHONG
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
}`,cg=`#define STANDARD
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
}`,ug=`#define STANDARD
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
}`,dg=`#define TOON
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
}`,pg=`#define TOON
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
}`,fg=`uniform float size;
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,vg=`uniform vec3 color;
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
}`,_g=`uniform float rotation;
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
}`,xg=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:kp,alphahash_pars_fragment:Hp,alphamap_fragment:Gp,alphamap_pars_fragment:Vp,alphatest_fragment:Wp,alphatest_pars_fragment:Xp,aomap_fragment:jp,aomap_pars_fragment:qp,batching_pars_vertex:Yp,batching_vertex:Kp,begin_vertex:Zp,beginnormal_vertex:$p,bsdfs:Qp,iridescence_fragment:Jp,bumpmap_pars_fragment:ef,clipping_planes_fragment:tf,clipping_planes_pars_fragment:rf,clipping_planes_pars_vertex:af,clipping_planes_vertex:nf,color_fragment:sf,color_pars_fragment:of,color_pars_vertex:lf,color_vertex:hf,common:cf,cube_uv_reflection_fragment:uf,defaultnormal_vertex:df,displacementmap_pars_vertex:pf,displacementmap_vertex:ff,emissivemap_fragment:mf,emissivemap_pars_fragment:gf,colorspace_fragment:vf,colorspace_pars_fragment:_f,envmap_fragment:xf,envmap_common_pars_fragment:yf,envmap_pars_fragment:Mf,envmap_pars_vertex:Ef,envmap_physical_pars_fragment:Df,envmap_vertex:Tf,fog_vertex:bf,fog_pars_vertex:Sf,fog_fragment:wf,fog_pars_fragment:Af,gradientmap_pars_fragment:Rf,lightmap_pars_fragment:Cf,lights_lambert_fragment:Pf,lights_lambert_pars_fragment:Lf,lights_pars_begin:If,lights_toon_fragment:Uf,lights_toon_pars_fragment:Nf,lights_phong_fragment:Of,lights_phong_pars_fragment:Ff,lights_physical_fragment:Bf,lights_physical_pars_fragment:zf,lights_fragment_begin:kf,lights_fragment_maps:Hf,lights_fragment_end:Gf,logdepthbuf_fragment:Vf,logdepthbuf_pars_fragment:Wf,logdepthbuf_pars_vertex:Xf,logdepthbuf_vertex:jf,map_fragment:qf,map_pars_fragment:Yf,map_particle_fragment:Kf,map_particle_pars_fragment:Zf,metalnessmap_fragment:$f,metalnessmap_pars_fragment:Qf,morphinstance_vertex:Jf,morphcolor_vertex:em,morphnormal_vertex:tm,morphtarget_pars_vertex:im,morphtarget_vertex:rm,normal_fragment_begin:am,normal_fragment_maps:nm,normal_pars_fragment:sm,normal_pars_vertex:om,normal_vertex:lm,normalmap_pars_fragment:hm,clearcoat_normal_fragment_begin:cm,clearcoat_normal_fragment_maps:um,clearcoat_pars_fragment:dm,iridescence_pars_fragment:pm,opaque_fragment:fm,packing:mm,premultiplied_alpha_fragment:gm,project_vertex:vm,dithering_fragment:_m,dithering_pars_fragment:xm,roughnessmap_fragment:ym,roughnessmap_pars_fragment:Mm,shadowmap_pars_fragment:Em,shadowmap_pars_vertex:Tm,shadowmap_vertex:bm,shadowmask_pars_fragment:Sm,skinbase_vertex:wm,skinning_pars_vertex:Am,skinning_vertex:Rm,skinnormal_vertex:Cm,specularmap_fragment:Pm,specularmap_pars_fragment:Lm,tonemapping_fragment:Im,tonemapping_pars_fragment:Dm,transmission_fragment:Um,transmission_pars_fragment:Nm,uv_pars_fragment:Om,uv_pars_vertex:Fm,uv_vertex:Bm,worldpos_vertex:zm,background_vert:km,background_frag:Hm,backgroundCube_vert:Gm,backgroundCube_frag:Vm,cube_vert:Wm,cube_frag:Xm,depth_vert:jm,depth_frag:qm,distanceRGBA_vert:Ym,distanceRGBA_frag:Km,equirect_vert:Zm,equirect_frag:$m,linedashed_vert:Qm,linedashed_frag:Jm,meshbasic_vert:eg,meshbasic_frag:tg,meshlambert_vert:ig,meshlambert_frag:rg,meshmatcap_vert:ag,meshmatcap_frag:ng,meshnormal_vert:sg,meshnormal_frag:og,meshphong_vert:lg,meshphong_frag:hg,meshphysical_vert:cg,meshphysical_frag:ug,meshtoon_vert:dg,meshtoon_frag:pg,points_vert:fg,points_frag:mg,shadow_vert:gg,shadow_frag:vg,sprite_vert:_g,sprite_frag:xg},Ee={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Ai={basic:{uniforms:zt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:zt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:zt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:zt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:zt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:zt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:zt([Ee.points,Ee.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:zt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:zt([Ee.common,Ee.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:zt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:zt([Ee.sprite,Ee.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:zt([Ee.common,Ee.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:zt([Ee.lights,Ee.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Ai.physical={uniforms:zt([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Pn={r:0,b:0,g:0},gr=new oi,yg=new Be;function Mg(e,t,i,r,a,n,s){let o=new Fe(0),l=n===!0?0:1,h,c,u=null,d=0,f=null;function _(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?i:t).get(b)),b}function g(y){let b=!1,S=_(y);S===null?p(o,l):S&&S.isColor&&(p(S,1),b=!0);let w=e.xr.getEnvironmentBlendMode();w==="additive"?r.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,s),(e.autoClear||b)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(y,b){let S=_(b);S&&(S.isCubeTexture||S.mapping===Qn)?(c===void 0&&(c=new ot(new Qa(1,1,1),new dt({name:"BackgroundCubeMaterial",uniforms:ha(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(c)),gr.copy(b.backgroundRotation),gr.x*=-1,gr.y*=-1,gr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(gr.y*=-1,gr.z*=-1),c.material.uniforms.envMap.value=S,c.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yg.makeRotationFromEuler(gr)),c.material.toneMapped=Qe.getTransfer(S.colorSpace)!==nt,(u!==S||d!==S.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,f=e.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(h===void 0&&(h=new ot(new Ft(2,2),new dt({name:"BackgroundMaterial",uniforms:ha(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=S,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.toneMapped=Qe.getTransfer(S.colorSpace)!==nt,S.matrixAutoUpdate===!0&&S.updateMatrix(),h.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||f!==e.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,f=e.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function p(y,b){y.getRGB(Pn,Sc(e)),r.buffers.color.setClear(Pn.r,Pn.g,Pn.b,b,s)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),l=b,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:g,addToRenderList:m,dispose:x}}function Eg(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=d(null),n=a,s=!1;function o(M,A,F,H,G){let O=!1,X=u(H,F,A);n!==X&&(n=X,h(n.object)),O=f(M,H,F,G),O&&_(M,H,F,G),G!==null&&t.update(G,e.ELEMENT_ARRAY_BUFFER),(O||s)&&(s=!1,b(M,A,F,H),G!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return e.createVertexArray()}function h(M){return e.bindVertexArray(M)}function c(M){return e.deleteVertexArray(M)}function u(M,A,F){let H=F.wireframe===!0,G=r[M.id];G===void 0&&(G={},r[M.id]=G);let O=G[A.id];O===void 0&&(O={},G[A.id]=O);let X=O[H];return X===void 0&&(X=d(l()),O[H]=X),X}function d(M){let A=[],F=[],H=[];for(let G=0;G<i;G++)A[G]=0,F[G]=0,H[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:F,attributeDivisors:H,object:M,attributes:{},index:null}}function f(M,A,F,H){let G=n.attributes,O=A.attributes,X=0,Z=F.getAttributes();for(let V in Z)if(Z[V].location>=0){let $=G[V],ae=O[V];if(ae===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(ae=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(ae=M.instanceColor)),$===void 0||$.attribute!==ae||ae&&$.data!==ae.data)return!0;X++}return n.attributesNum!==X||n.index!==H}function _(M,A,F,H){let G={},O=A.attributes,X=0,Z=F.getAttributes();for(let V in Z)if(Z[V].location>=0){let $=O[V];$===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&($=M.instanceColor));let ae={};ae.attribute=$,$&&$.data&&(ae.data=$.data),G[V]=ae,X++}n.attributes=G,n.attributesNum=X,n.index=H}function g(){let M=n.newAttributes;for(let A=0,F=M.length;A<F;A++)M[A]=0}function m(M){p(M,0)}function p(M,A){let F=n.newAttributes,H=n.enabledAttributes,G=n.attributeDivisors;F[M]=1,H[M]===0&&(e.enableVertexAttribArray(M),H[M]=1),G[M]!==A&&(e.vertexAttribDivisor(M,A),G[M]=A)}function x(){let M=n.newAttributes,A=n.enabledAttributes;for(let F=0,H=A.length;F<H;F++)A[F]!==M[F]&&(e.disableVertexAttribArray(F),A[F]=0)}function y(M,A,F,H,G,O,X){X===!0?e.vertexAttribIPointer(M,A,F,G,O):e.vertexAttribPointer(M,A,F,H,G,O)}function b(M,A,F,H){g();let G=H.attributes,O=F.getAttributes(),X=A.defaultAttributeValues;for(let Z in O){let V=O[Z];if(V.location>=0){let $=G[Z];if($===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&($=M.instanceColor)),$!==void 0){let ae=$.normalized,ue=$.itemSize,fe=t.get($);if(fe===void 0)continue;let He=fe.buffer,De=fe.type,J=fe.bytesPerElement,B=De===e.INT||De===e.UNSIGNED_INT||$.gpuType===Zo;if($.isInterleavedBufferAttribute){let ee=$.data,I=ee.stride,K=$.offset;if(ee.isInstancedInterleavedBuffer){for(let ie=0;ie<V.locationSize;ie++)p(V.location+ie,ee.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ie=0;ie<V.locationSize;ie++)m(V.location+ie);e.bindBuffer(e.ARRAY_BUFFER,He);for(let ie=0;ie<V.locationSize;ie++)y(V.location+ie,ue/V.locationSize,De,ae,I*J,(K+ue/V.locationSize*ie)*J,B)}else{if($.isInstancedBufferAttribute){for(let ee=0;ee<V.locationSize;ee++)p(V.location+ee,$.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ee=0;ee<V.locationSize;ee++)m(V.location+ee);e.bindBuffer(e.ARRAY_BUFFER,He);for(let ee=0;ee<V.locationSize;ee++)y(V.location+ee,ue/V.locationSize,De,ae,ue*J,ue/V.locationSize*ee*J,B)}}else if(X!==void 0){let ae=X[Z];if(ae!==void 0)switch(ae.length){case 2:e.vertexAttrib2fv(V.location,ae);break;case 3:e.vertexAttrib3fv(V.location,ae);break;case 4:e.vertexAttrib4fv(V.location,ae);break;default:e.vertexAttrib1fv(V.location,ae)}}}}x()}function S(){L();for(let M in r){let A=r[M];for(let F in A){let H=A[F];for(let G in H)c(H[G].object),delete H[G];delete A[F]}delete r[M]}}function w(M){if(r[M.id]===void 0)return;let A=r[M.id];for(let F in A){let H=A[F];for(let G in H)c(H[G].object),delete H[G];delete A[F]}delete r[M.id]}function R(M){for(let A in r){let F=r[A];if(F[M.id]===void 0)continue;let H=F[M.id];for(let G in H)c(H[G].object),delete H[G];delete F[M.id]}}function L(){E(),s=!0,n!==a&&(n=a,h(n.object))}function E(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:L,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:m,disableUnusedAttributes:x}}function Tg(e,t,i){let r;function a(h){r=h}function n(h,c){e.drawArrays(r,h,c),i.update(c,r,1)}function s(h,c,u){u!==0&&(e.drawArraysInstanced(r,h,c,u),i.update(c,r,u))}function o(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];i.update(d,r,1)}function l(h,c,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<h.length;_++)s(h[_],c[_],d[_]);else{f.multiDrawArraysInstancedWEBGL(r,h,0,c,0,d,0,u);let _=0;for(let g=0;g<u;g++)_+=c[g]*d[g];i.update(_,r,1)}}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function bg(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(R){return!(R!==si&&r.convert(R)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let L=R===cr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Mi&&r.convert(R)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==_i&&!L)}function l(R){if(R==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=i.logarithmicDepthBuffer===!0,d=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=_>0,w=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:S,maxSamples:w}}function Sg(e){let t=this,i=null,r=0,a=!1,n=!1,s=new zi,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||r!==0||a;return a=d,r=u.length,f},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(u,d){i=c(u,d,0)},this.setState=function(u,d,f){let _=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=e.get(u);if(!a||_===null||_.length===0||n&&!m)n?c(null):h();else{let x=n?0:r,y=x*4,b=p.clippingState||null;l.value=b,b=c(_,d,y,f);for(let S=0;S!==y;++S)b[S]=i[S];p.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(u,d,f,_){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,_!==!0||m===null){let p=f+g*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,b=f;y!==g;++y,b+=4)s.copy(u[y]).applyMatrix4(x,o),s.normal.toArray(m,b),m[b+3]=s.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function wg(e){let t=new WeakMap;function i(s,o){return o===ao?s.mapping=na:o===no&&(s.mapping=sa),s}function r(s){if(s&&s.isTexture){let o=s.mapping;if(o===ao||o===no)if(t.has(s)){let l=t.get(s).texture;return i(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let h=new Pc(l.height);return h.fromEquirectangularTexture(e,s),t.set(s,h),s.addEventListener("dispose",a),i(h.texture,s.mapping)}else return null}}return s}function a(s){let o=s.target;o.removeEventListener("dispose",a);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function n(){t=new WeakMap}return{get:r,dispose:n}}var $r=4,gh=[.125,.215,.35,.446,.526,.582],Tr=20,Ns=new en,vh=new Fe,Os=null,Fs=0,Bs=0,zs=!1,Mr=(1+Math.sqrt(5))/2,jr=1/Mr,_h=[new U(-Mr,jr,0),new U(Mr,jr,0),new U(-jr,0,Mr),new U(jr,0,Mr),new U(0,Mr,-jr),new U(0,Mr,jr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Ag=new U,xh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,a={}){let{size:n=256,position:s=Ag}=a;Os=this._renderer.getRenderTarget(),Fs=this._renderer.getActiveCubeFace(),Bs=this._renderer.getActiveMipmapLevel(),zs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(n);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,r,o,s),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Os,Fs,Bs),this._renderer.xr.enabled=zs,e.scissorTest=!1,Ln(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===na||e.mapping===sa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Os=this._renderer.getRenderTarget(),Fs=this._renderer.getActiveCubeFace(),Bs=this._renderer.getActiveMipmapLevel(),zs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:cr,format:si,colorSpace:Vt,depthBuffer:!1},r=yh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yh(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rg(a)),this._blurMaterial=Cg(a,e,t)}return r}_compileMaterial(e){let t=new ot(this._lodPlanes[0],e);this._renderer.compile(t,Ns)}_sceneToCubeUV(e,t,i,r,a){let n=new Ot(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,c=l.toneMapping;l.getClearColor(vh),l.toneMapping=lr,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null));let u=new li({name:"PMREM.Background",side:kt,depthWrite:!1,depthTest:!1}),d=new ot(new Qa,u),f=!1,_=e.background;_?_.isColor&&(u.color.copy(_),e.background=null,f=!0):(u.color.copy(vh),f=!0);for(let g=0;g<6;g++){let m=g%3;m===0?(n.up.set(0,s[g],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x+o[g],a.y,a.z)):m===1?(n.up.set(0,0,s[g]),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y+o[g],a.z)):(n.up.set(0,s[g],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y,a.z+o[g]));let p=this._cubeSize;Ln(r,m*p,g>2?p:0,p,p),l.setRenderTarget(r),f&&l.render(d,n),l.render(e,n)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=c,l.autoClear=h,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===na||e.mapping===sa;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mh());let a=r?this._cubemapMaterial:this._equirectMaterial,n=new ot(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=e;let o=this._cubeSize;Ln(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(n,Ns)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let n=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=_h[(r-a-1)%_h.length];this._blur(e,a-1,a,n,s)}t.autoClear=i}_blur(e,t,i,r,a){let n=this._pingPongRenderTarget;this._halfBlur(e,n,t,i,r,"latitudinal",a),this._halfBlur(n,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,n,s){let o=this._renderer,l=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,c=new ot(this._lodPlanes[r],l),u=l.uniforms,d=this._sizeLods[i]-1,f=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*Tr-1),_=a/f,g=isFinite(a)?1+Math.floor(h*_):Tr;g>Tr&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Tr}`);let m=[],p=0;for(let w=0;w<Tr;++w){let R=w/_,L=Math.exp(-R*R/2);m.push(L),w===0?p+=L:w<g&&(p+=2*L)}for(let w=0;w<m.length;w++)m[w]=m[w]/p;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=n==="latitudinal",s&&(u.poleAxis.value=s);let{_lodMax:x}=this;u.dTheta.value=f,u.mipInt.value=x-i;let y=this._sizeLods[r],b=3*y*(r>x-$r?r-x+$r:0),S=4*(this._cubeSize-y);Ln(t,b,S,3*y,2*y),o.setRenderTarget(t),o.render(c,Ns)}};function Rg(e){let t=[],i=[],r=[],a=e,n=e-$r+1+gh.length;for(let s=0;s<n;s++){let o=Math.pow(2,a);i.push(o);let l=1/o;s>e-$r?l=gh[s-e+$r-1]:s===0&&(l=0),r.push(l);let h=1/(o-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,_=6,g=3,m=2,p=1,x=new Float32Array(g*_*f),y=new Float32Array(m*_*f),b=new Float32Array(p*_*f);for(let w=0;w<f;w++){let R=w%3*2/3-1,L=w>2?0:-1,E=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];x.set(E,g*_*w),y.set(d,m*_*w);let M=[w,w,w,w,w,w];b.set(M,p*_*w)}let S=new Ti;S.setAttribute("position",new Gt(x,g)),S.setAttribute("uv",new Gt(y,m)),S.setAttribute("faceIndex",new Gt(b,p)),t.push(S),a>$r&&a--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function yh(e,t,i){let r=new qi(e,t,i);return r.texture.mapping=Qn,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Ln(e,t,i,r,a){e.viewport.set(t,i,r,a),e.scissor.set(t,i,r,a)}function Cg(e,t,i){let r=new Float32Array(Tr),a=new U(0,1,0);return new dt({name:"SphericalGaussianBlur",defines:{n:Tr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:fl(),fragmentShader:`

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
		`,blending:or,depthTest:!1,depthWrite:!1})}function Mh(){return new dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fl(),fragmentShader:`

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
		`,blending:or,depthTest:!1,depthWrite:!1})}function Eh(){return new dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:or,depthTest:!1,depthWrite:!1})}function fl(){return`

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
	`}function Pg(e){let t=new WeakMap,i=null;function r(o){if(o&&o.isTexture){let l=o.mapping,h=l===ao||l===no,c=l===na||l===sa;if(h||c){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return i===null&&(i=new xh(e)),u=h?i.fromEquirectangular(o,u):i.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return h&&f&&f.height>0||c&&f&&a(f)?(i===null&&(i=new xh(e)),u=h?i.fromEquirectangular(o):i.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",n),u.texture):null}}}return o}function a(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function n(o){let l=o.target;l.removeEventListener("dispose",n);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function s(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:s}}function Lg(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a;switch(r){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(r)}return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&Za("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function Ig(e,t,i,r){let a={},n=new WeakMap;function s(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let _ in d.attributes)t.remove(d.attributes[_]);d.removeEventListener("dispose",s),delete a[d.id];let f=n.get(d);f&&(t.remove(f),n.delete(d)),r.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,i.memory.geometries--}function o(u,d){return a[d.id]===!0||(d.addEventListener("dispose",s),a[d.id]=!0,i.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],e.ARRAY_BUFFER)}function h(u){let d=[],f=u.index,_=u.attributes.position,g=0;if(f!==null){let x=f.array;g=f.version;for(let y=0,b=x.length;y<b;y+=3){let S=x[y+0],w=x[y+1],R=x[y+2];d.push(S,w,w,R,R,S)}}else if(_!==void 0){let x=_.array;g=_.version;for(let y=0,b=x.length/3-1;y<b;y+=3){let S=y+0,w=y+1,R=y+2;d.push(S,w,w,R,R,S)}}else return;let m=new(gc(d)?Ec:Mc)(d,1);m.version=g;let p=n.get(u);p&&t.remove(p),n.set(u,m)}function c(u){let d=n.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&h(u)}else h(u);return n.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function Dg(e,t,i){let r;function a(d){r=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,f){e.drawElements(r,f,n,d*s),i.update(f,r,1)}function h(d,f,_){_!==0&&(e.drawElementsInstanced(r,f,n,d*s,_),i.update(f,r,_))}function c(d,f,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,f,0,n,d,0,_);let g=0;for(let m=0;m<_;m++)g+=f[m];i.update(g,r,1)}function u(d,f,_,g){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)h(d[p]/s,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(r,f,0,n,d,0,g,0,_);let p=0;for(let x=0;x<_;x++)p+=f[x]*g[x];i.update(p,r,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function Ug(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function Ng(e,t,i){let r=new WeakMap,a=new et;function n(s,o,l){let h=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=r.get(o);if(d===void 0||d.count!==u){let f=function(){L.dispose(),r.delete(o),o.removeEventListener("dispose",f)};d!==void 0&&d.texture.dispose();let _=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;_===!0&&(b=1),g===!0&&(b=2),m===!0&&(b=3);let S=o.attributes.position.count*b,w=1;S>t.maxTextureSize&&(w=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let R=new Float32Array(S*w*4*u),L=new _c(R,S,w,u);L.type=_i,L.needsUpdate=!0;let E=b*4;for(let M=0;M<u;M++){let A=p[M],F=x[M],H=y[M],G=S*w*4*M;for(let O=0;O<A.count;O++){let X=O*E;_===!0&&(a.fromBufferAttribute(A,O),R[G+X+0]=a.x,R[G+X+1]=a.y,R[G+X+2]=a.z,R[G+X+3]=0),g===!0&&(a.fromBufferAttribute(F,O),R[G+X+4]=a.x,R[G+X+5]=a.y,R[G+X+6]=a.z,R[G+X+7]=0),m===!0&&(a.fromBufferAttribute(H,O),R[G+X+8]=a.x,R[G+X+9]=a.y,R[G+X+10]=a.z,R[G+X+11]=H.itemSize===4?a.w:1)}}d={count:u,texture:L,size:new ze(S,w)},r.set(o,d),o.addEventListener("dispose",f)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let f=0;for(let g=0;g<h.length;g++)f+=h[g];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:n}}function Og(e,t,i,r){let a=new WeakMap;function n(l){let h=r.render.frame,c=l.geometry,u=t.get(l,c);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==h&&(i.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&i.update(l.instanceColor,e.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;a.get(d)!==h&&(d.update(),a.set(d,h))}return u}function s(){a=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),i.remove(h.instanceMatrix),h.instanceColor!==null&&i.remove(h.instanceColor)}return{update:n,dispose:s}}var Yc=new Wt,Th=new hl(1,1),Kc=new _c,Zc=new Ad,$c=new Cc,bh=[],Sh=[],wh=new Float32Array(16),Ah=new Float32Array(9),Rh=new Float32Array(4);function xa(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=bh[a];if(n===void 0&&(n=new Float32Array(a),bh[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function St(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function wt(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function ts(e,t){let i=Sh[t];i===void 0&&(i=new Int32Array(t),Sh[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function Fg(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function Bg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(St(i,t))return;e.uniform2fv(this.addr,t),wt(i,t)}}function zg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(St(i,t))return;e.uniform3fv(this.addr,t),wt(i,t)}}function kg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(St(i,t))return;e.uniform4fv(this.addr,t),wt(i,t)}}function Hg(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(St(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),wt(i,t)}else{if(St(i,r))return;Rh.set(r),e.uniformMatrix2fv(this.addr,!1,Rh),wt(i,r)}}function Gg(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(St(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),wt(i,t)}else{if(St(i,r))return;Ah.set(r),e.uniformMatrix3fv(this.addr,!1,Ah),wt(i,r)}}function Vg(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(St(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),wt(i,t)}else{if(St(i,r))return;wh.set(r),e.uniformMatrix4fv(this.addr,!1,wh),wt(i,r)}}function Wg(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function Xg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(St(i,t))return;e.uniform2iv(this.addr,t),wt(i,t)}}function jg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(St(i,t))return;e.uniform3iv(this.addr,t),wt(i,t)}}function qg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(St(i,t))return;e.uniform4iv(this.addr,t),wt(i,t)}}function Yg(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function Kg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(St(i,t))return;e.uniform2uiv(this.addr,t),wt(i,t)}}function Zg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(St(i,t))return;e.uniform3uiv(this.addr,t),wt(i,t)}}function $g(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(St(i,t))return;e.uniform4uiv(this.addr,t),wt(i,t)}}function Qg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?(Th.compareFunction=dc,n=Th):n=Yc,i.setTexture2D(t||n,a)}function Jg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||Zc,a)}function e0(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTextureCube(t||$c,a)}function t0(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||Kc,a)}function i0(e){switch(e){case 5126:return Fg;case 35664:return Bg;case 35665:return zg;case 35666:return kg;case 35674:return Hg;case 35675:return Gg;case 35676:return Vg;case 5124:case 35670:return Wg;case 35667:case 35671:return Xg;case 35668:case 35672:return jg;case 35669:case 35673:return qg;case 5125:return Yg;case 36294:return Kg;case 36295:return Zg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return e0;case 36289:case 36303:case 36311:case 36292:return t0}}function r0(e,t){e.uniform1fv(this.addr,t)}function a0(e,t){let i=xa(t,this.size,2);e.uniform2fv(this.addr,i)}function n0(e,t){let i=xa(t,this.size,3);e.uniform3fv(this.addr,i)}function s0(e,t){let i=xa(t,this.size,4);e.uniform4fv(this.addr,i)}function o0(e,t){let i=xa(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function l0(e,t){let i=xa(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function h0(e,t){let i=xa(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function c0(e,t){e.uniform1iv(this.addr,t)}function u0(e,t){e.uniform2iv(this.addr,t)}function d0(e,t){e.uniform3iv(this.addr,t)}function p0(e,t){e.uniform4iv(this.addr,t)}function f0(e,t){e.uniform1uiv(this.addr,t)}function m0(e,t){e.uniform2uiv(this.addr,t)}function g0(e,t){e.uniform3uiv(this.addr,t)}function v0(e,t){e.uniform4uiv(this.addr,t)}function _0(e,t,i){let r=this.cache,a=t.length,n=ts(i,a);St(r,n)||(e.uniform1iv(this.addr,n),wt(r,n));for(let s=0;s!==a;++s)i.setTexture2D(t[s]||Yc,n[s])}function x0(e,t,i){let r=this.cache,a=t.length,n=ts(i,a);St(r,n)||(e.uniform1iv(this.addr,n),wt(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||Zc,n[s])}function y0(e,t,i){let r=this.cache,a=t.length,n=ts(i,a);St(r,n)||(e.uniform1iv(this.addr,n),wt(r,n));for(let s=0;s!==a;++s)i.setTextureCube(t[s]||$c,n[s])}function M0(e,t,i){let r=this.cache,a=t.length,n=ts(i,a);St(r,n)||(e.uniform1iv(this.addr,n),wt(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||Kc,n[s])}function E0(e){switch(e){case 5126:return r0;case 35664:return a0;case 35665:return n0;case 35666:return s0;case 35674:return o0;case 35675:return l0;case 35676:return h0;case 5124:case 35670:return c0;case 35667:case 35671:return u0;case 35668:case 35672:return d0;case 35669:case 35673:return p0;case 5125:return f0;case 36294:return m0;case 36295:return g0;case 36296:return v0;case 35678:case 36198:case 36298:case 36306:case 35682:return _0;case 35679:case 36299:case 36307:return x0;case 35680:case 36300:case 36308:case 36293:return y0;case 36289:case 36303:case 36311:case 36292:return M0}}var T0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=i0(t.type)}},b0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=E0(t.type)}},S0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},ks=/(\w+)(\])?(\[|\.)?/g;function Ch(e,t){e.seq.push(t),e.map[t.id]=t}function w0(e,t,i){let r=e.name,a=r.length;for(ks.lastIndex=0;;){let n=ks.exec(r),s=ks.lastIndex,o=n[1],l=n[2]==="]",h=n[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===a){Ch(i,h===void 0?new T0(o,e,t):new b0(o,e,t));break}else{let c=i.map[o];c===void 0&&(c=new S0(o),Ch(i,c)),i=c}}}var Vn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r),n=e.getUniformLocation(t,a.name);w0(a,n,this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function Ph(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var A0=37297,R0=0;function C0(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var Lh=new Ze;function P0(e){Qe._getMatrix(Lh,Qe.workingColorSpace,e);let t=`mat3( ${Lh.elements.map(i=>i.toFixed(4))} )`;switch(Qe.getTransfer(e)){case qn:return[t,"LinearTransferOETF"];case nt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Ih(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+C0(e.getShaderSource(t),s)}else return a}function L0(e,t){let i=P0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function I0(e,t){let i;switch(t){case Bu:i="Linear";break;case zu:i="Reinhard";break;case ku:i="Cineon";break;case Hu:i="ACESFilmic";break;case Vu:i="AgX";break;case ec:i="Neutral";break;case Gu:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var In=new U;function D0(){Qe.getLuminanceCoefficients(In);let e=In.x.toFixed(4),t=In.y.toFixed(4),i=In.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U0(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function N0(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function O0(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function Na(e){return e!==""}function Dh(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Uh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var F0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ho(e){return e.replace(F0,z0)}var B0=new Map;function z0(e,t){let i=Ke[t];if(i===void 0){let r=B0.get(t);if(r!==void 0)i=Ke[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return Ho(i)}var k0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nh(e){return e.replace(k0,H0)}function H0(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Oh(e){let t=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function G0(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===$h?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Qh?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Bi&&(t="SHADOWMAP_TYPE_VSM"),t}function V0(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case na:case sa:t="ENVMAP_TYPE_CUBE";break;case Qn:t="ENVMAP_TYPE_CUBE_UV";break}return t}function W0(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===sa&&(t="ENVMAP_MODE_REFRACTION"),t}function X0(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Jh:t="ENVMAP_BLENDING_MULTIPLY";break;case Ou:t="ENVMAP_BLENDING_MIX";break;case Fu:t="ENVMAP_BLENDING_ADD";break}return t}function j0(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function q0(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=G0(i),h=V0(i),c=W0(i),u=X0(i),d=j0(i),f=U0(i),_=N0(n),g=a.createProgram(),m,p,x=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,_].filter(Na).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,_].filter(Na).join(`
`),p.length>0&&(p+=`
`)):(m=[Oh(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,_,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),p=[Oh(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,_,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==lr?"#define TONE_MAPPING":"",i.toneMapping!==lr?Ke.tonemapping_pars_fragment:"",i.toneMapping!==lr?I0("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,L0("linearToOutputTexel",i.outputColorSpace),D0(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Na).join(`
`)),s=Ho(s),s=Dh(s,i),s=Uh(s,i),o=Ho(o),o=Dh(o,i),o=Uh(o,i),s=Nh(s),o=Nh(o),i.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",i.glslVersion===Cl?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Cl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=x+m+s,b=x+p+o,S=Ph(a,a.VERTEX_SHADER,y),w=Ph(a,a.FRAGMENT_SHADER,b);a.attachShader(g,S),a.attachShader(g,w),i.index0AttributeName!==void 0?a.bindAttribLocation(g,0,i.index0AttributeName):i.morphTargets===!0&&a.bindAttribLocation(g,0,"position"),a.linkProgram(g);function R(A){if(e.debug.checkShaderErrors){let F=a.getProgramInfoLog(g)||"",H=a.getShaderInfoLog(S)||"",G=a.getShaderInfoLog(w)||"",O=F.trim(),X=H.trim(),Z=G.trim(),V=!0,$=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1)if(V=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,g,S,w);else{let ae=Ih(a,S,"vertex"),ue=Ih(a,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+ae+`
`+ue)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(X===""||Z==="")&&($=!1);$&&(A.diagnostics={runnable:V,programLog:O,vertexShader:{log:X,prefix:m},fragmentShader:{log:Z,prefix:p}})}a.deleteShader(S),a.deleteShader(w),L=new Vn(a,g),E=O0(a,g)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let M=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=a.getProgramParameter(g,A0)),M},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=R0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=w,this}var Y0=0,K0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),n=this._getShaderCacheForMaterial(e);return n.has(r)===!1&&(n.add(r),r.usedTimes++),n.has(a)===!1&&(n.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Z0(e),t.set(e,i)),i}},Z0=class{constructor(e){this.id=Y0++,this.code=e,this.usedTimes=0}};function $0(e,t,i,r,a,n,s){let o=new nl,l=new K0,h=new Set,c=[],u=a.logarithmicDepthBuffer,d=a.vertexTextures,f=a.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return h.add(E),E===0?"uv":`uv${E}`}function m(E,M,A,F,H){let G=F.fog,O=H.geometry,X=E.isMeshStandardMaterial?F.environment:null,Z=(E.isMeshStandardMaterial?i:t).get(E.envMap||X),V=Z&&Z.mapping===Qn?Z.image.height:null,$=_[E.type];E.precision!==null&&(f=a.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let ae=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ue=ae!==void 0?ae.length:0,fe=0;O.morphAttributes.position!==void 0&&(fe=1),O.morphAttributes.normal!==void 0&&(fe=2),O.morphAttributes.color!==void 0&&(fe=3);let He,De,J,B;if($){let Ce=Ai[$];He=Ce.vertexShader,De=Ce.fragmentShader}else He=E.vertexShader,De=E.fragmentShader,l.update(E),J=l.getVertexShaderID(E),B=l.getFragmentShaderID(E);let ee=e.getRenderTarget(),I=e.state.buffers.depth.getReversed(),K=H.isInstancedMesh===!0,ie=H.isBatchedMesh===!0,me=!!E.map,P=!!E.matcap,oe=!!Z,Re=!!E.aoMap,Oe=!!E.lightMap,de=!!E.bumpMap,ke=!!E.normalMap,ye=!!E.displacementMap,be=!!E.emissiveMap,rt=!!E.metalnessMap,Ye=!!E.roughnessMap,Xe=E.anisotropy>0,C=E.clearcoat>0,v=E.dispersion>0,D=E.iridescence>0,j=E.sheen>0,q=E.transmission>0,Y=Xe&&!!E.anisotropyMap,se=C&&!!E.clearcoatMap,re=C&&!!E.clearcoatNormalMap,ve=C&&!!E.clearcoatRoughnessMap,xe=D&&!!E.iridescenceMap,le=D&&!!E.iridescenceThicknessMap,pe=j&&!!E.sheenColorMap,Se=j&&!!E.sheenRoughnessMap,Pe=!!E.specularMap,ge=!!E.specularColorMap,je=!!E.specularIntensityMap,N=q&&!!E.transmissionMap,Me=q&&!!E.thicknessMap,_e=!!E.gradientMap,Ae=!!E.alphaMap,ce=E.alphaTest>0,ne=!!E.alphaHash,Ue=!!E.extensions,z=lr;E.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(z=e.toneMapping);let Te={shaderID:$,shaderType:E.type,shaderName:E.name,vertexShader:He,fragmentShader:De,defines:E.defines,customVertexShaderID:J,customFragmentShaderID:B,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:ie,batchingColor:ie&&H._colorsTexture!==null,instancing:K,instancingColor:K&&H.instanceColor!==null,instancingMorph:K&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Vt,alphaToCoverage:!!E.alphaToCoverage,map:me,matcap:P,envMap:oe,envMapMode:oe&&Z.mapping,envMapCubeUVHeight:V,aoMap:Re,lightMap:Oe,bumpMap:de,normalMap:ke,displacementMap:d&&ye,emissiveMap:be,normalMapObjectSpace:ke&&E.normalMapType===Ku,normalMapTangentSpace:ke&&E.normalMapType===uc,metalnessMap:rt,roughnessMap:Ye,anisotropy:Xe,anisotropyMap:Y,clearcoat:C,clearcoatMap:se,clearcoatNormalMap:re,clearcoatRoughnessMap:ve,dispersion:v,iridescence:D,iridescenceMap:xe,iridescenceThicknessMap:le,sheen:j,sheenColorMap:pe,sheenRoughnessMap:Se,specularMap:Pe,specularColorMap:ge,specularIntensityMap:je,transmission:q,transmissionMap:N,thicknessMap:Me,gradientMap:_e,opaque:E.transparent===!1&&E.blending===wr&&E.alphaToCoverage===!1,alphaMap:Ae,alphaTest:ce,alphaHash:ne,combine:E.combine,mapUv:me&&g(E.map.channel),aoMapUv:Re&&g(E.aoMap.channel),lightMapUv:Oe&&g(E.lightMap.channel),bumpMapUv:de&&g(E.bumpMap.channel),normalMapUv:ke&&g(E.normalMap.channel),displacementMapUv:ye&&g(E.displacementMap.channel),emissiveMapUv:be&&g(E.emissiveMap.channel),metalnessMapUv:rt&&g(E.metalnessMap.channel),roughnessMapUv:Ye&&g(E.roughnessMap.channel),anisotropyMapUv:Y&&g(E.anisotropyMap.channel),clearcoatMapUv:se&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:re&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&g(E.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:le&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:Se&&g(E.sheenRoughnessMap.channel),specularMapUv:Pe&&g(E.specularMap.channel),specularColorMapUv:ge&&g(E.specularColorMap.channel),specularIntensityMapUv:je&&g(E.specularIntensityMap.channel),transmissionMapUv:N&&g(E.transmissionMap.channel),thicknessMapUv:Me&&g(E.thicknessMap.channel),alphaMapUv:Ae&&g(E.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ke||Xe),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!O.attributes.uv&&(me||Ae),fog:!!G,useFog:E.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:I,skinning:H.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:fe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:E.dithering,shadowMapEnabled:e.shadowMap.enabled&&A.length>0,shadowMapType:e.shadowMap.type,toneMapping:z,decodeVideoTexture:me&&E.map.isVideoTexture===!0&&Qe.getTransfer(E.map.colorSpace)===nt,decodeVideoTextureEmissive:be&&E.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(E.emissiveMap.colorSpace)===nt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===gt,flipSided:E.side===kt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ue&&E.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&E.extensions.multiDraw===!0||ie)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Te.vertexUv1s=h.has(1),Te.vertexUv2s=h.has(2),Te.vertexUv3s=h.has(3),h.clear(),Te}function p(E){let M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(let A in E.defines)M.push(A),M.push(E.defines[A]);return E.isRawShaderMaterial===!1&&(x(M,E),y(M,E),M.push(e.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function x(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function y(E,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),E.push(o.mask)}function b(E){let M=_[E.type],A;if(M){let F=Ai[M];A=wc.clone(F.uniforms)}else A=E.uniforms;return A}function S(E,M){let A;for(let F=0,H=c.length;F<H;F++){let G=c[F];if(G.cacheKey===M){A=G,++A.usedTimes;break}}return A===void 0&&(A=new q0(e,M,E,n),c.push(A)),A}function w(E){if(--E.usedTimes===0){let M=c.indexOf(E);c[M]=c[c.length-1],c.pop(),E.destroy()}}function R(E){l.remove(E)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:S,releaseProgram:w,releaseShaderCache:R,programs:c,dispose:L}}function Q0(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function J0(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Fh(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Bh(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(u,d,f,_,g,m){let p=e[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:_,renderOrder:u.renderOrder,z:g,group:m},e[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=_,p.renderOrder=u.renderOrder,p.z=g,p.group=m),t++,p}function o(u,d,f,_,g,m){let p=s(u,d,f,_,g,m);f.transmission>0?r.push(p):f.transparent===!0?a.push(p):i.push(p)}function l(u,d,f,_,g,m){let p=s(u,d,f,_,g,m);f.transmission>0?r.unshift(p):f.transparent===!0?a.unshift(p):i.unshift(p)}function h(u,d){i.length>1&&i.sort(u||J0),r.length>1&&r.sort(d||Fh),a.length>1&&a.sort(d||Fh)}function c(){for(let u=t,d=e.length;u<d;u++){let f=e[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:o,unshift:l,finish:c,sort:h}}function ev(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new Bh,e.set(r,[s])):a>=n.length?(s=new Bh,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function tv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new U,color:new Fe};break;case"SpotLight":i={position:new U,direction:new U,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new U,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":i={direction:new U,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":i={color:new Fe,position:new U,halfWidth:new U,halfHeight:new U};break}return e[t.id]=i,i}}}function iv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var rv=0;function av(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function nv(e){let t=new tv,i=iv(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new U);let a=new U,n=new Be,s=new Be;function o(h){let c=0,u=0,d=0;for(let E=0;E<9;E++)r.probe[E].set(0,0,0);let f=0,_=0,g=0,m=0,p=0,x=0,y=0,b=0,S=0,w=0,R=0;h.sort(av);for(let E=0,M=h.length;E<M;E++){let A=h[E],F=A.color,H=A.intensity,G=A.distance,O=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)c+=F.r*H,u+=F.g*H,d+=F.b*H;else if(A.isLightProbe){for(let X=0;X<9;X++)r.probe[X].addScaledVector(A.sh.coefficients[X],H);R++}else if(A.isDirectionalLight){let X=t.get(A);if(X.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let Z=A.shadow,V=i.get(A);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,r.directionalShadow[f]=V,r.directionalShadowMap[f]=O,r.directionalShadowMatrix[f]=A.shadow.matrix,x++}r.directional[f]=X,f++}else if(A.isSpotLight){let X=t.get(A);X.position.setFromMatrixPosition(A.matrixWorld),X.color.copy(F).multiplyScalar(H),X.distance=G,X.coneCos=Math.cos(A.angle),X.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),X.decay=A.decay,r.spot[g]=X;let Z=A.shadow;if(A.map&&(r.spotLightMap[S]=A.map,S++,Z.updateMatrices(A),A.castShadow&&w++),r.spotLightMatrix[g]=Z.matrix,A.castShadow){let V=i.get(A);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,r.spotShadow[g]=V,r.spotShadowMap[g]=O,b++}g++}else if(A.isRectAreaLight){let X=t.get(A);X.color.copy(F).multiplyScalar(H),X.halfWidth.set(A.width*.5,0,0),X.halfHeight.set(0,A.height*.5,0),r.rectArea[m]=X,m++}else if(A.isPointLight){let X=t.get(A);if(X.color.copy(A.color).multiplyScalar(A.intensity),X.distance=A.distance,X.decay=A.decay,A.castShadow){let Z=A.shadow,V=i.get(A);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,V.shadowCameraNear=Z.camera.near,V.shadowCameraFar=Z.camera.far,r.pointShadow[_]=V,r.pointShadowMap[_]=O,r.pointShadowMatrix[_]=A.shadow.matrix,y++}r.point[_]=X,_++}else if(A.isHemisphereLight){let X=t.get(A);X.skyColor.copy(A.color).multiplyScalar(H),X.groundColor.copy(A.groundColor).multiplyScalar(H),r.hemi[p]=X,p++}}m>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ee.LTC_FLOAT_1,r.rectAreaLTC2=Ee.LTC_FLOAT_2):(r.rectAreaLTC1=Ee.LTC_HALF_1,r.rectAreaLTC2=Ee.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=u,r.ambient[2]=d;let L=r.hash;(L.directionalLength!==f||L.pointLength!==_||L.spotLength!==g||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==x||L.numPointShadows!==y||L.numSpotShadows!==b||L.numSpotMaps!==S||L.numLightProbes!==R)&&(r.directional.length=f,r.spot.length=g,r.rectArea.length=m,r.point.length=_,r.hemi.length=p,r.directionalShadow.length=x,r.directionalShadowMap.length=x,r.pointShadow.length=y,r.pointShadowMap.length=y,r.spotShadow.length=b,r.spotShadowMap.length=b,r.directionalShadowMatrix.length=x,r.pointShadowMatrix.length=y,r.spotLightMatrix.length=b+S-w,r.spotLightMap.length=S,r.numSpotLightShadowsWithMaps=w,r.numLightProbes=R,L.directionalLength=f,L.pointLength=_,L.spotLength=g,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=x,L.numPointShadows=y,L.numSpotShadows=b,L.numSpotMaps=S,L.numLightProbes=R,r.version=rv++)}function l(h,c){let u=0,d=0,f=0,_=0,g=0,m=c.matrixWorldInverse;for(let p=0,x=h.length;p<x;p++){let y=h[p];if(y.isDirectionalLight){let b=r.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(m),u++}else if(y.isSpotLight){let b=r.spot[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let b=r.rectArea[_];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),s.identity(),n.copy(y.matrixWorld),n.premultiply(m),s.extractRotation(n),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(s),b.halfHeight.applyMatrix4(s),_++}else if(y.isPointLight){let b=r.point[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let b=r.hemi[g];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:r}}function zh(e){let t=new nv(e),i=[],r=[];function a(c){h.camera=c,i.length=0,r.length=0}function n(c){i.push(c)}function s(c){r.push(c)}function o(){t.setup(i)}function l(c){t.setupView(i,c)}let h={lightsArray:i,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:h,setupLights:o,setupLightsView:l,pushLight:n,pushShadow:s}}function sv(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new zh(e),t.set(a,[o])):n>=s.length?(o=new zh(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var ov=`void main() {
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
}`;function hv(e,t,i){let r=new ol,a=new ze,n=new ze,s=new et,o=new sp({depthPacking:Yu}),l=new op,h={},c=i.maxTextureSize,u={[ji]:kt,[kt]:ji,[gt]:gt},d=new dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:ov,fragmentShader:lv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new Ti;_.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ot(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$h;let p=this.type;this.render=function(w,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let E=e.getRenderTarget(),M=e.getActiveCubeFace(),A=e.getActiveMipmapLevel(),F=e.state;F.setBlending(or),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let H=p!==Bi&&this.type===Bi,G=p===Bi&&this.type!==Bi;for(let O=0,X=w.length;O<X;O++){let Z=w[O],V=Z.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;a.copy(V.mapSize);let $=V.getFrameExtents();if(a.multiply($),n.copy(V.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/$.x),a.x=n.x*$.x,V.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/$.y),a.y=n.y*$.y,V.mapSize.y=n.y)),V.map===null||H===!0||G===!0){let ue=this.type!==Bi?{minFilter:Ht,magFilter:Ht}:{};V.map!==null&&V.map.dispose(),V.map=new qi(a.x,a.y,ue),V.map.texture.name=Z.name+".shadowMap",V.camera.updateProjectionMatrix()}e.setRenderTarget(V.map),e.clear();let ae=V.getViewportCount();for(let ue=0;ue<ae;ue++){let fe=V.getViewport(ue);s.set(n.x*fe.x,n.y*fe.y,n.x*fe.z,n.y*fe.w),F.viewport(s),V.updateMatrices(Z,ue),r=V.getFrustum(),b(R,L,V.camera,Z,this.type)}V.isPointLightShadow!==!0&&this.type===Bi&&x(V,L),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,e.setRenderTarget(E,M,A)};function x(w,R){let L=t.update(g);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new qi(a.x,a.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(R,null,L,d,g,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(R,null,L,f,g,null)}function y(w,R,L,E){let M=null,A=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)M=A;else if(M=L.isPointLight===!0?l:o,e.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let F=M.uuid,H=R.uuid,G=h[F];G===void 0&&(G={},h[F]=G);let O=G[H];O===void 0&&(O=M.clone(),G[H]=O,R.addEventListener("dispose",S)),M=O}if(M.visible=R.visible,M.wireframe=R.wireframe,E===Bi?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=e.properties.get(M);F.light=L}return M}function b(w,R,L,E,M){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Bi)&&(!w.frustumCulled||r.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);let F=t.update(w),H=w.material;if(Array.isArray(H)){let G=F.groups;for(let O=0,X=G.length;O<X;O++){let Z=G[O],V=H[Z.materialIndex];if(V&&V.visible){let $=y(w,V,E,M);w.onBeforeShadow(e,w,R,L,F,$,Z),e.renderBufferDirect(L,null,F,$,w,Z),w.onAfterShadow(e,w,R,L,F,$,Z)}}}else if(H.visible){let G=y(w,H,E,M);w.onBeforeShadow(e,w,R,L,F,G,null),e.renderBufferDirect(L,null,F,G,w,null),w.onAfterShadow(e,w,R,L,F,G,null)}}let A=w.children;for(let F=0,H=A.length;F<H;F++)b(A[F],R,L,E,M)}function S(w){w.target.removeEventListener("dispose",S);for(let R in h){let L=h[R],E=w.target.uuid;E in L&&(L[E].dispose(),delete L[E])}}}var cv={[$s]:Qs,[Js]:io,[eo]:ro,[aa]:to,[Qs]:$s,[io]:Js,[ro]:eo,[to]:aa};function uv(e,t){function i(){let N=!1,Me=new et,_e=null,Ae=new et(0,0,0,0);return{setMask:function(ce){_e!==ce&&!N&&(e.colorMask(ce,ce,ce,ce),_e=ce)},setLocked:function(ce){N=ce},setClear:function(ce,ne,Ue,z,Te){Te===!0&&(ce*=z,ne*=z,Ue*=z),Me.set(ce,ne,Ue,z),Ae.equals(Me)===!1&&(e.clearColor(ce,ne,Ue,z),Ae.copy(Me))},reset:function(){N=!1,_e=null,Ae.set(-1,0,0,0)}}}function r(){let N=!1,Me=!1,_e=null,Ae=null,ce=null;return{setReversed:function(ne){if(Me!==ne){let Ue=t.get("EXT_clip_control");ne?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),Me=ne;let z=ce;ce=null,this.setClear(z)}},getReversed:function(){return Me},setTest:function(ne){ne?ee(e.DEPTH_TEST):I(e.DEPTH_TEST)},setMask:function(ne){_e!==ne&&!N&&(e.depthMask(ne),_e=ne)},setFunc:function(ne){if(Me&&(ne=cv[ne]),Ae!==ne){switch(ne){case $s:e.depthFunc(e.NEVER);break;case Qs:e.depthFunc(e.ALWAYS);break;case Js:e.depthFunc(e.LESS);break;case aa:e.depthFunc(e.LEQUAL);break;case eo:e.depthFunc(e.EQUAL);break;case to:e.depthFunc(e.GEQUAL);break;case io:e.depthFunc(e.GREATER);break;case ro:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Ae=ne}},setLocked:function(ne){N=ne},setClear:function(ne){ce!==ne&&(Me&&(ne=1-ne),e.clearDepth(ne),ce=ne)},reset:function(){N=!1,_e=null,Ae=null,ce=null,Me=!1}}}function a(){let N=!1,Me=null,_e=null,Ae=null,ce=null,ne=null,Ue=null,z=null,Te=null;return{setTest:function(Ce){N||(Ce?ee(e.STENCIL_TEST):I(e.STENCIL_TEST))},setMask:function(Ce){Me!==Ce&&!N&&(e.stencilMask(Ce),Me=Ce)},setFunc:function(Ce,ct,vt){(_e!==Ce||Ae!==ct||ce!==vt)&&(e.stencilFunc(Ce,ct,vt),_e=Ce,Ae=ct,ce=vt)},setOp:function(Ce,ct,vt){(ne!==Ce||Ue!==ct||z!==vt)&&(e.stencilOp(Ce,ct,vt),ne=Ce,Ue=ct,z=vt)},setLocked:function(Ce){N=Ce},setClear:function(Ce){Te!==Ce&&(e.clearStencil(Ce),Te=Ce)},reset:function(){N=!1,Me=null,_e=null,Ae=null,ce=null,ne=null,Ue=null,z=null,Te=null}}}let n=new i,s=new r,o=new a,l=new WeakMap,h=new WeakMap,c={},u={},d=new WeakMap,f=[],_=null,g=!1,m=null,p=null,x=null,y=null,b=null,S=null,w=null,R=new Fe(0,0,0),L=0,E=!1,M=null,A=null,F=null,H=null,G=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,Z=0,V=e.getParameter(e.VERSION);V.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(V)[1]),X=Z>=1):V.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),X=Z>=2);let $=null,ae={},ue=e.getParameter(e.SCISSOR_BOX),fe=e.getParameter(e.VIEWPORT),He=new et().fromArray(ue),De=new et().fromArray(fe);function J(N,Me,_e,Ae){let ce=new Uint8Array(4),ne=e.createTexture();e.bindTexture(N,ne),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ue=0;Ue<_e;Ue++)N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY?e.texImage3D(Me,0,e.RGBA,1,1,Ae,0,e.RGBA,e.UNSIGNED_BYTE,ce):e.texImage2D(Me+Ue,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ce);return ne}let B={};B[e.TEXTURE_2D]=J(e.TEXTURE_2D,e.TEXTURE_2D,1),B[e.TEXTURE_CUBE_MAP]=J(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[e.TEXTURE_2D_ARRAY]=J(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),B[e.TEXTURE_3D]=J(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ee(e.DEPTH_TEST),s.setFunc(aa),de(!1),ke(Ml),ee(e.CULL_FACE),Re(or);function ee(N){c[N]!==!0&&(e.enable(N),c[N]=!0)}function I(N){c[N]!==!1&&(e.disable(N),c[N]=!1)}function K(N,Me){return u[N]!==Me?(e.bindFramebuffer(N,Me),u[N]=Me,N===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=Me),N===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=Me),!0):!1}function ie(N,Me){let _e=f,Ae=!1;if(N){_e=d.get(Me),_e===void 0&&(_e=[],d.set(Me,_e));let ce=N.textures;if(_e.length!==ce.length||_e[0]!==e.COLOR_ATTACHMENT0){for(let ne=0,Ue=ce.length;ne<Ue;ne++)_e[ne]=e.COLOR_ATTACHMENT0+ne;_e.length=ce.length,Ae=!0}}else _e[0]!==e.BACK&&(_e[0]=e.BACK,Ae=!0);Ae&&e.drawBuffers(_e)}function me(N){return _!==N?(e.useProgram(N),_=N,!0):!1}let P={[Er]:e.FUNC_ADD,[xu]:e.FUNC_SUBTRACT,[yu]:e.FUNC_REVERSE_SUBTRACT};P[Mu]=e.MIN,P[Eu]=e.MAX;let oe={[Tu]:e.ZERO,[bu]:e.ONE,[Su]:e.SRC_COLOR,[Ks]:e.SRC_ALPHA,[Lu]:e.SRC_ALPHA_SATURATE,[Cu]:e.DST_COLOR,[Au]:e.DST_ALPHA,[wu]:e.ONE_MINUS_SRC_COLOR,[Zs]:e.ONE_MINUS_SRC_ALPHA,[Pu]:e.ONE_MINUS_DST_COLOR,[Ru]:e.ONE_MINUS_DST_ALPHA,[Iu]:e.CONSTANT_COLOR,[Du]:e.ONE_MINUS_CONSTANT_COLOR,[Uu]:e.CONSTANT_ALPHA,[Nu]:e.ONE_MINUS_CONSTANT_ALPHA};function Re(N,Me,_e,Ae,ce,ne,Ue,z,Te,Ce){if(N===or){g===!0&&(I(e.BLEND),g=!1);return}if(g===!1&&(ee(e.BLEND),g=!0),N!==_u){if(N!==m||Ce!==E){if((p!==Er||b!==Er)&&(e.blendEquation(e.FUNC_ADD),p=Er,b=Er),Ce)switch(N){case wr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Rr:e.blendFunc(e.ONE,e.ONE);break;case El:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Tl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case wr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Rr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case El:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}x=null,y=null,S=null,w=null,R.set(0,0,0),L=0,m=N,E=Ce}return}ce=ce||Me,ne=ne||_e,Ue=Ue||Ae,(Me!==p||ce!==b)&&(e.blendEquationSeparate(P[Me],P[ce]),p=Me,b=ce),(_e!==x||Ae!==y||ne!==S||Ue!==w)&&(e.blendFuncSeparate(oe[_e],oe[Ae],oe[ne],oe[Ue]),x=_e,y=Ae,S=ne,w=Ue),(z.equals(R)===!1||Te!==L)&&(e.blendColor(z.r,z.g,z.b,Te),R.copy(z),L=Te),m=N,E=!1}function Oe(N,Me){N.side===gt?I(e.CULL_FACE):ee(e.CULL_FACE);let _e=N.side===kt;Me&&(_e=!_e),de(_e),N.blending===wr&&N.transparent===!1?Re(or):Re(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),s.setFunc(N.depthFunc),s.setTest(N.depthTest),s.setMask(N.depthWrite),n.setMask(N.colorWrite);let Ae=N.stencilWrite;o.setTest(Ae),Ae&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),be(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ee(e.SAMPLE_ALPHA_TO_COVERAGE):I(e.SAMPLE_ALPHA_TO_COVERAGE)}function de(N){M!==N&&(N?e.frontFace(e.CW):e.frontFace(e.CCW),M=N)}function ke(N){N!==gu?(ee(e.CULL_FACE),N!==A&&(N===Ml?e.cullFace(e.BACK):N===vu?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):I(e.CULL_FACE),A=N}function ye(N){N!==F&&(X&&e.lineWidth(N),F=N)}function be(N,Me,_e){N?(ee(e.POLYGON_OFFSET_FILL),(H!==Me||G!==_e)&&(e.polygonOffset(Me,_e),H=Me,G=_e)):I(e.POLYGON_OFFSET_FILL)}function rt(N){N?ee(e.SCISSOR_TEST):I(e.SCISSOR_TEST)}function Ye(N){N===void 0&&(N=e.TEXTURE0+O-1),$!==N&&(e.activeTexture(N),$=N)}function Xe(N,Me,_e){_e===void 0&&($===null?_e=e.TEXTURE0+O-1:_e=$);let Ae=ae[_e];Ae===void 0&&(Ae={type:void 0,texture:void 0},ae[_e]=Ae),(Ae.type!==N||Ae.texture!==Me)&&($!==_e&&(e.activeTexture(_e),$=_e),e.bindTexture(N,Me||B[N]),Ae.type=N,Ae.texture=Me)}function C(){let N=ae[$];N!==void 0&&N.type!==void 0&&(e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function v(){try{e.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function D(){try{e.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{e.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{e.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{e.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function se(){try{e.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{e.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ve(){try{e.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xe(){try{e.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function le(){try{e.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pe(N){He.equals(N)===!1&&(e.scissor(N.x,N.y,N.z,N.w),He.copy(N))}function Se(N){De.equals(N)===!1&&(e.viewport(N.x,N.y,N.z,N.w),De.copy(N))}function Pe(N,Me){let _e=h.get(Me);_e===void 0&&(_e=new WeakMap,h.set(Me,_e));let Ae=_e.get(N);Ae===void 0&&(Ae=e.getUniformBlockIndex(Me,N.name),_e.set(N,Ae))}function ge(N,Me){let _e=h.get(Me).get(N);l.get(Me)!==_e&&(e.uniformBlockBinding(Me,_e,N.__bindingPointIndex),l.set(Me,_e))}function je(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),c={},$=null,ae={},u={},d=new WeakMap,f=[],_=null,g=!1,m=null,p=null,x=null,y=null,b=null,S=null,w=null,R=new Fe(0,0,0),L=0,E=!1,M=null,A=null,F=null,H=null,G=null,He.set(0,0,e.canvas.width,e.canvas.height),De.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:ee,disable:I,bindFramebuffer:K,drawBuffers:ie,useProgram:me,setBlending:Re,setMaterial:Oe,setFlipSided:de,setCullFace:ke,setLineWidth:ye,setPolygonOffset:be,setScissorTest:rt,activeTexture:Ye,bindTexture:Xe,unbindTexture:C,compressedTexImage2D:v,compressedTexImage3D:D,texImage2D:xe,texImage3D:le,updateUBOMapping:Pe,uniformBlockBinding:ge,texStorage2D:re,texStorage3D:ve,texSubImage2D:j,texSubImage3D:q,compressedTexSubImage2D:Y,compressedTexSubImage3D:se,scissor:pe,viewport:Se,reset:je}}function dv(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ze,c=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,v){return f?new OffscreenCanvas(C,v):Ka("canvas")}function g(C,v,D){let j=1,q=Xe(C);if((q.width>D||q.height>D)&&(j=D/Math.max(q.width,q.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Y=Math.floor(j*q.width),se=Math.floor(j*q.height);u===void 0&&(u=_(Y,se));let re=v?_(Y,se):u;return re.width=Y,re.height=se,re.getContext("2d").drawImage(C,0,0,Y,se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+Y+"x"+se+")."),re}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){e.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?e.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function y(C,v,D,j,q=!1){if(C!==null){if(e[C]!==void 0)return e[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Y=v;if(v===e.RED&&(D===e.FLOAT&&(Y=e.R32F),D===e.HALF_FLOAT&&(Y=e.R16F),D===e.UNSIGNED_BYTE&&(Y=e.R8)),v===e.RED_INTEGER&&(D===e.UNSIGNED_BYTE&&(Y=e.R8UI),D===e.UNSIGNED_SHORT&&(Y=e.R16UI),D===e.UNSIGNED_INT&&(Y=e.R32UI),D===e.BYTE&&(Y=e.R8I),D===e.SHORT&&(Y=e.R16I),D===e.INT&&(Y=e.R32I)),v===e.RG&&(D===e.FLOAT&&(Y=e.RG32F),D===e.HALF_FLOAT&&(Y=e.RG16F),D===e.UNSIGNED_BYTE&&(Y=e.RG8)),v===e.RG_INTEGER&&(D===e.UNSIGNED_BYTE&&(Y=e.RG8UI),D===e.UNSIGNED_SHORT&&(Y=e.RG16UI),D===e.UNSIGNED_INT&&(Y=e.RG32UI),D===e.BYTE&&(Y=e.RG8I),D===e.SHORT&&(Y=e.RG16I),D===e.INT&&(Y=e.RG32I)),v===e.RGB_INTEGER&&(D===e.UNSIGNED_BYTE&&(Y=e.RGB8UI),D===e.UNSIGNED_SHORT&&(Y=e.RGB16UI),D===e.UNSIGNED_INT&&(Y=e.RGB32UI),D===e.BYTE&&(Y=e.RGB8I),D===e.SHORT&&(Y=e.RGB16I),D===e.INT&&(Y=e.RGB32I)),v===e.RGBA_INTEGER&&(D===e.UNSIGNED_BYTE&&(Y=e.RGBA8UI),D===e.UNSIGNED_SHORT&&(Y=e.RGBA16UI),D===e.UNSIGNED_INT&&(Y=e.RGBA32UI),D===e.BYTE&&(Y=e.RGBA8I),D===e.SHORT&&(Y=e.RGBA16I),D===e.INT&&(Y=e.RGBA32I)),v===e.RGB&&(D===e.UNSIGNED_INT_5_9_9_9_REV&&(Y=e.RGB9_E5),D===e.UNSIGNED_INT_10F_11F_11F_REV&&(Y=e.R11F_G11F_B10F)),v===e.RGBA){let se=q?qn:Qe.getTransfer(j);D===e.FLOAT&&(Y=e.RGBA32F),D===e.HALF_FLOAT&&(Y=e.RGBA16F),D===e.UNSIGNED_BYTE&&(Y=se===nt?e.SRGB8_ALPHA8:e.RGBA8),D===e.UNSIGNED_SHORT_4_4_4_4&&(Y=e.RGBA4),D===e.UNSIGNED_SHORT_5_5_5_1&&(Y=e.RGB5_A1)}return(Y===e.R16F||Y===e.R32F||Y===e.RG16F||Y===e.RG32F||Y===e.RGBA16F||Y===e.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function b(C,v){let D;return C?v===null||v===hr||v===Wa?D=e.DEPTH24_STENCIL8:v===_i?D=e.DEPTH32F_STENCIL8:v===Va&&(D=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===hr||v===Wa?D=e.DEPTH_COMPONENT24:v===_i?D=e.DEPTH_COMPONENT32F:v===Va&&(D=e.DEPTH_COMPONENT16),D}function S(C,v){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ht&&C.minFilter!==Qt?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function w(C){let v=C.target;v.removeEventListener("dispose",w),L(v),v.isVideoTexture&&c.delete(v)}function R(C){let v=C.target;v.removeEventListener("dispose",R),M(v)}function L(C){let v=r.get(C);if(v.__webglInit===void 0)return;let D=C.source,j=d.get(D);if(j){let q=j[v.__cacheKey];q.usedTimes--,q.usedTimes===0&&E(C),Object.keys(j).length===0&&d.delete(D)}r.remove(C)}function E(C){let v=r.get(C);e.deleteTexture(v.__webglTexture);let D=C.source,j=d.get(D);delete j[v.__cacheKey],s.memory.textures--}function M(C){let v=r.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),r.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let q=0;q<v.__webglFramebuffer[j].length;q++)e.deleteFramebuffer(v.__webglFramebuffer[j][q]);else e.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&e.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)e.deleteFramebuffer(v.__webglFramebuffer[j]);else e.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&e.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&e.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&e.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&e.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let D=C.textures;for(let j=0,q=D.length;j<q;j++){let Y=r.get(D[j]);Y.__webglTexture&&(e.deleteTexture(Y.__webglTexture),s.memory.textures--),r.remove(D[j])}r.remove(C)}let A=0;function F(){A=0}function H(){let C=A;return C>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+a.maxTextures),A+=1,C}function G(C){let v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function O(C,v){let D=r.get(C);if(C.isVideoTexture&&rt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&D.__version!==C.version){let j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(D,C,v);return}}else C.isExternalTexture&&(D.__webglTexture=C.sourceTexture?C.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,D.__webglTexture,e.TEXTURE0+v)}function X(C,v){let D=r.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&D.__version!==C.version){B(D,C,v);return}i.bindTexture(e.TEXTURE_2D_ARRAY,D.__webglTexture,e.TEXTURE0+v)}function Z(C,v){let D=r.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&D.__version!==C.version){B(D,C,v);return}i.bindTexture(e.TEXTURE_3D,D.__webglTexture,e.TEXTURE0+v)}function V(C,v){let D=r.get(C);if(C.version>0&&D.__version!==C.version){ee(D,C,v);return}i.bindTexture(e.TEXTURE_CUBE_MAP,D.__webglTexture,e.TEXTURE0+v)}let $={[oa]:e.REPEAT,[ar]:e.CLAMP_TO_EDGE,[jn]:e.MIRRORED_REPEAT},ae={[Ht]:e.NEAREST,[ic]:e.NEAREST_MIPMAP_NEAREST,[Ua]:e.NEAREST_MIPMAP_LINEAR,[Qt]:e.LINEAR,[On]:e.LINEAR_MIPMAP_NEAREST,[ki]:e.LINEAR_MIPMAP_LINEAR},ue={[Zu]:e.NEVER,[id]:e.ALWAYS,[$u]:e.LESS,[dc]:e.LEQUAL,[Qu]:e.EQUAL,[td]:e.GEQUAL,[Ju]:e.GREATER,[ed]:e.NOTEQUAL};function fe(C,v){if(v.type===_i&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Qt||v.magFilter===On||v.magFilter===Ua||v.magFilter===ki||v.minFilter===Qt||v.minFilter===On||v.minFilter===Ua||v.minFilter===ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(C,e.TEXTURE_WRAP_S,$[v.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,$[v.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,$[v.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,ae[v.magFilter]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,ae[v.minFilter]),v.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,ue[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ht||v.minFilter!==Ua&&v.minFilter!==ki||v.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||r.get(v).__currentAnisotropy){let D=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,a.getMaxAnisotropy())),r.get(v).__currentAnisotropy=v.anisotropy}}}function He(C,v){let D=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",w));let j=v.source,q=d.get(j);q===void 0&&(q={},d.set(j,q));let Y=G(v);if(Y!==C.__cacheKey){q[Y]===void 0&&(q[Y]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,D=!0),q[Y].usedTimes++;let se=q[C.__cacheKey];se!==void 0&&(q[C.__cacheKey].usedTimes--,se.usedTimes===0&&E(v)),C.__cacheKey=Y,C.__webglTexture=q[Y].texture}return D}function De(C,v,D){return Math.floor(Math.floor(C/D)/v)}function J(C,v,D,j){let q=C.updateRanges;if(q.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,v.width,v.height,D,j,v.data);else{q.sort((xe,le)=>xe.start-le.start);let Y=0;for(let xe=1;xe<q.length;xe++){let le=q[Y],pe=q[xe],Se=le.start+le.count,Pe=De(pe.start,v.width,4),ge=De(le.start,v.width,4);pe.start<=Se+1&&Pe===ge&&De(pe.start+pe.count-1,v.width,4)===Pe?le.count=Math.max(le.count,pe.start+pe.count-le.start):(++Y,q[Y]=pe)}q.length=Y+1;let se=e.getParameter(e.UNPACK_ROW_LENGTH),re=e.getParameter(e.UNPACK_SKIP_PIXELS),ve=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,v.width);for(let xe=0,le=q.length;xe<le;xe++){let pe=q[xe],Se=Math.floor(pe.start/4),Pe=Math.ceil(pe.count/4),ge=Se%v.width,je=Math.floor(Se/v.width),N=Pe;e.pixelStorei(e.UNPACK_SKIP_PIXELS,ge),e.pixelStorei(e.UNPACK_SKIP_ROWS,je),i.texSubImage2D(e.TEXTURE_2D,0,ge,je,N,1,D,j,v.data)}C.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,se),e.pixelStorei(e.UNPACK_SKIP_PIXELS,re),e.pixelStorei(e.UNPACK_SKIP_ROWS,ve)}}function B(C,v,D){let j=e.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(j=e.TEXTURE_2D_ARRAY),v.isData3DTexture&&(j=e.TEXTURE_3D);let q=He(C,v),Y=v.source;i.bindTexture(j,C.__webglTexture,e.TEXTURE0+D);let se=r.get(Y);if(Y.version!==se.__version||q===!0){i.activeTexture(e.TEXTURE0+D);let re=Qe.getPrimaries(Qe.workingColorSpace),ve=v.colorSpace===rr?null:Qe.getPrimaries(v.colorSpace),xe=v.colorSpace===rr||re===ve?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let le=g(v.image,!1,a.maxTextureSize);le=Ye(v,le);let pe=n.convert(v.format,v.colorSpace),Se=n.convert(v.type),Pe=y(v.internalFormat,pe,Se,v.colorSpace,v.isVideoTexture);fe(j,v);let ge,je=v.mipmaps,N=v.isVideoTexture!==!0,Me=se.__version===void 0||q===!0,_e=Y.dataReady,Ae=S(v,le);if(v.isDepthTexture)Pe=b(v.format===ja,v.type),Me&&(N?i.texStorage2D(e.TEXTURE_2D,1,Pe,le.width,le.height):i.texImage2D(e.TEXTURE_2D,0,Pe,le.width,le.height,0,pe,Se,null));else if(v.isDataTexture)if(je.length>0){N&&Me&&i.texStorage2D(e.TEXTURE_2D,Ae,Pe,je[0].width,je[0].height);for(let ce=0,ne=je.length;ce<ne;ce++)ge=je[ce],N?_e&&i.texSubImage2D(e.TEXTURE_2D,ce,0,0,ge.width,ge.height,pe,Se,ge.data):i.texImage2D(e.TEXTURE_2D,ce,Pe,ge.width,ge.height,0,pe,Se,ge.data);v.generateMipmaps=!1}else N?(Me&&i.texStorage2D(e.TEXTURE_2D,Ae,Pe,le.width,le.height),_e&&J(v,le,pe,Se)):i.texImage2D(e.TEXTURE_2D,0,Pe,le.width,le.height,0,pe,Se,le.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){N&&Me&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Ae,Pe,je[0].width,je[0].height,le.depth);for(let ce=0,ne=je.length;ce<ne;ce++)if(ge=je[ce],v.format!==si)if(pe!==null)if(N){if(_e)if(v.layerUpdates.size>0){let Ue=mh(ge.width,ge.height,v.format,v.type);for(let z of v.layerUpdates){let Te=ge.data.subarray(z*Ue/ge.data.BYTES_PER_ELEMENT,(z+1)*Ue/ge.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ce,0,0,z,ge.width,ge.height,1,pe,Te)}v.clearLayerUpdates()}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ce,0,0,0,ge.width,ge.height,le.depth,pe,ge.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ce,Pe,ge.width,ge.height,le.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?_e&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,ce,0,0,0,ge.width,ge.height,le.depth,pe,Se,ge.data):i.texImage3D(e.TEXTURE_2D_ARRAY,ce,Pe,ge.width,ge.height,le.depth,0,pe,Se,ge.data)}else{N&&Me&&i.texStorage2D(e.TEXTURE_2D,Ae,Pe,je[0].width,je[0].height);for(let ce=0,ne=je.length;ce<ne;ce++)ge=je[ce],v.format!==si?pe!==null?N?_e&&i.compressedTexSubImage2D(e.TEXTURE_2D,ce,0,0,ge.width,ge.height,pe,ge.data):i.compressedTexImage2D(e.TEXTURE_2D,ce,Pe,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?_e&&i.texSubImage2D(e.TEXTURE_2D,ce,0,0,ge.width,ge.height,pe,Se,ge.data):i.texImage2D(e.TEXTURE_2D,ce,Pe,ge.width,ge.height,0,pe,Se,ge.data)}else if(v.isDataArrayTexture)if(N){if(Me&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Ae,Pe,le.width,le.height,le.depth),_e)if(v.layerUpdates.size>0){let ce=mh(le.width,le.height,v.format,v.type);for(let ne of v.layerUpdates){let Ue=le.data.subarray(ne*ce/le.data.BYTES_PER_ELEMENT,(ne+1)*ce/le.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ne,le.width,le.height,1,pe,Se,Ue)}v.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,pe,Se,le.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,Pe,le.width,le.height,le.depth,0,pe,Se,le.data);else if(v.isData3DTexture)N?(Me&&i.texStorage3D(e.TEXTURE_3D,Ae,Pe,le.width,le.height,le.depth),_e&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,pe,Se,le.data)):i.texImage3D(e.TEXTURE_3D,0,Pe,le.width,le.height,le.depth,0,pe,Se,le.data);else if(v.isFramebufferTexture){if(Me)if(N)i.texStorage2D(e.TEXTURE_2D,Ae,Pe,le.width,le.height);else{let ce=le.width,ne=le.height;for(let Ue=0;Ue<Ae;Ue++)i.texImage2D(e.TEXTURE_2D,Ue,Pe,ce,ne,0,pe,Se,null),ce>>=1,ne>>=1}}else if(je.length>0){if(N&&Me){let ce=Xe(je[0]);i.texStorage2D(e.TEXTURE_2D,Ae,Pe,ce.width,ce.height)}for(let ce=0,ne=je.length;ce<ne;ce++)ge=je[ce],N?_e&&i.texSubImage2D(e.TEXTURE_2D,ce,0,0,pe,Se,ge):i.texImage2D(e.TEXTURE_2D,ce,Pe,pe,Se,ge);v.generateMipmaps=!1}else if(N){if(Me){let ce=Xe(le);i.texStorage2D(e.TEXTURE_2D,Ae,Pe,ce.width,ce.height)}_e&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,pe,Se,le)}else i.texImage2D(e.TEXTURE_2D,0,Pe,pe,Se,le);m(v)&&p(j),se.__version=Y.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function ee(C,v,D){if(v.image.length!==6)return;let j=He(C,v),q=v.source;i.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+D);let Y=r.get(q);if(q.version!==Y.__version||j===!0){i.activeTexture(e.TEXTURE0+D);let se=Qe.getPrimaries(Qe.workingColorSpace),re=v.colorSpace===rr?null:Qe.getPrimaries(v.colorSpace),ve=v.colorSpace===rr||se===re?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let xe=v.isCompressedTexture||v.image[0].isCompressedTexture,le=v.image[0]&&v.image[0].isDataTexture,pe=[];for(let ne=0;ne<6;ne++)!xe&&!le?pe[ne]=g(v.image[ne],!0,a.maxCubemapSize):pe[ne]=le?v.image[ne].image:v.image[ne],pe[ne]=Ye(v,pe[ne]);let Se=pe[0],Pe=n.convert(v.format,v.colorSpace),ge=n.convert(v.type),je=y(v.internalFormat,Pe,ge,v.colorSpace),N=v.isVideoTexture!==!0,Me=Y.__version===void 0||j===!0,_e=q.dataReady,Ae=S(v,Se);fe(e.TEXTURE_CUBE_MAP,v);let ce;if(xe){N&&Me&&i.texStorage2D(e.TEXTURE_CUBE_MAP,Ae,je,Se.width,Se.height);for(let ne=0;ne<6;ne++){ce=pe[ne].mipmaps;for(let Ue=0;Ue<ce.length;Ue++){let z=ce[Ue];v.format!==si?Pe!==null?N?_e&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ue,0,0,z.width,z.height,Pe,z.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ue,je,z.width,z.height,0,z.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?_e&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ue,0,0,z.width,z.height,Pe,ge,z.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ue,je,z.width,z.height,0,Pe,ge,z.data)}}}else{if(ce=v.mipmaps,N&&Me){ce.length>0&&Ae++;let ne=Xe(pe[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,Ae,je,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(le){N?_e&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,pe[ne].width,pe[ne].height,Pe,ge,pe[ne].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,je,pe[ne].width,pe[ne].height,0,Pe,ge,pe[ne].data);for(let Ue=0;Ue<ce.length;Ue++){let z=ce[Ue].image[ne].image;N?_e&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ue+1,0,0,z.width,z.height,Pe,ge,z.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ue+1,je,z.width,z.height,0,Pe,ge,z.data)}}else{N?_e&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Pe,ge,pe[ne]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,je,Pe,ge,pe[ne]);for(let Ue=0;Ue<ce.length;Ue++){let z=ce[Ue];N?_e&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ue+1,0,0,Pe,ge,z.image[ne]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ue+1,je,Pe,ge,z.image[ne])}}}m(v)&&p(e.TEXTURE_CUBE_MAP),Y.__version=q.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function I(C,v,D,j,q,Y){let se=n.convert(D.format,D.colorSpace),re=n.convert(D.type),ve=y(D.internalFormat,se,re,D.colorSpace),xe=r.get(v),le=r.get(D);if(le.__renderTarget=v,!xe.__hasExternalTextures){let pe=Math.max(1,v.width>>Y),Se=Math.max(1,v.height>>Y);q===e.TEXTURE_3D||q===e.TEXTURE_2D_ARRAY?i.texImage3D(q,Y,ve,pe,Se,v.depth,0,se,re,null):i.texImage2D(q,Y,ve,pe,Se,0,se,re,null)}i.bindFramebuffer(e.FRAMEBUFFER,C),be(v)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,j,q,le.__webglTexture,0,ye(v)):(q===e.TEXTURE_2D||q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,j,q,le.__webglTexture,Y),i.bindFramebuffer(e.FRAMEBUFFER,null)}function K(C,v,D){if(e.bindRenderbuffer(e.RENDERBUFFER,C),v.depthBuffer){let j=v.depthTexture,q=j&&j.isDepthTexture?j.type:null,Y=b(v.stencilBuffer,q),se=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=ye(v);be(v)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,re,Y,v.width,v.height):D?e.renderbufferStorageMultisample(e.RENDERBUFFER,re,Y,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,Y,v.width,v.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,C)}else{let j=v.textures;for(let q=0;q<j.length;q++){let Y=j[q],se=n.convert(Y.format,Y.colorSpace),re=n.convert(Y.type),ve=y(Y.internalFormat,se,re,Y.colorSpace),xe=ye(v);D&&be(v)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe,ve,v.width,v.height):be(v)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe,ve,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,ve,v.width,v.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ie(C,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(e.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let D=r.get(v.depthTexture);D.__renderTarget=v,(!D.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),O(v.depthTexture,0);let j=D.__webglTexture,q=ye(v);if(v.depthTexture.format===Xa)be(v)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0,q):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0);else if(v.depthTexture.format===ja)be(v)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0,q):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function me(C){let v=r.get(C),D=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){let j=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),j){let q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,j.removeEventListener("dispose",q)};j.addEventListener("dispose",q),v.__depthDisposeCallback=q}v.__boundDepthTexture=j}if(C.depthTexture&&!v.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");let j=C.texture.mipmaps;j&&j.length>0?ie(v.__webglFramebuffer[0],C):ie(v.__webglFramebuffer,C)}else if(D){v.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(i.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[j]),v.__webglDepthbuffer[j]===void 0)v.__webglDepthbuffer[j]=e.createRenderbuffer(),K(v.__webglDepthbuffer[j],C,!1);else{let q=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer[j];e.bindRenderbuffer(e.RENDERBUFFER,Y),e.framebufferRenderbuffer(e.FRAMEBUFFER,q,e.RENDERBUFFER,Y)}}else{let j=C.texture.mipmaps;if(j&&j.length>0?i.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=e.createRenderbuffer(),K(v.__webglDepthbuffer,C,!1);else{let q=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Y),e.framebufferRenderbuffer(e.FRAMEBUFFER,q,e.RENDERBUFFER,Y)}}i.bindFramebuffer(e.FRAMEBUFFER,null)}function P(C,v,D){let j=r.get(C);v!==void 0&&I(j.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),D!==void 0&&me(C)}function oe(C){let v=C.texture,D=r.get(C),j=r.get(v);C.addEventListener("dispose",R);let q=C.textures,Y=C.isWebGLCubeRenderTarget===!0,se=q.length>1;if(se||(j.__webglTexture===void 0&&(j.__webglTexture=e.createTexture()),j.__version=v.version,s.memory.textures++),Y){D.__webglFramebuffer=[];for(let re=0;re<6;re++)if(v.mipmaps&&v.mipmaps.length>0){D.__webglFramebuffer[re]=[];for(let ve=0;ve<v.mipmaps.length;ve++)D.__webglFramebuffer[re][ve]=e.createFramebuffer()}else D.__webglFramebuffer[re]=e.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){D.__webglFramebuffer=[];for(let re=0;re<v.mipmaps.length;re++)D.__webglFramebuffer[re]=e.createFramebuffer()}else D.__webglFramebuffer=e.createFramebuffer();if(se)for(let re=0,ve=q.length;re<ve;re++){let xe=r.get(q[re]);xe.__webglTexture===void 0&&(xe.__webglTexture=e.createTexture(),s.memory.textures++)}if(C.samples>0&&be(C)===!1){D.__webglMultisampledFramebuffer=e.createFramebuffer(),D.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let re=0;re<q.length;re++){let ve=q[re];D.__webglColorRenderbuffer[re]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,D.__webglColorRenderbuffer[re]);let xe=n.convert(ve.format,ve.colorSpace),le=n.convert(ve.type),pe=y(ve.internalFormat,xe,le,ve.colorSpace,C.isXRRenderTarget===!0),Se=ye(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,Se,pe,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,D.__webglColorRenderbuffer[re])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(D.__webglDepthRenderbuffer=e.createRenderbuffer(),K(D.__webglDepthRenderbuffer,C,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Y){i.bindTexture(e.TEXTURE_CUBE_MAP,j.__webglTexture),fe(e.TEXTURE_CUBE_MAP,v);for(let re=0;re<6;re++)if(v.mipmaps&&v.mipmaps.length>0)for(let ve=0;ve<v.mipmaps.length;ve++)I(D.__webglFramebuffer[re][ve],C,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+re,ve);else I(D.__webglFramebuffer[re],C,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);m(v)&&p(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(se){for(let re=0,ve=q.length;re<ve;re++){let xe=q[re],le=r.get(xe),pe=e.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pe=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(pe,le.__webglTexture),fe(pe,xe),I(D.__webglFramebuffer,C,xe,e.COLOR_ATTACHMENT0+re,pe,0),m(xe)&&p(pe)}i.unbindTexture()}else{let re=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(re=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(re,j.__webglTexture),fe(re,v),v.mipmaps&&v.mipmaps.length>0)for(let ve=0;ve<v.mipmaps.length;ve++)I(D.__webglFramebuffer[ve],C,v,e.COLOR_ATTACHMENT0,re,ve);else I(D.__webglFramebuffer,C,v,e.COLOR_ATTACHMENT0,re,0);m(v)&&p(re),i.unbindTexture()}C.depthBuffer&&me(C)}function Re(C){let v=C.textures;for(let D=0,j=v.length;D<j;D++){let q=v[D];if(m(q)){let Y=x(C),se=r.get(q).__webglTexture;i.bindTexture(Y,se),p(Y),i.unbindTexture()}}}let Oe=[],de=[];function ke(C){if(C.samples>0){if(be(C)===!1){let v=C.textures,D=C.width,j=C.height,q=e.COLOR_BUFFER_BIT,Y=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,se=r.get(C),re=v.length>1;if(re)for(let xe=0;xe<v.length;xe++)i.bindFramebuffer(e.FRAMEBUFFER,se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer);let ve=C.texture.mipmaps;ve&&ve.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let xe=0;xe<v.length;xe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(q|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(q|=e.STENCIL_BUFFER_BIT)),re){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,se.__webglColorRenderbuffer[xe]);let le=r.get(v[xe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,le,0)}e.blitFramebuffer(0,0,D,j,0,0,D,j,q,e.NEAREST),l===!0&&(Oe.length=0,de.length=0,Oe.push(e.COLOR_ATTACHMENT0+xe),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Oe.push(Y),de.push(Y),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,de)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Oe))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),re)for(let xe=0;xe<v.length;xe++){i.bindFramebuffer(e.FRAMEBUFFER,se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.RENDERBUFFER,se.__webglColorRenderbuffer[xe]);let le=r.get(v[xe]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.TEXTURE_2D,le,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let v=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[v])}}}function ye(C){return Math.min(a.maxSamples,C.samples)}function be(C){let v=r.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function rt(C){let v=s.render.frame;c.get(C)!==v&&(c.set(C,v),C.update())}function Ye(C,v){let D=C.colorSpace,j=C.format,q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||D!==Vt&&D!==rr&&(Qe.getTransfer(D)===nt?(j!==si||q!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),v}function Xe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=H,this.resetTextureUnits=F,this.setTexture2D=O,this.setTexture2DArray=X,this.setTexture3D=Z,this.setTextureCube=V,this.rebindTextures=P,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=Re,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=I,this.useMultisampledRTT=be}function pv(e,t){function i(r,a=rr){let n,s=Qe.getTransfer(a);if(r===Mi)return e.UNSIGNED_BYTE;if(r===$o)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Qo)return e.UNSIGNED_SHORT_5_5_5_1;if(r===nc)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===sc)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===rc)return e.BYTE;if(r===ac)return e.SHORT;if(r===Va)return e.UNSIGNED_SHORT;if(r===Zo)return e.INT;if(r===hr)return e.UNSIGNED_INT;if(r===_i)return e.FLOAT;if(r===cr)return e.HALF_FLOAT;if(r===oc)return e.ALPHA;if(r===lc)return e.RGB;if(r===si)return e.RGBA;if(r===Xa)return e.DEPTH_COMPONENT;if(r===ja)return e.DEPTH_STENCIL;if(r===Jo)return e.RED;if(r===el)return e.RED_INTEGER;if(r===hc)return e.RG;if(r===tl)return e.RG_INTEGER;if(r===il)return e.RGBA_INTEGER;if(r===Fn||r===Bn||r===zn||r===kn)if(s===nt)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===Fn)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Bn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===zn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===kn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===Fn)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Bn)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===zn)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===kn)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===so||r===oo||r===lo||r===ho)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===so)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===oo)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===lo)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ho)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===co||r===uo||r===po)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===co||r===uo)return s===nt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===po)return s===nt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===fo||r===mo||r===go||r===vo||r===_o||r===xo||r===yo||r===Mo||r===Eo||r===To||r===bo||r===So||r===wo||r===Ao)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===fo)return s===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===mo)return s===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===go)return s===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===vo)return s===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===_o)return s===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===xo)return s===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===yo)return s===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Mo)return s===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Eo)return s===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===To)return s===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===bo)return s===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===So)return s===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===wo)return s===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ao)return s===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ro||r===Co||r===Po)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===Ro)return s===nt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Co)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Po)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Lo||r===Io||r===Do||r===Uo)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===Lo)return n.COMPRESSED_RED_RGTC1_EXT;if(r===Io)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Do)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Uo)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Wa?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var fv=`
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

}`,gv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Fc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new dt({vertexShader:fv,fragmentShader:mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new Ft(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vv=class extends Cr{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,h=null,c=null,u=null,d=null,f=null,_=typeof XRWebGLBinding<"u",g=new gv,m={},p=t.getContextAttributes(),x=null,y=null,b=[],S=[],w=new ze,R=null,L=new Ot;L.viewport=new et;let E=new Ot;E.viewport=new et;let M=[L,E],A=new wp,F=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let B=b[J];return B===void 0&&(B=new bs,b[J]=B),B.getTargetRaySpace()},this.getControllerGrip=function(J){let B=b[J];return B===void 0&&(B=new bs,b[J]=B),B.getGripSpace()},this.getHand=function(J){let B=b[J];return B===void 0&&(B=new bs,b[J]=B),B.getHandSpace()};function G(J){let B=S.indexOf(J.inputSource);if(B===-1)return;let ee=b[B];ee!==void 0&&(ee.update(J.inputSource,J.frame,l||n),ee.dispatchEvent({type:J.type,data:J.inputSource}))}function O(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",X);for(let J=0;J<b.length;J++){let B=S[J];B!==null&&(S[J]=null,b[J].disconnect(B))}F=null,H=null,g.reset();for(let J in m)delete m[J];e.setRenderTarget(x),d=null,u=null,c=null,r=null,y=null,De.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){s=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return c===null&&_&&(c=new XRWebGLBinding(r,t)),c},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",O),r.addEventListener("inputsourceschange",X),p.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let B=null,ee=null,I=null;p.depth&&(I=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,B=p.stencil?ja:Xa,ee=p.stencil?Wa:hr);let K={colorFormat:t.RGBA8,depthFormat:I,scaleFactor:a};c=this.getBinding(),u=c.createProjectionLayer(K),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new qi(u.textureWidth,u.textureHeight,{format:si,type:Mi,depthTexture:new hl(u.textureWidth,u.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let B={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,B),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new qi(d.framebufferWidth,d.framebufferHeight,{format:si,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),De.setContext(r),De.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(J){for(let B=0;B<J.removed.length;B++){let ee=J.removed[B],I=S.indexOf(ee);I>=0&&(S[I]=null,b[I].disconnect(ee))}for(let B=0;B<J.added.length;B++){let ee=J.added[B],I=S.indexOf(ee);if(I===-1){for(let ie=0;ie<b.length;ie++)if(ie>=S.length){S.push(ee),I=ie;break}else if(S[ie]===null){S[ie]=ee,I=ie;break}if(I===-1)break}let K=b[I];K&&K.connect(ee)}}let Z=new U,V=new U;function $(J,B,ee){Z.setFromMatrixPosition(B.matrixWorld),V.setFromMatrixPosition(ee.matrixWorld);let I=Z.distanceTo(V),K=B.projectionMatrix.elements,ie=ee.projectionMatrix.elements,me=K[14]/(K[10]-1),P=K[14]/(K[10]+1),oe=(K[9]+1)/K[5],Re=(K[9]-1)/K[5],Oe=(K[8]-1)/K[0],de=(ie[8]+1)/ie[0],ke=me*Oe,ye=me*de,be=I/(-Oe+de),rt=be*-Oe;if(B.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(rt),J.translateZ(be),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),K[10]===-1)J.projectionMatrix.copy(B.projectionMatrix),J.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{let Ye=me+be,Xe=P+be,C=ke-rt,v=ye+(I-rt),D=oe*P/Xe*Ye,j=Re*P/Xe*Ye;J.projectionMatrix.makePerspective(C,v,D,j,Ye,Xe),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ae(J,B){B===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(B.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let B=J.near,ee=J.far;g.texture!==null&&(g.depthNear>0&&(B=g.depthNear),g.depthFar>0&&(ee=g.depthFar)),A.near=E.near=L.near=B,A.far=E.far=L.far=ee,(F!==A.near||H!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),F=A.near,H=A.far),A.layers.mask=J.layers.mask|6,L.layers.mask=A.layers.mask&3,E.layers.mask=A.layers.mask&5;let I=J.parent,K=A.cameras;ae(A,I);for(let ie=0;ie<K.length;ie++)ae(K[ie],I);K.length===2?$(A,L,E):A.projectionMatrix.copy(L.projectionMatrix),ue(J,A,I)};function ue(J,B,ee){ee===null?J.matrix.copy(B.matrixWorld):(J.matrix.copy(ee.matrixWorld),J.matrix.invert(),J.matrix.multiply(B.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(B.projectionMatrix),J.projectionMatrixInverse.copy(B.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=la*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function(J){o=J,u!==null&&(u.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function(J){return m[J]};let fe=null;function He(J,B){if(h=B.getViewerPose(l||n),f=B,h!==null){let ee=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let I=!1;ee.length!==A.cameras.length&&(A.cameras.length=0,I=!0);for(let ie=0;ie<ee.length;ie++){let me=ee[ie],P=null;if(d!==null)P=d.getViewport(me);else{let Re=c.getViewSubImage(u,me);P=Re.viewport,ie===0&&(e.setRenderTargetTextures(y,Re.colorTexture,Re.depthStencilTexture),e.setRenderTarget(y))}let oe=M[ie];oe===void 0&&(oe=new Ot,oe.layers.enable(ie),oe.viewport=new et,M[ie]=oe),oe.matrix.fromArray(me.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(me.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(P.x,P.y,P.width,P.height),ie===0&&(A.matrix.copy(oe.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),I===!0&&A.cameras.push(oe)}let K=r.enabledFeatures;if(K&&K.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){c=i.getBinding();let ie=c.getDepthInformation(ee[0]);ie&&ie.isValid&&ie.texture&&g.init(ie,r.renderState)}if(K&&K.includes("camera-access")&&_){e.state.unbindTexture(),c=i.getBinding();for(let ie=0;ie<ee.length;ie++){let me=ee[ie].camera;if(me){let P=m[me];P||(P=new Fc,m[me]=P);let oe=c.getCameraImage(me);P.sourceTexture=oe}}}}for(let ee=0;ee<b.length;ee++){let I=S[ee],K=b[ee];I!==null&&K!==void 0&&K.update(I,B,l||n)}fe&&fe(J,B),B.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:B}),f=null}let De=new qc;De.setAnimationLoop(He),this.setAnimationLoop=function(J){fe=J},this.dispose=function(){}}},vr=new oi,_v=new Be;function xv(e,t){function i(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function r(m,p){p.color.getRGB(m.fogColor.value,Sc(e)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function a(m,p,x,y,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?n(m,p):p.isMeshToonMaterial?(n(m,p),u(m,p)):p.isMeshPhongMaterial?(n(m,p),c(m,p)):p.isMeshStandardMaterial?(n(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(n(m,p),_(m,p)):p.isMeshDepthMaterial?n(m,p):p.isMeshDistanceMaterial?(n(m,p),g(m,p)):p.isMeshNormalMaterial?n(m,p):p.isLineBasicMaterial?(s(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,y):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function n(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,i(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,i(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,i(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===kt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,i(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===kt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,i(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,i(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,i(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=t.get(p),y=x.envMap,b=x.envMapRotation;y&&(m.envMap.value=y,vr.copy(b),vr.x*=-1,vr.y*=-1,vr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(vr.y*=-1,vr.z*=-1),m.envMapRotation.value.setFromMatrix4(_v.makeRotationFromEuler(vr)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,i(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,i(p.aoMap,m.aoMapTransform))}function s(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,i(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=y*.5,p.map&&(m.map.value=p.map,i(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,i(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,i(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,i(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,i(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,i(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,i(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,i(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,i(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,i(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,i(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===kt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,i(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,i(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,i(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,i(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,i(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,i(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,i(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function yv(e,t,i,r){let a={},n={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){let b=y.program;r.uniformBlockBinding(x,b)}function h(x,y){let b=a[x.id];b===void 0&&(_(x),b=c(x),a[x.id]=b,x.addEventListener("dispose",m));let S=y.program;r.updateUBOMapping(x,S);let w=t.render.frame;n[x.id]!==w&&(d(x),n[x.id]=w)}function c(x){let y=u();x.__bindingPointIndex=y;let b=e.createBuffer(),S=x.__size,w=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,b),e.bufferData(e.UNIFORM_BUFFER,S,w),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,y,b),b}function u(){for(let x=0;x<o;x++)if(s.indexOf(x)===-1)return s.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let y=a[x.id],b=x.uniforms,S=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let w=0,R=b.length;w<R;w++){let L=Array.isArray(b[w])?b[w]:[b[w]];for(let E=0,M=L.length;E<M;E++){let A=L[E];if(f(A,w,E,S)===!0){let F=A.__offset,H=Array.isArray(A.value)?A.value:[A.value],G=0;for(let O=0;O<H.length;O++){let X=H[O],Z=g(X);typeof X=="number"||typeof X=="boolean"?(A.__data[0]=X,e.bufferSubData(e.UNIFORM_BUFFER,F+G,A.__data)):X.isMatrix3?(A.__data[0]=X.elements[0],A.__data[1]=X.elements[1],A.__data[2]=X.elements[2],A.__data[3]=0,A.__data[4]=X.elements[3],A.__data[5]=X.elements[4],A.__data[6]=X.elements[5],A.__data[7]=0,A.__data[8]=X.elements[6],A.__data[9]=X.elements[7],A.__data[10]=X.elements[8],A.__data[11]=0):(X.toArray(A.__data,G),G+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,F,A.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(x,y,b,S){let w=x.value,R=y+"_"+b;if(S[R]===void 0)return typeof w=="number"||typeof w=="boolean"?S[R]=w:S[R]=w.clone(),!0;{let L=S[R];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return S[R]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function _(x){let y=x.uniforms,b=0,S=16;for(let R=0,L=y.length;R<L;R++){let E=Array.isArray(y[R])?y[R]:[y[R]];for(let M=0,A=E.length;M<A;M++){let F=E[M],H=Array.isArray(F.value)?F.value:[F.value];for(let G=0,O=H.length;G<O;G++){let X=H[G],Z=g(X),V=b%S,$=V%Z.boundary,ae=V+$;b+=$,ae!==0&&S-ae<Z.storage&&(b+=S-ae),F.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=b,b+=Z.storage}}}let w=b%S;return w>0&&(b+=S-w),x.__size=b,x.__cache={},this}function g(x){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function m(x){let y=x.target;y.removeEventListener("dispose",m);let b=s.indexOf(y.__bindingPointIndex);s.splice(b,1),e.deleteBuffer(a[y.id]),delete a[y.id],delete n[y.id]}function p(){for(let x in a)e.deleteBuffer(a[x]);s=[],a={},n={}}return{bind:l,update:h,dispose:p}}var Qc=class{constructor(e={}){let{canvas:t=yd(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=n;let f=new Uint32Array(4),_=new Int32Array(4),g=null,m=null,p=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=lr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=bt;let S=0,w=0,R=null,L=-1,E=null,M=new et,A=new et,F=null,H=new Fe(0),G=0,O=t.width,X=t.height,Z=1,V=null,$=null,ae=new et(0,0,O,X),ue=new et(0,0,O,X),fe=!1,He=new ol,De=!1,J=!1,B=new Be,ee=new U,I=new et,K={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function me(){return R===null?Z:1}let P=i;function oe(T,W){return t.getContext(T,W)}try{let T={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),P===null){let W="webgl2";if(P=oe(W,T),P===null)throw oe(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Re,Oe,de,ke,ye,be,rt,Ye,Xe,C,v,D,j,q,Y,se,re,ve,xe,le,pe,Se,Pe,ge;function je(){Re=new Lg(P),Re.init(),Se=new pv(P,Re),Oe=new bg(P,Re,e,Se),de=new uv(P,Re),Oe.reversedDepthBuffer&&u&&de.buffers.depth.setReversed(!0),ke=new Ug(P),ye=new Q0,be=new dv(P,Re,de,ye,Oe,Se,ke),rt=new wg(y),Ye=new Pg(y),Xe=new zp(P),Pe=new Eg(P,Xe),C=new Ig(P,Xe,ke,Pe),v=new Og(P,C,Xe,ke),xe=new Ng(P,Oe,be),se=new Sg(ye),D=new $0(y,rt,Ye,Re,Oe,Pe,se),j=new xv(y,ye),q=new ev,Y=new sv(Re),ve=new Mg(y,rt,Ye,de,v,d,o),re=new hv(y,v,Oe),ge=new yv(P,ke,Oe,de),le=new Tg(P,Re,ke),pe=new Dg(P,Re,ke),ke.programs=D.programs,y.capabilities=Oe,y.extensions=Re,y.properties=ye,y.renderLists=q,y.shadowMap=re,y.state=de,y.info=ke}je();let N=new vv(y,P);this.xr=N,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=Re.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Re.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(T){T!==void 0&&(Z=T,this.setSize(O,X,!1))},this.getSize=function(T){return T.set(O,X)},this.setSize=function(T,W,Q=!0){if(N.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=T,X=W,t.width=Math.floor(T*Z),t.height=Math.floor(W*Z),Q===!0&&(t.style.width=T+"px",t.style.height=W+"px"),this.setViewport(0,0,T,W)},this.getDrawingBufferSize=function(T){return T.set(O*Z,X*Z).floor()},this.setDrawingBufferSize=function(T,W,Q){O=T,X=W,Z=Q,t.width=Math.floor(T*Q),t.height=Math.floor(W*Q),this.setViewport(0,0,T,W)},this.getCurrentViewport=function(T){return T.copy(M)},this.getViewport=function(T){return T.copy(ae)},this.setViewport=function(T,W,Q,te){T.isVector4?ae.set(T.x,T.y,T.z,T.w):ae.set(T,W,Q,te),de.viewport(M.copy(ae).multiplyScalar(Z).round())},this.getScissor=function(T){return T.copy(ue)},this.setScissor=function(T,W,Q,te){T.isVector4?ue.set(T.x,T.y,T.z,T.w):ue.set(T,W,Q,te),de.scissor(A.copy(ue).multiplyScalar(Z).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(T){de.setScissorTest(fe=T)},this.setOpaqueSort=function(T){V=T},this.setTransparentSort=function(T){$=T},this.getClearColor=function(T){return T.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(T=!0,W=!0,Q=!0){let te=0;if(T){let k=!1;if(R!==null){let he=R.texture.format;k=he===il||he===tl||he===el}if(k){let he=R.texture.type,we=he===Mi||he===hr||he===Va||he===Wa||he===$o||he===Qo,Le=ve.getClearColor(),Ie=ve.getClearAlpha(),Ge=Le.r,We=Le.g,Ve=Le.b;we?(f[0]=Ge,f[1]=We,f[2]=Ve,f[3]=Ie,P.clearBufferuiv(P.COLOR,0,f)):(_[0]=Ge,_[1]=We,_[2]=Ve,_[3]=Ie,P.clearBufferiv(P.COLOR,0,_))}else te|=P.COLOR_BUFFER_BIT}W&&(te|=P.DEPTH_BUFFER_BIT),Q&&(te|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),ve.dispose(),q.dispose(),Y.dispose(),ye.dispose(),rt.dispose(),Ye.dispose(),v.dispose(),Pe.dispose(),ge.dispose(),D.dispose(),N.dispose(),N.removeEventListener("sessionstart",ct),N.removeEventListener("sessionend",vt),_t.stop()};function Me(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let T=ke.autoReset,W=re.enabled,Q=re.autoUpdate,te=re.needsUpdate,k=re.type;je(),ke.autoReset=T,re.enabled=W,re.autoUpdate=Q,re.needsUpdate=te,re.type=k}function Ae(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ce(T){let W=T.target;W.removeEventListener("dispose",ce),ne(W)}function ne(T){Ue(T),ye.remove(T)}function Ue(T){let W=ye.get(T).programs;W!==void 0&&(W.forEach(function(Q){D.releaseProgram(Q)}),T.isShaderMaterial&&D.releaseShaderCache(T))}this.renderBufferDirect=function(T,W,Q,te,k,he){W===null&&(W=K);let we=k.isMesh&&k.matrixWorld.determinant()<0,Le=cu(T,W,Q,te,k);de.setMaterial(te,we);let Ie=Q.index,Ge=1;if(te.wireframe===!0){if(Ie=C.getWireframeAttribute(Q),Ie===void 0)return;Ge=2}let We=Q.drawRange,Ve=Q.attributes.position,Je=We.start*Ge,lt=(We.start+We.count)*Ge;he!==null&&(Je=Math.max(Je,he.start*Ge),lt=Math.min(lt,(he.start+he.count)*Ge)),Ie!==null?(Je=Math.max(Je,0),lt=Math.min(lt,Ie.count)):Ve!=null&&(Je=Math.max(Je,0),lt=Math.min(lt,Ve.count));let ut=lt-Je;if(ut<0||ut===1/0)return;Pe.setup(k,te,Le,Q,Ie);let pt,ht=le;if(Ie!==null&&(pt=Xe.get(Ie),ht=pe,ht.setIndex(pt)),k.isMesh)te.wireframe===!0?(de.setLineWidth(te.wireframeLinewidth*me()),ht.setMode(P.LINES)):ht.setMode(P.TRIANGLES);else if(k.isLine){let Ne=te.linewidth;Ne===void 0&&(Ne=1),de.setLineWidth(Ne*me()),k.isLineSegments?ht.setMode(P.LINES):k.isLineLoop?ht.setMode(P.LINE_LOOP):ht.setMode(P.LINE_STRIP)}else k.isPoints?ht.setMode(P.POINTS):k.isSprite&&ht.setMode(P.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Za("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Re.get("WEBGL_multi_draw"))ht.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ne=k._multiDrawStarts,Ct=k._multiDrawCounts,Pi=k._multiDrawCount,ci=Ie?Xe.get(Ie).bytesPerElement:1,Pr=ye.get(te).currentProgram.getUniforms();for(let Yt=0;Yt<Pi;Yt++)Pr.setValue(P,"_gl_DrawID",Yt),ht.render(Ne[Yt]/ci,Ct[Yt])}else if(k.isInstancedMesh)ht.renderInstances(Je,ut,k.count);else if(Q.isInstancedBufferGeometry){let Ne=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ct=Math.min(Q.instanceCount,Ne);ht.renderInstances(Je,ut,Ct)}else ht.render(Je,ut)};function z(T,W,Q){T.transparent===!0&&T.side===gt&&T.forceSinglePass===!1?(T.side=kt,T.needsUpdate=!0,an(T,W,Q),T.side=ji,T.needsUpdate=!0,an(T,W,Q),T.side=gt):an(T,W,Q)}this.compile=function(T,W,Q=null){Q===null&&(Q=T),m=Y.get(Q),m.init(W),x.push(m),Q.traverseVisible(function(k){k.isLight&&k.layers.test(W.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),T!==Q&&T.traverseVisible(function(k){k.isLight&&k.layers.test(W.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights();let te=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let he=k.material;if(he)if(Array.isArray(he))for(let we=0;we<he.length;we++){let Le=he[we];z(Le,Q,k),te.add(Le)}else z(he,Q,k),te.add(he)}),m=x.pop(),te},this.compileAsync=function(T,W,Q=null){let te=this.compile(T,W,Q);return new Promise(k=>{function he(){if(te.forEach(function(we){ye.get(we).currentProgram.isReady()&&te.delete(we)}),te.size===0){k(T);return}setTimeout(he,10)}Re.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Te=null;function Ce(T){Te&&Te(T)}function ct(){_t.stop()}function vt(){_t.start()}let _t=new qc;_t.setAnimationLoop(Ce),typeof self<"u"&&_t.setContext(self),this.setAnimationLoop=function(T){Te=T,N.setAnimationLoop(T),T===null?_t.stop():_t.start()},N.addEventListener("sessionstart",ct),N.addEventListener("sessionend",vt),this.render=function(T,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),N.enabled===!0&&N.isPresenting===!0&&(N.cameraAutoUpdate===!0&&N.updateCamera(W),W=N.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,W,R),m=Y.get(T,x.length),m.init(W),x.push(m),B.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),He.setFromProjectionMatrix(B,Ri,W.reversedDepth),J=this.localClippingEnabled,De=se.init(this.clippingPlanes,J),g=q.get(T,p.length),g.init(),p.push(g),N.enabled===!0&&N.isPresenting===!0){let he=y.xr.getDepthSensingMesh();he!==null&&Xt(he,W,-1/0,y.sortObjects)}Xt(T,W,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(V,$),ie=N.enabled===!1||N.isPresenting===!1||N.hasDepthSensing()===!1,ie&&ve.addToRenderList(g,T),this.info.render.frame++,De===!0&&se.beginShadows();let Q=m.state.shadowsArray;re.render(Q,T,W),De===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=g.opaque,k=g.transmissive;if(m.setupLights(),W.isArrayCamera){let he=W.cameras;if(k.length>0)for(let we=0,Le=he.length;we<Le;we++){let Ie=he[we];hi(te,k,T,Ie)}ie&&ve.render(T);for(let we=0,Le=he.length;we<Le;we++){let Ie=he[we];jt(g,T,Ie,Ie.viewport)}}else k.length>0&&hi(te,k,T,W),ie&&ve.render(T),jt(g,T,W);R!==null&&w===0&&(be.updateMultisampleRenderTarget(R),be.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(y,T,W),Pe.resetDefaultState(),L=-1,E=null,x.pop(),x.length>0?(m=x[x.length-1],De===!0&&se.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?g=p[p.length-1]:g=null};function Xt(T,W,Q,te){if(T.visible===!1)return;if(T.layers.test(W.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(W);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||He.intersectsSprite(T)){te&&I.setFromMatrixPosition(T.matrixWorld).applyMatrix4(B);let he=v.update(T),we=T.material;we.visible&&g.push(T,he,we,Q,I.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||He.intersectsObject(T))){let he=v.update(T),we=T.material;if(te&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),I.copy(T.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),I.copy(he.boundingSphere.center)),I.applyMatrix4(T.matrixWorld).applyMatrix4(B)),Array.isArray(we)){let Le=he.groups;for(let Ie=0,Ge=Le.length;Ie<Ge;Ie++){let We=Le[Ie],Ve=we[We.materialIndex];Ve&&Ve.visible&&g.push(T,he,Ve,Q,I.z,We)}}else we.visible&&g.push(T,he,we,Q,I.z,null)}}let k=T.children;for(let he=0,we=k.length;he<we;he++)Xt(k[he],W,Q,te)}function jt(T,W,Q,te){let k=T.opaque,he=T.transmissive,we=T.transparent;m.setupLightsView(Q),De===!0&&se.setGlobalState(y.clippingPlanes,Q),te&&de.viewport(M.copy(te)),k.length>0&&rn(k,W,Q),he.length>0&&rn(he,W,Q),we.length>0&&rn(we,W,Q),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function hi(T,W,Q,te){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[te.id]===void 0&&(m.state.transmissionRenderTarget[te.id]=new qi(1,1,{generateMipmaps:!0,type:Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float")?cr:Mi,minFilter:ki,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));let k=m.state.transmissionRenderTarget[te.id],he=te.viewport||M;k.setSize(he.z*y.transmissionResolutionScale,he.w*y.transmissionResolutionScale);let we=y.getRenderTarget(),Le=y.getActiveCubeFace(),Ie=y.getActiveMipmapLevel();y.setRenderTarget(k),y.getClearColor(H),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),ie&&ve.render(Q);let Ge=y.toneMapping;y.toneMapping=lr;let We=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),m.setupLightsView(te),De===!0&&se.setGlobalState(y.clippingPlanes,te),rn(T,Q,te),be.updateMultisampleRenderTarget(k),be.updateRenderTargetMipmap(k),Re.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Je=0,lt=W.length;Je<lt;Je++){let ut=W[Je],pt=ut.object,ht=ut.geometry,Ne=ut.material,Ct=ut.group;if(Ne.side===gt&&pt.layers.test(te.layers)){let Pi=Ne.side;Ne.side=kt,Ne.needsUpdate=!0,_l(pt,Q,te,ht,Ne,Ct),Ne.side=Pi,Ne.needsUpdate=!0,Ve=!0}}Ve===!0&&(be.updateMultisampleRenderTarget(k),be.updateRenderTargetMipmap(k))}y.setRenderTarget(we,Le,Ie),y.setClearColor(H,G),We!==void 0&&(te.viewport=We),y.toneMapping=Ge}function rn(T,W,Q){let te=W.isScene===!0?W.overrideMaterial:null;for(let k=0,he=T.length;k<he;k++){let we=T[k],Le=we.object,Ie=we.geometry,Ge=we.group,We=we.material;We.allowOverride===!0&&te!==null&&(We=te),Le.layers.test(Q.layers)&&_l(Le,W,Q,Ie,We,Ge)}}function _l(T,W,Q,te,k,he){T.onBeforeRender(y,W,Q,te,k,he),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(y,W,Q,te,T,he),k.transparent===!0&&k.side===gt&&k.forceSinglePass===!1?(k.side=kt,k.needsUpdate=!0,y.renderBufferDirect(Q,W,te,k,T,he),k.side=ji,k.needsUpdate=!0,y.renderBufferDirect(Q,W,te,k,T,he),k.side=gt):y.renderBufferDirect(Q,W,te,k,T,he),T.onAfterRender(y,W,Q,te,k,he)}function an(T,W,Q){W.isScene!==!0&&(W=K);let te=ye.get(T),k=m.state.lights,he=m.state.shadowsArray,we=k.state.version,Le=D.getParameters(T,k.state,he,W,Q),Ie=D.getProgramCacheKey(Le),Ge=te.programs;te.environment=T.isMeshStandardMaterial?W.environment:null,te.fog=W.fog,te.envMap=(T.isMeshStandardMaterial?Ye:rt).get(T.envMap||te.environment),te.envMapRotation=te.environment!==null&&T.envMap===null?W.environmentRotation:T.envMapRotation,Ge===void 0&&(T.addEventListener("dispose",ce),Ge=new Map,te.programs=Ge);let We=Ge.get(Ie);if(We!==void 0){if(te.currentProgram===We&&te.lightsStateVersion===we)return yl(T,Le),We}else Le.uniforms=D.getUniforms(T),T.onBeforeCompile(Le,y),We=D.acquireProgram(Le,Ie),Ge.set(Ie,We),te.uniforms=Le.uniforms;let Ve=te.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ve.clippingPlanes=se.uniform),yl(T,Le),te.needsLights=du(T),te.lightsStateVersion=we,te.needsLights&&(Ve.ambientLightColor.value=k.state.ambient,Ve.lightProbe.value=k.state.probe,Ve.directionalLights.value=k.state.directional,Ve.directionalLightShadows.value=k.state.directionalShadow,Ve.spotLights.value=k.state.spot,Ve.spotLightShadows.value=k.state.spotShadow,Ve.rectAreaLights.value=k.state.rectArea,Ve.ltc_1.value=k.state.rectAreaLTC1,Ve.ltc_2.value=k.state.rectAreaLTC2,Ve.pointLights.value=k.state.point,Ve.pointLightShadows.value=k.state.pointShadow,Ve.hemisphereLights.value=k.state.hemi,Ve.directionalShadowMap.value=k.state.directionalShadowMap,Ve.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ve.spotShadowMap.value=k.state.spotShadowMap,Ve.spotLightMatrix.value=k.state.spotLightMatrix,Ve.spotLightMap.value=k.state.spotLightMap,Ve.pointShadowMap.value=k.state.pointShadowMap,Ve.pointShadowMatrix.value=k.state.pointShadowMatrix),te.currentProgram=We,te.uniformsList=null,We}function xl(T){if(T.uniformsList===null){let W=T.currentProgram.getUniforms();T.uniformsList=Vn.seqWithValue(W.seq,T.uniforms)}return T.uniformsList}function yl(T,W){let Q=ye.get(T);Q.outputColorSpace=W.outputColorSpace,Q.batching=W.batching,Q.batchingColor=W.batchingColor,Q.instancing=W.instancing,Q.instancingColor=W.instancingColor,Q.instancingMorph=W.instancingMorph,Q.skinning=W.skinning,Q.morphTargets=W.morphTargets,Q.morphNormals=W.morphNormals,Q.morphColors=W.morphColors,Q.morphTargetsCount=W.morphTargetsCount,Q.numClippingPlanes=W.numClippingPlanes,Q.numIntersection=W.numClipIntersection,Q.vertexAlphas=W.vertexAlphas,Q.vertexTangents=W.vertexTangents,Q.toneMapping=W.toneMapping}function cu(T,W,Q,te,k){W.isScene!==!0&&(W=K),be.resetTextureUnits();let he=W.fog,we=te.isMeshStandardMaterial?W.environment:null,Le=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Vt,Ie=(te.isMeshStandardMaterial?Ye:rt).get(te.envMap||we),Ge=te.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,We=!!Q.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Ve=!!Q.morphAttributes.position,Je=!!Q.morphAttributes.normal,lt=!!Q.morphAttributes.color,ut=lr;te.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ut=y.toneMapping);let pt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ht=pt!==void 0?pt.length:0,Ne=ye.get(te),Ct=m.state.lights;if(De===!0&&(J===!0||T!==E)){let Pt=T===E&&te.id===L;se.setState(te,T,Pt)}let Pi=!1;te.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Ct.state.version||Ne.outputColorSpace!==Le||k.isBatchedMesh&&Ne.batching===!1||!k.isBatchedMesh&&Ne.batching===!0||k.isBatchedMesh&&Ne.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ne.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ne.instancing===!1||!k.isInstancedMesh&&Ne.instancing===!0||k.isSkinnedMesh&&Ne.skinning===!1||!k.isSkinnedMesh&&Ne.skinning===!0||k.isInstancedMesh&&Ne.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ne.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ne.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ne.instancingMorph===!1&&k.morphTexture!==null||Ne.envMap!==Ie||te.fog===!0&&Ne.fog!==he||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==se.numPlanes||Ne.numIntersection!==se.numIntersection)||Ne.vertexAlphas!==Ge||Ne.vertexTangents!==We||Ne.morphTargets!==Ve||Ne.morphNormals!==Je||Ne.morphColors!==lt||Ne.toneMapping!==ut||Ne.morphTargetsCount!==ht)&&(Pi=!0):(Pi=!0,Ne.__version=te.version);let ci=Ne.currentProgram;Pi===!0&&(ci=an(te,W,k));let Pr=!1,Yt=!1,ya=!1,ft=ci.getUniforms(),ei=Ne.uniforms;if(de.useProgram(ci.program)&&(Pr=!0,Yt=!0,ya=!0),te.id!==L&&(L=te.id,Yt=!0),Pr||E!==T){de.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ft.setValue(P,"projectionMatrix",T.projectionMatrix),ft.setValue(P,"viewMatrix",T.matrixWorldInverse);let Pt=ft.map.cameraPosition;Pt!==void 0&&Pt.setValue(P,ee.setFromMatrixPosition(T.matrixWorld)),Oe.logarithmicDepthBuffer&&ft.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&ft.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),E!==T&&(E=T,Yt=!0,ya=!0)}if(k.isSkinnedMesh){ft.setOptional(P,k,"bindMatrix"),ft.setOptional(P,k,"bindMatrixInverse");let Pt=k.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),ft.setValue(P,"boneTexture",Pt.boneTexture,be))}k.isBatchedMesh&&(ft.setOptional(P,k,"batchingTexture"),ft.setValue(P,"batchingTexture",k._matricesTexture,be),ft.setOptional(P,k,"batchingIdTexture"),ft.setValue(P,"batchingIdTexture",k._indirectTexture,be),ft.setOptional(P,k,"batchingColorTexture"),k._colorsTexture!==null&&ft.setValue(P,"batchingColorTexture",k._colorsTexture,be));let ti=Q.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&xe.update(k,Q,ci),(Yt||Ne.receiveShadow!==k.receiveShadow)&&(Ne.receiveShadow=k.receiveShadow,ft.setValue(P,"receiveShadow",k.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(ei.envMap.value=Ie,ei.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&W.environment!==null&&(ei.envMapIntensity.value=W.environmentIntensity),Yt&&(ft.setValue(P,"toneMappingExposure",y.toneMappingExposure),Ne.needsLights&&uu(ei,ya),he&&te.fog===!0&&j.refreshFogUniforms(ei,he),j.refreshMaterialUniforms(ei,te,Z,X,m.state.transmissionRenderTarget[T.id]),Vn.upload(P,xl(Ne),ei,be)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Vn.upload(P,xl(Ne),ei,be),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&ft.setValue(P,"center",k.center),ft.setValue(P,"modelViewMatrix",k.modelViewMatrix),ft.setValue(P,"normalMatrix",k.normalMatrix),ft.setValue(P,"modelMatrix",k.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let Pt=te.uniformsGroups;for(let ui=0,is=Pt.length;ui<is;ui++){let ur=Pt[ui];ge.update(ur,ci),ge.bind(ur,ci)}}return ci}function uu(T,W){T.ambientLightColor.needsUpdate=W,T.lightProbe.needsUpdate=W,T.directionalLights.needsUpdate=W,T.directionalLightShadows.needsUpdate=W,T.pointLights.needsUpdate=W,T.pointLightShadows.needsUpdate=W,T.spotLights.needsUpdate=W,T.spotLightShadows.needsUpdate=W,T.rectAreaLights.needsUpdate=W,T.hemisphereLights.needsUpdate=W}function du(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,W,Q){let te=ye.get(T);te.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),ye.get(T.texture).__webglTexture=W,ye.get(T.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:Q,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,W){let Q=ye.get(T);Q.__webglFramebuffer=W,Q.__useDefaultFramebuffer=W===void 0};let pu=P.createFramebuffer();this.setRenderTarget=function(T,W=0,Q=0){R=T,S=W,w=Q;let te=!0,k=null,he=!1,we=!1;if(T){let Le=ye.get(T);if(Le.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(P.FRAMEBUFFER,null),te=!1;else if(Le.__webglFramebuffer===void 0)be.setupRenderTarget(T);else if(Le.__hasExternalTextures)be.rebindTextures(T,ye.get(T.texture).__webglTexture,ye.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let We=T.depthTexture;if(Le.__boundDepthTexture!==We){if(We!==null&&ye.has(We)&&(T.width!==We.image.width||T.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(T)}}let Ie=T.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(we=!0);let Ge=ye.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ge[W])?k=Ge[W][Q]:k=Ge[W],he=!0):T.samples>0&&be.useMultisampledRTT(T)===!1?k=ye.get(T).__webglMultisampledFramebuffer:Array.isArray(Ge)?k=Ge[Q]:k=Ge,M.copy(T.viewport),A.copy(T.scissor),F=T.scissorTest}else M.copy(ae).multiplyScalar(Z).floor(),A.copy(ue).multiplyScalar(Z).floor(),F=fe;if(Q!==0&&(k=pu),de.bindFramebuffer(P.FRAMEBUFFER,k)&&te&&de.drawBuffers(T,k),de.viewport(M),de.scissor(A),de.setScissorTest(F),he){let Le=ye.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+W,Le.__webglTexture,Q)}else if(we){let Le=W;for(let Ie=0;Ie<T.textures.length;Ie++){let Ge=ye.get(T.textures[Ie]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ie,Ge.__webglTexture,Q,Le)}}else if(T!==null&&Q!==0){let Le=ye.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Le.__webglTexture,Q)}L=-1},this.readRenderTargetPixels=function(T,W,Q,te,k,he,we,Le=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=ye.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&we!==void 0&&(Ie=Ie[we]),Ie){de.bindFramebuffer(P.FRAMEBUFFER,Ie);try{let Ge=T.textures[Le],We=Ge.format,Ve=Ge.type;if(!Oe.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Oe.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=T.width-te&&Q>=0&&Q<=T.height-k&&(T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Le),P.readPixels(W,Q,te,k,Se.convert(We),Se.convert(Ve),he))}finally{let Ge=R!==null?ye.get(R).__webglFramebuffer:null;de.bindFramebuffer(P.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(T,W,Q,te,k,he,we,Le=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=ye.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&we!==void 0&&(Ie=Ie[we]),Ie)if(W>=0&&W<=T.width-te&&Q>=0&&Q<=T.height-k){de.bindFramebuffer(P.FRAMEBUFFER,Ie);let Ge=T.textures[Le],We=Ge.format,Ve=Ge.type;if(!Oe.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Oe.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Je),P.bufferData(P.PIXEL_PACK_BUFFER,he.byteLength,P.STREAM_READ),T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Le),P.readPixels(W,Q,te,k,Se.convert(We),Se.convert(Ve),0);let lt=R!==null?ye.get(R).__webglFramebuffer:null;de.bindFramebuffer(P.FRAMEBUFFER,lt);let ut=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Md(P,ut,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Je),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,he),P.deleteBuffer(Je),P.deleteSync(ut),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,W=null,Q=0){let te=Math.pow(2,-Q),k=Math.floor(T.image.width*te),he=Math.floor(T.image.height*te),we=W!==null?W.x:0,Le=W!==null?W.y:0;be.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,Q,0,0,we,Le,k,he),de.unbindTexture()};let fu=P.createFramebuffer(),mu=P.createFramebuffer();this.copyTextureToTexture=function(T,W,Q=null,te=null,k=0,he=null){he===null&&(k!==0?(Za("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=k,k=0):he=0);let we,Le,Ie,Ge,We,Ve,Je,lt,ut,pt=T.isCompressedTexture?T.mipmaps[he]:T.image;if(Q!==null)we=Q.max.x-Q.min.x,Le=Q.max.y-Q.min.y,Ie=Q.isBox3?Q.max.z-Q.min.z:1,Ge=Q.min.x,We=Q.min.y,Ve=Q.isBox3?Q.min.z:0;else{let ti=Math.pow(2,-k);we=Math.floor(pt.width*ti),Le=Math.floor(pt.height*ti),T.isDataArrayTexture?Ie=pt.depth:T.isData3DTexture?Ie=Math.floor(pt.depth*ti):Ie=1,Ge=0,We=0,Ve=0}te!==null?(Je=te.x,lt=te.y,ut=te.z):(Je=0,lt=0,ut=0);let ht=Se.convert(W.format),Ne=Se.convert(W.type),Ct;W.isData3DTexture?(be.setTexture3D(W,0),Ct=P.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(be.setTexture2DArray(W,0),Ct=P.TEXTURE_2D_ARRAY):(be.setTexture2D(W,0),Ct=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,W.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,W.unpackAlignment);let Pi=P.getParameter(P.UNPACK_ROW_LENGTH),ci=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Pr=P.getParameter(P.UNPACK_SKIP_PIXELS),Yt=P.getParameter(P.UNPACK_SKIP_ROWS),ya=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,pt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,pt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ge),P.pixelStorei(P.UNPACK_SKIP_ROWS,We),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ve);let ft=T.isDataArrayTexture||T.isData3DTexture,ei=W.isDataArrayTexture||W.isData3DTexture;if(T.isDepthTexture){let ti=ye.get(T),Pt=ye.get(W),ui=ye.get(ti.__renderTarget),is=ye.get(Pt.__renderTarget);de.bindFramebuffer(P.READ_FRAMEBUFFER,ui.__webglFramebuffer),de.bindFramebuffer(P.DRAW_FRAMEBUFFER,is.__webglFramebuffer);for(let ur=0;ur<Ie;ur++)ft&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ye.get(T).__webglTexture,k,Ve+ur),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ye.get(W).__webglTexture,he,ut+ur)),P.blitFramebuffer(Ge,We,we,Le,Je,lt,we,Le,P.DEPTH_BUFFER_BIT,P.NEAREST);de.bindFramebuffer(P.READ_FRAMEBUFFER,null),de.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(k!==0||T.isRenderTargetTexture||ye.has(T)){let ti=ye.get(T),Pt=ye.get(W);de.bindFramebuffer(P.READ_FRAMEBUFFER,fu),de.bindFramebuffer(P.DRAW_FRAMEBUFFER,mu);for(let ui=0;ui<Ie;ui++)ft?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ti.__webglTexture,k,Ve+ui):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ti.__webglTexture,k),ei?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Pt.__webglTexture,he,ut+ui):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Pt.__webglTexture,he),k!==0?P.blitFramebuffer(Ge,We,we,Le,Je,lt,we,Le,P.COLOR_BUFFER_BIT,P.NEAREST):ei?P.copyTexSubImage3D(Ct,he,Je,lt,ut+ui,Ge,We,we,Le):P.copyTexSubImage2D(Ct,he,Je,lt,Ge,We,we,Le);de.bindFramebuffer(P.READ_FRAMEBUFFER,null),de.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ei?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Ct,he,Je,lt,ut,we,Le,Ie,ht,Ne,pt.data):W.isCompressedArrayTexture?P.compressedTexSubImage3D(Ct,he,Je,lt,ut,we,Le,Ie,ht,pt.data):P.texSubImage3D(Ct,he,Je,lt,ut,we,Le,Ie,ht,Ne,pt):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,he,Je,lt,we,Le,ht,Ne,pt.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,he,Je,lt,pt.width,pt.height,ht,pt.data):P.texSubImage2D(P.TEXTURE_2D,he,Je,lt,we,Le,ht,Ne,pt);P.pixelStorei(P.UNPACK_ROW_LENGTH,Pi),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ci),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Pr),P.pixelStorei(P.UNPACK_SKIP_ROWS,Yt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ya),he===0&&W.generateMipmaps&&P.generateMipmap(Ct),de.unbindTexture()},this.initRenderTarget=function(T){ye.get(T).__webglFramebuffer===void 0&&be.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?be.setTextureCube(T,0):T.isData3DTexture?be.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?be.setTexture2DArray(T,0):be.setTexture2D(T,0),de.unbindTexture()},this.resetState=function(){S=0,w=0,R=null,de.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}},Pa=new U;function ri(e,t,i,r,a,n){let s=2*Math.PI*a/4,o=Math.max(n-2*a,0),l=Math.PI/4;Pa.copy(t),Pa[r]=0,Pa.normalize();let h=.5*s/(s+o),c=1-Pa.angleTo(e)/l;return Math.sign(Pa[i])===1?c*h:o/(s+o)+h+h*(1-c)}var Mv=class Jc extends Qa{constructor(t=1,i=1,r=1,a=2,n=.1){let s=a*2+1;if(n=Math.min(t/2,i/2,r/2,n),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:t,height:i,depth:r,segments:a,radius:n},s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new U,h=new U,c=new U(t,i,r).divideScalar(2).subScalar(n),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,_=u.length/6,g=new U,m=.5/s;for(let p=0,x=0;p<u.length;p+=3,x+=2)switch(l.fromArray(u,p),h.copy(l),h.x-=Math.sign(h.x)*m,h.y-=Math.sign(h.y)*m,h.z-=Math.sign(h.z)*m,h.normalize(),u[p+0]=c.x*Math.sign(l.x)+h.x*n,u[p+1]=c.y*Math.sign(l.y)+h.y*n,u[p+2]=c.z*Math.sign(l.z)+h.z*n,d[p+0]=h.x,d[p+1]=h.y,d[p+2]=h.z,Math.floor(p/_)){case 0:g.set(1,0,0),f[x+0]=ri(g,h,"z","y",n,r),f[x+1]=1-ri(g,h,"y","z",n,i);break;case 1:g.set(-1,0,0),f[x+0]=1-ri(g,h,"z","y",n,r),f[x+1]=1-ri(g,h,"y","z",n,i);break;case 2:g.set(0,1,0),f[x+0]=1-ri(g,h,"x","z",n,t),f[x+1]=ri(g,h,"z","x",n,r);break;case 3:g.set(0,-1,0),f[x+0]=1-ri(g,h,"x","z",n,t),f[x+1]=1-ri(g,h,"z","x",n,r);break;case 4:g.set(0,0,1),f[x+0]=1-ri(g,h,"x","y",n,t),f[x+1]=1-ri(g,h,"y","x",n,i);break;case 5:g.set(0,0,-1),f[x+0]=ri(g,h,"x","y",n,t),f[x+1]=1-ri(g,h,"y","x",n,i);break}}static fromJSON(t){return new Jc(t.width,t.height,t.depth,t.segments,t.radius)}},pa=.44;function yt(e,t,i){return[Math.sin(e)*t,i,2+Math.cos(e)*t*1.14]}function $a(e){return 40.9+.69*e}var ir=e=>4.42-1.48+.426*e;function Ev(){let e=Math.floor(4.02*$a(2)/.55),t=(Math.ceil((pa+.041+2.01)*e/4.02-.5)+.5)*4.02/e-2.01;return yt(t,$a(2)+.33,ir(2)+1.225)}function Tv(e){let t=e.getObjectByName("S07_Seat");if(t!=null&&t.geometry.index){let{index:r,attributes:{position:a}}=t.geometry,n=new U,s=new U,o=[];t.updateWorldMatrix(!0,!1);for(let l=0;l<r.count;l+=3){n.set(0,0,0);for(let u=0;u<3;u++)n.add(s.fromBufferAttribute(a,r.getX(l+u)));n.multiplyScalar(1/3).applyMatrix4(t.matrixWorld);let h=Math.atan2(n.x,(n.z-2)/1.14),c=Math.hypot(n.x,(n.z-2)/1.14);c>40.9&&c<46.42&&Math.abs(h-pa)<.146||o.push(r.getX(l),r.getX(l+1),r.getX(l+2))}t.geometry.setIndex(o)}let i=e.getObjectByName("S07_Balcony");i&&(i.material.fragmentShader=`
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
      }`,i.material.needsUpdate=!0)}function bv(e,t){let i=[],r=[],a=[],n=new U(0,1,0),s=new U,o=new U,l=new Be,h=new Be;function c(u,d,f,_,g,m){let p=h.makeRotationX(g).setPosition(d,f,_);u.push([l.clone().multiply(p),new Fe(m)])}for(let u=0;u<8;u++){let d=$a(u),f=ir(u),_=Math.floor(4.02*d/.55);for(let g=0;g<_;g++){let m=(g+.5)*4.02/_-2.01;if(!(Math.abs(m-pa)>.146||Math.abs(m-pa)<(u<4?.041:.016))){s.set(Math.cos(m),0,-Math.sin(m)*1.14).normalize(),o.crossVectors(s,n),l.makeBasis(s,n,o).setPosition(...yt(m,d+.33,f)),c(i,0,.636,.178,.131,4595762),c(r,0,.41,-.044,-.074,4461863);for(let p of[-1,1]){c(a,p*.218,.57,-.03,.028,4400693);let x=yt(m+p*.0044,d+.4,f),y=yt(m+p*.0044,d+.475,f+.633);t(...x,...y,.024,3682105,!1,!0)}}}}for(let[u,d,f,_,g]of[[i,.441,.476,.088,.041],[r,.411,.091,.373,.038],[a,.038,.041,.315,.016]]){let m=new sl(new Mv(d,f,_,1,g),new ma({roughness:.63,metalness:.062}),u.length);u.forEach(([p,x],y)=>{m.setMatrixAt(y,p),m.setColorAt(y,x)}),e.add(m)}}function Sv(e){Tv(e);let t=[],i=[],r=[];function a(n,s,o,l,h,c,u,d,f=!1,_=!1){let g=new U(n,s,o),m=new U(l,h,c),p=m.clone().sub(g),x=new Be().compose(g.lerp(m,.5),new Lt().setFromUnitVectors(new U(0,1,0),p.clone().normalize()),new U(u,p.length(),u));(_?r:f?i:t).push([x,new Fe(d)])}bv(e,a);for(let n=-8;n<=7;n++){let s=pa+n*.026,o=s+.026,l=ir(0)+1.236,h=40.28;a(...yt(s,h,l),...yt(o,h,l),.047,8611188,!1,!0),a(...yt(s,h,l+.017),...yt(o,h,l+.017),.009,11302014,!1,!0),a(...yt(s,h,l-.37),...yt(o,h,l-.37),.024,3681081,!1,!0),a(...yt(s,h,l),...yt(s,h,ir(0)-.2),.031,3942969,!1,!0),a(...yt(s,h,ir(0)-.15),...yt(o,h,ir(0)-.15),.13,2627875)}for(let n of[-1,1]){let s=pa+n*.023;for(let o=0;o<7;o++){let l=$a(o),h=$a(o+1),c=ir(o);a(...yt(s,l,c),...yt(s,l,c+.91),.04,4206659,!1,!0),a(...yt(s,l,c+.91),...yt(s,h,ir(o+1)+.91),.041,5981774,!1,!0),a(...yt(s,l,c+.124),...yt(s,l,c+.187),.046,7951445,!0)}}for(let n=-5;n<=5;n++){let s=n*3.8,o=Math.abs(n)<1?15:Math.abs(n)<3?12:10;if(a(s,-2.1,-14.65,s,o,-14.65,.19,3354686),n<5)for(let l=-2;l<o-2.8;l+=3)a(s,l,-14.62,s+3.8,l,-14.62,.11,4341834),a(s,l,-14.65,s+3.8,l+3,-14.65,.09,2565169),a(s,l+3,-14.65,s+3.8,l,-14.65,.09,2565169);a(s,-1.52,-14.88,s+.34,-1.52,-14.88,.045,9601677,!0)}for(let n=0;n<120;n++){let s=n*Math.PI/60,o=(n+1)*Math.PI/60,l=(h,c)=>[54*Math.sin(h),c,2+61*Math.cos(h)];a(...l(s,-4),...l(s,14),.26,1447458);for(let h of[2.4,10.9,14.7])a(...l(s,h),...l(o,h),.23,2170410);n%3===1&&a(...l(s,10.74),...l(s+.009,10.74),.063,5853284,!0)}for(let n of[t,i,r]){let s=new sl(n===r?new rp(.5,.5,1,12):new Qa,n===r?new ma({roughness:.39,metalness:.34}):new li,n.length);n.forEach(([o,l],h)=>{s.setMatrixAt(h,o),s.setColorAt(h,l)}),e.add(s)}}var{atan2:Wn,sin:Ha,cos:nr,hypot:kh,log:wv,exp:Av,PI:Rv}=Math,{lerp:ml,smoothstep:Cv,degToRad:Pv,radToDeg:Lv}=tt,Go=e=>new U(...e),$t=(e,t,i,r)=>({eye:e,look:t,wide:i,tall:r}),Xi={audience:$t([0,1.53,21.25],[0,2.69,0],39.75,49.8),rest:$t([-3.24,1.74,1.61],[-.24,1.03,.095],42.5,66.5),back:$t([-1.86,1.63,-.92],[.43,1.42,4.44],50,73),stand:$t(Ev(),[.12,1.6,-4.46],34.5,56.4),front:$t([0,2.05,30.9],[0,3.12,-.47],40.5,78),keys:$t([-2.22,1.59,.44],[-.72,.89,.21],33,56),garden:$t([2.38,1.37,2.18],[.65,.78,.66],38,59),rose:$t([1.26,6.5,-1.11],[5.98,7.67,-11.21],32.3,57.8)};function Ga(e,t=1.65){let i=[-5.42,1.49,10.15],r=Wn(5.98-i[0],i[2]+11.21),a=Pv(ml(3.82,12.93,.5-.5*nr(Rv*e))),n=[Ha(r)*nr(a),Ha(a),-nr(r)*nr(a)],s=i.map((o,l)=>o+11.46*n[l]);return $t(i,s,30.5,42.8)}Xi.piano=Ga(0);Xi.roses=Ga(1);var Qr=[-.2,0,.12];function qr(e,t){let[i,r,a]=t.eye,n=Go(t.look).sub(Go(t.eye));return[e,wv(kh(i-Qr[0],a-Qr[2])),Wn(i-Qr[0],a-Qr[2]),r,Wn(n.x,-n.z),Wn(n.y,kh(n.x,n.z)),n.length(),t.wide,t.tall]}var Sr=[qr(0,Xi.audience),qr(2.25,$t([-3.36,1.91,9.56],[-.15,1.31,.05],40,55)),qr(4.78,Xi.rest),qr(6.27,$t([-2.79,1.73,.71],[-.31,1.02,.27],44.4,68.2)),qr(7.63,$t([-2.41,1.68,-.24],[-.28,1.14,1.46],47.4,71)),qr(9.65,Xi.back)];function Hh(e,t){if(e===0||e===Sr.length-1)return 0;let[i,r,a]=Sr.slice(e-1,e+2),n=(r[t]-i[t])/(r[0]-i[0]),s=(a[t]-r[t])/(a[0]-r[0]);return n*s<=0?0:2*n*s/(n+s)}var eu=Sr.at(-1)[0];function Iv(e){let t=tt.clamp(e,0,1)*eu,i=0;for(;i<Sr.length-2&&Sr[i+1][0]<t;)i++;let r=Sr[i],a=Sr[i+1],n=a[0]-r[0],s=(t-r[0])/n,[,o,l,h,c,u,d,f,_]=r.map((x,y)=>ml(x,a[y],s*s*(3-2*s))+n*s*(1-s)*((1-s)*Hh(i,y)-s*Hh(i+1,y))),g=Av(o),m=[Qr[0]+g*Ha(l),h,Qr[2]+g*nr(l)],p=Go(m).addScaledVector(new U(Ha(c)*nr(u),Ha(u),-nr(c)*nr(u)),d);return $t(m,p.toArray(),f,_)}function Dv(e,t){let i=1-Cv(t,.48,1.62),r=ml(e.wide,e.tall,i);return e===Xi.rose&&(r=Math.max(r,2*Lv(Math.atan(.24/t)))),Math.min(91,r)}function Uv(){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");return t.scale(2.56,2.56),t.lineCap=t.lineJoin="round",t.strokeStyle="#fff",t.lineWidth=7.4,t.stroke(new Path2D("M8 21 Q53 19 92 17 M31 8 L34 31 M70 6 L66 30 M18 47 Q46 44 73 43 Q72 76 66 87 Q64 94 51 86 M47 33 Q45 75 15 91 M20 59 Q18 67 10 72 M82 55 Q88 61 93 71")),new ip(e)}function Nv(e,t,i,r){let a=e.getObjectByName("AudienceLights"),{centre:n,lamp:s}=a.geometry.attributes,o=a.material.uniforms.time,l=new Ft(2,2),h=Uv(),c=new U,u=new U,d=new Be,f=[],_=[];for(let y=0;y<n.count;y++)s.getY(y)>.102&&f.push(y);function g(y,b){let S=s.getX(y)+o.value*(.72+s.getZ(y)*.62);return b.set(n.getX(y)+.046*Math.sin(S),n.getY(y)+.052*Math.sin(S*1.31),n.getZ(y)+.012*Math.cos(S)).applyMatrix4(a.matrixWorld)}function m(y,b,S=!1){t.updateMatrixWorld(),d.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let w=null,R=S?1/0:Math.max(14,Math.min(23,innerHeight*.032))**2;for(let L of f){g(L,c);let E=u.copy(c).applyMatrix4(d);if(Math.abs(E.z)>1||Math.abs(E.x)>1||Math.abs(E.y)>1)continue;let M=(1+E.x)*innerWidth/2,A=(1-E.y)*innerHeight/2,F=(M-y)**2+(A-b)**2;F>=R||S&&(s.getW(L)<.62||M<38||A<70||A>innerHeight-70)||c.distanceToSquared(t.position)<12||(R=F,w={type:"light",i:L,x:M,y:A})}return w}function p(){let y=new dt({uniforms:{glyph:{value:h},age:{value:0},quiet:{value:i}},transparent:!0,depthWrite:!1,vertexShader:`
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
          vec2 b=abs(p)-vec2(.86,.48);
          float d=length(max(b,vec2(0.)))+min(max(b.x,b.y),0.)-.10;
          float aa=max(fwidth(d),.002);
          float face=1.-smoothstep(-aa,aa,d);
          float rim=bell((d+.044)/max(.019,aa));
          vec2 grid=fract(p*14.+.5)-.5;
          float led=1.-smoothstep(.18,.52,length(grid));
          float dotting=mix(.47+.53*led,.83,smoothstep(.033,.061,aa));
          float x=p.x+.36*p.y;
          float sweep=-1.58+3.16*smoothstep(.065,.475,age);
          float show=(quiet?1.:smoothstep(-.15,.12,sweep-x))*(1.-smoothstep(.76,.94,age));
          float shine=quiet?0.:bell((x-sweep)*7.6);
          float su=texture2D(glyph,clamp(p/.99+.5,0.,1.)).a;
          vec2 star=abs(p-vec2(.689,.125)*sign(p.x));
          float spark=bell((sqrt(star.x)+sqrt(star.y))*2.7);
          vec3 red=vec3(.266,.0004,.006)*(.31+.23*p.y+.78*dotting);
          vec3 col=red+vec3(1.76,.039,.044)*rim*dotting*dotting;
          col+=vec3(2.7,1.03,.63)*show*(su*dotting+2.7*spark);
          col+=vec3(1.36,.52,.35)*(shine*.54+(quiet?0.:.19)*bell((x-sweep-.19)*16.));
          float fog=.51*exp(-max(d,0.)*5.4)*(1.-smoothstep(.28,.49,d));
          float alpha=mix(fog,1.,face)*smoothstep(0.,.06,age)*(1.-smoothstep(.84,1.,age));
          gl_FragColor=vec4(mix(vec3(.72,.001,.004),col,face),alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),b=new ot(l,y);return b.name="LitAudienceCard",b.renderOrder=4,e.add(b),_.push(b),b}function x(y,b){let{i:S,x:w}=y,R=[67,69,71,74,76][Math.min(4,Math.floor(w/innerWidth*5))];r(R);let L=_.find(A=>A.visible&&A.userData.card===S)||_.find(A=>!A.visible);L||(L=_.length<4?p():_[0]);let E=b.findIndex(A=>A.mesh===L);E>=0&&b.splice(E,1),L.userData.card=S,_.push(_.splice(_.indexOf(L),1)[0]);let M=S%2?1:-1;b.push({tag:"light",mesh:L,len:i?6.6:2.96,run(A){if(L.visible=A<1,!L.visible)return;L.material.uniforms.age.value=A;let F=tt.smoothstep,H=i?1:F(A,0,.18)*(1-F(A,.72,1)),G=i?0:M*Math.sin(15.1*A)*Math.exp(-2.19*A),O=g(S,L.position),X=-u.copy(O).applyMatrix4(t.matrixWorldInverse).z;if(X<=0){L.scale.setScalar(0);return}let Z=2*X/(t.projectionMatrix.elements[5]*innerHeight),V=tt.clamp(Math.min(innerHeight*.151,innerWidth*.249),76,158),$=tt.lerp(.115,V*Z*.5,H);L.quaternion.copy(t.quaternion);let ae=u.copy(O).project(t),ue=Math.min(.8,1.14*V/innerWidth),fe=tt.clamp(ae.x,-1+ue,1-ue)-ae.x;L.translateX(fe*innerWidth*.5*Z*H-G*$*.44),L.translateY(Math.min(V*.32,(1-ae.y)*innerHeight*.5-V*.39)*Z*H),L.rotateZ(.367*G+M*.073*H),L.rotateY(-.31*G),L.scale.set(1.47*$,1.76*$,1)}})}return{pick:m,press:x}}var{sin:ai,cos:_r,exp:xr,min:La,max:Hs,PI:Ia}=Math,{lerp:Dn,clamp:Fi,smoothstep:mi}=tt,Nt=30,Un=(e,t,i)=>new U(e,t,i);function Ov(e,t,i,r,a,n){let{scene:s,r:o,camera:l}=e,h=o.domElement,c=new xi;c.name="Silk",c.visible=!1,c.renderOrder=15,s.add(c),l.layers.enable(2);let u=4607,d=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,f=Un(),_=Un(),g=Un(),m=new Be,p=new Be,x=null,y=null,b="",S=0,w=0,R=null;function L(I){let K=new Ft(1,1,Nt,2);K.attributes.position.setUsage(rd);let ie=new dt({transparent:!0,depthWrite:!1,depthTest:!1,side:gt,forceSinglePass:!0,uniforms:{fade:{value:0},grip:{value:0},phase:{value:I}},vertexShader:`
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
        }`}),me=new ot(K,ie);return me.name="Silk"+I,me.frustumCulled=!1,me.layers.set(2),me.renderOrder=15+I,c.add(me),{mesh:me,i:I,spine:Array.from({length:Nt+1},()=>Un()),samples:Array.from({length:Nt+1},()=>new ze)}}let E=[L(0),L(1),L(2)],M=t.children.find(I=>{var K,ie;return((K=I.geometry)==null?void 0:K.attributes.motion)&&((ie=I.material.uniforms)==null?void 0:ie.time)}),A=M==null?void 0:M.geometry.attributes.start,F=M==null?void 0:M.geometry.attributes.motion,H=A==null?void 0:A.array.slice(),G=[L(3),L(4)],O=E.concat(G),X=()=>M.material.uniforms.time.value;function Z(I){if(!M||!M.visible||!M.layers.test(l.layers)||l.position.length()>14||b==="keys"||b==="garden"||b==="rose"&&Math.abs(I.clientX/innerWidth-.5)<.33&&I.clientY<innerHeight*.69)return null;let K=X(),ie=innerHeight/(2*Math.tan(l.fov*Ia/360)),me=new Be().multiplyMatrices(l.matrixWorldInverse,M.matrixWorld),P=1/0,oe=-1,Re;for(let de=0;de<A.count;de++){let ke=A.getY(de)-K*F.getX(de)/8.4,ye=8.4*(ke-Math.floor(ke));if(ye<.16||ye>8.15)continue;let be=F.getY(de)+K*(1.45+A.getW(de)*1.54),rt=A.getZ(de),Ye=ai(.66*K+.42*ye+.52*rt),Xe=A.getX(de)+.39*Ye+.22*ai(be),C=ye+.12*_r(be*1.34),v=(1-mi(ye,2.1,3.8))*(1-mi(Math.abs(Xe),1.79,2.52)),D=Math.sign(rt),j=rt+.28*ai(.6*be)+.17*Ye;j+=D*v*Hs(0,1.48+.12*ai(be)-D*j),f.set(Xe,C,j).applyMatrix4(me);let q=-f.z;if(q<.56||q>7.8)continue;let Y=innerWidth/2+f.x*ie/q-I.clientX,se=innerHeight/2-f.y*ie/q-I.clientY;if(Math.abs(Y)>50||Math.abs(se)>50)continue;let re=.075-.185*mi(Hs(Math.abs(Xe)-5,Math.abs(j)-3),0,.26)+.75*(1-mi(Math.hypot((Xe-.25)*.74,j),1.64,2.33)),ve=mi(ye,0,.32)*mi(C,re,re+.37)*(1-mi(ye,7.3,8.4)),xe=F.getZ(de)*ve*mi(q,.46,1.8)*ie/q;if(xe<La(8,innerHeight*.011))continue;let le=Math.hypot(Y,se);le>xe*.39+(I.pointerType==="mouse"?5:11)||le>=P||(P=le,oe=de,Re=xe)}if(oe<0)return null;let Oe=G.find(de=>!de.live)||G.reduce((de,ke)=>de.glide>ke.glide?de:ke);return V(Oe,!0),Oe.live=Oe.mesh.visible=!0,Oe.size=Fi(Re/Fi(La(innerWidth,innerHeight)*.101,38,90),.38,1.22),A.setY(oe,K*F.getX(oe)/8.4%1),A.needsUpdate=!0,{s:Oe,j:Nt/2}}function V(I,K=!1){let ie=I.i,me=ie===1?-1:1;I.x=innerWidth*(.5+me*(.19+d()*.19)),I.y=innerHeight*(K?[.265,.493,.039,.32,.32][ie]:-.075),I.size=[1,.79,.66,.6,.6][ie]*(.91+.18*d()),I.speed=.056+d()*.032,I.bias=me*(.22+d()*.38),I.phase=d()*2*Ia,I.vx=I.vy=I.tugX=I.tugY=I.pull=0,I.depth=.65+.48*d(),I.pin=.5,I.age=0,I.glide=-1,I.alpha=0,I.live=ie<3,I.mesh.visible=I.live}let $=()=>b!=="stand"&&b!=="front";function ae(I){B(),R=x=null,h.removeAttribute("data-silk"),S=w=0,b=I;for(let K of G)K.mesh.visible=!1,K.live=!1;if(!I&&H&&(A.array.set(H),A.needsUpdate=!0),c.visible=i()&&$(),c.visible)for(let K of E)V(K,!0)}function ue(I,K,ie){let me=innerWidth,P=innerHeight,oe=(y==null?void 0:y.s)===I,Re=I.pull,Oe=oe?1:R===I?.28:0,de=ie?1-xr(-K*(oe?8:3.6)):1;I.pull=Dn(Re,Oe,de);let ke=I.phase,ye=I.pull,be=Fi(La(me,P)*.101,38,90),rt=be*(I.size+ye*1.43),Ye=be*(.139*I.size+ye*.12),Xe=Fi(.72*ai(ke*.58)+I.bias,-1,1)*(1-.66*ye),C=I.depth*(1-.24*ye),v=2*C*Math.tan(l.fov*Ia/360)/P,D=Math.round(I.pin*Nt),j=I.mesh.geometry.attributes.position,{spine:q}=I;q[0].set(0,0,0);for(let re=1;re<=Nt;re++){let ve=(re-.5)/Nt,xe=ve-I.pin,le=ye*Math.atan(7*xe)*.89,pe=Xe+.56*ai(5.54*ve+ke)+.32*_r(7.3*ve-ke*.67)+le,Se=.39*_r(5*ve+ke*.87);_.set(_r(pe)*_r(Se),ai(pe)*_r(Se),ai(Se)),_.x-=I.tugX*xe*2.1,_.y-=I.tugY*xe*2.1,q[re].copy(q[re-1]).addScaledVector(_.normalize(),rt/Nt)}let Y=q[D];for(let re=0;re<=Nt;re++){let ve=re/Nt;_.subVectors(q[La(Nt,re+1)],q[Hs(0,re-1)]).normalize();let xe=1.16*ai(ve*4.46-ke*.78)+.58*_r(ke*1.31+.72*ve);g.set(-_.y,_.x,0).normalize().applyAxisAngle(_,xe);let le=Ye*(.52+.046*ai(ke+6*ve)-.076*(2*ve-1)**4);for(let pe=-1;pe<=1;pe++){f.subVectors(q[re],Y).addScaledVector(g,pe*le),f.z-=pe*pe*le*.11;let Se=(I.x-me/2+f.x)*v,Pe=(P/2-I.y-f.y)*v,ge=f.z*v-C;j.setXYZ((pe+1)*(Nt+1)+re,Se,Pe,ge),pe===0&&I.samples[re].set(me/2-Se*C/ge/v,P/2+Pe*C/ge/v)}}j.needsUpdate=!0,I.mesh.geometry.computeVertexNormals();let se=I.mesh.material.uniforms;se.fade.value=I.alpha,se.grip.value=ye,se.phase.value=ke}function fe(I,K,ie,me){let P=innerHeight,oe=innerWidth,Re=(y==null?void 0:y.s)===I;if(ie&&(I.age+=K,I.phase+=K*(Re?1.04:1.69+I.speed*5)),Re)I.x=y.x,I.y=y.y,I.vx=y.vx,I.vy=y.vy,performance.now()-y.time>65&&(y.vx*=xr(-K*16),y.vy*=xr(-K*16));else{if(me){let ye=2*Math.tan(w*Ia/360)/P;f.set((I.x-oe/2)*ye,(P/2-I.y)*ye,-1).transformDirection(p);let be=P/(-2*f.z*Math.tan(l.fov*Ia/360));I.x=oe/2+f.x*be,I.y=P/2-f.y*be,(f.z>=0||I.x<-.13*oe||I.x>1.13*oe||I.y<-.18*P||I.y>P)&&V(I,!0)}if(ie){let ye=La(P,oe*1.25)*(.059*ai(I.phase*.63)-.011);I.x+=K*(I.vx+ye),I.y+=K*(I.vy+P*(I.speed+.037*ai(I.phase*1.12))),I.vx*=xr(-K*3.05),I.vy*=xr(-K*3.62),I.glide>=0&&(I.glide+=K),(I.glide>2.68||I.y>1.02*P||I.x<-.14*oe||I.x>oe*1.14)&&V(I)}}let Oe=ie?1-xr(-K*7.6):1;I.tugX=Dn(I.tugX,Fi(I.vx/P,-1,1),Oe),I.tugY=Dn(I.tugY,Fi(I.vy/P,-1,1),Oe);let de=1-mi(I.y/P,.72,.932),ke=I.glide<0?1:1-mi(I.glide,.96,2.62);I.alpha=Re?1:(ie?mi(I.age,0,.82):1)*de*ke,ue(I,K,ie)}function He(I,K){if(!i()||!$())return c.visible=!1,!1;c.visible||ae(b);let ie=S?Fi((I-S)*.001,0,.12):0;S=I,l.updateMatrixWorld(),c.position.copy(l.position),c.quaternion.copy(l.quaternion);let me=w&&(!m.equals(l.matrixWorld)||w!==l.fov);me&&p.multiplyMatrices(l.matrixWorldInverse,m);for(let P of O)P.live&&fe(P,ie,K,me);return m.copy(l.matrixWorld),w=l.fov,!!y&&K}function De(I=!0){if(!c.visible||y)return null;let K=ie=>ie&&ie.alpha>.45&&ie.glide<0&&ie.x>44&&ie.x<innerWidth-44&&ie.y>64&&ie.y<Math.min(innerHeight*.66,innerHeight-(innerHeight<=560?105:155));return K(x)||(x=I?E.find(K):null),(x==null?void 0:x.samples[Nt/2])||null}function J(I){let K=I.pointerType==="mouse"?12:21,ie=b==="back"&&De(!1);if(ie&&Math.hypot(I.clientX-ie.x,I.clientY-ie.y)<30)return{s:x,j:Nt/2};let me=K*K,P=null;for(let oe of O)if(!(!oe.live||oe.alpha<.41))for(let Re=0;Re<=Nt;Re++){let Oe=oe.samples[Re],de=(Oe.x-I.clientX)**2+(Oe.y-I.clientY)**2;de<me&&(me=de,P={s:oe,j:Re})}return P}function B(){if(y){let{id:I,s:K,vx:ie,vy:me}=y;clearTimeout(y.ring),y=null,K.glide=0,K.vx=ie*.67,K.vy=me*.67,h.hasPointerCapture(I)&&h.releasePointerCapture(I),h.removeAttribute("data-held"),r()}}function ee(I){I.stopImmediatePropagation(),I.cancelable&&I.preventDefault()}h.addEventListener("pointerdown",I=>{if(!i()||!$()||I.button!==0)return;if(y){ee(I);return}if(!I.isPrimary)return;let K=J(I)||Z(I);if(!K)return;ee(I),h.setPointerCapture(I.pointerId);let{s:ie,j:me}=K;ie.pin=me/Nt,ie.glide=-1,ie.age=1,y={s:ie,id:I.pointerId,x:I.clientX,y:I.clientY,time:I.timeStamp,vx:0,vy:0,start:I.timeStamp,fromX:I.clientX,fromY:I.clientY,moved:!1},h.setAttribute("data-held",""),h.removeAttribute("data-hit"),R=null,y.ring=setTimeout(()=>{y&&a()},145),r()},!0),h.addEventListener("pointermove",I=>{var me;if(!i()||!$())return;if(!y){if(I.pointerType==="mouse"&&!I.buttons){let P=((me=J(I))==null?void 0:me.s)||null;R!==P&&(R=P,h.toggleAttribute("data-silk",!!R),r())}return}if(ee(I),y.id!==I.pointerId)return;let K=Fi((I.timeStamp-y.time)*.001,.008,.15),ie=innerHeight*1.72;for(let[P,oe]of[["x",I.clientX],["y",I.clientY]]){let Re=Fi((oe-y[P])/K,-ie,ie);y["v"+P]=Dn(y["v"+P],Re,1-xr(-K*28)),y[P]=oe}Math.hypot(y.fromX-y.x,y.fromY-y.y)>7&&(y.moved=!0),y.time=I.timeStamp,r()},!0);for(let I of["pointerup","pointercancel","lostpointercapture"])h.addEventListener(I,K=>{K.pointerId===(y==null?void 0:y.id)&&(ee(K),K.timeStamp-y.time>120&&(y.vx=y.vy=0),y.s.x=y.x,y.s.y=y.y,I==="pointerup"&&K.timeStamp-y.start<145&&(y.moved||!n(K.clientX,K.clientY))&&a(),B())},!0);return h.addEventListener("wheel",I=>{y&&ee(I)},{passive:!1,capture:!0}),h.addEventListener("pointerleave",()=>{R=null,h.removeAttribute("data-silk")}),window.addEventListener("blur",B),document.addEventListener("visibilitychange",()=>{document.hidden&&B()}),{reset:ae,tick:He,cancel:B,guide:De}}var br=tt.clamp,gi=(...e)=>new U(...e);function Fv(e){let t=[],i=new Ft(1,1,24,22),r=i.attributes.position;for(let n=0;n<r.count;n++){let s=r.getX(n)*2,o=r.getY(n)+.5,l=.51*Math.pow(Math.sin(o*Math.PI),.44)*(.73+.47*o);r.setXYZ(n,s*l,o-.44+.1*s*s*o-.046*Math.cos(s*6)*o*o,-.21*(1-s*s)*Math.sin(o*Math.PI)+.13*o*o*s+.046*Math.sin(o*5+s))}r.needsUpdate=!0,i.computeVertexNormals(),i.computeBoundingSphere();let a=new dt({side:gt,vertexShader:`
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
     }`});for(let n=0;n<4;n++){let s=new ot(i,a);s.visible=!1,e.add(s),t.push(s)}return(n,s,o)=>{let l=n.point.clone(),h=s.position.clone().sub(l).normalize(),c=gi(1,0,0).applyQuaternion(s.quaternion),u=n.face.normal.clone().transformDirection(n.object.matrixWorld),d=n.object.userData.screen.n===2&&n.uv.y>.548,f=br(n.distance/12,.78,1.62)*(d?.42:1);for(let[_,g]of t.entries()){let m=[-1,1,1,-1][_],p=_*1.82,x=[.05,.16,.27,.34][_];o.push({tag:"bloom",len:3.62,run(y){let b=br((y-x)/(.87-x*.56),0,1);if(g.visible=b>0&&b<1,!g.visible)return;let S=Math.sin(Math.PI*b),w=(.74+.31*_)*S-2.91*b*b-.57*b,R=m*((.92+.365*_)*(1-Math.exp(-5*b))+.55*b)+.31*S*Math.sin(b*7+p),L=(.74+.11*_)*b*b+.18*b;g.position.copy(l).addScaledVector(u,.05+.38*S),g.position.addScaledVector(h,Math.min(7,n.distance*.55)*L),g.position.addScaledVector(c,R*f),g.position.y+=w*f,g.rotation.set(.39+p+b*5.1,.74*Math.sin(7*b+p),m*b*4+p);let E=tt.smoothstep(b,0,.17)*(1-tt.smoothstep(b,.65,1));g.scale.setScalar(f*E*(.236+.081*Math.cos(1.5*_)))}})}}}function Bv(e,t,i,r,a,n,s,o,l,h,c){let u=l?null:Fv(t),{camera:d,controls:f,r:_}=e,g=_.domElement,m=Nv(t,d,l,s),p=!1,x=!1,y=!1,b=0,S=Ov(e,t,r,a,()=>{x=!0,B(),n(),c()},Xe);function w(){clearTimeout(b),y=!1,!(H!=="back"||x||!p||L.size)&&(b=setTimeout(()=>{H!=="back"||x||L.size||(y=!0,ae=!0,fe=!1,a())},2550))}let R=new Op,L=new Map,E=[],M=[],A=[],F=[],H="",G=null,O=0,X=0,Z=0,V=0,$=null,ae=!0,ue=0,fe=!1,He=t.getObjectByName("S02_Ivorykeys")||t.children.find(v=>{var D;return((D=v.material)==null?void 0:D.name)==="Ivory keys"}),De={value:gi()},J={value:0};t.traverse(v=>{var j;if(!v.isMesh)return;let D=v.material.name;if(((j=v.userData.screen)==null?void 0:j.n)>0&&A.push(v),/^S02/.test(v.name)&&["Ivory keys","Ebony"].includes(D)&&E.push(v),/^S04/.test(v.name)&&/^(Silk|Leaf)/.test(D)){M.push(v);let q=v.material,Y=q.onBeforeCompile;q.onBeforeCompile=(se,re)=>{Y(se,re),Object.assign(se.uniforms,{gardenAt:De,gardenWind:J}),se.vertexShader=`uniform vec3 gardenAt; uniform float gardenWind;
`+se.vertexShader.replace("#include <project_vertex>",`
         float proximity=length(position-gardenAt);
         transformed.x+=gardenWind*exp(-proximity*proximity*4.)*.069*smoothstep(.14,.55,position.y);
         #include <project_vertex>`)}}});function B(){clearTimeout(ue),fe=!0,i.hidden=!0,$=null}function ee(v){for(let D=F.length-1;D>=0;D--)F[D].tag===v&&(F[D].run(1),F.splice(D,1))}let I=[];if(!l){let v=new kc(.028,12,7,0,2*Math.PI,0,1.12),D=new ma({color:11667746,emissive:4849668,side:gt,roughness:.44});for(let j=0;j<2;j++){let q=new ot(v,D);q.visible=!1,q.scale.set(1.15,.57,.87),t.add(q),I.push(q)}}let K=()=>["stand","back","rose"].includes(H);function ie(v){B(),S.reset(v),H=v,fe=!1,ae=!0,L.clear(),G=null,v||(p=x=!1),w(),ee("bloom"),ee("garden"),ee("light"),g.removeAttribute("data-hit"),f.enablePan=!1,d.userData.here=K(),f.enabled=r()&&!K();let D=d.getWorldDirection(gi());O=Math.atan2(D.x,D.z),X=Math.asin(D.y),Z=d.fov}function me(v,D,j=1){O+=v*d.fov*.022/innerHeight,X=br(X+D*d.fov*.018/innerHeight,-1.42,1.37),d.fov=br(d.fov*j,Z*.52,Math.min(100,Z*1.3)),d.updateProjectionMatrix();let q=gi(Math.sin(O)*Math.cos(X),Math.sin(X),Math.cos(O)*Math.cos(X));f.target.copy(d.position).addScaledVector(q,5),d.lookAt(f.target),ae=!0,a()}function P(v,D,j){return R.setFromCamera({x:v/innerWidth*2-1,y:1-D/innerHeight*2},d),R.intersectObjects(j,!1)[0]}function oe(v,D,j){let q=P(D,j,v==="rose"?A:v==="keys"?E:M);if(!q)return null;let Y=q.object.worldToLocal(q.point.clone());if(v==="keys"&&(q.distance>5||Y.x<-1.19||Y.x>-.89||Y.y<.76||Math.abs(Y.z)>.645))return null;if(v==="rose"){let se=q.uv,re=q.object.userData.screen.n;if(re===1&&(se.y<.135||se.y>.86||se.x<.166||se.x>.78)||re===2&&(se.y<.058||se.y>.94||se.x<.2||se.x>.85||se.y<.55&&se.x<.29))return null}return v==="garden"&&q.distance>10?null:{type:v,h:q,local:Y}}function Re(v){let{type:D,h:j,local:q}=v;if(B(),D==="light"){m.press(v,F),a();return}if(D==="keys"){let Y=j.object.material.name==="Ebony",se=Math.round(q.z/.0247+25.5-(Y?.5:0)),re=21+Math.floor(se/7)*12+[0,2,3,5,7,8,10][se%7]+(Y?1:0);s(re);let ve=j.object.geometry.attributes.position,xe=(se-25.5+(Y?.5:0))*.0247,le=[];for(let Se=0;Se<ve.count;Se++)Math.abs(ve.getZ(Se)-xe)<(Y?.007:.0122)&&ve.getX(Se)<-.886&&ve.getY(Se)>.758&&le.push(Se);let pe=0;ee("note"+re),F.push({tag:"note"+re,len:.5,run(Se){let Pe=.01*Math.min(1,Se*6)*(1-tt.smoothstep(Se,.4,1));for(let ge of le)ve.setY(ge,ve.getY(ge)-Pe+pe);ve.needsUpdate=!0,pe=Pe}})}else if(D==="rose"){ee("bloom");let Y=Math.sign(j.point.x)*j.object.userData.screen.n;o.value.set(j.uv.x,j.uv.y,0,Y),u==null||u(j,d,F),h(),F.push({tag:"bloom",len:2.86,run(se){o.value.z=se}})}else{ee("garden"),De.value.copy(q);for(let[Y,se]of I.entries()){let re=j.point.clone();F.push({tag:"garden",len:2.3+Y*.32,run(ve){let xe=br(ve*1.16-Y*.16,0,1);se.visible=xe>0&&xe<1,se.position.copy(re),se.position.x+=(Y?-1:1)*(.32*xe+.044*Math.sin(xe*8)),se.position.z+=.14*xe,se.position.y+=.39*xe-.25*xe*xe,se.rotation.set(xe*7,Y*2+xe*5,xe*2);let le=Math.min(1,xe*12,(1-xe)*5);se.scale.set(1.15*le,.57*le,.87*le)}})}F.push({tag:"garden",len:2.25,run(Y){J.value=Math.sin(12*Y)*(1-Y)**2*1.95}})}a()}function Oe(v,D,j){if(D<34||D>innerWidth-34||j<58||j>innerHeight-(v==="light"?66:innerHeight<=560?90:140)){i.hidden=!0;return}i.style.left=D+"px",i.style.top=j+"px",!(!i.hidden&&i.dataset.kind===v)&&(i.dataset.kind=v,i.firstElementChild.textContent=v==="silk"?"\u6293\u4E2A\u98D8\u5E26":"",i.setAttribute("aria-label",{light:"\u8F7B\u89E6\u7EA2\u8272\u706F\u724C",rose:"\u73AB\u7470",keys:"\u5F39\u594F\u94A2\u7434",garden:"\u8F7B\u89E6\u82B1\u4E1B",silk:"\u6293\u4E2A\u98D8\u5E26"}[v]),i.tabIndex=v==="silk"?-1:0,i.hidden=!1,clearTimeout(ue),ue=setTimeout(B,v==="silk"?5100:5650))}function de(){if(!r()||fe)return;if(H==="stand"){$=m.pick(innerWidth*.265,innerHeight*(innerWidth<innerHeight?.67:.74),!0),$?Oe("light",$.x,$.y):i.hidden=!0;return}if(H==="back"){if(!y||L.size)return;let j=S.guide(!x);j?(Oe("silk",j.x,j.y),!i.hidden&&!x&&(x=!0,n(5250))):x&&B();return}let v=H==="keys"||H==="garden"?H:"rose",D=v==="keys"?[He.localToWorld(gi(-1.076,.792,.025))]:v==="garden"?[gi(.89,1.06,.82),gi(.88,.89,.82),gi(1.29,.83,.7),gi(.43,.72,1.16)]:[gi(6.16,8.52,-11.18),gi(-6.16,8.52,-11.18)];d.updateMatrixWorld(),$=null;for(let j of D){let q=j.project(d);if(Math.abs(q.x)>.95||Math.abs(q.y)>.84||Math.abs(q.z)>1)continue;let Y=innerWidth*(q.x+1)/2,se=innerHeight*(1-q.y)/2;if($=oe(v,Y,se),$&&(Oe(v,Y,se),!i.hidden))return}$=null,i.hidden=!0}function ke(v,D){var Y;let j=S.tick(v,D);if(!r())return i.hidden=!0,ae=!0,!1;(ae||H==="back")&&(ae=!1,de());let q=performance.now();for(let se=F.length-1;se>=0;se--){let re=F[se];(Y=re.start)!=null||(re.start=q);let ve=br((q-re.start)/(re.len*(l?266:1e3)),0,1);re.run(ve),ve===1&&F.splice(se,1)}return j||!!F.length}let ye=()=>{let[v,D]=L.values();return Math.hypot(v.x-D.x,v.y-D.y)};function be(v){if(!r()||v.button!==0)return;(H!=="back"||x)&&n();let D={x:v.clientX,y:v.clientY,originX:v.clientX,originY:v.clientY};G=L.size?null:{...D},L.set(v.pointerId,D),H==="back"&&!x&&w(),L.size===2&&(V=ye()),K()&&g.setPointerCapture(v.pointerId)}function rt(v){let D=L.get(v.pointerId);if(!r())return;if(!D){if(v.pointerType==="mouse"&&!v.buttons){let re=oe(H==="keys"||H==="garden"?H:"rose",v.clientX,v.clientY)||H==="stand"&&m.pick(v.clientX,v.clientY);g.toggleAttribute("data-hit",!!re)}return}let j=v.clientX,q=v.clientY,Y=j-D.x,se=q-D.y;if(D.x=j,D.y=q,H==="back"&&!x&&L.size===1){let re=Math.abs(j-D.originX);re>=16&&re>Math.abs(q-D.originY)*.78&&(p||n(8200),p=!0)}if(G&&Math.hypot(G.x-j,G.y-q)>6&&(G=null,B()),!!K())if(L.size===2){let re=ye();me(0,0,V/Math.max(re,1)),V=re}else me(Y,se)}function Ye(v){if(!L.delete(v.pointerId)||!r()||(H==="back"&&!x&&(p&&n(8200),w()),!G))return;let D=v.clientX,j=v.clientY;if(Math.hypot(G.x-D,G.y-j)>7){G=null;return}G=null,Xe(D,j)}function Xe(v,D){let j=Math.hypot(d.position.x,d.position.z)<9&&(H==="garden"&&oe("garden",v,D)||oe("keys",v,D)||oe("garden",v,D))||oe("rose",v,D)||H==="stand"&&m.pick(v,D);return j?(Re(j),!0):$&&!i.hidden&&Math.hypot(v-parseFloat(i.style.left),D-parseFloat(i.style.top))<30?(Re($),!0):!1}g.addEventListener("pointerdown",be),g.addEventListener("pointermove",rt),g.addEventListener("pointerup",Ye);let C=v=>{L.delete(v.pointerId)&&w(),G=null};return g.addEventListener("pointercancel",C),g.addEventListener("lostpointercapture",C),i.onclick=v=>{v.stopPropagation(),$&&r()&&(n(),Re($))},g.addEventListener("wheel",v=>{r()&&K()&&(v.preventDefault(),me(0,0,Math.exp(br(v.deltaY*.001,-.25,.25))))},{passive:!1}),f.addEventListener("change",()=>ae=!0),{reset:ie,tick:ke,pinned:K,release:S.cancel,resize(){ae=!0,Z=d.fov,S.reset(H)},replay(){for(let v of F)v.run(1);F.length=0,ie("")}}}var zv="crowd.mp3",ia=!1,Vo=!1;function kv(e,t,i){let r=(n,s,o=.44,l=2.35)=>t(n,s,o,l),a=(n,s,o=.54,l=2.8,h=.083)=>{n.forEach((c,u)=>r(c,s+u*h,o*(u===n.length-1?1.07:u===0?.93:.86),l))};switch(e){case"rose":r(76,.63,.42,3.2),r(71,1.63,.36),a([52,59,66],2.72,.43,3.3,.19),r(74,3.87,.41),r(78,5.01,.34),a([55,62,71,79],5.92,.41,3.7,.119),r(74,7.33,.35,2.9);break;case"wilt":a([52,59,66],.49,.44,3.5,.12),r(74,1.87,.37),r(71,3.22,.41),a([47,59,66],4.43,.41,3.2,.091),r(64,5.78,.39,3.7),r(52,7.68,.34,3.6);break;case"answer":break;case"dawn":if(Vo){a([43,55,62,67],.79,.49,3.56,.163),r(71,2.32,.43,1.8),a([48,55,64,72],3.08,.476,2.9,.092),r(71,4.23,.47),r(67,5.19,.44,3.45);break}r(79,.67,.38,.54),r(78,.746,.42,1.76),r(74,.83,.55,2.38),a([71,64,52],.91,.48,3.29,.07),r(74,2.99,.49,1.13),r(69,3.34,.39,1.56),r(74,3.83,.45,1.3),r(67,4.26,.37),r(74,4.77,.51,2.9),r(66,5.06,.45,3.27);break;case"lift":a([48,60,64,67,71],.26,.48,3.38,.092),r(72,1.59,.42),r(71,2.23,.39),r(67,2.93,.43),a([43,55,62,69,74],4.14,.47,3.6,.124),r(67,5.91,.38),r(66,7.22,.31,3.3);break;case"light":r(40,.18,.33,4.35),r(47,.44,.31,3.94),a([59,66,74],2.28,.595,2.56,.076),r(71,3.18,.54,2.24),a([40,52,59,67,76],4.01,.645,2.95,.061),r(74,4.92,.57,2.2),a([36,48,55,64,71,79],5.74,.689,2.81,.06),r(76,6.52,.605,1.83),a([38,50,57,62,69,78],7.31,.73,2.86,.053),r(74,8.17,.62,2.16),a([31,43,55,62,71,79],8.89,.79,4.31,.052),r(74,9.92,.54,3.58);break;case"snow":if(ia){if(!i){a([36,48,55,62,67],.55,.453,1.74,.024),a([48,60,67],1.44,.352,.85,.038),a([38,50,57,62],2.27,.455,1.71,.035),a([57,66,69],3.18,.404,1.24,.037),a([40,52,59,62,67],4.055,.476,3.64,.039);for(let[n,s,o,l]of[[.49,72,.605,.25],[.79,72,.535,.22],[1.02,71,.522,.24],[1.25,67,.475,.29],[1.52,67,.424,.21],[1.69,69,.49,.23],[1.91,71,.516,.22],[2.13,72,.553,.23],[2.34,67,.522,.81],[3.63,67,.519,.23],[3.86,69,.528,.25],[4.09,71,.596,.43],[4.55,74,.571,.48],[4.98,76,.628,2.41]])r(s,n,o,l)}r(71,5.88,i?.399:.393,2.46),r(76,6.23,i?.457:.338,2.69);break}r(71,1.32,.35,3.1);break;case"stage":a([36,48,55,64,71],.48,.57,4.07,.127),r(74,1.93,.53,3),a([43,55,62,67],2.61,.5,3.7,.106),r(71,3.81,.44),r(69,4.48,.42),a([38,50,57,66,74],5.58,.57,3.3,.091),r(79,6.68,.42),r(78,7.61,.42);break;case"passage":a([40,52,59,67],.16,.51,3.7,.126),r(71,1.75,.42),r(74,2.46,.45),r(76,3.13,.36),a([48,55,64],4.11,.47,3.35,.127),r(71,4.82,.44),r(67,5.63,.38),a([43,55,62],6.71,.43,3.5,.19),r(66,7.91,.38,2.9),r(69,8.41,.37,3.18);break;case"reverse":r(67,.53,.36),a([36,48,55,64,71],1.68,.54,4.14,.138),r(74,3.08,.47,3.25),r(76,3.84,.41),a([31,43,55,62,71,79],5.08,.55,4,.123),r(74,6.78,.38,3.1),r(67,7.64,.34,3.1);break}}var Gs=[[[43,55,62,71],[1.29,74],[2.16,71]],[[50,57,66],[.83,69],[1.77,67],[2.54,66]],[[40,52,59,67],[1.42,71],[2.11,74]],[[47,54,62],[1.03,66],[2.38,62]],[[48,55,64],[.86,67],[1.67,71],[2.5,72]],[[43,55,62,71],[1.24,67]],[[45,52,60],[.97,64],[1.78,71],[2.65,69]],[[38,50,57,64],[1.77,66]],[[43,55,62,67],[1.33,71],[2.24,74]],[[50,57,66],[.83,69],[1.63,74],[2.36,78]],[[40,52,59,67],[.89,76],[2.01,71]],[[47,54,62],[1.01,74],[2.08,71],[2.58,67]],[[48,55,64],[.91,67],[1.59,72],[2.35,71]],[[43,55,62],[1.27,69],[2.2,67]],[[45,52,60,64],[1.41,67],[2.36,64]],[[38,50,57,66],[1.52,62]]],Gh=3.28,Vs=[[0,.18],[.93,.25],[2.13,.53],[2.82,.277],[3.67,.585],[4.39,.238],[5.3,.56],[6.15,.2],[6.94,.476],[7.75,.22],[8.37,.39],[9.35,.197],[10.65,0]];function Hv(e){for(let t=1;t<Vs.length;t++){let[i,r]=Vs[t-1],[a,n]=Vs[t];if(e<=a)return r+(n-r)*(.5-.5*Math.cos(Math.PI*(e-i)/(a-i)))}return 0}async function Gv(){let e=await Zh("piano.bin",!1),t=new DataView(e),i=new Map;for(let r=0;r<e.byteLength;){let a=t.getUint32(r,!0),n=t.getUint32(r+4,!0),s=new AudioBuffer({length:n,sampleRate:24e3,numberOfChannels:1});s.copyToChannel(Float32Array.from(new Int16Array(e,r+8,n),o=>o/32768),0),i.set(a,s),r+=8+2*n}return i}function Vv(e){let t=e.createBuffer(2,Math.round(e.sampleRate*2.74),e.sampleRate),i=961110;for(let r=0;r<2;r++){let a=t.getChannelData(r),n=0;for(let s=0;s<a.length;s++){let o=s/e.sampleRate-.035;o<0||(i=Math.imul(i,1664525)+1013904223>>>0,n+=(i/2147483648-1-n)*.42,a[s]=n*(1-Math.exp(-o*42))*Math.exp(-o*2.72))}}return t}function Wv(e,t,i,r){let a=e.createGain(),n=e.createGain(),s=e.createGain(),o=e.createConvolver(),l=e.createDynamicsCompressor();o.buffer=Vv(e),s.gain.value=.31,n.connect(o).connect(s).connect(a),n.connect(a),l.threshold.value=-14,l.knee.value=9,l.ratio.value=4,l.attack.value=.004,l.release.value=.24,a.gain.value=.97,a.connect(l).connect(e.destination);let h,c,u,d=0;function f(p,x=e.currentTime,y=.59,b=1.8,S=n,w=0){let R=[...t.keys()].reduce((G,O)=>Math.abs(p-G)<=Math.abs(p-O)?G:O),L=t.get(R),E=2**((p-R)/12);if(w>b+.6||w*E>=L.duration)return;let M=e.createBufferSource(),A=e.createGain(),F=e.createStereoPanner();M.buffer=L,M.playbackRate.value=E;let H=.42*y*y*Math.exp(Math.min(0,b-w)/.24);A.gain.setValueAtTime(w?0:H,x),w&&A.gain.linearRampToValueAtTime(H,x+.03),A.gain.setTargetAtTime(1e-5,x+Math.max(.035,b-w),.24),F.pan.value=Math.max(-.34,Math.min(.34,(p-64)*.009)),M.connect(A).connect(F).connect(S),M.start(x,w*E),M.stop(x+b-w+1.52)}function _(p,x,y,b){let S=Gh*Gs.length;function w(M){for(let[A,[F,...H]]of Gs.entries()){let G=M+A*Gh;if(G<x-.24)continue;let O=.371-.034*Math.cos(2*Math.PI*A/Gs.length);F.forEach((X,Z)=>f(X,G+Z*.132,O*(Z===0?.85:1),3.65,p)),H.forEach(([X,Z],V)=>f(Z,G+X,O*(V===0?1.16:1.045),2.86,p))}}let R=x+.74-y%S,L=R+S;if(w(R),e.startRendering){for(;L<e.length/e.sampleRate;)w(L),L+=S;return}function E(){if(h!==b)return;for(;L<e.currentTime+6;)w(L),L+=S;let M=e.createConstantSource();M.offset.value=0,M.connect(p),M.onended=()=>{M.disconnect(),E()},M.start(),M.stop(L-5.94)}E()}function g(p,x,y=0){c&&(x<c.end&&c.fade.gain.setTargetAtTime(0,x,.17),c=null);let b=ia&&p==="stage"&&d>0,S=b?Math.max(x,d):x;d=ia&&p==="snow"?x+6.39-y:0,h&&h.gain.setTargetAtTime(1e-5,S,b||p==="snow"||p==="free"?.84:.32);let w=e.createGain();if(w.connect(n),h=w,u=null,p==="free"){let L=e.createGain();L.connect(w),u=L,_(L,x,y,w);return}let R=p==="light"?.96:1.09;if(kv(p,(L,E,M,A)=>f(L,S+Math.max(0,E-y),M*R,A,w,Math.max(0,y-E)),!!r),ia&&p==="snow"&&r&&y<r.duration){let L=e.createBufferSource(),E=e.createGain();L.buffer=r,E.gain.setValueAtTime(0,x),E.gain.linearRampToValueAtTime(.396,x+.34),L.connect(E).connect(w),L.start(x,y)}if(p==="light"&&i&&y<i.duration){let L=e.createBufferSource(),E=e.createGain(),M=e.createGain();c={fade:M,end:x+i.duration-y},L.buffer=i;let A=i.duration-y,F=Float32Array.from({length:480},(H,G)=>{let O=A*G/479;return Hv(y+O)*Math.min(1,O/.14)});E.gain.setValueCurveAtTime(F,x,A),L.connect(E).connect(M).connect(a),L.start(x,y)}}function m(p,x,y,b){if(u){let S=u.gain;S.cancelAndHoldAtTime?S.cancelAndHoldAtTime(x):S.cancelScheduledValues(x),S.setTargetAtTime(.41,x,.09),S.setTargetAtTime(1,x+1.13,.78)}f(p,x,y,b)}return{play:m,scene:g,out:a}}function Xv(e){let t,i,r,a=!1,n="",s=0,o=0,l=Gv().catch(()=>(e.textContent="\u97F3\u6E90\u672A\u8F7D\u5165",e.disabled=!0,null));Vo&&(e.title="\u94A2\u7434\u914D\u4E50",document.getElementById("music-note").textContent="\u7EAF\u94A2\u7434\u7248\u672C\u3002\u94A2\u7434\u6309\u753B\u9762\u5206\u6BB5\u6F14\u594F\uFF0C\u672A\u4F7F\u7528\u73B0\u573A\u5F55\u97F3\u548C\u8BD5\u6252\u524D\u594F\u3002");let h=ia&&new URLSearchParams(location.search).get("take")==="live"?fetch("snow.mp3").then(g=>g.ok?g.arrayBuffer():null).catch(()=>null):Promise.resolve(null);ia&&(e.title="\u613F\u4E0E\u6101 \xB7 \u98CE\u96EA",document.getElementById("music-note").textContent="\u201C\u5C81\u6708\u5728\u9ED8\u6570\u201D\u4ECE\u300A\u613F\u4E0E\u6101\u300B\u7684\u94A2\u7434\u524D\u594F\u5F00\u59CB\u3002\u98CE\u96EA\u6E10\u767D\uFF0C\u65CB\u5F8B\u843D\u5728\u201C\u6F2B\u5929\u98CE\u96EA\u201D\u8FD9\u4E00\u53E5\u3002");let c=Vo?Promise.resolve(null):fetch(zv).then(g=>g.arrayBuffer()).catch(()=>null);function u(g){n=g,s=performance.now(),i==null||i.scene(g,t.currentTime)}function d(g,m=0,p,x){if(!a)return;let y=()=>{a&&(i==null||i.play(g,t.currentTime+m,p,x))};i?y():r==null||r.then(y)}async function f(){let g=b=>b.then(S=>S&&t.decodeAudioData(S)).catch(()=>null),[m,p,x]=await Promise.all([l,g(c),g(h)]);if(!m)return;i=Wv(t,m,p,x),i.out.gain.value=a?.97:0;let y=document.hidden?o:performance.now();i.scene(n,t.currentTime,n==="free"?0:Math.max(0,(y-s)/1e3))}function _(){t||(t=new AudioContext,r=f()),t.resume(),a=!a,i==null||i.out.gain.setTargetAtTime(a?.97:0,t.currentTime,.034),e.setAttribute("aria-pressed",a),e.querySelector("span").textContent=a?"\u58F0\u97F3\u5F00":"\u58F0\u97F3\u5173"}return e.onclick=_,document.addEventListener("visibilitychange",()=>{document.hidden?(o=performance.now(),t==null||t.suspend()):(o&&(s+=performance.now()-o),o=0,t==null||t.resume())}),{cue:u,play:d,enabled:()=>a,unlock(){!t&&!e.disabled&&_()}}}var Rt=(e=0,t=0,i=0)=>new U(e,t,i),Tt=tt.smoothstep,{sin:it,cos:Ar,exp:tu,PI:Gi}=Math,Wo=e=>new np(e.map(t=>Rt(...t)),!1,"centripetal"),Oa=e=>Rt(e.x-302.5,326-e.y,e.z),Xo=Rt(278,234,0);async function jv(){let e=await new $n().loadAsync("bloom.webp").catch(()=>new $n().loadAsync(document.querySelector("#opening img").src));return e.colorSpace=bt,e.anisotropy=4,e}var qv=[[[[231,126,-18],[242,52,-21],[253,35,-15],[271,25,-9],[266,39,-18],[273,76,-38],[301,119,-51]],[[235,135,0],[246,175,-18],[255,201,-21],[273,225,0],[285,208,-32],[307,165,-42],[305,125,-48]],-32],[[[289,109,-52],[323,71,-55],[350,34,-55],[376,47,-39],[416,69,-29],[424,150,-12]],[[271,177,-40],[286,224,-24],[328,214,-47],[373,185,-47],[404,167,-32],[423,152,-14]],-30],[[[265,99,-26],[308,59,-17],[343,49,-33],[376,45,-41],[405,57,-34],[430,54,-22],[426,62,-18],[430,96,-13],[422,142,1]],[[278,219,-18],[306,230,-26],[329,226,-32],[355,224,-27],[398,191,-24],[419,159,-16],[425,134,-11]],-31,[3.69,1,467,.55]],[[[249,124,-5],[270,72,1],[287,58,-4],[323,54,-14],[364,62,-13],[398,83,-3],[416,95,7],[404,155,13]],[[268,213,3],[276,230,-7],[305,231,-13],[365,215,-19],[393,183,-9],[400,150,9]],9],[[[263,113,3],[278,66,3],[302,55,6],[326,56,9],[368,75,11],[384,109,16],[366,130,20]],[[269,150,8],[283,176,7],[325,166,3],[347,148,10],[369,132,19]],16],[[[231,137,-7],[235,55,5],[246,61,16],[269,75,23],[295,107,25],[311,163,30],[300,227,20]],[[240,176,-2],[250,202,8],[262,219,5],[280,234,5],[297,230,18]],19],[[[285,224,-8],[318,162,7],[366,124,24],[390,94,22],[407,96,23],[431,124,12],[438,153,5]],[[289,233,-4],[313,233,-3],[350,223,1],[385,203,11],[418,182,14],[438,153,5]],22,[4.93,1,372,.35]],[[[243,89,19],[276,100,26],[304,115,33],[345,131,37],[394,118,40],[411,107,17],[399,161,32]],[[268,212,18],[281,235,11],[316,233,23],[366,218,24],[399,161,32]],29],[[[240,207,2],[202,163,10],[182,146,15],[182,107,15],[184,84,24],[181,73,25],[200,80,32],[226,88,40],[249,111,41]],[[246,213,4],[262,221,9],[278,233,6],[281,209,18],[262,164,27],[249,111,42]],18,[2.77,-1,164,-.61]],[[[297,239,-2],[351,214,13],[404,171,21],[435,128,25],[452,144,30]],[[301,243,-3],[345,249,7],[396,220,11],[429,170,20],[452,144,25]],20],[[[286,231,9],[329,219,27],[362,218,30],[407,208,25],[454,194,21],[451,202,19],[451,219,17]],[[286,231,9],[306,243,10],[345,253,14],[400,264,32],[428,220,24],[451,219,16]],-19,[.91,1,390,.74]],[[[292,226,31],[334,143,43],[399,135,47],[421,109,37],[441,115,52],[464,133,46],[486,147,40]],[[305,234,25],[371,215,35],[405,181,39],[423,171,58],[446,172,62],[469,154,45],[486,147,40]],24,[2.36,1,491,.83]],[[[251,150,52],[308,136,50],[351,151,59],[395,167,62],[436,169,55]],[[277,231,22],[315,242,25],[362,224,36],[401,209,51],[436,169,55]],24],[[[238,86,43],[263,99,52],[296,110,57],[321,125,68],[350,142,69],[384,161,65]],[[258,182,41],[282,232,19],[311,231,44],[335,196,66],[384,161,65]],22,[4.34,-1,219,-.94]],[[[225,110,28],[235,80,38],[243,104,45],[265,153,67],[289,186,84],[321,196,79],[360,201,77],[374,211,71]],[[225,110,28],[237,165,35],[243,201,20],[275,234,19],[317,248,24],[343,248,27],[361,234,50],[374,211,71]],27,[1.89,-1,282,-.68]]],Yv=[[[[279,233,-6],[240,205,5],[199,189,16],[165,213,30],[132,236,31],[118,252,33]],[[279,233,-6],[261,249,19],[227,266,26],[210,250,31],[154,237,40],[118,252,33]],18,0],[[[278,233,16],[288,255,20],[257,287,34],[232,329,45],[210,347,49]],[[278,233,16],[321,282,33],[299,307,48],[251,327,53],[210,347,49]],22,1],[[[279,235,-7],[315,259,-9],[345,291,-10],[347,323,-4]],[[279,235,-7],[312,274,-3],[338,296,-1],[347,323,-4]],5,2],[[[246,493,-14],[298,447,-27],[357,406,-37],[374,370,-24],[389,377,-27],[412,364,-13]],[[246,493,-14],[311,459,-15],[363,457,-12],[384,436,-10],[393,394,-9],[412,364,-13]],17,3],[[[247,496,2],[291,455,13],[329,427,10],[375,448,12],[399,481,17],[407,497,15]],[[247,496,2],[274,473,17],[316,472,36],[372,475,31],[407,497,15]],19,4],[[[245,498,0],[282,464,14],[330,461,28],[378,475,22],[406,497,17]],[[245,498,0],[274,476,12],[318,472,26],[372,477,23],[406,497,17]],4,5]];function Xn(e,t,i,r,a,n){let s=Wo(e),o=Wo(t),l=46,h=16,c=new Ft(1,1,l,h),{position:u,uv:d}=c.attributes,f=[];for(let _=0;_<=l;_++){let g=_/l,m=s.getPointAt(g),p=o.getPointAt(g);for(let x=0;x<=h;x++){let y=x/h,b=_+x*(l+1),S=m.clone().lerp(p,y),w=it(Gi*g)**.64;S.z+=w*(i*it(y*Gi)+5*(1-y)**2*it(g*12+n)),a>0&&(S.z+=w*8*tu(-((y-.55)**2)*95)),u.setXYZ(b,S.x-r.x,r.y-S.y,S.z-r.z),d.setXY(b,S.x/605.5,1-S.y/649.5),f[b*2]=g,f[b*2+1]=y}}return c.setAttribute("skin",new It(f,2)),c.computeVertexNormals(),c}function Kv(e){let t=65*Math.pow(.83,e),i=e*2.39996,r=[],a=[];for(let n=0;n<=20;n++){let s=n/20,o=i+(s-.5)*4.15,l=.84+.135*it(s*Gi)+.1*s,h=Ar(o)*t*l,c=it(o)*t*l,u=28-2*e+.54*c+it(s*Gi)*6;r.push([344+h*.94-c*.18,106+c*.49+h*.28,u]),a.push([333+h*.65-c*.18,125+c*.33+h*.19,u-25])}return Xn(r,a,6,Xo,0,e)}var Zv=Wo([[279,631,-32],[255,570,-20],[241,486,0],[244,452,-7],[268,396,-17],[294,343,-21],[304,301,-19],[301,269,-8],[278,234,0]]),Fa=Array.from({length:85},(e,t)=>Zv.getPointAt(t/84));function $v(e){let t=Tt(e,.38,7.26),i=[Fa[0].clone()];for(let r=1;r<Fa.length;r++){let a=Fa[r].clone().sub(Fa[r-1]),n=Tt(r/84,.57,.97),s=.33*t*n,o=a.x,l=a.y;a.x=o*Ar(s)-l*it(s),a.y=o*it(s)+l*Ar(s),i.push(a.add(i[r-1]))}return{out:i,tip:Oa(i.at(-1)),h:t}}function Qv(){let e=new Ft(1,1,16,84),{position:t,uv:i}=e.attributes,r=[],a=s=>8.83+1.55*it(s*.18)+1.9*Tt(s,78,84);function n(s,o){for(let[l,h]of s.entries()){let c=s[Math.min(84,l+1)].clone().sub(s[Math.max(0,l-1)]).normalize(),u=Rt(-c.y,c.x,0).normalize(),d=u.clone().cross(c);for(let f=0;f<=16;f++){let _=l*17+f,g=f/8*Gi,m=h.clone().addScaledVector(u,Ar(g)*a(l)).addScaledVector(d,it(g)*a(l));t.setXYZ(_,m.x-302.5,326-m.y,m.z),o&&(i.setXY(_,m.x/605.5,1-m.y/649.5),r.push(f/16,l/84))}}t.needsUpdate=!0,e.computeVertexNormals()}return n(Fa,!0),e.setAttribute("skin",new It(r,2)),{geo:e,place:n}}function Jv(e,t){let i=new Qc({antialias:!0,powerPreference:"default"});t.replaceChildren(i.domElement);let r=new Jn,a=new en(-450,450,450,-450,.01,4e3);a.position.z=1200;let n={value:0},s={value:0},o={value:0},l={value:0},h=new xi,c=new xi;r.add(h),h.add(c);function u(O,X,Z,V){let $=new dt({side:gt,uniforms:{art:{value:e},lit:s,dry:o,clock:n,glint:l,seed:{value:V},kind:{value:Z},shed:{value:0},curl:{value:0},rest:{value:0}},vertexShader:`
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
          gl_FragColor=vec4(col,1.);
          #include <colorspace_fragment>
        }`}),ae=new ot(X,$);return ae.frustumCulled=!1,O.add(ae),ae}let d=Qv();u(h,d.geo,2,11);let f=Yv.map(([O,X,Z,V])=>{let $=Rt(...O[0]),ae=u(h,Xn(O,X,Z,$,1,V),1,V);return ae.position.copy(Oa($)),{leaf:ae,anchor:$}}),_=new ot(new kc(1,24,16),new li({color:4860184}));_.scale.set(18,17,18),_.position.set(4,4,-3),c.add(_);let g=[[Rt(265,388),Rt(251,391),Rt(255,405)],[Rt(243,551),Rt(234,553),Rt(247,566)]];for(let[O,X,Z]of g){let V=Rt(O.x+3,O.y,0);u(h,Xn([[O.x+4,O.y,-1],[O.x-3,O.y+3,1],X.toArray()],[Z.toArray(),[Z.x-2,Z.y-6,1],X.toArray()],2,V,1,1),1,50).position.copy(Oa(V))}let m=qv.map(([O,X,Z,V],$)=>{let ae=Xn(O,X,Z,Xo,0,$);ae.computeBoundingBox();let ue=ae.boundingBox.getCenter(Rt());ae.translate(-ue.x,-ue.y,-ue.z);let fe=u(c,ae,0,$+1);return fe.position.copy(ue),{mesh:fe,drift:V,origin:ue,id:$}});for(let O=0;O<14;O++)u(c,Kv(O),0,20+O);let p=0,x=0,y=null,b=0,S=-1,w=1.355,R=()=>{p=innerWidth,x=innerHeight,i.setPixelRatio(Math.min(matchMedia("(pointer:coarse)").matches?1.75:2.25,Math.max(1.2,devicePixelRatio),Math.sqrt(32e5/(p*x)))),i.setSize(p,x,!1);let O=p/x,X=Math.max(761,571/O);a.left=-X*O/2,a.right=-a.left,a.top=X/2,a.bottom=-a.top,a.updateProjectionMatrix()};function L(O,X){let{out:Z,tip:V,h:$}=$v(O),ae=new Lt().setFromEuler(new oi(.13*it(.54*X)*(1-$)+.34*$,-.078*Ar(.72*X)*(1-$)-.22*$,.019*it(.76*X)*(1-$)-.12*$+.023*Tt(O,4.2,7.65),"ZXY"));return{out:Z,tip:V,h:$,q:ae}}function E(O){return 1-.395*O}function M(O,X){return new Lt().setFromEuler(new oi(-.23*O,.16*X*O,-X*.18*O))}let A={2:[166,-98,.81],6:[98,-245,1.31],8:[-146,-107,-.75],10:[63,42,.24],11:[219,91,1.38],13:[-89,139,.59],14:[-19,-215,-.48]};function F({mesh:O,id:X}){let[Z,V,$]=A[X],ae=O.geometry.attributes.position,ue=O.geometry.attributes.skin,fe=[],He=Rt(),De=.73+.38*it(X*5)+.53;for(let K=0;K<ae.count;K++){let ie=Rt().fromBufferAttribute(ae,K),me=ue.getX(K),P=(1-ue.getY(K))**2*Tt(Math.hypot(ie.x,ie.y),7,72)*De,oe=it(me*17+X+1)+.54*it(me*38+X+1);ie.addScaledVector(Rt(6*Ar(X+1),-12-2.9*oe,22+4*oe),P),fe.push(ie),He.add(ie)}He.divideScalar(ae.count);let J=new Ze;J.elements.fill(0);for(let K of fe){let ie=K.clone().sub(He).toArray();for(let me=0;me<9;me++)J.elements[me]+=ie[me%3]*ie[Math.floor(me/3)]}J.invert();let B=Rt(0,0,1);for(let K=0;K<7;K++)B.applyMatrix3(J).normalize();let ee=new Lt().setFromUnitVectors(B,Rt(0,1,0));ee.premultiply(new Lt().setFromEuler(new oi(.094,$,.036*it(X*4),"XYZ")));let I=Math.min(...fe.map(K=>K.applyQuaternion(ee).y));return{q:ee,x:Z,z:V,bottom:I}}function H(O,X,Z,V,$,ae){var C;let{mesh:ue,origin:fe,id:He}=O,De=L(Z,b+Z),J=De.q.multiply(M(1,V)),B=fe.clone().multiplyScalar(E(De.h)).applyQuaternion(J).add(De.tip);ue.parent!==h&&h.add(ue);let ee=E(De.h),I=X-Z,K=(C=O.landing)!=null?C:O.landing=F(O),ie=ee*(.79+61e-5*K.z),me=-302-.128*K.z-K.bottom*ie,P=2.64+.26*it(He*9),oe=Math.min(1,I/P),Re=Tt(oe,.68,1),Oe=tt.lerp((oe-.127*(1-tu(-oe/.127)))/.87305,1-2.86*(1-oe)**2,Re);ue.scale.setScalar(tt.lerp(ee,ie,Tt(oe,.31,1)));let de=it(Gi*oe)*(1-Re),ke=it(oe*2*Gi+ae),ye=V*de*(43+30*ke)+23*de*it(11*oe+He);ue.position.set(tt.lerp(B.x,K.x,Tt(oe,0,1))+ye+($-302.5-K.x)*de*.38,tt.lerp(B.y,me,Oe)+de*(10*ke+7*it(14*oe)),tt.lerp(B.z,K.z,Tt(oe,.25,1))+de*124);let be=v=>new Lt().setFromEuler(new oi(v*(He===10?-1:1)*3.4+.52*it(Gi*v)*it(8*v),V*1.25*it(5*v)*it(Gi*v),ae*v*2.6+.31*it(v*7))),rt=be(1).multiply(J).invert().multiply(K.q),Ye=Math.max(0,(oe-.66)/.34),Xe=oe+.34*Ye*Ye*(1-Ye);ue.quaternion.copy(be(Math.min(1,Xe))).multiply(J).multiply(new Lt().slerp(rt,Tt(oe,.55,1))),ue.material.uniforms.shed.value=Tt(oe,0,.51),ue.material.uniforms.rest.value=Tt(oe,.77,1)}function G(O,X){(innerWidth!==p||innerHeight!==x)&&R(),y===null&&(y=X);let Z=X-y,V=Math.max(0,O-10);V===0&&(b=Z);let $=Tt(O,0,7.95),{out:ae,tip:ue,h:fe,q:He}=L(V,V>0?b+V:Z);n.value=Z,s.value=.012+.98*$,o.value=Tt(V,.12,7.75),V||(w=O<10?.175+1.18*Tt(O,0,10):1.355-.49*(1-Ar(Math.max(0,Z-6.5)*.64))),l.value=tt.lerp(w,1.58,Tt(V,0,1.7)),_.material.color.setRGB(.055-.043*fe,.019-.016*fe,.009-.006*fe);let De=1-Tt(p/x,.61,1.09);h.position.x=-28-35*De+(.5+De)*27*fe,h.position.y=-10,h.rotation.z=.016*it(Z*.79)*(1-fe),c.position.copy(ue),c.quaternion.copy(He),c.scale.setScalar(E(fe)),V!==S&&(d.place(ae,!1),S=V);let J=Oa(Xo);for(let[B,{leaf:ee,anchor:I}]of f.entries()){let K=B<3,ie=Oa(I);K&&ie.sub(J).applyQuaternion(He).add(ue),ee.position.copy(ie),ee.rotation.set(.07*it(Z*.6+B)*(1-fe),.08*it(Z*.64+B)*(1-fe),K?[.56,-.11,-.58][B]*fe:-.84*Tt(V,.84+B*.38,7.2)),ee.material.uniforms.curl.value=.55*fe}for(let B of m){let{mesh:ee,origin:I,drift:K,id:ie}=B,me=ee.material.uniforms;if(me.curl.value=(.73+.38*it(ie*5))*fe,!K)continue;let[P,oe]=K,Re=Tt(V,P-1.16,P);me.curl.value+=Re*.53,V<=P?(ee.parent!==c&&c.add(ee),me.shed.value=me.rest.value=0,ee.quaternion.copy(M(Re,oe)),ee.position.copy(I).applyQuaternion(ee.quaternion),ee.scale.setScalar(1)):H(B,V,...K)}i.render(r,a)}return{show:G,dispose(){r.traverse(O=>{O.isMesh&&(O.geometry.dispose(),O.material.dispose())}),e.dispose(),i.dispose(),i.forceContextLoss(),t.replaceChildren()}}}async function e_(){let e=new $n;return Promise.all(["window","arches","wings"].map(async t=>{let i=await e.loadAsync(t+".webp");return i.colorSpace=bt,i.flipY=!1,i}))}function t_(e,t,i,r,a,n,s){return e.updateMatrixWorld(),e.traverse(o=>{var c;let l=(c=o.material)==null?void 0:c.name;if(!(l!=null&&l.startsWith("LED_")))return;let h=Number(l.slice(-1));o.material.emissiveMap=t[h],o.userData.screen={n:h}}),()=>{e.traverse(o=>{if(!o.userData.screen)return;let l=o.userData.screen.n,h=o.material;h.needsUpdate=!0,Object.assign(h.uniforms,{age:i,loss:r,shineAt:a,entry:n,wind:s,panel:{value:l}}),h.vertexShader=`varying float worldX;
`+h.vertexShader.replace("v=uv;","v=uv;worldX=(modelMatrix*vec4(position,1.)).x;"),h.fragmentShader=`
        varying float worldX;
        uniform vec4 shineAt;
        uniform float age,loss,panel,entry,wind;
        float peak(float x){return exp(-x*x);}
        float smoothPulse(float x){return smoothstep(.0,.18,x)*(1.-smoothstep(.56,1.,x));}
      `+h.fragmentShader.replace("vec3 col=texture2D(plate,v).rgb;",`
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
        `)})}}function i_(e){let t=new xi;t.name="SnowInterlude",t.visible=!1,t.renderOrder=20,e.scene.add(t);let i={seconds:{value:0},aspect:{value:1}},r=(h,c,u,d,f=wr)=>{let _=new dt({uniforms:i,transparent:!0,depthTest:!1,depthWrite:!1,side:gt,forceSinglePass:!0,blending:f,toneMapped:!1,vertexShader:c,fragmentShader:u}),g=new ot(h,_);g.layers.set(2),g.frustumCulled=!1,g.renderOrder=d,t.add(g)};e.camera.layers.enable(2),r(new Ft(2,2),`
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
    }`,21);let a=3554,n=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,s=new tn().copy(new Ft(1,1,6,3)),o=[],l=[];for(let h=0;h<1670;h++)o.push(n(),n(),n(),n()),l.push(n(),n(),n(),n());return o.splice(0,12,.7,.85,.76,0,.81,.81,.44,.014,.86,.94,.27,.033),s.setAttribute("start",new Jt(new Float32Array(o),4)),s.setAttribute("beat",new Jt(new Float32Array(l),4)),s.instanceCount=o.length/4,r(s,`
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
    }`,22),h=>{t.visible=h>0&&h<11,i.seconds.value=h,i.aspect.value=innerWidth/innerHeight,s.instanceCount=Math.round(o.length*.25*tt.clamp(.58+i.aspect.value*.32,.68,1))}}function r_({createStage:e,GLTFLoader:t,time:i,sea:r}){let a=z=>document.getElementById(z),n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=document.body,o=a("next"),l=a("words"),h=a("turn"),c=a("veil"),u=a("shade"),d=a("wait"),f=document.querySelector("dialog"),_=a("motion"),g=document.querySelector("nav"),m=Xv(a("audio")),p={value:new et(0,0,1,0)},x,y,b={rose:["\u201C\u4E71\u4E16\u603B\u662F\u6700\u4E0D\u7F3A\u8033\u8BED","\u54EA\u79CD\u7F8E\u4E3D\u4F1A\u5524\u6765\u5992\u5FCC\u201D"],wilt:["\u201C\u4F60\u5E76\u6CA1\u6709\u7F6A","\u6709\u7F6A\u662F\u8FD9\u4E16\u754C\u201D"],answer:["\u201C\u6700\u597D\u7684\u62A5\u590D\u662F\u7F8E\u4E3D\u201D"],dawn:["\u201C\u5C81\u6708\u5728\u9ED8\u6570\u4E09\u3001\u56DB\u3001\u4E94\u3001\u516D","\u7B2C\u516D\u5929\u4EE5\u540E"],snow:["\u201C\u6F2B\u5929\u98CE\u96EA\u6211\u966A\u4F60\u98A4\u6296","\u6211\u4EEC\u522B\u56DE\u5934\u201D"],stage:["\u201C\u6700\u7F8E\u7684\u76DB\u5F00\u662F\u53CD\u51FB\u201D"],reverse:["\u201C\u7231\u8FC7\u5C31\u4E0D\u673D\u201D"]},S,w,R,L="piano",E=0,M={value:0},A={value:0},F={value:0},H={value:0},G=!1,O=!1,X=0,Z=0,V=0,$=!n,ae,ue=()=>s.dataset.page,fe=(z,Te=0)=>{let Ce=z==="lift"?b.dawn:b[z];if(a("audio").hidden=["loading","black","error"].includes(z),["loading","black","reverse","error"].includes(z)||m.cue(z),s.dataset.page=z,l.hidden=!Ce,l.style.opacity="",u.style.opacity="",Ce&&z!=="lift")for(let[ct,vt]of["poem","line"].entries()){let _t=a(vt),Xt=Ce[ct]||"";if(z==="rose"){let jt=document.createElement("span");jt.className="verse-quote",jt.textContent=ct?"\u201D":"\u201C",ct?_t.replaceChildren(Xt.slice(0,-1),jt):_t.replaceChildren(jt,Xt.slice(1))}else _t.textContent=Xt;for(let jt of _t.getAnimations())jt.cancel();_t.style.animationName="none",_t.offsetWidth,_t.style.animationName=""}s.removeAttribute("data-can-lift"),o.hidden=!["rose","wilt","answer","dawn","snow"].includes(z),a("read").hidden=!["rose","dawn"].includes(z),a("read").textContent=z==="dawn"?"\u5411\u4E0A\u8F7B\u6ED1\uFF0C\u6216\u8F7B\u89E6\u62AC\u5934":"\u8F7B\u89E6\u753B\u9762\uFF0C\u7EE7\u7EED\u9605\u8BFB",o.setAttribute("aria-label",z==="dawn"?"\u62AC\u5934\u770B\u73AB\u7470":"\u9605\u8BFB\u4E0B\u4E00\u9875"),h.hidden=z!=="stage",E=performance.now()+(n?0:Te),o.hidden||o.focus({preventScroll:!0,focusVisible:!1}),!h.hidden&&!h.disabled&&h.focus({preventScroll:!0,focusVisible:!1})},He=z=>z*z*(3-2*z),De=(z,Te,Ce)=>He(Math.min(1,Math.max(0,(z-Te)/(Ce-Te)))),J=z=>new Promise(Te=>setTimeout(Te,n?0:z));function B(z,Te,Ce=!1){return n&&!Ce?(Te(1),Promise.resolve()):new Promise(ct=>{let vt,_t=0;function Xt(jt){if(document.hidden){vt=0,requestAnimationFrame(Xt);return}vt&&(_t+=jt-vt),vt=jt;let hi=Math.min(1,_t/z);Te(hi),hi<1?requestAnimationFrame(Xt):ct()}requestAnimationFrame(Xt)})}let ee=(z,Te)=>{c.style.background=z,c.style.opacity=Te},I=Xi.piano;function K(){let{camera:z}=S;z.aspect=innerWidth/innerHeight,z.fov=Dv(I,z.aspect),z.updateProjectionMatrix()}function ie(){let{r:z}=S;L==="roses"&&ue()!=="free"&&me(Ga(1,innerWidth/innerHeight));let Te=innerWidth*innerHeight,Ce=ue()==="dawn"||L==="piano",ct=G?Ce?149e4:85e4:Ce?42e5:305e4,vt=Math.min(G?Ce?1.85:1.35:2.45,Math.max(Ce?1.46:1,devicePixelRatio),Math.sqrt(ct/Te));Math.abs(z.getPixelRatio()-vt)>.01&&z.setPixelRatio(vt),z.setSize(innerWidth,innerHeight,!1),K(),x==null||x.resize(),oe()}function me(z){I=z;let{camera:Te,controls:Ce}=S;Te.position.fromArray(z.eye),Ce.target.fromArray(z.look),Te.lookAt(Ce.target),K(),oe()}function P(z){if(!Object.hasOwn(Xi,z))return;L=z;let{camera:Te,controls:Ce}=S;Te.userData.here=["back","stand","rose"].includes(z),Te.userData.aperture={piano:.05,roses:.05,rose:.16,stand:1.36,back:.68,keys:2.14,audience:.26,rest:1.78}[z],me(z==="roses"?Ga(1,innerWidth/innerHeight):Xi[z]),Ce.update(),x==null||x.reset(z);for(let ct of g.children)ct.setAttribute("aria-pressed",String(ct.dataset.camera===z))}function oe(){clearTimeout(X),!Z&&w&&!document.hidden&&(Z=requestAnimationFrame(Re))}function Re(z){if(Z=0,!w||document.hidden||f.open||!["dawn","lift","light","stage","passage","reverse","free"].includes(ue())){V=0;return}if($&&V){let Ce=Math.min(.24,(z-V)*.001);A.value+=Ce,["dawn","lift","light"].includes(ue())||(i.value+=Ce)}V=$?z:0;let Te=x==null?void 0:x.tick(z,$);S.paint(w),Te?oe():$&&!O&&ue()!=="light"&&(G?X=setTimeout(oe,62):oe())}function Oe(z){a("distance").style.opacity=z?1:0,w.traverse(Te=>{(Te.name.startsWith("S10_")||Te.name==="SpotlightHalos")&&(Te.visible=!z),Te.name==="AudienceLights"&&(Te.visible=!z),/^S05_/.test(Te.name)&&!Te.userData.screen&&(Te.visible=!z||!/(Footlights|Ruby)/.test(Te.name)),Te.isReflector&&(Te.forceUpdate=!0)}),z?S.camera.layers.disable(1):S.camera.layers.enable(1)}function de(z){R=z,console.error(z),!["rose","wilt","answer","loading"].includes(ue())&&(d.hidden=!1,d.dataset.error="1",d.innerHTML='\u821E\u53F0\u672A\u80FD\u8F7D\u5165\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u6362\u7528\u7CFB\u7EDF\u6D4F\u89C8\u5668\u3002<br><a href="./?views=1">\u67E5\u770B\u821E\u53F0\u9759\u5E27</a> <button type="button">\u91CD\u65B0\u6253\u5F00</button>',d.querySelector("button").onclick=()=>location.reload())}async function ke(){try{let[z,Te]=await Promise.all([Zh("stage-M4.1.glb",!0).then(hi=>new t().parseAsync(hi,"./")),e_()]);await be,S=e();let{r:Ce,controls:ct,scene:vt}=S,_t=Ce.getContext(),Xt=_t.getExtension("WEBGL_debug_renderer_info");G=Xt&&/swiftshader|llvmpipe|software|basic render/i.test(_t.getParameter(Xt.UNMASKED_RENDERER_WEBGL)),G&&(Ce.shadowMap.enabled=!1),ct.enabled=!1,Ce.domElement.addEventListener("webglcontextlost",hi=>{hi.preventDefault(),de(new Error("WebGL context lost"))}),Ce.domElement.addEventListener("webglcontextrestored",()=>location.reload()),ie();let jt=t_(z.scene,Te,A,M,p,F,H);w=S.prepare(z.scene,!0,!0,!0,!0),jt(),Sv(w),y=i_(S),x=Bv(S,w,a("touch"),()=>ue()==="free"&&!f.open,oe,le,hi=>{m.unlock(),m.play(hi)},p,n,()=>{m.play(76,0,.32,2.6),m.play(81,.33,.27,2.7)},()=>m.play(79,0,.32,2.7)),vt.add(w),r.value=0,Oe(!0),P("piano"),Ce.shadowMap.needsUpdate=!0,S.paint(w),ct.addEventListener("change",oe),ct.addEventListener("start",()=>{ue()==="free"&&pe()}),addEventListener("resize",ie),document.addEventListener("visibilitychange",()=>{V=0,oe()}),s.dataset.model="M4.1"}catch(z){de(z)}}let ye,be=new Promise(z=>ye=z),rt=jv(),Ye,Xe=0,C=0,v=0;function D(z){Ye&&(!document.hidden&&z*.001-C>(Xe===10?.04:.016)&&(C=z*.001,Ye.show(Xe,n?0:C)),!n&&Xe<18&&(v=requestAnimationFrame(D)))}async function j(){fe("loading"),a("rose").hidden=!1;let z=await rt;Ye=Jv(z,a("rose")),C=0,Xe=n?10:0,fe("rose",8450),Ye.show(Xe,0),D(performance.now()),await B(6500,Te=>{Xe=Te*10}),Ye.show(10,C),ye()}async function q(){fe("wilt",9290),await B(8e3,z=>Xe=10+8*z),Ye.show(18,C)}async function Y(){fe("black"),await B(930,z=>ee("#000",He(z))),cancelAnimationFrame(v),Ye.dispose(),Ye=null,a("rose").hidden=!0,await J(750),fe("answer",1950)}async function se(){if(await B(600,z=>l.style.opacity=1-z),fe("black"),!w&&!R&&(d.hidden=!1),await Ue,R){de(R);return}d.hidden=!0,Oe(!0),F.value=0,P("piano"),ie(),S.r.domElement.style.visibility="visible",O=!0,fe("dawn",6200),oe(),await J(820),await B(5400,z=>{ee("#000",1-He(z)),a("distance").style.opacity=1-De(z,.45,1)*.67,n&&(l.style.opacity=1)}),s.dataset.canLift="yes",O=!1,oe()}async function re(){fe("lift"),O=G,await B(4560,Te=>{F.value=De(Te,.08,1),me(Ga(Te,innerWidth/innerHeight))}),P("roses"),O=!1,await new Promise(Te=>setTimeout(Te,n?3800:3560)),await B(920,Te=>l.style.opacity=1-Te),fe("light");let z=a("light");z.style.background="radial-gradient(ellipse 90% 110% at 76% 18%,#fffefc 4%,#f9f6ffee 48%,#edeefb33 96%)",n&&m.enabled()&&(M.value=.64,H.value=.85,y(6.48),oe(),await B(11e3,()=>{},!0)),await B(11e3,Te=>{let Ce=11*Te;M.value=De(Ce,.18,4.28)*(1-De(Ce,5.5,9.16)),H.value=De(Ce,3.52,6.46)*(1-De(Ce,8.04,11)),y(Ce),z.style.opacity=De(Ce,8.57,10.75),ee("#fffefa",De(Ce,9.53,10.94)),oe()}),z.style.opacity=0,y(0),fe("snow",1850),F.value=2,Oe(!1),P("audience"),ie(),S.paint(w)}async function ve(){O=!1,h.disabled=!n,fe("stage"),oe(),await B(2460,z=>ee("#fffefa",1-He(z))),await J(4550),h.disabled=!1,h.focus({preventScroll:!0,focusVisible:!1})}async function xe(){O=!1,fe("passage"),await B(eu*1e3,z=>{S.camera.userData.aperture=.26+1.52*De(z,0,.4)-1.1*De(z,.6,.99),me(Iv(z))}),P("back"),m.cue("reverse"),V=0,await B(1710,z=>{r.value=.228*z*z*(1.52-.52*z),oe()}),fe("reverse"),n&&await new Promise(z=>setTimeout(z,2820)),await B(5390,z=>{r.value=.228+.772*(z+.39*z*(1-z)),l.style.opacity=1-De(z,.46,.95),oe()}),oe(),await J(1620),Se()}function le(z=0){if(!z||!a("letter").hidden){pe();return}clearTimeout(ae),a("gesture").hidden=!0,ae=setTimeout(pe,z)}function pe(){clearTimeout(ae),a("gesture").hidden=!0,a("letter").hidden=!1}function Se(){O=!1,fe("free"),x.reset(L),a("explore").hidden=!1,a("gesture").hidden=!1,a("letter").hidden=!0,ae=setTimeout(pe,8200),Pe(),oe()}function Pe(){_.textContent=$?"\u6682\u505C\u52A8\u6001":"\u64AD\u653E\u52A8\u6001"}_.onclick=()=>{$=!$,Pe(),V=0,oe()},g.onclick=z=>{let Te=z.target.closest("button[data-camera]");ue()!=="free"||f.open||!Te||(z.stopPropagation(),pe(),P(Te.dataset.camera))},a("again").onclick=()=>{var z,Te;clearTimeout(ae),(Te=(z=a("credits")).hidePopover)==null||Te.call(z),x.replay(),S.controls.enabled=!1,V=0,M.value=0,A.value=0,F.value=0,H.value=0,p.value.set(0,0,1,0),y(0),m.cue("reset"),a("explore").hidden=!0,S.r.domElement.style.visibility="hidden",a("rose").hidden=!1,r.value=0,i.value=0,ge=!0,j().catch(Ce=>{fe("error"),de(Ce)}).finally(()=>ge=!1)};let ge=!1;async function je(){if(!(ge||performance.now()<E)){ge=!0;try{switch(ue()){case"rose":await q();break;case"wilt":await Y();break;case"answer":await se();break;case"dawn":await re();break;case"snow":await ve();break;case"stage":await xe();break}}finally{ge=!1}}}o.onclick=h.onclick=je;let N="wishes.letter.v1",Me=a("paper"),_e=a("notice"),Ae=Me.elements.namedItem("message"),ce=Me.elements.namedItem("author");try{let z=JSON.parse(localStorage.getItem(N)||"{}");Ae.value=z.message||"",ce.value=z.author||""}catch{}a("letter").onclick=()=>{x.release(),f.showModal(),S.controls.enabled=!1,a("close").focus()},a("close").onclick=()=>f.close(),f.onclose=()=>{S.controls.enabled=!x.pinned(),V=0,oe()},Me.oninput=()=>{Ae.setCustomValidity(""),_e.textContent="\u5C1A\u672A\u4FDD\u5B58\u3002\u5185\u5BB9\u53EA\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002"},Me.onsubmit=z=>{if(z.preventDefault(),!Ae.value.trim()){Ae.setCustomValidity("\u8BF7\u5148\u5199\u4E0B\u4F60\u7684\u6545\u4E8B\u3002"),Ae.reportValidity();return}try{localStorage.setItem(N,JSON.stringify({message:Ae.value,author:ce.value})),_e.textContent="\u4FE1\u5DF2\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\uFF0C\u672A\u4E0A\u4F20\u3002"}catch{_e.textContent="\u6D4F\u89C8\u5668\u672A\u80FD\u4FDD\u5B58\uFF0C\u8BF7\u590D\u5236\u4FE1\u4EF6\u7559\u5B58\u3002"}};let ne=null;o.addEventListener("pointerdown",z=>{ue()==="dawn"&&(ne=z.clientY)}),o.addEventListener("pointerup",z=>{ue()==="dawn"&&ne!==null&&ne-z.clientY>24&&je(),ne=null}),addEventListener("wheel",z=>{ue()==="dawn"&&Math.abs(z.deltaY)>6&&je()},{passive:!0}),addEventListener("resize",()=>{Ye&&n&&Ye.show(Xe,0)});let Ue=ke();ge=!0,j().catch(z=>{fe("error"),de(z)}).finally(()=>ge=!1)}var Vh={type:"change"},gl={type:"start"},iu={type:"end"},Nn=new fa,Wh=new zi,a_=Math.cos(70*tt.DEG2RAD),Et=new U,qt=2*Math.PI,st={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ws=1e-6,n_=class extends Fp{constructor(e,t=null){super(e,t),this.state=st.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ea.ROTATE,MIDDLE:ea.DOLLY,RIGHT:ea.PAN},this.touches={ONE:Zr.ROTATE,TWO:Zr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new Lt,this._lastTargetPosition=new U,this._quat=new Lt().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new fh,this._sphericalDelta=new fh,this._scale=1,this._panOffset=new U,this._rotateStart=new ze,this._rotateEnd=new ze,this._rotateDelta=new ze,this._panStart=new ze,this._panEnd=new ze,this._panDelta=new ze,this._dollyStart=new ze,this._dollyEnd=new ze,this._dollyDelta=new ze,this._dollyDirection=new U,this._mouse=new ze,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=o_.bind(this),this._onPointerDown=s_.bind(this),this._onPointerUp=l_.bind(this),this._onContextMenu=m_.bind(this),this._onMouseWheel=u_.bind(this),this._onKeyDown=d_.bind(this),this._onTouchStart=p_.bind(this),this._onTouchMove=f_.bind(this),this._onMouseDown=h_.bind(this),this._onMouseMove=c_.bind(this),this._interceptControlDown=g_.bind(this),this._interceptControlUp=v_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Vh),this.update(),this.state=st.NONE}update(e=null){let t=this.object.position;Et.copy(t).sub(this.target),Et.applyQuaternion(this._quat),this._spherical.setFromVector3(Et),this.autoRotate&&this.state===st.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=qt:i>Math.PI&&(i-=qt),r<-Math.PI?r+=qt:r>Math.PI&&(r-=qt),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let n=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=n!=this._spherical.radius}if(Et.setFromSpherical(this._spherical),Et.applyQuaternion(this._quatInverse),t.copy(this.target).add(Et),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let n=null;if(this.object.isPerspectiveCamera){let s=Et.length();n=this._clampDistance(s*this._scale);let o=s-n;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),a=!!o}else if(this.object.isOrthographicCamera){let s=new U(this._mouse.x,this._mouse.y,0);s.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=o!==this.object.zoom;let l=new U(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(s),this.object.updateMatrixWorld(),n=Et.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;n!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(n).add(this.object.position):(Nn.origin.copy(this.object.position),Nn.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Nn.direction))<a_?this.object.lookAt(this.target):(Wh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Nn.intersectPlane(Wh,this.target))))}else if(this.object.isOrthographicCamera){let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),n!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Ws||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ws||this._lastTargetPosition.distanceToSquared(this.target)>Ws?(this.dispatchEvent(Vh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?qt/60*this.autoRotateSpeed*e:qt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Et.setFromMatrixColumn(t,0),Et.multiplyScalar(-e),this._panOffset.add(Et)}_panUp(e,t){this.screenSpacePanning===!0?Et.setFromMatrixColumn(t,1):(Et.setFromMatrixColumn(t,0),Et.crossVectors(this.object.up,Et)),Et.multiplyScalar(e),this._panOffset.add(Et)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Et.copy(r).sub(this.target);let a=Et.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/i.clientHeight,this.object.matrix),this._panUp(2*t*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,a=t-i.top,n=i.width,s=i.height;this._mouse.x=r/n*2-1,this._mouse.y=-(a/s)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(i*i+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),a=.5*(e.pageY+i.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let n=(e.pageX+t.x)*.5,s=(e.pageY+t.y)*.5;this._updateZoomParameters(n,s)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ze,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function s_(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e)))}function o_(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function l_(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(iu),this.state=st.NONE;break;case 1:let t=this._pointers[0],i=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:i.x,pageY:i.y});break}}function h_(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ea.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=st.DOLLY;break;case ea.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=st.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=st.ROTATE}break;case ea.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=st.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=st.PAN}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(gl)}function c_(e){switch(this.state){case st.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case st.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case st.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function u_(e){this.enabled===!1||this.enableZoom===!1||this.state!==st.NONE||(e.preventDefault(),this.dispatchEvent(gl),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(iu))}function d_(e){this.enabled!==!1&&this._handleKeyDown(e)}function p_(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Zr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=st.TOUCH_ROTATE;break;case Zr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=st.TOUCH_PAN;break;default:this.state=st.NONE}break;case 2:switch(this.touches.TWO){case Zr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=st.TOUCH_DOLLY_PAN;break;case Zr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=st.TOUCH_DOLLY_ROTATE;break;default:this.state=st.NONE}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(gl)}function f_(e){switch(this._trackPointer(e),this.state){case st.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case st.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case st.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case st.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=st.NONE}}function m_(e){this.enabled!==!1&&e.preventDefault()}function g_(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function v_(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Xh(e,t){if(t===ju)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(t===No||t===cc){let i=e.getIndex();if(i===null){let s=[],o=e.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)s.push(l);e.setIndex(s),i=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}let r=i.count-2,a=[];if(t===No)for(let s=1;s<=r;s++)a.push(i.getX(0)),a.push(i.getX(s)),a.push(i.getX(s+1));else for(let s=0;s<r;s++)s%2===0?(a.push(i.getX(s)),a.push(i.getX(s+1)),a.push(i.getX(s+2))):(a.push(i.getX(s+2)),a.push(i.getX(s+1)),a.push(i.getX(s)));a.length/3!==r&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let n=e.clone();return n.setIndex(a),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),e}var ru=class extends _a{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new E_(t)}),this.register(function(t){return new T_(t)}),this.register(function(t){return new I_(t)}),this.register(function(t){return new D_(t)}),this.register(function(t){return new U_(t)}),this.register(function(t){return new S_(t)}),this.register(function(t){return new w_(t)}),this.register(function(t){return new A_(t)}),this.register(function(t){return new R_(t)}),this.register(function(t){return new M_(t)}),this.register(function(t){return new C_(t)}),this.register(function(t){return new b_(t)}),this.register(function(t){return new L_(t)}),this.register(function(t){return new P_(t)}),this.register(function(t){return new x_(t)}),this.register(function(t){return new N_(t)}),this.register(function(t){return new O_(t)})}load(e,t,i,r){let a=this,n;if(this.resourcePath!=="")n=this.resourcePath;else if(this.path!==""){let l=ka.extractUrlBase(e);n=ka.resolveURL(l,this.path)}else n=ka.extractUrlBase(e);this.manager.itemStart(e);let s=function(l){r?r(l):console.error(l),a.manager.itemError(e),a.manager.itemEnd(e)},o=new Wc(this.manager);o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){try{a.parse(l,n,function(h){t(h),a.manager.itemEnd(e)},s)}catch(h){s(h)}},i,s)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let a,n={},s={},o=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===au){try{n[$e.KHR_BINARY_GLTF]=new F_(e)}catch(h){r&&r(h);return}a=JSON.parse(n[$e.KHR_BINARY_GLTF].content)}else a=JSON.parse(o.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Z_(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let c=this.pluginCallbacks[h](l);c.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),s[c.name]=c,n[c.name]=!0}if(a.extensionsUsed)for(let h=0;h<a.extensionsUsed.length;++h){let c=a.extensionsUsed[h],u=a.extensionsRequired||[];switch(c){case $e.KHR_MATERIALS_UNLIT:n[c]=new y_;break;case $e.KHR_DRACO_MESH_COMPRESSION:n[c]=new B_(a,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:n[c]=new z_;break;case $e.KHR_MESH_QUANTIZATION:n[c]=new k_;break;default:u.indexOf(c)>=0&&s[c]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+c+'".')}}l.setExtensions(n),l.setPlugins(s),l.parse(i,r)}parseAsync(e,t){let i=this;return new Promise(function(r,a){i.parse(e,t,r,a)})}};function __(){let e={};return{get:function(t){return e[t]},add:function(t,i){e[t]=i},remove:function(t){delete e[t]},removeAll:function(){e={}}}}var $e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},x_=class{constructor(e){this.parser=e,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,r=t.cache.get(i);if(r)return r;let a=t.json,n=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],s,o=new Fe(16777215);n.color!==void 0&&o.setRGB(n.color[0],n.color[1],n.color[2],Vt);let l=n.range!==void 0?n.range:0;switch(n.type){case"directional":s=new jc(o),s.target.position.set(0,0,-1),s.add(s.target);break;case"point":s=new zo(o),s.distance=l;break;case"spot":s=new Ep(o),s.distance=l,n.spot=n.spot||{},n.spot.innerConeAngle=n.spot.innerConeAngle!==void 0?n.spot.innerConeAngle:0,n.spot.outerConeAngle=n.spot.outerConeAngle!==void 0?n.spot.outerConeAngle:Math.PI/4,s.angle=n.spot.outerConeAngle,s.penumbra=1-n.spot.innerConeAngle/n.spot.outerConeAngle,s.target.position.set(0,0,-1),s.add(s.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+n.type)}return s.position.set(0,0,0),wi(s,n),n.intensity!==void 0&&(s.intensity=n.intensity),s.name=t.createUniqueName(n.name||"light_"+e),r=Promise.resolve(s),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(n){return i._getNodeRef(t.cache,a,n)})}},y_=class{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return li}extendParams(e,t,i){let r=[];e.color=new Fe(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let n=a.baseColorFactor;e.color.setRGB(n[0],n[1],n[2],Vt),e.opacity=n[3]}a.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",a.baseColorTexture,bt))}return Promise.all(r)}},M_=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},E_=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:bi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[],n=r.extensions[this.name];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&a.push(i.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&a.push(i.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(a.push(i.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ze(s,s)}return Promise.all(a)}},T_=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_DISPERSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:bi}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},b_=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:bi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[],n=r.extensions[this.name];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&a.push(i.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&a.push(i.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(a)}},S_=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:bi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[];t.sheenColor=new Fe(0,0,0),t.sheenRoughness=0,t.sheen=1;let n=r.extensions[this.name];if(n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Vt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&a.push(i.assignTexture(t,"sheenColorMap",n.sheenColorTexture,bt)),n.sheenRoughnessTexture!==void 0&&a.push(i.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(a)}},w_=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:bi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[],n=r.extensions[this.name];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&a.push(i.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(a)}},A_=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:bi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[],n=r.extensions[this.name];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&a.push(i.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new Fe().setRGB(s[0],s[1],s[2],Vt),Promise.all(a)}},R_=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:bi}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},C_=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:bi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[],n=r.extensions[this.name];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&a.push(i.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new Fe().setRGB(s[0],s[1],s[2],Vt),n.specularColorTexture!==void 0&&a.push(i.assignTexture(t,"specularColorMap",n.specularColorTexture,bt)),Promise.all(a)}},P_=class{constructor(e){this.parser=e,this.name=$e.EXT_MATERIALS_BUMP}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:bi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[],n=r.extensions[this.name];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&a.push(i.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(a)}},L_=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:bi}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let a=[],n=r.extensions[this.name];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&a.push(i.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(a)}},I_=class{constructor(e){this.parser=e,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let a=r.extensions[this.name],n=t.options.ktx2Loader;if(!n){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,n)}},D_=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,r=i.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let n=a.extensions[t],s=r.images[n.source],o=i.textureLoader;if(s.uri){let l=i.options.manager.getHandler(s.uri);l!==null&&(o=l)}return i.loadTextureImage(e,n.source,o)}},U_=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,r=i.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let n=a.extensions[t],s=r.images[n.source],o=i.textureLoader;if(s.uri){let l=i.options.manager.getHandler(s.uri);l!==null&&(o=l)}return i.loadTextureImage(e,n.source,o)}},N_=class{constructor(e){this.name=$e.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let r=i.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),n=this.parser.options.meshoptDecoder;if(!n||!n.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(s){let o=r.byteOffset||0,l=r.byteLength||0,h=r.count,c=r.byteStride,u=new Uint8Array(s,o,l);return n.decodeGltfBufferAsync?n.decodeGltfBufferAsync(h,c,u,r.mode,r.filter).then(function(d){return d.buffer}):n.ready.then(function(){let d=new ArrayBuffer(h*c);return n.decodeGltfBuffer(new Uint8Array(d),h,c,u,r.mode,r.filter),d})})}else return null}},O_=class{constructor(e){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let r=t.meshes[i.mesh];for(let o of r.primitives)if(o.mode!==ni.TRIANGLES&&o.mode!==ni.TRIANGLE_STRIP&&o.mode!==ni.TRIANGLE_FAN&&o.mode!==void 0)return null;let a=i.extensions[this.name].attributes,n=[],s={};for(let o in a)n.push(this.parser.getDependency("accessor",a[o]).then(l=>(s[o]=l,s[o])));return n.length<1?null:(n.push(this.parser.createNodeMesh(e)),Promise.all(n).then(o=>{let l=o.pop(),h=l.isGroup?l.children:[l],c=o[0].count,u=[];for(let d of h){let f=new Be,_=new U,g=new Lt,m=new U(1,1,1),p=new sl(d.geometry,d.material,c);for(let x=0;x<c;x++)s.TRANSLATION&&_.fromBufferAttribute(s.TRANSLATION,x),s.ROTATION&&g.fromBufferAttribute(s.ROTATION,x),s.SCALE&&m.fromBufferAttribute(s.SCALE,x),p.setMatrixAt(x,f.compose(_,g,m));for(let x in s)if(x==="_COLOR_0"){let y=s[x];p.instanceColor=new Jt(y.array,y.itemSize,y.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&d.geometry.setAttribute(x,s[x]);Mt.prototype.copy.call(p,d),this.parser.assignFinalMaterial(p),u.push(p)}return l.isGroup?(l.clear(),l.add(...u),l):u[0]}))}},au="glTF",Da=12,jh={JSON:1313821514,BIN:5130562},F_=class{constructor(e){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Da),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==au)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Da,a=new DataView(e,Da),n=0;for(;n<r;){let s=a.getUint32(n,!0);n+=4;let o=a.getUint32(n,!0);if(n+=4,o===jh.JSON){let l=new Uint8Array(e,Da+n,s);this.content=i.decode(l)}else if(o===jh.BIN){let l=Da+n;this.body=e.slice(l,l+s)}n+=s}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},B_=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,r=this.dracoLoader,a=e.extensions[this.name].bufferView,n=e.extensions[this.name].attributes,s={},o={},l={};for(let h in n){let c=jo[h]||h.toLowerCase();s[c]=n[h]}for(let h in e.attributes){let c=jo[h]||h.toLowerCase();if(n[h]!==void 0){let u=i.accessors[e.attributes[h]],d=ra[u.componentType];l[c]=d.name,o[c]=u.normalized===!0}}return t.getDependency("bufferView",a).then(function(h){return new Promise(function(c,u){r.decodeDracoFile(h,function(d){for(let f in d.attributes){let _=d.attributes[f],g=o[f];g!==void 0&&(_.normalized=g)}c(d)},s,l,Vt,u)})})}},z_=class{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},k_=class{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}},nu=class extends Ja{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r*3+r;for(let n=0;n!==r;n++)t[n]=i[a+n];return t}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=s*2,l=s*3,h=r-t,c=(i-t)/h,u=c*c,d=u*c,f=e*l,_=f-l,g=-2*d+3*u,m=d-u,p=1-g,x=m-u+c;for(let y=0;y!==s;y++){let b=n[_+y+s],S=n[_+y+o]*h,w=n[f+y+s],R=n[f+y]*h;a[y]=p*b+x*S+g*w+m*R}return a}},H_=new Lt,G_=class extends nu{interpolate_(e,t,i,r){let a=super.interpolate_(e,t,i,r);return H_.fromArray(a).normalize().toArray(a),a}},ni={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ra={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},qh={9728:Ht,9729:Qt,9984:ic,9985:On,9986:Ua,9987:ki},Yh={33071:ar,33648:jn,10497:oa},Xs={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},jo={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},tr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},V_={CUBICSPLINE:void 0,LINEAR:Ya,STEP:qa},js={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function W_(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new ma({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ji})),e.DefaultMaterial}function yr(e,t,i){for(let r in i.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=i.extensions[r])}function wi(e,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(e.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function X_(e,t,i){let r=!1,a=!1,n=!1;for(let h=0,c=t.length;h<c;h++){let u=t[h];if(u.POSITION!==void 0&&(r=!0),u.NORMAL!==void 0&&(a=!0),u.COLOR_0!==void 0&&(n=!0),r&&a&&n)break}if(!r&&!a&&!n)return Promise.resolve(e);let s=[],o=[],l=[];for(let h=0,c=t.length;h<c;h++){let u=t[h];if(r){let d=u.POSITION!==void 0?i.getDependency("accessor",u.POSITION):e.attributes.position;s.push(d)}if(a){let d=u.NORMAL!==void 0?i.getDependency("accessor",u.NORMAL):e.attributes.normal;o.push(d)}if(n){let d=u.COLOR_0!==void 0?i.getDependency("accessor",u.COLOR_0):e.attributes.color;l.push(d)}}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l)]).then(function(h){let c=h[0],u=h[1],d=h[2];return r&&(e.morphAttributes.position=c),a&&(e.morphAttributes.normal=u),n&&(e.morphAttributes.color=d),e.morphTargetsRelative=!0,e})}function j_(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let i=0,r=t.weights.length;i<r;i++)e.morphTargetInfluences[i]=t.weights[i];if(t.extras&&Array.isArray(t.extras.targetNames)){let i=t.extras.targetNames;if(e.morphTargetInfluences.length===i.length){e.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++)e.morphTargetDictionary[i[r]]=r}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function q_(e){let t,i=e.extensions&&e.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(i?t="draco:"+i.bufferView+":"+i.indices+":"+qs(i.attributes):t=e.indices+":"+qs(e.attributes)+":"+e.mode,e.targets!==void 0)for(let r=0,a=e.targets.length;r<a;r++)t+=":"+qs(e.targets[r]);return t}function qs(e){let t="",i=Object.keys(e).sort();for(let r=0,a=i.length;r<a;r++)t+=i[r]+":"+e[i[r]]+";";return t}function qo(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Y_(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var K_=new Be,Z_=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new __,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,a=!1,n=-1;if(typeof navigator<"u"){let s=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(s)===!0;let o=s.match(/Version\/(\d+)/);r=i&&o?parseInt(o[1],10):-1,a=s.indexOf("Firefox")>-1,n=a?s.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||a&&n<98?this.textureLoader=new $n(this.options.manager):this.textureLoader=new Sp(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Wc(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(n){return n._markDefs&&n._markDefs()}),Promise.all(this._invokeAll(function(n){return n.beforeRoot&&n.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(n){let s={scene:n[0][r.scene||0],scenes:n[0],animations:n[1],cameras:n[2],asset:r.asset,parser:i,userData:{}};return yr(a,s,r),wi(s,r),Promise.all(i._invokeAll(function(o){return o.afterRoot&&o.afterRoot(s)})).then(function(){for(let o of s.scenes)o.updateMatrixWorld();e(s)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,a=t.length;r<a;r++){let n=t[r].joints;for(let s=0,o=n.length;s<o;s++)e[n[s]].isBone=!0}for(let r=0,a=e.length;r<a;r++){let n=e[r];n.mesh!==void 0&&(this._addNodeRef(this.meshCache,n.mesh),n.skin!==void 0&&(i[n.mesh].isSkinnedMesh=!0)),n.camera!==void 0&&this._addNodeRef(this.cameraCache,n.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let r=i.clone(),a=(n,s)=>{let o=this.associations.get(n);o!=null&&this.associations.set(s,o);for(let[l,h]of n.children.entries())a(h,s.children[l])};return a(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let r=e(t[i]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let r=0;r<t.length;r++){let a=e(t[r]);a&&i.push(a)}return i}getDependency(e,t){let i=e+":"+t,r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(a,n){return i.getDependency(e,n)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(a,n){i.load(ka.resolveURL(t.uri,r.path),a,void 0,function(){n(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let r=t.byteLength||0,a=t.byteOffset||0;return i.slice(a,a+r)})}loadAccessor(e){let t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let n=Xs[r.type],s=ra[r.componentType],o=r.normalized===!0,l=new s(r.count*n);return Promise.resolve(new Gt(l,n,o))}let a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(n){let s=n[0],o=Xs[r.type],l=ra[r.componentType],h=l.BYTES_PER_ELEMENT,c=h*o,u=r.byteOffset||0,d=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,f=r.normalized===!0,_,g;if(d&&d!==c){let m=Math.floor(u/d),p="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,x=t.cache.get(p);x||(_=new l(s,m*d,r.count*d/h),x=new Vd(_,d/h),t.cache.add(p,x)),g=new Wd(x,o,u%d/h,f)}else s===null?_=new l(r.count*o):_=new l(s,u,r.count*o),g=new Gt(_,o,f);if(r.sparse!==void 0){let m=Xs.SCALAR,p=ra[r.sparse.indices.componentType],x=r.sparse.indices.byteOffset||0,y=r.sparse.values.byteOffset||0,b=new p(n[1],x,r.sparse.count*m),S=new l(n[2],y,r.sparse.count*o);s!==null&&(g=new Gt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let w=0,R=b.length;w<R;w++){let L=b[w];if(g.setX(L,S[w*o]),o>=2&&g.setY(L,S[w*o+1]),o>=3&&g.setZ(L,S[w*o+2]),o>=4&&g.setW(L,S[w*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=f}return g})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],n=this.textureLoader;if(a.uri){let s=i.manager.getHandler(a.uri);s!==null&&(n=s)}return this.loadTextureImage(e,r,n)}loadTextureImage(e,t,i){let r=this,a=this.json,n=a.textures[e],s=a.images[t],o=(s.uri||s.bufferView)+":"+n.sampler;if(this.textureCache[o])return this.textureCache[o];let l=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=n.name||s.name||"",h.name===""&&typeof s.uri=="string"&&s.uri.startsWith("data:image/")===!1&&(h.name=s.uri);let c=(a.samplers||{})[n.sampler]||{};return h.magFilter=qh[c.magFilter]||Qt,h.minFilter=qh[c.minFilter]||ki,h.wrapS=Yh[c.wrapS]||oa,h.wrapT=Yh[c.wrapT]||oa,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ht&&h.minFilter!==Qt,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[o]=l,l}loadImageSource(e,t){let i=this,r=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(c=>c.clone());let n=r.images[e],s=self.URL||self.webkitURL,o=n.uri||"",l=!1;if(n.bufferView!==void 0)o=i.getDependency("bufferView",n.bufferView).then(function(c){l=!0;let u=new Blob([c],{type:n.mimeType});return o=s.createObjectURL(u),o});else if(n.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(o).then(function(c){return new Promise(function(u,d){let f=u;t.isImageBitmapLoader===!0&&(f=function(_){let g=new Wt(_);g.needsUpdate=!0,u(g)}),t.load(ka.resolveURL(c,a.path),f,void 0,d)})}).then(function(c){return l===!0&&s.revokeObjectURL(o),wi(c,n),c.userData.mimeType=n.mimeType||Y_(n.uri),c}).catch(function(c){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),c});return this.sourceCache[e]=h,h}assignTexture(e,t,i,r){let a=this;return this.getDependency("texture",i.index).then(function(n){if(!n)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(n=n.clone(),n.channel=i.texCoord),a.extensions[$e.KHR_TEXTURE_TRANSFORM]){let s=i.extensions!==void 0?i.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(s){let o=a.associations.get(n);n=a.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(n,s),a.associations.set(n,o)}}return r!==void 0&&(n.colorSpace=r),e[t]=n,n})}assignFinalMaterial(e){let t=e.geometry,i=e.material,r=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,n=t.attributes.normal===void 0;if(e.isPoints){let s="PointsMaterial:"+i.uuid,o=this.cache.get(s);o||(o=new Oc,Ci.prototype.copy.call(o,i),o.color.copy(i.color),o.map=i.map,o.sizeAttenuation=!1,this.cache.add(s,o)),i=o}else if(e.isLine){let s="LineBasicMaterial:"+i.uuid,o=this.cache.get(s);o||(o=new Nc,Ci.prototype.copy.call(o,i),o.color.copy(i.color),o.map=i.map,this.cache.add(s,o)),i=o}if(r||a||n){let s="ClonedMaterial:"+i.uuid+":";r&&(s+="derivative-tangents:"),a&&(s+="vertex-colors:"),n&&(s+="flat-shading:");let o=this.cache.get(s);o||(o=i.clone(),a&&(o.vertexColors=!0),n&&(o.flatShading=!0),r&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(s,o),this.associations.set(o,this.associations.get(i))),i=o}e.material=i}getMaterialType(){return ma}loadMaterial(e){let t=this,i=this.json,r=this.extensions,a=i.materials[e],n,s={},o=a.extensions||{},l=[];if(o[$e.KHR_MATERIALS_UNLIT]){let c=r[$e.KHR_MATERIALS_UNLIT];n=c.getMaterialType(),l.push(c.extendParams(s,a,t))}else{let c=a.pbrMetallicRoughness||{};if(s.color=new Fe(1,1,1),s.opacity=1,Array.isArray(c.baseColorFactor)){let u=c.baseColorFactor;s.color.setRGB(u[0],u[1],u[2],Vt),s.opacity=u[3]}c.baseColorTexture!==void 0&&l.push(t.assignTexture(s,"map",c.baseColorTexture,bt)),s.metalness=c.metallicFactor!==void 0?c.metallicFactor:1,s.roughness=c.roughnessFactor!==void 0?c.roughnessFactor:1,c.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(s,"metalnessMap",c.metallicRoughnessTexture)),l.push(t.assignTexture(s,"roughnessMap",c.metallicRoughnessTexture))),n=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,s)})))}a.doubleSided===!0&&(s.side=gt);let h=a.alphaMode||js.OPAQUE;if(h===js.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,h===js.MASK&&(s.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&n!==li&&(l.push(t.assignTexture(s,"normalMap",a.normalTexture)),s.normalScale=new ze(1,1),a.normalTexture.scale!==void 0)){let c=a.normalTexture.scale;s.normalScale.set(c,c)}if(a.occlusionTexture!==void 0&&n!==li&&(l.push(t.assignTexture(s,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&n!==li){let c=a.emissiveFactor;s.emissive=new Fe().setRGB(c[0],c[1],c[2],Vt)}return a.emissiveTexture!==void 0&&n!==li&&l.push(t.assignTexture(s,"emissiveMap",a.emissiveTexture,bt)),Promise.all(l).then(function(){let c=new n(s);return a.name&&(c.name=a.name),wi(c,a),t.associations.set(c,{materials:e}),a.extensions&&yr(r,c,a),c})}createUniqueName(e){let t=mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,r=this.primitiveCache;function a(s){return i[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(s,t).then(function(o){return Kh(o,s,t)})}let n=[];for(let s=0,o=e.length;s<o;s++){let l=e[s],h=q_(l),c=r[h];if(c)n.push(c.promise);else{let u;l.extensions&&l.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?u=a(l):u=Kh(new Ti,l,t),r[h]={primitive:l,promise:u},n.push(u)}}return Promise.all(n)}loadMesh(e){let t=this,i=this.json,r=this.extensions,a=i.meshes[e],n=a.primitives,s=[];for(let o=0,l=n.length;o<l;o++){let h=n[o].material===void 0?W_(this.cache):this.getDependency("material",n[o].material);s.push(h)}return s.push(t.loadGeometries(n)),Promise.all(s).then(function(o){let l=o.slice(0,o.length-1),h=o[o.length-1],c=[];for(let d=0,f=h.length;d<f;d++){let _=h[d],g=n[d],m,p=l[d];if(g.mode===ni.TRIANGLES||g.mode===ni.TRIANGLE_STRIP||g.mode===ni.TRIANGLE_FAN||g.mode===void 0)m=a.isSkinnedMesh===!0?new jd(_,p):new ot(_,p),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===ni.TRIANGLE_STRIP?m.geometry=Xh(m.geometry,cc):g.mode===ni.TRIANGLE_FAN&&(m.geometry=Xh(m.geometry,No));else if(g.mode===ni.LINES)m=new Jd(_,p);else if(g.mode===ni.LINE_STRIP)m=new ll(_,p);else if(g.mode===ni.LINE_LOOP)m=new ep(_,p);else if(g.mode===ni.POINTS)m=new tp(_,p);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&j_(m,a),m.name=t.createUniqueName(a.name||"mesh_"+e),wi(m,a),g.extensions&&yr(r,m,g),t.assignFinalMaterial(m),c.push(m)}for(let d=0,f=c.length;d<f;d++)t.associations.set(c[d],{meshes:e,primitives:d});if(c.length===1)return a.extensions&&yr(r,c[0],a),c[0];let u=new xi;a.extensions&&yr(r,u,a),t.associations.set(u,{meshes:e});for(let d=0,f=c.length;d<f;d++)u.add(c[d]);return u})}loadCamera(e){let t,i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Ot(tt.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new en(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),wi(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let r=0,a=t.joints.length;r<a;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){let a=r.pop(),n=r,s=[],o=[];for(let l=0,h=n.length;l<h;l++){let c=n[l];if(c){s.push(c);let u=new Be;a!==null&&u.fromArray(a.array,l*16),o.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Yd(s,o)})}loadAnimation(e){let t=this.json,i=this,r=t.animations[e],a=r.name?r.name:"animation_"+e,n=[],s=[],o=[],l=[],h=[];for(let c=0,u=r.channels.length;c<u;c++){let d=r.channels[c],f=r.samplers[d.sampler],_=d.target,g=_.node,m=r.parameters!==void 0?r.parameters[f.input]:f.input,p=r.parameters!==void 0?r.parameters[f.output]:f.output;_.node!==void 0&&(n.push(this.getDependency("node",g)),s.push(this.getDependency("accessor",m)),o.push(this.getDependency("accessor",p)),l.push(f),h.push(_))}return Promise.all([Promise.all(n),Promise.all(s),Promise.all(o),Promise.all(l),Promise.all(h)]).then(function(c){let u=c[0],d=c[1],f=c[2],_=c[3],g=c[4],m=[];for(let x=0,y=u.length;x<y;x++){let b=u[x],S=d[x],w=f[x],R=_[x],L=g[x];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let E=i._createAnimationTracks(b,S,w,R,L);if(E)for(let M=0;M<E.length;M++)m.push(E[M])}let p=new fp(a,void 0,m);return wi(p,r),p})}createNodeMesh(e){let t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(a){let n=i._getNodeRef(i.meshCache,r.mesh,a);return r.weights!==void 0&&n.traverse(function(s){if(s.isMesh)for(let o=0,l=r.weights.length;o<l;o++)s.morphTargetInfluences[o]=r.weights[o]}),n})}loadNode(e){let t=this.json,i=this,r=t.nodes[e],a=i._loadNodeShallow(e),n=[],s=r.children||[];for(let l=0,h=s.length;l<h;l++)n.push(i.getDependency("node",s[l]));let o=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([a,Promise.all(n),o]).then(function(l){let h=l[0],c=l[1],u=l[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,K_)});for(let d=0,f=c.length;d<f;d++)h.add(c[d]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],n=a.name?r.createUniqueName(a.name):"",s=[],o=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return o&&s.push(o),a.camera!==void 0&&s.push(r.getDependency("camera",a.camera).then(function(l){return r._getNodeRef(r.cameraCache,a.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){s.push(l)}),this.nodeCache[e]=Promise.all(s).then(function(l){let h;if(a.isBone===!0?h=new Ic:l.length>1?h=new xi:l.length===1?h=l[0]:h=new Mt,h!==l[0])for(let c=0,u=l.length;c<u;c++)h.add(l[c]);if(a.name&&(h.userData.name=a.name,h.name=n),wi(h,a),a.extensions&&yr(i,h,a),a.matrix!==void 0){let c=new Be;c.fromArray(a.matrix),h.applyMatrix4(c)}else a.translation!==void 0&&h.position.fromArray(a.translation),a.rotation!==void 0&&h.quaternion.fromArray(a.rotation),a.scale!==void 0&&h.scale.fromArray(a.scale);if(!r.associations.has(h))r.associations.set(h,{});else if(a.mesh!==void 0&&r.meshCache.refs[a.mesh]>1){let c=r.associations.get(h);r.associations.set(h,{...c})}return r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],r=this,a=new xi;i.name&&(a.name=r.createUniqueName(i.name)),wi(a,i),i.extensions&&yr(t,a,i);let n=i.nodes||[],s=[];for(let o=0,l=n.length;o<l;o++)s.push(r.getDependency("node",n[o]));return Promise.all(s).then(function(o){for(let h=0,c=o.length;h<c;h++)a.add(o[h]);let l=h=>{let c=new Map;for(let[u,d]of r.associations)(u instanceof Ci||u instanceof Wt)&&c.set(u,d);return h.traverse(u=>{let d=r.associations.get(u);d!=null&&c.set(u,d)}),c};return r.associations=l(a),a})}_createAnimationTracks(e,t,i,r,a){let n=[],s=e.name?e.name:e.uuid,o=[];tr[a.path]===tr.weights?e.traverse(function(u){u.morphTargetInfluences&&o.push(u.name?u.name:u.uuid)}):o.push(s);let l;switch(tr[a.path]){case tr.weights:l=ca;break;case tr.rotation:l=ua;break;case tr.translation:case tr.scale:l=da;break;default:i.itemSize===1?l=ca:l=da;break}let h=r.interpolation!==void 0?V_[r.interpolation]:Ya,c=this._getArrayFromAccessor(i);for(let u=0,d=o.length;u<d;u++){let f=new l(o[u]+"."+tr[a.path],t.array,c,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(f),n.push(f)}return n}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=qo(t.constructor),r=new Float32Array(t.length);for(let a=0,n=t.length;a<n;a++)r[a]=t[a]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(t){let i=this instanceof ua?G_:nu;return new i(this.times,this.values,this.getValueSize()/3,t)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function $_(e,t,i){let r=t.attributes,a=new Yi;if(r.POSITION!==void 0){let o=i.json.accessors[r.POSITION],l=o.min,h=o.max;if(l!==void 0&&h!==void 0){if(a.set(new U(l[0],l[1],l[2]),new U(h[0],h[1],h[2])),o.normalized){let c=qo(ra[o.componentType]);a.min.multiplyScalar(c),a.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let n=t.targets;if(n!==void 0){let o=new U,l=new U;for(let h=0,c=n.length;h<c;h++){let u=n[h];if(u.POSITION!==void 0){let d=i.json.accessors[u.POSITION],f=d.min,_=d.max;if(f!==void 0&&_!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(_[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(_[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(_[2]))),d.normalized){let g=qo(ra[d.componentType]);l.multiplyScalar(g)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(o)}e.boundingBox=a;let s=new Ei;a.getCenter(s.center),s.radius=a.min.distanceTo(a.max)/2,e.boundingSphere=s}function Kh(e,t,i){let r=t.attributes,a=[];function n(s,o){return i.getDependency("accessor",s).then(function(l){e.setAttribute(o,l)})}for(let s in r){let o=jo[s]||s.toLowerCase();o in e.attributes||a.push(n(r[s],o))}if(t.indices!==void 0&&!e.index){let s=i.getDependency("accessor",t.indices).then(function(o){e.setIndex(o)});a.push(s)}return Qe.workingColorSpace!==Vt&&"COLOR_0"in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Qe.workingColorSpace}" not supported.`),wi(e,t),$_(e,t,i),Promise.all(a).then(function(){return t.targets!==void 0?X_(e,t.targets,i):e})}var Yo=class su extends ot{constructor(t,i={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ot;let r=this,a=i.color!==void 0?new Fe(i.color):new Fe(8355711),n=i.textureWidth||512,s=i.textureHeight||512,o=i.clipBias||0,l=i.shader||su.ReflectorShader,h=i.multisample!==void 0?i.multisample:4,c=new zi,u=new U,d=new U,f=new U,_=new Be,g=new U(0,0,-1),m=new et,p=new U,x=new U,y=new et,b=new Be,S=this.camera,w=new qi(n,s,{samples:h,type:cr}),R=new dt({name:l.name!==void 0?l.name:"unspecified",uniforms:wc.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});R.uniforms.tDiffuse.value=w.texture,R.uniforms.color.value=a,R.uniforms.textureMatrix.value=b,this.material=R,this.onBeforeRender=function(L,E,M){if(d.setFromMatrixPosition(r.matrixWorld),f.setFromMatrixPosition(M.matrixWorld),_.extractRotation(r.matrixWorld),u.set(0,0,1),u.applyMatrix4(_),p.subVectors(d,f),p.dot(u)>0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),_.extractRotation(M.matrixWorld),g.set(0,0,-1),g.applyMatrix4(_),g.add(f),x.subVectors(d,g),x.reflect(u).negate(),x.add(d),S.position.copy(p),S.up.set(0,1,0),S.up.applyMatrix4(_),S.up.reflect(u),S.lookAt(x),S.far=M.far,S.updateMatrixWorld(),S.projectionMatrix.copy(M.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(S.projectionMatrix),b.multiply(S.matrixWorldInverse),b.multiply(r.matrixWorld),c.setFromNormalAndCoplanarPoint(u,d),c.applyMatrix4(S.matrixWorldInverse),m.set(c.normal.x,c.normal.y,c.normal.z,c.constant);let A=S.projectionMatrix;y.x=(Math.sign(m.x)+A.elements[8])/A.elements[0],y.y=(Math.sign(m.y)+A.elements[9])/A.elements[5],y.z=-1,y.w=(1+A.elements[10])/A.elements[14],m.multiplyScalar(2/m.dot(y)),A.elements[2]=m.x,A.elements[6]=m.y,A.elements[10]=m.z+1-o,A.elements[14]=m.w,r.visible=!1;let F=L.getRenderTarget(),H=L.xr.enabled,G=L.shadowMap.autoUpdate;L.xr.enabled=!1,L.shadowMap.autoUpdate=!1,L.setRenderTarget(w),L.state.buffers.depth.setMask(!0),L.autoClear===!1&&L.clear(),L.render(E,S),L.xr.enabled=H,L.shadowMap.autoUpdate=G,L.setRenderTarget(F);let O=M.viewport;O!==void 0&&L.state.viewport(O),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),r.material.dispose()}}};Yo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Jr=document.querySelector("#load"),sr=[[[0,1.48,31.6],[0,2.65,0],29.1],[[23,2.1,16],[3.75,5.55,-7],24.5],[[-3,6.4,1],[-5.8,7.7,-10.6],43],[[12.7,2.9,21.3],[.14,-.72,0],35],[[-4.42,1.78,4.95],[-.09,.8,0],49],[[5.41,1.06,5.19],[.15,.89,0],53],[[13,33,15],[0,1,-1],25],[[-2.68,1.59,-1.02],[.45,1.02,.95],23.5],[[-1.72,2.16,-5.68],[.18,1.33,1],23.2],[[-2.18,3.08,1.77],[-.06,.89,.119],47],[[1.99,1.58,2.37],[.675,.831,.317],61],[[6.1,.37,-2.25],[-4.2,6.26,-6.3],24]],Vi={value:0},ou={value:1};function Q_(e){let t=[];e.updateMatrixWorld(!0),e.traverse(n=>{if(!n.isMesh||!n.name.startsWith("S10_Shaft"))return;let s=n.getWorldPosition(new U);t.push(s.x,s.y,s.z)});let i=new tn().copy(new Ft(2,2));i.setAttribute("fixture",new Jt(new Float32Array(t),3)),i.instanceCount=t.length/3;let r=new dt({depthWrite:!1,transparent:!0,blending:Rr,vertexShader:`attribute vec3 fixture;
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
    }`}),a=new ot(i,r);a.frustumCulled=!1,a.name="SpotlightHalos",e.add(a)}var Ko=()=>{Jr.hidden=!1,Jr.innerHTML='\u4E09\u7EF4\u753B\u9762\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u4F7F\u7528\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u7684 Edge \u6216 Chrome\u3002\u3000<a href="/front.png">\u770B\u6B63\u9762\u56FE</a>\u3000<a href="/stands.png">\u770B\u770B\u53F0\u56FE</a>'};function vl(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}function J_(e,t){let i=[],r=[],a=[],n=vl(81),s=t?[[.52,24e-5,.003],[.91,62e-5,.005],[1,.0011,.009],[1,.002,.011]]:[[.84,.026,.049],[1,.057,.075],[1,.175,.064],[1,.68,.35]];e.updateMatrixWorld(!0);let o=new U,l=new U;e.traverse(d=>{if(!d.isMesh||!d.material.name.startsWith("Lantern_"))return;d.visible=!1;let f=+d.material.name.slice(-1),{index:_,attributes:{position:g}}=d.geometry;for(let m=0;m<_.count;m+=6){let p=new Set(_.array.subarray(m,m+6));l.set(0,0,0);for(let y of p)l.add(o.fromBufferAttribute(g,y));l.multiplyScalar(1/p.size);let x=o.distanceTo(l);l.applyMatrix4(d.matrixWorld),i.push(...l.toArray()),r.push(...s[f]),a.push(n()*6.28,x,n(),(.48+.55*n())*(f===0?.76:1))}});let h=new tn().copy(new Ft(2,2));h.setAttribute("centre",new Jt(new Float32Array(i),3)),h.setAttribute("tint",new Jt(new Float32Array(r),3)),h.setAttribute("lamp",new Jt(new Float32Array(a),4)),h.instanceCount=i.length/3;let c=new dt({uniforms:{time:Vi,sea:ou,modern:{value:t}},depthWrite:!1,transparent:!0,blending:Rr,vertexShader:`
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
      }`}),u=new ot(h,c);u.frustumCulled=!1,u.renderOrder=2,u.name="AudienceLights",e.add(u)}function e1(e,t){let i=vl(1216),r=new tn().copy(new Ft(1,1,6,2)),a=[],n=[];for(let l=0;l<(t?1280:885);l++){let h=(i()+i()+i()-1.5)*(t?5.4:4.98);a.push(h,i(),(i()-.49)*6.6,i()),n.push(.33+i()*.42,i()*6.28,t?.035+i()**2*.071:.048+i()**2*.089,i())}r.setAttribute("start",new Jt(new Float32Array(a),4)),r.setAttribute("motion",new Jt(new Float32Array(n),4)),r.instanceCount=a.length/4;let s=new dt({side:gt,uniforms:{time:Vi,modern:{value:t}},vertexShader:`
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
       }`}),o=new ot(r,s);o.frustumCulled=!1,o.layers.set(1),e.add(o)}function t1(e){let t={...Yo.ReflectorShader,vertexShader:`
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
      }`},i=new Yo(new Ft(9.916,5.916),{textureWidth:640,textureHeight:480,multisample:0,shader:t,clipBias:1e-4});i.rotation.x=-Math.PI/2,i.position.y=.001;let r=i.onBeforeRender.bind(i),a=new Be,n=new Be;i.onBeforeRender=(s,o,l)=>{a.equals(l.matrixWorld)&&n.equals(l.projectionMatrix)&&!i.forceUpdate||(a.copy(l.matrixWorld),n.copy(l.projectionMatrix),r(s,o,l))},e.add(i)}function i1(e){let t=e.emissiveMap;return t.anisotropy=8,new dt({uniforms:{plate:{value:t},gain:{value:e.name==="LED_0"?1.34:1.2}},vertexShader:`varying vec2 v;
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
      }`})}function r1(e){let t=e.geometry;t.computeBoundingBox();let i=-t.boundingBox.min.y,r=e.material.name==="Pearl",a=r?i:i*1.32,n=r?2.42:.39;return t.boundingSphere=new Ei(new U(0,-a*.5,0),a*.5+n*2),new dt({side:kt,transparent:!0,depthWrite:!1,blending:Rr,uniforms:{extent:{value:a},radius:{value:n},power:{value:r?.053:.152}},vertexShader:`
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
      }`})}function a1(e,t,i){return new dt({transparent:!0,depthWrite:!1,blending:Rr,uniforms:{modern:{value:i},amount:{value:e.name==="Pearl"?.045:.104},soft:{value:t}},vertexShader:`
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
      }`})}function n1(e,t,i,r){let a=e.getContext(),n=a.getInternalformatParameter(a.RENDERBUFFER,a.RGBA16F,a.SAMPLES),s=new qi(1,1,{type:cr,samples:n.length?2:0,depthTexture:new hl(1,1,hr)}),o=new ze,l=new Jn,h=new en(-1,1,1,-1,0,1),c={picture:{value:s.texture},depthMap:{value:s.depthTexture},clip:{value:new ze(i.near,i.far)},resolution:{value:o},focus:{value:7},aperture:{value:0}},u=new dt({depthTest:!1,depthWrite:!1,uniforms:c,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
      }`});return l.add(new ot(new Ft(2,2),u)),()=>{var _;e.getDrawingBufferSize(o),s.setSize(o.x,o.y);let d=Math.max(.26,i.position.distanceTo(r.target));c.focus.value=d*(1-.14*tt.smoothstep(d,3.15,3.45)*(1-tt.smoothstep(d,3.85,4.6)));let f=tt.smoothstep;c.aperture.value=(_=i.userData.aperture)!=null?_:5+3.5*f(d,1.7,2.3)+3.5*f(d,3.7,4.3)-8*f(d,8,10),e.setRenderTarget(s);try{e.render(t,i)}finally{e.setRenderTarget(null)}e.render(l,h)}}function s1(e){let t=vl(722),i=[],r=[];function a(l,h,c,u,d,f,_){i.push(l,h,c,t()*6.28),r.push(u,d,f,_)}for(let l=0;l<24;l++)a(t()*14-7,-1.51+t()*.24,t()*8-4,1.55+t()*2.7,.29+t()*.32,.008+t()*.016,0);for(let l=0;l<16;l++){let h=t()*4.8;a((t()-.5)*4+h*.32,h+1.62,-1.8-h*.5,1.3+t()*2.35,1.35+t()*1.22,.012+t()*.029,1)}for(let l of[-1,1])for(let h=0;h<8;h++){let c=h*1.51;a(l*(c*.68+.55),c+1.4,-1.4-.55*c,2.34-c*.078,1.89,.031,1)}a(0,1.88,-2.3,2,2,.21,2),a(-.66,1.41,-2.45,.47,.45,.59,2);let n=new tn().copy(new Ft(2,2));n.setAttribute("seed",new Jt(new Float32Array(i),4)),n.setAttribute("setting",new Jt(new Float32Array(r),4)),n.instanceCount=i.length/4;let s=new dt({depthWrite:!1,transparent:!0,blending:Rr,uniforms:{time:Vi},vertexShader:`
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
    }`}),o=new ot(n,s);o.frustumCulled=!1,o.renderOrder=3,o.layers.set(1),e.add(o)}function o1(){return new dt({side:gt,vertexShader:`varying vec3 p;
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
      }`})}function l1(e,t){return new dt({side:gt,uniforms:{deck:{value:t},edge:{value:e.name==="Riser foil"}},vertexShader:`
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
      }`})}function lu(e,t){let i=new Pc(256,{type:t.extensions.has("EXT_color_buffer_float")?cr:Mi}),r=new Rc(.1,130,i);r.position.set(0,1.1,0);let a=new Jn;a.background=new Fe(1116952),a.add(new Xc(16771036,7682372,1.04)),e.updateMatrixWorld(!0);let n=[];e.traverse(s=>{if(!s.isMesh)return;if(/^S0[234]_/.test(s.name)){s.material.isMeshStandardMaterial&&s.material.envMapIntensity>0&&n.push(s.material);return}if(!s.visible||s.isReflector||!s.layers.test(r.layers))return;let o=new ot(s.geometry,s.material);o.matrix.copy(s.matrixWorld),o.matrixAutoUpdate=!1,o.frustumCulled=s.frustumCulled,a.add(o)});for(let[s,o,l,h,c,u]of[[-2.5,4.8,-1,5,.19,4.2],[1,5,2,4,.38,2.2],[-3,2.4,3,.39,2,2.8],[3,2.1,-2,.31,2.7,3.1]]){let d=new ot(new Ft(h,c),new li({side:gt}));d.material.color.setRGB(u,u*.94,u*.9),d.position.set(s,o,l),d.lookAt(r.position),a.add(d)}r.update(t,a);for(let s of n)s.envMap=i.texture,s.needsUpdate=!0;for(let s of a.children)s.isMesh&&s.geometry.type==="PlaneGeometry"&&(s.geometry.dispose(),s.material.dispose());e.userData.environment=i}function h1(e,t){if(t.envMapIntensity=0,t.name==="Poppy | lacquer"&&(t=new bi({color:12256279,metalness:.19,roughness:.23,clearcoat:1,clearcoatRoughness:.073,envMapIntensity:1.32,side:gt}),e.material=t),t.name==="Lid"||t.name==="Acrylic | proxy"){let r=t.name==="Lid";t.color.setRGB(.32,.412,.59),t.emissive.setRGB(.032,.046,.057),t.opacity=r?.084:.131,t.metalness=.35,t.roughness=.094,t.envMapIntensity=1.55,t.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`
        float fresnel=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),3.);
        float light=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
        diffuseColor.a=clamp(diffuseColor.a+fresnel*.42+.22*smoothstep(.44,1.5,light),0.,.82);
        outgoingLight+=vec3(.19,.24,.33)*fresnel;
        #include <opaque_fragment>`)},e.renderOrder=r?5:4}t.name==="Silver edge"&&(t.emissiveIntensity=.84,t.metalness=.62,t.envMapIntensity=2),t.name==="Dew"&&(t.envMapIntensity=1.9,t.metalness=.71,t.roughness=.113,t.emissive.setRGB(.144,.185,.249)),["Chrome","Satin gold","Music wire","Ebony","Aged brass","Ivory keys"].includes(t.name)&&(t.envMapIntensity=1.44),t.name==="Leather"&&(t.roughness=.48,t.envMapIntensity=.59);let i=t.name.startsWith("Leaf ");(i||t.name.startsWith("Silk "))&&(t.roughness=i?.47:.565,i?t.color.multiply(new Fe(.57,.84,.94)):t.color.multiply(new Fe(1.14,.83,.85)),t.customProgramCacheKey=()=>i?"fine-leaf":"fine-rose",t.onBeforeCompile=r=>{r.uniforms.swayTime=Vi,r.vertexShader=`uniform float swayTime; varying vec2 detailUV;
`+r.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
detailUV=uv;`),i&&(r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float air=sin(position.x*3.1+position.y*4.9+swayTime*1.3)+.51*cos(position.z*8.3+swayTime*2.06);
        float roomAboveDeck=smoothstep(.008,.035,position.y);
        transformed+=normal*air*.0031*uv.y*uv.y*roomAboveDeck;
      `)),r.fragmentShader=`varying vec2 detailUV;
`+r.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float u=abs(2.*detailUV.x-1.);
        float t=detailUV.y;
        ${i?`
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
        #include <opaque_fragment>`)})}var Ys=[{name:"\u82B1\u85E4",start:0,view:10,portrait:1.85,from:[[1.36,1.28,1.49],[.658,1.055,.32],76],to:sr[10]},{name:"\u94A2\u7434",start:6,view:4,portrait:1.38,from:[[-3.5,1.48,3.18],[-.09,.94,.08],46],to:[[-4.48,1.77,5.95],[-.1,.89,0],48]},{name:"\u76DB\u653E",start:13,view:0,portrait:1.05,from:[[0,.65,20.2],[0,2.35,0],26],to:sr[0]},{name:"\u56DE\u671B",start:19,view:8,portrait:1.46,from:sr[7],to:sr[8]}];function c1(e,t,i,r){let[a,n,s]=i.from,[o,l,h]=i.to,c=tt.smoothstep(r,0,1),u=(_,g)=>tt.lerp(_,g,c),d=e.position;if(d.set(u(a[0],o[0]),u(a[1],o[1]),u(a[2],o[2])),i.view===8){let _=u(Math.hypot(a[0],a[2]),Math.hypot(o[0],o[2])),g=u(Math.atan2(a[2],a[0]),Math.atan2(o[2],o[0]));d.x=_*Math.cos(g),d.z=_*Math.sin(g)}t.set(u(n[0],l[0]),u(n[1],l[1]),u(n[2],l[2])),e.lookAt(t);let f=1-tt.smoothstep(e.aspect,.55,1.35);return u(s,h)*tt.lerp(1,i.portrait,f)}function hu(){let e=new Qc({antialias:!0,alpha:!1,powerPreference:"default"});document.body.prepend(e.domElement),e.toneMapping=ec,e.toneMappingExposure=1.04,e.setClearColor(328456),e.shadowMap.enabled=!0,e.shadowMap.type=Qh,e.shadowMap.autoUpdate=!1;let t=new Jn,i=new Ot(40,1,.04,160);i.layers.enable(1);let r=new n_(i,e.domElement);r.minDistance=.26,r.maxDistance=65,r.maxPolarAngle=Math.PI*.91,r.zoomSpeed=1.25;let a=new Xc(16771816,6570822,.49),n=new jc(16771287,1.22);n.position.set(-4,8,6),n.castShadow=!0,Object.assign(n.shadow.camera,{left:-5.5,right:5.5,top:5,bottom:-5,near:1,far:21}),n.shadow.mapSize.set(1024,1024),n.shadow.normalBias=.007;let s=new zo(14344191,47,9);s.position.set(1,4,-2);let o=new zo(16767942,34,8);o.position.set(-2,4,2),t.add(a,n,s,o);let l=e.extensions.has("EXT_color_buffer_float")&&e.extensions.has("OES_texture_float_linear")?n1(e,t,i,r):null;function h(){let d=i.position,f=Math.max(Math.abs(d.x)-5,Math.abs(d.z)-3);if(i.userData.here)return;let _=tt.lerp(.078,-2,tt.smoothstep(f,0,1.35));d.y<_&&(d.y=_,i.lookAt(r.target))}function c(d){h(),d!=null&&d.userData.modern&&l?l():e.render(t,i)}function u(d,f,_,g,m){return d.userData.detail=g,d.userData.modern=_,d.userData.live=f,d.traverse(p=>{if(!p.isMesh)return;let x=p.material;if(p.name.startsWith("S10_Shaft")){p.material=m?r1(p):a1(x,f,_);return}if(_){if(x.name==="Riser satin"||x.name==="Riser foil"){p.material=l1(x,p.name==="S01_Deck");return}if(x.name==="Footlights"){p.material=new li({color:16772071});return}if(x.name==="Lift line"&&(x.emissive.setRGB(1,.88,.82),x.emissiveIntensity=2.7),x.name==="Apron slate"){p.material=o1();return}x.name==="Stage rail"&&(x.emissiveIntensity=.36),x.name==="Stage line"&&(x.emissiveIntensity=.55),x.name==="Stage skirt"&&(x.emissive.setRGB(.012,.004,.012),x.emissiveIntensity=.6)}if(f){if(x.name==="Paper"){p.visible=!1;return}if(x.name.startsWith("LED_")){p.material=i1(x);return}if(x.name==="Dew"&&(x.emissive.setRGB(.26,.29,.4),x.roughness=.19,x.metalness=.43),x.name==="Lid"&&(x.color.setRGB(.41,.52,.67),x.emissive.setRGB(.18,.22,.32),x.roughness=.16,x.opacity=.118,p.renderOrder=4),x.name==="Balcony"){p.material=new dt({side:gt,vertexShader:`varying vec3 p;
              void main(){p=(modelMatrix*vec4(position,1.)).xyz;
              gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,uniforms:{modernLighting:{value:_}},fragmentShader:`varying vec3 p;
              uniform bool modernLighting;
              void main(){
                float az=atan(p.x,(p.z-2.)/1.14);
                float beams=pow(max(.0,cos(az*58.)),13.);
                float canopy=smoothstep(15.5,17.,p.y);
                float value=p.y>15.?(.12+.78*(1.-canopy))*(1.-.73*beams):.31;
                gl_FragColor=vec4((modernLighting?vec3(.057,.0003,.0011):vec3(.30,.035,.066))*value,1.);
              }`});return}if(p.name==="S01_Floor"||x.name==="Seat"||x.name==="Terrace"){p.material=new li({color:x.name==="Seat"?1574671:591115,side:gt});return}}x.side=gt,x.transparent&&(x.depthWrite=!1,x.forceSinglePass=!0),x.name==="Acrylic | proxy"&&(x.opacity=f?.104:.18,x.emissive.setRGB(.28,.33,.43),x.polygonOffset=!0,x.polygonOffsetFactor=-1,x.polygonOffsetUnits=-1),x.name==="Bell glass"&&(x.opacity=.042),x.name==="Rose | LED"&&(x.color.setRGB(.68,.001,.006),x.roughness=.44,x.metalness=.1),x.name==="Petal crimson"&&(x.emissive.setRGB(.46,.009,.004),x.color.setRGB(.26,.002,.003)),(x.name==="Ruby"||x.name.startsWith("Red dots"))&&(x.toneMapped=!1),x.name==="Poppy | lacquer"&&(x.metalness=.22,x.roughness=.32,x.color.setRGB(.4,.003,.008)),(x.name==="Obsidian"||x.name==="Display velvet")&&(x.roughness=.72),x.name==="Aged brass"&&(x.metalness=.43,x.emissive.setRGB(.036,.013,.002)),x.name==="Footlights"&&(x.emissive.setRGB(1,.61,.26),x.emissiveIntensity=1.2,x.color.setRGB(.34,.15,.05)),x.name==="Gold leaf"&&x.emissive.setRGB(.029,.038,.008),x.name==="Ruby"&&(x.emissiveIntensity=1.4),x.name==="Brushed copper"&&(x.metalness=.15),x.name==="Paper"&&(x.emissiveIntensity=.64),g&&/^S0[234]/.test(p.name)&&h1(p,x),/^S0[234]/.test(p.name)&&!x.transparent&&(p.castShadow=!0),p.receiveShadow=/^S0[1234]/.test(p.name)}),f&&(Q_(d),J_(d,_),e1(d,_),t1(d)),_&&s1(d),g&&lu(d,e),d}return{r:e,scene:t,camera:i,controls:r,paint:c,prepare:u}}function u1(){let{r:e,scene:t,camera:i,controls:r,paint:a,prepare:n}=hu(),s=()=>a(h),o,l=0,h,c=0,u=0,d=document.querySelector("#pause"),f=!matchMedia("(prefers-reduced-motion: reduce)").matches;function _(){d.textContent=f?"\u6682\u505C\u52A8\u6001":"\u64AD\u653E\u52A8\u6001",d.hidden=l>3}let g=document.querySelector("#watch"),m=document.querySelector("#film"),p=document.querySelector("#playFilm"),x=document.querySelector("#seekFilm"),y=document.querySelector("#chapter"),b=document.querySelector("#filmTime"),S=Number(x.max),w=B=>"0:"+String(Math.floor(B)).padStart(2,"0"),R=null,L;function E(){m.classList.remove("quiet"),clearTimeout(L),R!=null&&R.running&&(L=setTimeout(()=>m.classList.add("quiet"),2400))}function M(B){R.running=B,u=0,p.textContent=B?"\u6682\u505C":R.at===S?"\u91CD\u64AD":"\u7EE7\u7EED",E(),O()}function A(B){i.fov=360/Math.PI*Math.atan(18/B/Math.min(i.aspect,1.65)*1.055),i.updateProjectionMatrix()}function F(){var oe,Re;let{at:B}=R,ee=Ys.findLastIndex(Oe=>Oe.start<=B),I=Ys[ee],K=(Re=(oe=Ys[ee+1])==null?void 0:oe.start)!=null?Re:S,ie=(B-I.start)/(K-I.start),me=c1(i,r.target,I,ie);A(me),Vi.value=B,e.domElement.style.opacity=B<1.1?String(.18+.82*tt.smoothstep(B,0,1.1)):"",y.textContent!==I.name&&(y.textContent=I.name),x.value=String(B),x.style.setProperty("--at",100*B/S+"%");let P=w(B)+" / "+w(S);b.textContent!==P&&(b.textContent=P,x.setAttribute("aria-valuetext",P)),R.focal=me,R.view=I.view}g.onclick=()=>{R||l!==0||!Jr.hidden||(R={at:0,eye:i.position.clone(),target:r.target.clone(),time:Vi.value},r.enabled=!1,document.body.classList.add("screening"),m.hidden=!1,M(!0),F(),g.matches(":focus-visible")&&p.focus({preventScroll:!0}))};function H(B){if(!R)return;B&&F();let ee=R;R=null,clearTimeout(L),m.hidden=!0,document.body.classList.remove("screening"),e.domElement.style.opacity="",B?($(ee.view),X=ee.focal):(i.position.copy(ee.eye),r.target.copy(ee.target),Vi.value=ee.time),r.enabled=!0,r.update(),u=0,Z(),g.focus({preventScroll:!0})}document.querySelector("#exitFilm").onclick=()=>H(!1),document.querySelector("#stay").onclick=()=>H(!0),p.onclick=()=>{R.at===S&&(R.at=0),M(!R.running)},x.oninput=()=>{R.at=x.valueAsNumber,M(!1)},e.domElement.addEventListener("click",()=>{R&&p.click()}),document.addEventListener("pointermove",()=>{R&&E()}),document.addEventListener("keydown",B=>{R&&(E(),B.key==="Escape"&&H(!1),B.code==="Space"&&B.target.tagName!=="BUTTON"&&(B.preventDefault(),B.repeat||p.click()))});function G(B){o=0,!document.hidden&&(R?(R.running&&(u&&(R.at=Math.min(S,R.at+(B-u)*.001)),u=B,R.at===S?M(!1):O()),F()):f&&l<4&&(h!=null&&h.userData.live)?(Vi.value+=u?Math.min(.5,(B-u)*.001):0,u=B,O()):u=0,s())}d.onclick=()=>{f=!f,_(),O()},document.addEventListener("visibilitychange",()=>{u=0,document.hidden||O()});function O(){o||(o=requestAnimationFrame(G))}let X;function Z(){e.setPixelRatio(Math.min(devicePixelRatio,1.55,Math.sqrt(19e5/(innerWidth*innerHeight)))),e.setSize(innerWidth,innerHeight,!1),i.aspect=innerWidth/innerHeight,R||A(X),O()}let V=[...document.querySelectorAll("#view button")];function $(B){c=B,V.forEach((ee,I)=>ee.setAttribute("aria-pressed",I===B))}function ae(B){$(B);let[ee,I]=sr[B];X=sr[B][2],i.position.fromArray(ee),r.target.fromArray(I),r.update(),Z()}V.forEach((B,ee)=>B.onclick=()=>ae(ee===sr.length?c:ee)),r.addEventListener("change",O),addEventListener("resize",Z),matchMedia("(pointer:coarse)").matches&&(document.querySelector("#info").textContent="\u5355\u6307\u65CB\u8F6C\u3000\xB7\u3000\u53CC\u6307\u7F29\u653E\u6216\u79FB\u52A8"),ae(4);let ue=[],fe=new ru,He=["M4.1","M4","M3","M2","M1.1","M1"],De=[...document.querySelectorAll("#version button")];async function J(B){var ee;g.hidden=!0,l=B,u=0,_(),Jr.hidden=!1,Jr.textContent="\u6B63\u5728\u6253\u5F00\u821E\u53F0\u2026",De.forEach((I,K)=>I.setAttribute("aria-pressed",K===B));try{(ee=ue[B])!=null||(ue[B]=fe.loadAsync("/stage-"+He[B]+".glb").then(K=>n(K.scene,B<4,B<3,B<2,B===0)));let I=await ue[B];if(B!==l)return;h&&t.remove(h),h=I,t.add(I),e.shadowMap.needsUpdate=!0,s(),Jr.hidden=!0,g.hidden=B!==0,document.body.dataset.model=He[B],O()}catch(I){ue[B]=null,console.error(I),B===l&&Ko()}}De.forEach((B,ee)=>B.onclick=()=>J(ee)),J(0),e.domElement.addEventListener("webglcontextlost",()=>{H(!1),g.hidden=!0,Ko()}),e.domElement.addEventListener("webglcontextrestored",async()=>{var B;for(let ee of ue){let I=await(ee==null?void 0:ee.catch(()=>null));I&&(I.traverse(K=>{K.isReflector&&(K.forceUpdate=!0)}),I.userData.detail&&((B=I.userData.environment)==null||B.dispose(),lu(I,e)))}J(l)})}if(document.body.id==="story")r_({createStage:hu,GLTFLoader:ru,presets:sr,time:Vi,sea:ou});else try{u1()}catch(e){console.error(e),Ko()}/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/})();
