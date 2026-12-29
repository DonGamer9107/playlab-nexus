(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const La="172",zh=0,sc=1,Nh=2,Ul=1,zl=2,Pi=3,Zi=0,He=1,ye=2,qi=0,zi=1,Yi=2,oc=3,rc=4,Fh=5,gn=100,Oh=101,Bh=102,kh=103,Gh=104,Hh=200,Vh=201,Wh=202,Xh=203,Br=204,kr=205,$h=206,Yh=207,qh=208,Kh=209,Zh=210,Jh=211,jh=212,Qh=213,td=214,Gr=0,Hr=1,Vr=2,jn=3,Wr=4,Xr=5,$r=6,Yr=7,Nl=0,ed=1,id=2,Ki=0,nd=1,sd=2,od=3,Fl=4,rd=5,ad=6,cd=7,Ol=300,Qn=301,ts=302,qr=303,Kr=304,No=306,fe=1e3,Ii=1001,Zr=1002,mi=1003,ld=1004,Os=1005,xi=1006,Wo=1007,yn=1008,Oi=1009,Bl=1010,kl=1011,Ps=1012,Ia=1013,xn=1014,Di=1015,Ls=1016,Da=1017,Ua=1018,es=1020,Gl=35902,Hl=1021,Vl=1022,pi=1023,Wl=1024,Xl=1025,qn=1026,is=1027,$l=1028,za=1029,Yl=1030,Na=1031,Fa=1033,wo=33776,_o=33777,bo=33778,So=33779,Jr=35840,jr=35841,Qr=35842,ta=35843,ea=36196,ia=37492,na=37496,sa=37808,oa=37809,ra=37810,aa=37811,ca=37812,la=37813,ha=37814,da=37815,ua=37816,fa=37817,pa=37818,ma=37819,ga=37820,va=37821,Eo=36492,ya=36494,xa=36495,ql=36283,Ma=36284,wa=36285,_a=36286,hd=3200,dd=3201,Kl=0,ud=1,$i="",te="srgb",ns="srgb-linear",Po="linear",le="srgb",En=7680,ac=519,fd=512,pd=513,md=514,Zl=515,gd=516,vd=517,yd=518,xd=519,ba=35044,cc="300 es",Ui=2e3,Co=2001;class os{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,r=n.length;s<r;s++)n[s].call(this,t);t.target=null}}}const Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let lc=1234567;const Kn=Math.PI/180,Cs=180/Math.PI;function Ni(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ne[o&255]+Ne[o>>8&255]+Ne[o>>16&255]+Ne[o>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]).toLowerCase()}function $t(o,t,e){return Math.max(t,Math.min(e,o))}function Oa(o,t){return(o%t+t)%t}function Md(o,t,e,i,n){return i+(o-t)*(n-i)/(e-t)}function wd(o,t,e){return o!==t?(e-o)/(t-o):0}function Es(o,t,e){return(1-e)*o+e*t}function _d(o,t,e,i){return Es(o,t,1-Math.exp(-e*i))}function bd(o,t=1){return t-Math.abs(Oa(o,t*2)-t)}function Sd(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*(3-2*o))}function Ed(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*o*(o*(o*6-15)+10))}function Td(o,t){return o+Math.floor(Math.random()*(t-o+1))}function Ad(o,t){return o+Math.random()*(t-o)}function Rd(o){return o*(.5-Math.random())}function Pd(o){o!==void 0&&(lc=o);let t=lc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Cd(o){return o*Kn}function Ld(o){return o*Cs}function Id(o){return(o&o-1)===0&&o!==0}function Dd(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function Ud(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function zd(o,t,e,i,n){const s=Math.cos,r=Math.sin,a=s(e/2),c=r(e/2),l=s((t+i)/2),h=r((t+i)/2),d=s((t-i)/2),f=r((t-i)/2),u=s((i-t)/2),p=r((i-t)/2);switch(n){case"XYX":o.set(a*h,c*d,c*f,a*l);break;case"YZY":o.set(c*f,a*h,c*d,a*l);break;case"ZXZ":o.set(c*d,c*f,a*h,a*l);break;case"XZX":o.set(a*h,c*p,c*u,a*l);break;case"YXY":o.set(c*u,a*h,c*p,a*l);break;case"ZYZ":o.set(c*p,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function fi(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function re(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Qt={DEG2RAD:Kn,RAD2DEG:Cs,generateUUID:Ni,clamp:$t,euclideanModulo:Oa,mapLinear:Md,inverseLerp:wd,lerp:Es,damp:_d,pingpong:bd,smoothstep:Sd,smootherstep:Ed,randInt:Td,randFloat:Ad,randFloatSpread:Rd,seededRandom:Pd,degToRad:Cd,radToDeg:Ld,isPowerOfTwo:Id,ceilPowerOfTwo:Dd,floorPowerOfTwo:Ud,setQuaternionFromProperEuler:zd,normalize:re,denormalize:fi};class lt{constructor(t=0,e=0){lt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*n+t.x,this.y=s*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ht{constructor(t,e,i,n,s,r,a,c,l){Ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,a,c,l)}set(t,e,i,n,s,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=i,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,r=i[0],a=i[3],c=i[6],l=i[1],h=i[4],d=i[7],f=i[2],u=i[5],p=i[8],v=n[0],g=n[3],m=n[6],M=n[1],x=n[4],y=n[7],T=n[2],R=n[5],L=n[8];return s[0]=r*v+a*M+c*T,s[3]=r*g+a*x+c*R,s[6]=r*m+a*y+c*L,s[1]=l*v+h*M+d*T,s[4]=l*g+h*x+d*R,s[7]=l*m+h*y+d*L,s[2]=f*v+u*M+p*T,s[5]=f*g+u*x+p*R,s[8]=f*m+u*y+p*L,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-i*s*h+i*a*c+n*s*l-n*r*c}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*r-a*l,f=a*c-h*s,u=l*s-r*c,p=e*d+i*f+n*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=d*v,t[1]=(n*l-h*i)*v,t[2]=(a*i-n*r)*v,t[3]=f*v,t[4]=(h*e-n*c)*v,t[5]=(n*s-a*e)*v,t[6]=u*v,t[7]=(i*c-l*e)*v,t[8]=(r*e-i*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,r,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*r+l*a)+r+t,-n*l,n*c,-n*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Xo.makeScale(t,e)),this}rotate(t){return this.premultiply(Xo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Xo=new Ht;function Jl(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Lo(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Nd(){const o=Lo("canvas");return o.style.display="block",o}const hc={};function $n(o){o in hc||(hc[o]=!0,console.warn(o))}function Fd(o,t,e){return new Promise(function(i,n){function s(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:n();break;case o.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function Od(o){const t=o.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Bd(o){const t=o.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const dc=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uc=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kd(){const o={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(n,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===le&&(n.r=Fi(n.r),n.g=Fi(n.g),n.b=Fi(n.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===le&&(n.r=Zn(n.r),n.g=Zn(n.g),n.b=Zn(n.b))),n},fromWorkingColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},toWorkingColorSpace:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===$i?Po:this.spaces[n].transfer},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,r){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return o.define({[ns]:{primaries:t,whitePoint:i,transfer:Po,toXYZ:dc,fromXYZ:uc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:te},outputColorSpaceConfig:{drawingBufferColorSpace:te}},[te]:{primaries:t,whitePoint:i,transfer:le,toXYZ:dc,fromXYZ:uc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:te}}}),o}const ie=kd();function Fi(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Zn(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Tn;class Gd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Tn===void 0&&(Tn=Lo("canvas")),Tn.width=t.width,Tn.height=t.height;const i=Tn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Tn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Lo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let r=0;r<s.length;r++)s[r]=Fi(s[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Fi(e[i]/255)*255):e[i]=Fi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Hd=0;class jl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Ni(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let r=0,a=n.length;r<a;r++)n[r].isDataTexture?s.push($o(n[r].image)):s.push($o(n[r]))}else s=$o(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function $o(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Gd.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Vd=0;class Ve extends os{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,i=Ii,n=Ii,s=xi,r=yn,a=pi,c=Oi,l=Ve.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Ni(),this.name="",this.source=new jl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ol)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fe:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case Zr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fe:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case Zr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=Ol;Ve.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,i=0,n=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*s,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*s,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*s,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],u=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,y=(u+1)/2,T=(m+1)/2,R=(h+f)/4,L=(d+v)/4,C=(p+g)/4;return x>y&&x>T?x<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(x),n=R/i,s=L/i):y>T?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=R/n,s=C/n):T<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(T),i=L/s,n=C/s),this.set(i,n,s,e),this}let M=Math.sqrt((g-p)*(g-p)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(d-v)/M,this.z=(f-h)/M,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wd extends os{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Ve(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new jl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mn extends Wd{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Ql extends Ve{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=mi,this.minFilter=mi,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xd extends Ve{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=mi,this.minFilter=mi,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Is{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,r,a){let c=i[n+0],l=i[n+1],h=i[n+2],d=i[n+3];const f=s[r+0],u=s[r+1],p=s[r+2],v=s[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=u,t[e+2]=p,t[e+3]=v;return}if(d!==v||c!==f||l!==u||h!==p){let g=1-a;const m=c*f+l*u+h*p+d*v,M=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const T=Math.sqrt(x),R=Math.atan2(T,m*M);g=Math.sin(g*R)/T,a=Math.sin(a*R)/T}const y=a*M;if(c=c*g+f*y,l=l*g+u*y,h=h*g+p*y,d=d*g+v*y,g===1-a){const T=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=T,l*=T,h*=T,d*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,s,r){const a=i[n],c=i[n+1],l=i[n+2],h=i[n+3],d=s[r],f=s[r+1],u=s[r+2],p=s[r+3];return t[e]=a*p+h*d+c*u-l*f,t[e+1]=c*p+h*f+l*d-a*u,t[e+2]=l*p+h*u+a*f-c*d,t[e+3]=h*p-a*d-c*f-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(n/2),d=a(s/2),f=c(i/2),u=c(n/2),p=c(s/2);switch(r){case"XYZ":this._x=f*h*d+l*u*p,this._y=l*u*d-f*h*p,this._z=l*h*p+f*u*d,this._w=l*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+l*u*p,this._y=l*u*d-f*h*p,this._z=l*h*p-f*u*d,this._w=l*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-l*u*p,this._y=l*u*d+f*h*p,this._z=l*h*p+f*u*d,this._w=l*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-l*u*p,this._y=l*u*d+f*h*p,this._z=l*h*p-f*u*d,this._w=l*h*d+f*u*p;break;case"YZX":this._x=f*h*d+l*u*p,this._y=l*u*d+f*h*p,this._z=l*h*p-f*u*d,this._w=l*h*d-f*u*p;break;case"XZY":this._x=f*h*d-l*u*p,this._y=l*u*d-f*h*p,this._z=l*h*p+f*u*d,this._w=l*h*d+f*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=i+a+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(s-l)*u,this._z=(r-n)*u}else if(i>a&&i>d){const u=2*Math.sqrt(1+i-a-d);this._w=(h-c)/u,this._x=.25*u,this._y=(n+r)/u,this._z=(s+l)/u}else if(a>d){const u=2*Math.sqrt(1+a-i-d);this._w=(s-l)/u,this._x=(n+r)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+d-i-a);this._w=(r-n)/u,this._x=(s+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+r*a+n*l-s*c,this._y=n*h+r*c+s*a-i*l,this._z=s*h+r*l+i*c-n*a,this._w=r*h-i*a-n*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,s=this._z,r=this._w;let a=r*t._w+i*t._x+n*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=i,this._y=n,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const u=1-e;return this._w=u*r+e*this._w,this._x=u*i+e*this._x,this._y=u*n+e*this._y,this._z=u*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=r*d+this._w*f,this._x=i*d+this._x*f,this._y=n*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,i=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,r=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*r,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*r,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*n-a*i),h=2*(a*e-s*n),d=2*(s*i-r*e);return this.x=e+c*l+r*d-a*h,this.y=i+c*h+a*l-s*d,this.z=n+c*d+s*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,r=e.x,a=e.y,c=e.z;return this.x=n*c-s*a,this.y=s*r-i*c,this.z=i*a-n*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Yo.copy(this).projectOnVector(t),this.sub(Yo)}reflect(t){return this.sub(Yo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Yo=new P,fc=new Is;class Ds{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,li):li.fromBufferAttribute(s,r),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bs.copy(i.boundingBox)),Bs.applyMatrix4(t.matrixWorld),this.union(Bs)}const n=t.children;for(let s=0,r=n.length;s<r;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cs),ks.subVectors(this.max,cs),An.subVectors(t.a,cs),Rn.subVectors(t.b,cs),Pn.subVectors(t.c,cs),Bi.subVectors(Rn,An),ki.subVectors(Pn,Rn),en.subVectors(An,Pn);let e=[0,-Bi.z,Bi.y,0,-ki.z,ki.y,0,-en.z,en.y,Bi.z,0,-Bi.x,ki.z,0,-ki.x,en.z,0,-en.x,-Bi.y,Bi.x,0,-ki.y,ki.x,0,-en.y,en.x,0];return!qo(e,An,Rn,Pn,ks)||(e=[1,0,0,0,1,0,0,0,1],!qo(e,An,Rn,Pn,ks))?!1:(Gs.crossVectors(Bi,ki),e=[Gs.x,Gs.y,Gs.z],qo(e,An,Rn,Pn,ks))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Si=[new P,new P,new P,new P,new P,new P,new P,new P],li=new P,Bs=new Ds,An=new P,Rn=new P,Pn=new P,Bi=new P,ki=new P,en=new P,cs=new P,ks=new P,Gs=new P,nn=new P;function qo(o,t,e,i,n){for(let s=0,r=o.length-3;s<=r;s+=3){nn.fromArray(o,s);const a=n.x*Math.abs(nn.x)+n.y*Math.abs(nn.y)+n.z*Math.abs(nn.z),c=t.dot(nn),l=e.dot(nn),h=i.dot(nn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const $d=new Ds,ls=new P,Ko=new P;class Us{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):$d.setFromPoints(t).getCenter(i);let n=0;for(let s=0,r=t.length;s<r;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ls.subVectors(t,this.center);const e=ls.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ls,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ko.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ls.copy(t.center).add(Ko)),this.expandByPoint(ls.copy(t.center).sub(Ko))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ei=new P,Zo=new P,Hs=new P,Gi=new P,Jo=new P,Vs=new P,jo=new P;class Fo{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Zo.copy(t).add(e).multiplyScalar(.5),Hs.copy(e).sub(t).normalize(),Gi.copy(this.origin).sub(Zo);const s=t.distanceTo(e)*.5,r=-this.direction.dot(Hs),a=Gi.dot(this.direction),c=-Gi.dot(Hs),l=Gi.lengthSq(),h=Math.abs(1-r*r);let d,f,u,p;if(h>0)if(d=r*c-a,f=r*a-c,p=s*h,d>=0)if(f>=-p)if(f<=p){const v=1/h;d*=v,f*=v,u=d*(d+r*f+2*a)+f*(r*d+f+2*c)+l}else f=s,d=Math.max(0,-(r*f+a)),u=-d*d+f*(f+2*c)+l;else f=-s,d=Math.max(0,-(r*f+a)),u=-d*d+f*(f+2*c)+l;else f<=-p?(d=Math.max(0,-(-r*s+a)),f=d>0?-s:Math.min(Math.max(-s,-c),s),u=-d*d+f*(f+2*c)+l):f<=p?(d=0,f=Math.min(Math.max(-s,-c),s),u=f*(f+2*c)+l):(d=Math.max(0,-(r*s+a)),f=d>0?s:Math.min(Math.max(-s,-c),s),u=-d*d+f*(f+2*c)+l);else f=r>0?-s:s,d=Math.max(0,-(r*f+a)),u=-d*d+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Zo).addScaledVector(Hs,f),u}intersectSphere(t,e){Ei.subVectors(t.center,this.origin);const i=Ei.dot(this.direction),n=Ei.dot(Ei)-i*i,s=t.radius*t.radius;if(n>s)return null;const r=Math.sqrt(s-n),a=i-r,c=i+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,n=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,n=(t.min.x-f.x)*l),h>=0?(s=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),i>r||s>n||((s>i||isNaN(i))&&(i=s),(r<n||isNaN(n))&&(n=r),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),i>c||a>n)||((a>i||i!==i)&&(i=a),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,i,n,s){Jo.subVectors(e,t),Vs.subVectors(i,t),jo.crossVectors(Jo,Vs);let r=this.direction.dot(jo),a;if(r>0){if(n)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Gi.subVectors(this.origin,t);const c=a*this.direction.dot(Vs.crossVectors(Gi,Vs));if(c<0)return null;const l=a*this.direction.dot(Jo.cross(Gi));if(l<0||c+l>r)return null;const h=-a*Gi.dot(jo);return h<0?null:this.at(h/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ue{constructor(t,e,i,n,s,r,a,c,l,h,d,f,u,p,v,g){ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,a,c,l,h,d,f,u,p,v,g)}set(t,e,i,n,s,r,a,c,l,h,d,f,u,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=s,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=f,m[3]=u,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ue().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/Cn.setFromMatrixColumn(t,0).length(),s=1/Cn.setFromMatrixColumn(t,1).length(),r=1/Cn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,r=Math.cos(i),a=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const f=r*h,u=r*d,p=a*h,v=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=u+p*l,e[5]=f-v*l,e[9]=-a*c,e[2]=v-f*l,e[6]=p+u*l,e[10]=r*c}else if(t.order==="YXZ"){const f=c*h,u=c*d,p=l*h,v=l*d;e[0]=f+v*a,e[4]=p*a-u,e[8]=r*l,e[1]=r*d,e[5]=r*h,e[9]=-a,e[2]=u*a-p,e[6]=v+f*a,e[10]=r*c}else if(t.order==="ZXY"){const f=c*h,u=c*d,p=l*h,v=l*d;e[0]=f-v*a,e[4]=-r*d,e[8]=p+u*a,e[1]=u+p*a,e[5]=r*h,e[9]=v-f*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const f=r*h,u=r*d,p=a*h,v=a*d;e[0]=c*h,e[4]=p*l-u,e[8]=f*l+v,e[1]=c*d,e[5]=v*l+f,e[9]=u*l-p,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const f=r*c,u=r*l,p=a*c,v=a*l;e[0]=c*h,e[4]=v-f*d,e[8]=p*d+u,e[1]=d,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*d+p,e[10]=f-v*d}else if(t.order==="XZY"){const f=r*c,u=r*l,p=a*c,v=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+v,e[5]=r*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=a*h,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yd,t,qd)}lookAt(t,e,i){const n=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),Hi.crossVectors(i,Ke),Hi.lengthSq()===0&&(Math.abs(i.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),Hi.crossVectors(i,Ke)),Hi.normalize(),Ws.crossVectors(Ke,Hi),n[0]=Hi.x,n[4]=Ws.x,n[8]=Ke.x,n[1]=Hi.y,n[5]=Ws.y,n[9]=Ke.y,n[2]=Hi.z,n[6]=Ws.z,n[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,r=i[0],a=i[4],c=i[8],l=i[12],h=i[1],d=i[5],f=i[9],u=i[13],p=i[2],v=i[6],g=i[10],m=i[14],M=i[3],x=i[7],y=i[11],T=i[15],R=n[0],L=n[4],C=n[8],S=n[12],_=n[1],E=n[5],z=n[9],N=n[13],F=n[2],X=n[6],W=n[10],O=n[14],G=n[3],J=n[7],it=n[11],Q=n[15];return s[0]=r*R+a*_+c*F+l*G,s[4]=r*L+a*E+c*X+l*J,s[8]=r*C+a*z+c*W+l*it,s[12]=r*S+a*N+c*O+l*Q,s[1]=h*R+d*_+f*F+u*G,s[5]=h*L+d*E+f*X+u*J,s[9]=h*C+d*z+f*W+u*it,s[13]=h*S+d*N+f*O+u*Q,s[2]=p*R+v*_+g*F+m*G,s[6]=p*L+v*E+g*X+m*J,s[10]=p*C+v*z+g*W+m*it,s[14]=p*S+v*N+g*O+m*Q,s[3]=M*R+x*_+y*F+T*G,s[7]=M*L+x*E+y*X+T*J,s[11]=M*C+x*z+y*W+T*it,s[15]=M*S+x*N+y*O+T*Q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],u=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+s*c*d-n*l*d-s*a*f+i*l*f+n*a*u-i*c*u)+v*(+e*c*u-e*l*f+s*r*f-n*r*u+n*l*h-s*c*h)+g*(+e*l*d-e*a*u-s*r*d+i*r*u+s*a*h-i*l*h)+m*(-n*a*h-e*c*d+e*a*f+n*r*d-i*r*f+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],u=t[11],p=t[12],v=t[13],g=t[14],m=t[15],M=d*g*l-v*f*l+v*c*u-a*g*u-d*c*m+a*f*m,x=p*f*l-h*g*l-p*c*u+r*g*u+h*c*m-r*f*m,y=h*v*l-p*d*l+p*a*u-r*v*u-h*a*m+r*d*m,T=p*d*c-h*v*c-p*a*f+r*v*f+h*a*g-r*d*g,R=e*M+i*x+n*y+s*T;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/R;return t[0]=M*L,t[1]=(v*f*s-d*g*s-v*n*u+i*g*u+d*n*m-i*f*m)*L,t[2]=(a*g*s-v*c*s+v*n*l-i*g*l-a*n*m+i*c*m)*L,t[3]=(d*c*s-a*f*s-d*n*l+i*f*l+a*n*u-i*c*u)*L,t[4]=x*L,t[5]=(h*g*s-p*f*s+p*n*u-e*g*u-h*n*m+e*f*m)*L,t[6]=(p*c*s-r*g*s-p*n*l+e*g*l+r*n*m-e*c*m)*L,t[7]=(r*f*s-h*c*s+h*n*l-e*f*l-r*n*u+e*c*u)*L,t[8]=y*L,t[9]=(p*d*s-h*v*s-p*i*u+e*v*u+h*i*m-e*d*m)*L,t[10]=(r*v*s-p*a*s+p*i*l-e*v*l-r*i*m+e*a*m)*L,t[11]=(h*a*s-r*d*s-h*i*l+e*d*l+r*i*u-e*a*u)*L,t[12]=T*L,t[13]=(h*v*n-p*d*n+p*i*f-e*v*f-h*i*g+e*d*g)*L,t[14]=(p*a*n-r*v*n-p*i*c+e*v*c+r*i*g-e*a*g)*L,t[15]=(r*d*n-h*a*n+h*i*c-e*d*c-r*i*f+e*a*f)*L,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,r=t.x,a=t.y,c=t.z,l=s*r,h=s*a;return this.set(l*r+i,l*a-n*c,l*c+n*a,0,l*a+n*c,h*a+i,h*c-n*r,0,l*c-n*a,h*c+n*r,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,r){return this.set(1,i,s,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,r=e._y,a=e._z,c=e._w,l=s+s,h=r+r,d=a+a,f=s*l,u=s*h,p=s*d,v=r*h,g=r*d,m=a*d,M=c*l,x=c*h,y=c*d,T=i.x,R=i.y,L=i.z;return n[0]=(1-(v+m))*T,n[1]=(u+y)*T,n[2]=(p-x)*T,n[3]=0,n[4]=(u-y)*R,n[5]=(1-(f+m))*R,n[6]=(g+M)*R,n[7]=0,n[8]=(p+x)*L,n[9]=(g-M)*L,n[10]=(1-(f+v))*L,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let s=Cn.set(n[0],n[1],n[2]).length();const r=Cn.set(n[4],n[5],n[6]).length(),a=Cn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],hi.copy(this);const l=1/s,h=1/r,d=1/a;return hi.elements[0]*=l,hi.elements[1]*=l,hi.elements[2]*=l,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=d,hi.elements[9]*=d,hi.elements[10]*=d,e.setFromRotationMatrix(hi),i.x=s,i.y=r,i.z=a,this}makePerspective(t,e,i,n,s,r,a=Ui){const c=this.elements,l=2*s/(e-t),h=2*s/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n);let u,p;if(a===Ui)u=-(r+s)/(r-s),p=-2*r*s/(r-s);else if(a===Co)u=-r/(r-s),p=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,r,a=Ui){const c=this.elements,l=1/(e-t),h=1/(i-n),d=1/(r-s),f=(e+t)*l,u=(i+n)*h;let p,v;if(a===Ui)p=(r+s)*d,v=-2*d;else if(a===Co)p=s*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=v,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Cn=new P,hi=new ue,Yd=new P(0,0,0),qd=new P(1,1,1),Hi=new P,Ws=new P,Ke=new P,pc=new ue,mc=new Is;class Mi{constructor(t=0,e=0,i=0,n=Mi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],r=n[4],a=n[8],c=n[1],l=n[5],h=n[9],d=n[2],f=n[6],u=n[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin($t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-$t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin($t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-$t(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return pc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mc.setFromEuler(this),this.setFromQuaternion(mc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mi.DEFAULT_ORDER="XYZ";class Ba{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Kd=0;const gc=new P,Ln=new Is,Ti=new ue,Xs=new P,hs=new P,Zd=new P,Jd=new Is,vc=new P(1,0,0),yc=new P(0,1,0),xc=new P(0,0,1),Mc={type:"added"},jd={type:"removed"},In={type:"childadded",child:null},Qo={type:"childremoved",child:null};class Te extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new P,e=new Mi,i=new Is,n=new P(1,1,1);function s(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ue},normalMatrix:{value:new Ht}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ln.setFromAxisAngle(t,e),this.quaternion.multiply(Ln),this}rotateOnWorldAxis(t,e){return Ln.setFromAxisAngle(t,e),this.quaternion.premultiply(Ln),this}rotateX(t){return this.rotateOnAxis(vc,t)}rotateY(t){return this.rotateOnAxis(yc,t)}rotateZ(t){return this.rotateOnAxis(xc,t)}translateOnAxis(t,e){return gc.copy(t).applyQuaternion(this.quaternion),this.position.add(gc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vc,t)}translateY(t){return this.translateOnAxis(yc,t)}translateZ(t){return this.translateOnAxis(xc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Xs.copy(t):Xs.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(hs,Xs,this.up):Ti.lookAt(Xs,hs,this.up),this.quaternion.setFromRotationMatrix(Ti),n&&(Ti.extractRotation(n.matrixWorld),Ln.setFromRotationMatrix(Ti),this.quaternion.premultiply(Ln.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mc),In.child=t,this.dispatchEvent(In),In.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jd),Qo.child=t,this.dispatchEvent(Qo),Qo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mc),In.child=t,this.dispatchEvent(In),In.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,t,Zd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,Jd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];s(t.shapes,d)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));n.material=a}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];n.animations.push(s(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),d=r(t.shapes),f=r(t.skeletons),u=r(t.animations),p=r(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=n,i;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}Te.DEFAULT_UP=new P(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const di=new P,Ai=new P,tr=new P,Ri=new P,Dn=new P,Un=new P,wc=new P,er=new P,ir=new P,nr=new P,sr=new de,or=new de,rr=new de;class ti{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),di.subVectors(t,e),n.cross(di);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){di.subVectors(n,e),Ai.subVectors(i,e),tr.subVectors(t,e);const r=di.dot(di),a=di.dot(Ai),c=di.dot(tr),l=Ai.dot(Ai),h=Ai.dot(tr),d=r*l-a*a;if(d===0)return s.set(0,0,0),null;const f=1/d,u=(l*c-a*h)*f,p=(r*h-a*c)*f;return s.set(1-u-p,p,u)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,i,n,s,r,a,c){return this.getBarycoord(t,e,i,n,Ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ri.x),c.addScaledVector(r,Ri.y),c.addScaledVector(a,Ri.z),c)}static getInterpolatedAttribute(t,e,i,n,s,r){return sr.setScalar(0),or.setScalar(0),rr.setScalar(0),sr.fromBufferAttribute(t,e),or.fromBufferAttribute(t,i),rr.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(sr,s.x),r.addScaledVector(or,s.y),r.addScaledVector(rr,s.z),r}static isFrontFacing(t,e,i,n){return di.subVectors(i,e),Ai.subVectors(t,e),di.cross(Ai).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),di.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ti.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ti.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return ti.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return ti.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ti.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let r,a;Dn.subVectors(n,i),Un.subVectors(s,i),er.subVectors(t,i);const c=Dn.dot(er),l=Un.dot(er);if(c<=0&&l<=0)return e.copy(i);ir.subVectors(t,n);const h=Dn.dot(ir),d=Un.dot(ir);if(h>=0&&d<=h)return e.copy(n);const f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(i).addScaledVector(Dn,r);nr.subVectors(t,s);const u=Dn.dot(nr),p=Un.dot(nr);if(p>=0&&u<=p)return e.copy(s);const v=u*l-c*p;if(v<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(i).addScaledVector(Un,a);const g=h*p-u*d;if(g<=0&&d-h>=0&&u-p>=0)return wc.subVectors(s,n),a=(d-h)/(d-h+(u-p)),e.copy(n).addScaledVector(wc,a);const m=1/(g+v+f);return r=v*m,a=f*m,e.copy(i).addScaledVector(Dn,r).addScaledVector(Un,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},$s={h:0,s:0,l:0};function ar(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}class Lt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=ie.workingColorSpace){if(t=Oa(t,1),e=$t(e,0,1),i=$t(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,r=2*i-s;this.r=ar(r,s,t+1/3),this.g=ar(r,s,t),this.b=ar(r,s,t-1/3)}return ie.toWorkingColorSpace(this,n),this}setStyle(t,e=te){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=n[1],a=n[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=te){const i=th[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}copyLinearToSRGB(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=te){return ie.fromWorkingColorSpace(Fe.copy(this),t),Math.round($t(Fe.r*255,0,255))*65536+Math.round($t(Fe.g*255,0,255))*256+Math.round($t(Fe.b*255,0,255))}getHexString(t=te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Fe.copy(this),e);const i=Fe.r,n=Fe.g,s=Fe.b,r=Math.max(i,n,s),a=Math.min(i,n,s);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const d=r-a;switch(l=h<=.5?d/(r+a):d/(2-r-a),r){case i:c=(n-s)/d+(n<s?6:0);break;case n:c=(s-i)/d+2;break;case s:c=(i-n)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=te){ie.fromWorkingColorSpace(Fe.copy(this),t);const e=Fe.r,i=Fe.g,n=Fe.b;return t!==te?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Vi),this.setHSL(Vi.h+t,Vi.s+e,Vi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Vi),t.getHSL($s);const i=Es(Vi.h,$s.h,e),n=Es(Vi.s,$s.s,e),s=Es(Vi.l,$s.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fe=new Lt;Lt.NAMES=th;let Qd=0;class ji extends os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=zi,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Br,this.blendDst=kr,this.blendEquation=gn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=jn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=En,this.stencilZFail=En,this.stencilZPass=En,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(i.blending=this.blending),this.side!==Zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Br&&(i.blendSrc=this.blendSrc),this.blendDst!==kr&&(i.blendDst=this.blendDst),this.blendEquation!==gn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==jn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ac&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==En&&(i.stencilFail=this.stencilFail),this.stencilZFail!==En&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==En&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const r=[];for(const a in s){const c=s[a];delete c.metadata,r.push(c)}return r}if(e){const s=n(t.textures),r=n(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ft extends ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Se=new P,Ys=new lt;class ei{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ba,this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ys.fromBufferAttribute(this,e),Ys.applyMatrix3(t),this.setXY(e,Ys.x,Ys.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=fi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=re(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fi(e,this.array)),e}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fi(e,this.array)),e}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fi(e,this.array)),e}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),i=re(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),i=re(i,this.array),n=re(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),i=re(i,this.array),n=re(n,this.array),s=re(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ba&&(t.usage=this.usage),t}}class eh extends ei{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class ih extends ei{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class qt extends ei{constructor(t,e,i){super(new Float32Array(t),e,i)}}let tu=0;const si=new ue,cr=new Te,zn=new P,Ze=new Ds,ds=new Ds,Ce=new P;class xe extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jl(t)?ih:eh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ht().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,i){return si.makeTranslation(t,e,i),this.applyMatrix4(si),this}scale(t,e,i){return si.makeScale(t,e,i),this.applyMatrix4(si),this}lookAt(t){return cr.lookAt(t),cr.updateMatrix(),this.applyMatrix4(cr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zn).negate(),this.translate(zn.x,zn.y,zn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new qt(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ds);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];Ze.setFromBufferAttribute(s),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,Ze.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const i=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];ds.setFromBufferAttribute(a),this.morphTargetsRelative?(Ce.addVectors(Ze.min,ds.min),Ze.expandByPoint(Ce),Ce.addVectors(Ze.max,ds.max),Ze.expandByPoint(Ce)):(Ze.expandByPoint(ds.min),Ze.expandByPoint(ds.max))}Ze.getCenter(i);let n=0;for(let s=0,r=t.count;s<r;s++)Ce.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Ce));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ce.fromBufferAttribute(a,l),c&&(zn.fromBufferAttribute(t,l),Ce.add(zn)),n=Math.max(n,i.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ei(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new P,c[C]=new P;const l=new P,h=new P,d=new P,f=new lt,u=new lt,p=new lt,v=new P,g=new P;function m(C,S,_){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,S),d.fromBufferAttribute(i,_),f.fromBufferAttribute(s,C),u.fromBufferAttribute(s,S),p.fromBufferAttribute(s,_),h.sub(l),d.sub(l),u.sub(f),p.sub(f);const E=1/(u.x*p.y-p.x*u.y);isFinite(E)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(d,-u.y).multiplyScalar(E),g.copy(d).multiplyScalar(u.x).addScaledVector(h,-p.x).multiplyScalar(E),a[C].add(v),a[S].add(v),a[_].add(v),c[C].add(g),c[S].add(g),c[_].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,S=M.length;C<S;++C){const _=M[C],E=_.start,z=_.count;for(let N=E,F=E+z;N<F;N+=3)m(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const x=new P,y=new P,T=new P,R=new P;function L(C){T.fromBufferAttribute(n,C),R.copy(T);const S=a[C];x.copy(S),x.sub(T.multiplyScalar(T.dot(S))).normalize(),y.crossVectors(R,S);const E=y.dot(c[C])<0?-1:1;r.setXYZW(C,x.x,x.y,x.z,E)}for(let C=0,S=M.length;C<S;++C){const _=M[C],E=_.start,z=_.count;for(let N=E,F=E+z;N<F;N+=3)L(t.getX(N+0)),L(t.getX(N+1)),L(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ei(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);const n=new P,s=new P,r=new P,a=new P,c=new P,l=new P,h=new P,d=new P;if(t)for(let f=0,u=t.count;f<u;f+=3){const p=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);n.fromBufferAttribute(e,p),s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),h.subVectors(r,s),d.subVectors(n,s),h.cross(d),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,u=e.count;f<u;f+=3)n.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,s),d.subVectors(n,s),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,f=new l.constructor(c.length*h);let u=0,p=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?u=c[v]*a.data.stride+a.offset:u=c[v]*h;for(let m=0;m<h;m++)f[p++]=l[u++]}return new ei(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new xe,i=this.index.array,n=this.attributes;for(const a in n){const c=n[a],l=t(c,i);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,d=l.length;h<d;h++){const f=l[h],u=t(f,i);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const n={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){const u=l[d];h.push(u.toJSON(t.data))}h.length>0&&(n[c]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const l in n){const h=n[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],d=s[l];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _c=new ue,sn=new Fo,qs=new Us,bc=new P,Ks=new P,Zs=new P,Js=new P,lr=new P,js=new P,Sc=new P,Qs=new P;class w extends Te{constructor(t=new xe,e=new ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const a=this.morphTargetInfluences;if(s&&a){js.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],d=s[c];h!==0&&(lr.fromBufferAttribute(d,t),r?js.addScaledVector(lr,h):js.addScaledVector(lr.sub(e),h))}e.add(js)}return e}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qs.copy(i.boundingSphere),qs.applyMatrix4(s),sn.copy(t.ray).recast(t.near),!(qs.containsPoint(sn.origin)===!1&&(sn.intersectSphere(qs,bc)===null||sn.origin.distanceToSquared(bc)>(t.far-t.near)**2))&&(_c.copy(s).invert(),sn.copy(t.ray).applyMatrix4(_c),!(i.boundingBox!==null&&sn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,sn)))}_computeIntersections(t,e,i){let n;const s=this.geometry,r=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,f=s.groups,u=s.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=r[g.materialIndex],M=Math.max(g.start,u.start),x=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let y=M,T=x;y<T;y+=3){const R=a.getX(y),L=a.getX(y+1),C=a.getX(y+2);n=to(this,m,t,i,l,h,d,R,L,C),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const p=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let g=p,m=v;g<m;g+=3){const M=a.getX(g),x=a.getX(g+1),y=a.getX(g+2);n=to(this,r,t,i,l,h,d,M,x,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(r))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=r[g.materialIndex],M=Math.max(g.start,u.start),x=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let y=M,T=x;y<T;y+=3){const R=y,L=y+1,C=y+2;n=to(this,m,t,i,l,h,d,R,L,C),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const p=Math.max(0,u.start),v=Math.min(c.count,u.start+u.count);for(let g=p,m=v;g<m;g+=3){const M=g,x=g+1,y=g+2;n=to(this,r,t,i,l,h,d,M,x,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}}function eu(o,t,e,i,n,s,r,a){let c;if(t.side===He?c=i.intersectTriangle(r,s,n,!0,a):c=i.intersectTriangle(n,s,r,t.side===Zi,a),c===null)return null;Qs.copy(a),Qs.applyMatrix4(o.matrixWorld);const l=e.ray.origin.distanceTo(Qs);return l<e.near||l>e.far?null:{distance:l,point:Qs.clone(),object:o}}function to(o,t,e,i,n,s,r,a,c,l){o.getVertexPosition(a,Ks),o.getVertexPosition(c,Zs),o.getVertexPosition(l,Js);const h=eu(o,t,e,i,Ks,Zs,Js,Sc);if(h){const d=new P;ti.getBarycoord(Sc,Ks,Zs,Js,d),n&&(h.uv=ti.getInterpolatedAttribute(n,a,c,l,d,new lt)),s&&(h.uv1=ti.getInterpolatedAttribute(s,a,c,l,d,new lt)),r&&(h.normal=ti.getInterpolatedAttribute(r,a,c,l,d,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new P,materialIndex:0};ti.getNormal(Ks,Zs,Js,f.normal),h.face=f,h.barycoord=d}return h}class B extends xe{constructor(t=1,e=1,i=1,n=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:r};const a=this;n=Math.floor(n),s=Math.floor(s),r=Math.floor(r);const c=[],l=[],h=[],d=[];let f=0,u=0;p("z","y","x",-1,-1,i,e,t,r,s,0),p("z","y","x",1,-1,i,e,-t,r,s,1),p("x","z","y",1,1,t,i,e,n,r,2),p("x","z","y",1,-1,t,i,-e,n,r,3),p("x","y","z",1,-1,t,e,i,n,s,4),p("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(c),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(d,2));function p(v,g,m,M,x,y,T,R,L,C,S){const _=y/L,E=T/C,z=y/2,N=T/2,F=R/2,X=L+1,W=C+1;let O=0,G=0;const J=new P;for(let it=0;it<W;it++){const Q=it*E-N;for(let rt=0;rt<X;rt++){const Rt=rt*_-z;J[v]=Rt*M,J[g]=Q*x,J[m]=F,l.push(J.x,J.y,J.z),J[v]=0,J[g]=0,J[m]=R>0?1:-1,h.push(J.x,J.y,J.z),d.push(rt/L),d.push(1-it/C),O+=1}}for(let it=0;it<C;it++)for(let Q=0;Q<L;Q++){const rt=f+Q+X*it,Rt=f+Q+X*(it+1),K=f+(Q+1)+X*(it+1),ot=f+(Q+1)+X*it;c.push(rt,Rt,ot),c.push(Rt,K,ot),G+=6}a.addGroup(u,G,S),u+=G,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new B(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ss(o){const t={};for(const e in o){t[e]={};for(const i in o[e]){const n=o[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Ge(o){const t={};for(let e=0;e<o.length;e++){const i=ss(o[e]);for(const n in i)t[n]=i[n]}return t}function iu(o){const t=[];for(let e=0;e<o.length;e++)t.push(o[e].clone());return t}function nh(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const nu={clone:ss,merge:Ge};var su=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ou=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ji extends ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=su,this.fragmentShader=ou,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=iu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class sh extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Ui}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wi=new P,Ec=new lt,Tc=new lt;class Ae extends sh{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Cs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Kn*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(Kn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,Ec,Tc),e.subVectors(Tc,Ec)}setViewOffset(t,e,i,n,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Kn*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;s+=r.offsetX*n/c,e-=r.offsetY*i/l,n*=r.width/c,i*=r.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Nn=-90,Fn=1;class ru extends Te{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Ae(Nn,Fn,t,e);n.layers=this.layers,this.add(n);const s=new Ae(Nn,Fn,t,e);s.layers=this.layers,this.add(s);const r=new Ae(Nn,Fn,t,e);r.layers=this.layers,this.add(r);const a=new Ae(Nn,Fn,t,e);a.layers=this.layers,this.add(a);const c=new Ae(Nn,Fn,t,e);c.layers=this.layers,this.add(c);const l=new Ae(Nn,Fn,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,r,a,c]=e;for(const l of e)this.remove(l);if(t===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Co)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,r),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,c),t.setRenderTarget(i,4,n),t.render(e,l),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class oh extends Ve{constructor(t,e,i,n,s,r,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Qn,super(t,e,i,n,s,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class au extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new oh(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new B(5,5,5),s=new Ji({name:"CubemapFromEquirect",uniforms:ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:He,blending:qi});s.uniforms.tEquirect.value=e;const r=new w(n,s),a=e.minFilter;return e.minFilter===yn&&(e.minFilter=xi),new ru(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,n){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(s)}}class wn{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new wn(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Oo{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=i}clone(){return new Oo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class _n extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class cu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ba,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ke=new P;class Io{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=fi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=re(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=fi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=fi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=fi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=fi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),i=re(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),i=re(i,this.array),n=re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),i=re(i,this.array),n=re(n,this.array),s=re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new ei(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Io(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class rh extends ji{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let On;const us=new P,Bn=new P,kn=new P,Gn=new lt,fs=new lt,ah=new ue,eo=new P,ps=new P,io=new P,Ac=new lt,hr=new lt,Rc=new lt;class lu extends Te{constructor(t=new rh){if(super(),this.isSprite=!0,this.type="Sprite",On===void 0){On=new xe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new cu(e,5);On.setIndex([0,1,2,0,2,3]),On.setAttribute("position",new Io(i,3,0,!1)),On.setAttribute("uv",new Io(i,2,3,!1))}this.geometry=On,this.material=t,this.center=new lt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bn.setFromMatrixScale(this.matrixWorld),ah.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),kn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bn.multiplyScalar(-kn.z);const i=this.material.rotation;let n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));const r=this.center;no(eo.set(-.5,-.5,0),kn,r,Bn,n,s),no(ps.set(.5,-.5,0),kn,r,Bn,n,s),no(io.set(.5,.5,0),kn,r,Bn,n,s),Ac.set(0,0),hr.set(1,0),Rc.set(1,1);let a=t.ray.intersectTriangle(eo,ps,io,!1,us);if(a===null&&(no(ps.set(-.5,.5,0),kn,r,Bn,n,s),hr.set(0,1),a=t.ray.intersectTriangle(eo,io,ps,!1,us),a===null))return;const c=t.ray.origin.distanceTo(us);c<t.near||c>t.far||e.push({distance:c,point:us.clone(),uv:ti.getInterpolation(us,eo,ps,io,Ac,hr,Rc,new lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function no(o,t,e,i,n,s){Gn.subVectors(o,e).addScalar(.5).multiply(i),n!==void 0?(fs.x=s*Gn.x-n*Gn.y,fs.y=n*Gn.x+s*Gn.y):fs.copy(Gn),o.copy(t),o.x+=fs.x,o.y+=fs.y,o.applyMatrix4(ah)}const dr=new P,hu=new P,du=new Ht;class Ci{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=dr.subVectors(i,e).cross(hu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(dr),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||du.getNormalMatrix(t),n=this.coplanarPoint(dr).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const on=new Us,so=new P;class ka{constructor(t=new Ci,e=new Ci,i=new Ci,n=new Ci,s=new Ci,r=new Ci){this.planes=[t,e,i,n,s,r]}set(t,e,i,n,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ui){const i=this.planes,n=t.elements,s=n[0],r=n[1],a=n[2],c=n[3],l=n[4],h=n[5],d=n[6],f=n[7],u=n[8],p=n[9],v=n[10],g=n[11],m=n[12],M=n[13],x=n[14],y=n[15];if(i[0].setComponents(c-s,f-l,g-u,y-m).normalize(),i[1].setComponents(c+s,f+l,g+u,y+m).normalize(),i[2].setComponents(c+r,f+h,g+p,y+M).normalize(),i[3].setComponents(c-r,f-h,g-p,y-M).normalize(),i[4].setComponents(c-a,f-d,g-v,y-x).normalize(),e===Ui)i[5].setComponents(c+a,f+d,g+v,y+x).normalize();else if(e===Co)i[5].setComponents(a,d,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),on.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),on.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(on)}intersectsSprite(t){return on.center.set(0,0,0),on.radius=.7071067811865476,on.applyMatrix4(t.matrixWorld),this.intersectsSphere(on)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(so.x=n.normal.x>0?t.max.x:t.min.x,so.y=n.normal.y>0?t.max.y:t.min.y,so.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(so)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ts extends ji{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Do=new P,Uo=new P,Pc=new ue,ms=new Fo,oo=new Us,ur=new P,Cc=new P;class ch extends Te{constructor(t=new xe,e=new Ts){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)Do.fromBufferAttribute(e,n-1),Uo.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Do.distanceTo(Uo);t.setAttribute("lineDistance",new qt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),oo.copy(i.boundingSphere),oo.applyMatrix4(n),oo.radius+=s,t.ray.intersectsSphere(oo)===!1)return;Pc.copy(n).invert(),ms.copy(t.ray).applyMatrix4(Pc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const u=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let v=u,g=p-1;v<g;v+=l){const m=h.getX(v),M=h.getX(v+1),x=ro(this,t,ms,c,m,M);x&&e.push(x)}if(this.isLineLoop){const v=h.getX(p-1),g=h.getX(u),m=ro(this,t,ms,c,v,g);m&&e.push(m)}}else{const u=Math.max(0,r.start),p=Math.min(f.count,r.start+r.count);for(let v=u,g=p-1;v<g;v+=l){const m=ro(this,t,ms,c,v,v+1);m&&e.push(m)}if(this.isLineLoop){const v=ro(this,t,ms,c,p-1,u);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ro(o,t,e,i,n,s){const r=o.geometry.attributes.position;if(Do.fromBufferAttribute(r,n),Uo.fromBufferAttribute(r,s),e.distanceSqToSegment(Do,Uo,ur,Cc)>i)return;ur.applyMatrix4(o.matrixWorld);const c=t.ray.origin.distanceTo(ur);if(!(c<t.near||c>t.far))return{distance:c,point:Cc.clone().applyMatrix4(o.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:o}}const Lc=new P,Ic=new P;class To extends ch{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,s=e.count;n<s;n+=2)Lc.fromBufferAttribute(e,n),Ic.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Lc.distanceTo(Ic);t.setAttribute("lineDistance",new qt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Dc extends ch{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Sa extends ji{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Uc=new ue,Ea=new Fo,ao=new Us,co=new P;class zc extends Te{constructor(t=new xe,e=new Sa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ao.copy(i.boundingSphere),ao.applyMatrix4(n),ao.radius+=s,t.ray.intersectsSphere(ao)===!1)return;Uc.copy(n).invert(),Ea.copy(t.ray).applyMatrix4(Uc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,d=i.attributes.position;if(l!==null){const f=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let p=f,v=u;p<v;p++){const g=l.getX(p);co.fromBufferAttribute(d,g),Nc(co,g,c,n,t,e,this)}}else{const f=Math.max(0,r.start),u=Math.min(d.count,r.start+r.count);for(let p=f,v=u;p<v;p++)co.fromBufferAttribute(d,p),Nc(co,p,c,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Nc(o,t,e,i,n,s,r){const a=Ea.distanceSqToPoint(o);if(a<e){const c=new P;Ea.closestPointToPoint(o,c),c.applyMatrix4(i);const l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class ct extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Ee extends Ve{constructor(t,e,i,n,s,r,a,c,l){super(t,e,i,n,s,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class lh extends Ve{constructor(t,e,i,n,s,r,a,c,l,h=qn){if(h!==qn&&h!==is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===qn&&(i=xn),i===void 0&&h===is&&(i=es),super(null,n,s,r,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:mi,this.minFilter=c!==void 0?c:mi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class _i{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let n=0;const s=i.length;let r;e?r=e:r=t*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(n=Math.floor(a+(c-a)/2),l=i[n]-r,l<0)a=n+1;else if(l>0)c=n-1;else{c=n;break}if(n=c,i[n]===r)return n/(s-1);const h=i[n],f=i[n+1]-h,u=(r-h)/f;return(n+u)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);const r=this.getPoint(n),a=this.getPoint(s),c=e||(r.isVector2?new lt:new P);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new P,n=[],s=[],r=[],a=new P,c=new ue;for(let u=0;u<=t;u++){const p=u/t;n[u]=this.getTangentAt(p,new P)}s[0]=new P,r[0]=new P;let l=Number.MAX_VALUE;const h=Math.abs(n[0].x),d=Math.abs(n[0].y),f=Math.abs(n[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],a),r[0].crossVectors(n[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(n[u-1],n[u]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos($t(n[u-1].dot(n[u]),-1,1));s[u].applyMatrix4(c.makeRotationAxis(a,p))}r[u].crossVectors(n[u],s[u])}if(e===!0){let u=Math.acos($t(s[0].dot(s[t]),-1,1));u/=t,n[0].dot(a.crossVectors(s[0],s[t]))>0&&(u=-u);for(let p=1;p<=t;p++)s[p].applyMatrix4(c.makeRotationAxis(n[p],u*p)),r[p].crossVectors(n[p],s[p])}return{tangents:n,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ga extends _i{constructor(t=0,e=0,i=1,n=1,s=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new lt){const i=e,n=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(r?s=0:s=n),this.aClockwise===!0&&!r&&(s===n?s=-n:s=s-n);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,u=l-this.aY;c=f*h-u*d+this.aX,l=f*d+u*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class uu extends Ga{constructor(t,e,i,n,s,r){super(t,e,i,i,n,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Ha(){let o=0,t=0,e=0,i=0;function n(s,r,a,c){o=s,t=a,e=-3*s+3*r-2*a-c,i=2*s-2*r+a+c}return{initCatmullRom:function(s,r,a,c,l){n(r,a,l*(a-s),l*(c-r))},initNonuniformCatmullRom:function(s,r,a,c,l,h,d){let f=(r-s)/l-(a-s)/(l+h)+(a-r)/h,u=(a-r)/h-(c-r)/(h+d)+(c-a)/d;f*=h,u*=h,n(r,a,f,u)},calc:function(s){const r=s*s,a=r*s;return o+t*s+e*r+i*a}}}const lo=new P,fr=new Ha,pr=new Ha,mr=new Ha;class fu extends _i{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new P){const i=e,n=this.points,s=n.length,r=(s-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=n[(a-1)%s]:(lo.subVectors(n[0],n[1]).add(n[0]),l=lo);const d=n[a%s],f=n[(a+1)%s];if(this.closed||a+2<s?h=n[(a+2)%s]:(lo.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=lo),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(h),u);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),fr.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,p,v,g),pr.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,p,v,g),mr.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(fr.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),pr.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),mr.initCatmullRom(l.z,d.z,f.z,h.z,this.tension));return i.set(fr.calc(c),pr.calc(c),mr.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new P().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Fc(o,t,e,i,n){const s=(i-t)*.5,r=(n-e)*.5,a=o*o,c=o*a;return(2*e-2*i+s+r)*c+(-3*e+3*i-2*s-r)*a+s*o+e}function pu(o,t){const e=1-o;return e*e*t}function mu(o,t){return 2*(1-o)*o*t}function gu(o,t){return o*o*t}function As(o,t,e,i){return pu(o,t)+mu(o,e)+gu(o,i)}function vu(o,t){const e=1-o;return e*e*e*t}function yu(o,t){const e=1-o;return 3*e*e*o*t}function xu(o,t){return 3*(1-o)*o*o*t}function Mu(o,t){return o*o*o*t}function Rs(o,t,e,i,n){return vu(o,t)+yu(o,e)+xu(o,i)+Mu(o,n)}class hh extends _i{constructor(t=new lt,e=new lt,i=new lt,n=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new lt){const i=e,n=this.v0,s=this.v1,r=this.v2,a=this.v3;return i.set(Rs(t,n.x,s.x,r.x,a.x),Rs(t,n.y,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class wu extends _i{constructor(t=new P,e=new P,i=new P,n=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new P){const i=e,n=this.v0,s=this.v1,r=this.v2,a=this.v3;return i.set(Rs(t,n.x,s.x,r.x,a.x),Rs(t,n.y,s.y,r.y,a.y),Rs(t,n.z,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class dh extends _i{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _u extends _i{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class uh extends _i{constructor(t=new lt,e=new lt,i=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new lt){const i=e,n=this.v0,s=this.v1,r=this.v2;return i.set(As(t,n.x,s.x,r.x),As(t,n.y,s.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Va extends _i{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){const i=e,n=this.v0,s=this.v1,r=this.v2;return i.set(As(t,n.x,s.x,r.x),As(t,n.y,s.y,r.y),As(t,n.z,s.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fh extends _i{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){const i=e,n=this.points,s=(n.length-1)*t,r=Math.floor(s),a=s-r,c=n[r===0?r:r-1],l=n[r],h=n[r>n.length-2?n.length-1:r+1],d=n[r>n.length-3?n.length-1:r+2];return i.set(Fc(a,c.x,l.x,h.x,d.x),Fc(a,c.y,l.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new lt().fromArray(n))}return this}}var Ta=Object.freeze({__proto__:null,ArcCurve:uu,CatmullRomCurve3:fu,CubicBezierCurve:hh,CubicBezierCurve3:wu,EllipseCurve:Ga,LineCurve:dh,LineCurve3:_u,QuadraticBezierCurve:uh,QuadraticBezierCurve3:Va,SplineCurve:fh});class bu extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ta[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),n=this.getCurveLengths();let s=0;for(;s<n.length;){if(n[s]>=i){const r=n[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let n=0,s=this.curves;n<s.length;n++){const r=s[n],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(new Ta[n.type]().fromJSON(n))}return this}}class Su extends bu{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new dh(this.currentPoint.clone(),new lt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){const s=new uh(this.currentPoint.clone(),new lt(t,e),new lt(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,s,r){const a=new hh(this.currentPoint.clone(),new lt(t,e),new lt(i,n),new lt(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new fh(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,s,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,n,s,r),this}absarc(t,e,i,n,s,r){return this.absellipse(t,e,i,i,n,s,r),this}ellipse(t,e,i,n,s,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,n,s,r,a,c),this}absellipse(t,e,i,n,s,r,a,c){const l=new Ga(t,e,i,n,s,r,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Wa extends xe{constructor(t=[new lt(0,-.5),new lt(.5,0),new lt(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=$t(n,0,Math.PI*2);const s=[],r=[],a=[],c=[],l=[],h=1/e,d=new P,f=new lt,u=new P,p=new P,v=new P;let g=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,u.x=m*1,u.y=-g,u.z=m*0,v.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,u.x=m*1,u.y=-g,u.z=m*0,p.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),c.push(u.x,u.y,u.z),v.copy(p)}for(let M=0;M<=e;M++){const x=i+M*h*n,y=Math.sin(x),T=Math.cos(x);for(let R=0;R<=t.length-1;R++){d.x=t[R].x*y,d.y=t[R].y,d.z=t[R].x*T,r.push(d.x,d.y,d.z),f.x=M/e,f.y=R/(t.length-1),a.push(f.x,f.y);const L=c[3*R+0]*y,C=c[3*R+1],S=c[3*R+0]*T;l.push(L,C,S)}}for(let M=0;M<e;M++)for(let x=0;x<t.length-1;x++){const y=x+M*t.length,T=y,R=y+t.length,L=y+t.length+1,C=y+1;s.push(T,R,C),s.push(L,C,R)}this.setIndex(s),this.setAttribute("position",new qt(r,3)),this.setAttribute("uv",new qt(a,2)),this.setAttribute("normal",new qt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wa(t.points,t.segments,t.phiStart,t.phiLength)}}class zo extends Wa{constructor(t=1,e=1,i=4,n=8){const s=new Su;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:n}}static fromJSON(t){return new zo(t.radius,t.length,t.capSegments,t.radialSegments)}}class Ye extends xe{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const s=[],r=[],a=[],c=[],l=new P,h=new lt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const u=i+d/e*n;l.x=t*Math.cos(u),l.y=t*Math.sin(u),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ye(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class _t extends xe{constructor(t=1,e=1,i=1,n=32,s=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:c};const l=this;n=Math.floor(n),s=Math.floor(s);const h=[],d=[],f=[],u=[];let p=0;const v=[],g=i/2;let m=0;M(),r===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new qt(d,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(u,2));function M(){const y=new P,T=new P;let R=0;const L=(e-t)/i;for(let C=0;C<=s;C++){const S=[],_=C/s,E=_*(e-t)+t;for(let z=0;z<=n;z++){const N=z/n,F=N*c+a,X=Math.sin(F),W=Math.cos(F);T.x=E*X,T.y=-_*i+g,T.z=E*W,d.push(T.x,T.y,T.z),y.set(X,L,W).normalize(),f.push(y.x,y.y,y.z),u.push(N,1-_),S.push(p++)}v.push(S)}for(let C=0;C<n;C++)for(let S=0;S<s;S++){const _=v[S][C],E=v[S+1][C],z=v[S+1][C+1],N=v[S][C+1];(t>0||S!==0)&&(h.push(_,E,N),R+=3),(e>0||S!==s-1)&&(h.push(E,z,N),R+=3)}l.addGroup(m,R,0),m+=R}function x(y){const T=p,R=new lt,L=new P;let C=0;const S=y===!0?t:e,_=y===!0?1:-1;for(let z=1;z<=n;z++)d.push(0,g*_,0),f.push(0,_,0),u.push(.5,.5),p++;const E=p;for(let z=0;z<=n;z++){const F=z/n*c+a,X=Math.cos(F),W=Math.sin(F);L.x=S*W,L.y=g*_,L.z=S*X,d.push(L.x,L.y,L.z),f.push(0,_,0),R.x=X*.5+.5,R.y=W*.5*_+.5,u.push(R.x,R.y),p++}for(let z=0;z<n;z++){const N=T+z,F=E+z;y===!0?h.push(F,F+1,N):h.push(F+1,F,N),C+=3}l.addGroup(m,C,y===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _t(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Qe extends _t{constructor(t=1,e=1,i=32,n=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,i,n,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Qe(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Bo extends xe{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const s=[],r=[];a(n),l(i),h(),this.setAttribute("position",new qt(s,3)),this.setAttribute("normal",new qt(s.slice(),3)),this.setAttribute("uv",new qt(r,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const x=new P,y=new P,T=new P;for(let R=0;R<e.length;R+=3)u(e[R+0],x),u(e[R+1],y),u(e[R+2],T),c(x,y,T,M)}function c(M,x,y,T){const R=T+1,L=[];for(let C=0;C<=R;C++){L[C]=[];const S=M.clone().lerp(y,C/R),_=x.clone().lerp(y,C/R),E=R-C;for(let z=0;z<=E;z++)z===0&&C===R?L[C][z]=S:L[C][z]=S.clone().lerp(_,z/E)}for(let C=0;C<R;C++)for(let S=0;S<2*(R-C)-1;S++){const _=Math.floor(S/2);S%2===0?(f(L[C][_+1]),f(L[C+1][_]),f(L[C][_])):(f(L[C][_+1]),f(L[C+1][_+1]),f(L[C+1][_]))}}function l(M){const x=new P;for(let y=0;y<s.length;y+=3)x.x=s[y+0],x.y=s[y+1],x.z=s[y+2],x.normalize().multiplyScalar(M),s[y+0]=x.x,s[y+1]=x.y,s[y+2]=x.z}function h(){const M=new P;for(let x=0;x<s.length;x+=3){M.x=s[x+0],M.y=s[x+1],M.z=s[x+2];const y=g(M)/2/Math.PI+.5,T=m(M)/Math.PI+.5;r.push(y,1-T)}p(),d()}function d(){for(let M=0;M<r.length;M+=6){const x=r[M+0],y=r[M+2],T=r[M+4],R=Math.max(x,y,T),L=Math.min(x,y,T);R>.9&&L<.1&&(x<.2&&(r[M+0]+=1),y<.2&&(r[M+2]+=1),T<.2&&(r[M+4]+=1))}}function f(M){s.push(M.x,M.y,M.z)}function u(M,x){const y=M*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function p(){const M=new P,x=new P,y=new P,T=new P,R=new lt,L=new lt,C=new lt;for(let S=0,_=0;S<s.length;S+=9,_+=6){M.set(s[S+0],s[S+1],s[S+2]),x.set(s[S+3],s[S+4],s[S+5]),y.set(s[S+6],s[S+7],s[S+8]),R.set(r[_+0],r[_+1]),L.set(r[_+2],r[_+3]),C.set(r[_+4],r[_+5]),T.copy(M).add(x).add(y).divideScalar(3);const E=g(T);v(R,_+0,M,E),v(L,_+2,x,E),v(C,_+4,y,E)}}function v(M,x,y,T){T<0&&M.x===1&&(r[x]=M.x-1),y.x===0&&y.z===0&&(r[x]=T/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bo(t.vertices,t.indices,t.radius,t.details)}}class ko extends Bo{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ko(t.radius,t.detail)}}const ho=new P,uo=new P,gr=new P,fo=new ti;class Oc extends xe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const n=Math.pow(10,4),s=Math.cos(Kn*e),r=t.getIndex(),a=t.getAttribute("position"),c=r?r.count:a.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),f={},u=[];for(let p=0;p<c;p+=3){r?(l[0]=r.getX(p),l[1]=r.getX(p+1),l[2]=r.getX(p+2)):(l[0]=p,l[1]=p+1,l[2]=p+2);const{a:v,b:g,c:m}=fo;if(v.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),m.fromBufferAttribute(a,l[2]),fo.getNormal(gr),d[0]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,d[1]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,d[2]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let M=0;M<3;M++){const x=(M+1)%3,y=d[M],T=d[x],R=fo[h[M]],L=fo[h[x]],C=`${y}_${T}`,S=`${T}_${y}`;S in f&&f[S]?(gr.dot(f[S].normal)<=s&&(u.push(R.x,R.y,R.z),u.push(L.x,L.y,L.z)),f[S]=null):C in f||(f[C]={index0:l[M],index1:l[x],normal:gr.clone()})}}for(const p in f)if(f[p]){const{index0:v,index1:g}=f[p];ho.fromBufferAttribute(a,v),uo.fromBufferAttribute(a,g),u.push(ho.x,ho.y,ho.z),u.push(uo.x,uo.y,uo.z)}this.setAttribute("position",new qt(u,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class De extends Bo{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new De(t.radius,t.detail)}}class he extends xe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,r=e/2,a=Math.floor(i),c=Math.floor(n),l=a+1,h=c+1,d=t/a,f=e/c,u=[],p=[],v=[],g=[];for(let m=0;m<h;m++){const M=m*f-r;for(let x=0;x<l;x++){const y=x*d-s;p.push(y,-M,0),v.push(0,0,1),g.push(x/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){const x=M+l*m,y=M+l*(m+1),T=M+1+l*(m+1),R=M+1+l*m;u.push(x,y,R),u.push(y,T,R)}this.setIndex(u),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new he(t.width,t.height,t.widthSegments,t.heightSegments)}}class Oe extends xe{constructor(t=.5,e=1,i=32,n=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:r},i=Math.max(3,i),n=Math.max(1,n);const a=[],c=[],l=[],h=[];let d=t;const f=(e-t)/n,u=new P,p=new lt;for(let v=0;v<=n;v++){for(let g=0;g<=i;g++){const m=s+g/i*r;u.x=d*Math.cos(m),u.y=d*Math.sin(m),c.push(u.x,u.y,u.z),l.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,h.push(p.x,p.y)}d+=f}for(let v=0;v<n;v++){const g=v*(i+1);for(let m=0;m<i;m++){const M=m+g,x=M,y=M+i+1,T=M+i+2,R=M+1;a.push(x,y,R),a.push(y,T,R)}}this.setIndex(a),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oe(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class me extends xe{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(r+a,Math.PI);let l=0;const h=[],d=new P,f=new P,u=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){const M=[],x=m/i;let y=0;m===0&&r===0?y=.5/e:m===i&&c===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){const R=T/e;d.x=-t*Math.cos(n+R*s)*Math.sin(r+x*a),d.y=t*Math.cos(r+x*a),d.z=t*Math.sin(n+R*s)*Math.sin(r+x*a),p.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),g.push(R+y,1-x),M.push(l++)}h.push(M)}for(let m=0;m<i;m++)for(let M=0;M<e;M++){const x=h[m][M+1],y=h[m][M],T=h[m+1][M],R=h[m+1][M+1];(m!==0||r>0)&&u.push(x,y,R),(m!==i-1||c<Math.PI)&&u.push(y,T,R)}this.setIndex(u),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new me(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ae extends xe{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);const r=[],a=[],c=[],l=[],h=new P,d=new P,f=new P;for(let u=0;u<=i;u++)for(let p=0;p<=n;p++){const v=p/n*s,g=u/i*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(d,h).normalize(),c.push(f.x,f.y,f.z),l.push(p/n),l.push(u/i)}for(let u=1;u<=i;u++)for(let p=1;p<=n;p++){const v=(n+1)*u+p-1,g=(n+1)*(u-1)+p-1,m=(n+1)*(u-1)+p,M=(n+1)*u+p;r.push(v,g,M),r.push(g,m,M)}this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ae(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Xa extends xe{constructor(t=new Va(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:s};const r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new P,c=new P,l=new lt;let h=new P;const d=[],f=[],u=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new qt(d,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(u,2));function v(){for(let x=0;x<e;x++)g(x);g(s===!1?e:0),M(),m()}function g(x){h=t.getPointAt(x/e,h);const y=r.normals[x],T=r.binormals[x];for(let R=0;R<=n;R++){const L=R/n*Math.PI*2,C=Math.sin(L),S=-Math.cos(L);c.x=S*y.x+C*T.x,c.y=S*y.y+C*T.y,c.z=S*y.z+C*T.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,d.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=e;x++)for(let y=1;y<=n;y++){const T=(n+1)*(x-1)+(y-1),R=(n+1)*x+(y-1),L=(n+1)*x+y,C=(n+1)*(x-1)+y;p.push(T,R,C),p.push(R,L,C)}}function M(){for(let x=0;x<=e;x++)for(let y=0;y<=n;y++)l.x=x/e,l.y=y/n,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Xa(new Ta[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class U extends ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kl,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Eu extends U{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new lt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Tu extends ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Au extends ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class $a extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class bn extends $a{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const vr=new ue,Bc=new P,kc=new P;class ph{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ka,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Bc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bc),kc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kc),e.updateMatrixWorld(),vr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vr),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(vr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Gc=new ue,gs=new P,yr=new P;class Ru extends ph{constructor(){super(new Ae(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,n=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),gs.setFromMatrixPosition(t.matrixWorld),i.position.copy(gs),yr.copy(i.position),yr.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(yr),i.updateMatrixWorld(),n.makeTranslation(-gs.x,-gs.y,-gs.z),Gc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gc)}}class mh extends $a{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Ru}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class gh extends sh{constructor(t=-1,e=1,i=1,n=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,r=i+t,a=n+e,c=n-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Pu extends ph{constructor(){super(new gh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ue extends $a{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new Pu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Cu extends Ae{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}const Hc=new ue;class vh{constructor(t,e,i=0,n=1/0){this.ray=new Fo(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Ba,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Hc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hc),this}intersectObject(t,e=!0,i=[]){return Aa(t,this,i,e),i.sort(Vc),i}intersectObjects(t,e=!0,i=[]){for(let n=0,s=t.length;n<s;n++)Aa(t[n],this,i,e);return i.sort(Vc),i}}function Vc(o,t){return o.distance-t.distance}function Aa(o,t,e,i){let n=!0;if(o.layers.test(t.layers)&&o.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const s=o.children;for(let r=0,a=s.length;r<a;r++)Aa(s[r],t,e,!0)}}class Lu extends To{constructor(t=10,e=10,i=4473924,n=8947848){i=new Lt(i),n=new Lt(n);const s=e/2,r=t/e,a=t/2,c=[],l=[];for(let f=0,u=0,p=-a;f<=e;f++,p+=r){c.push(-a,0,p,a,0,p),c.push(p,0,-a,p,0,a);const v=f===s?i:n;v.toArray(l,u),u+=3,v.toArray(l,u),u+=3,v.toArray(l,u),u+=3,v.toArray(l,u),u+=3}const h=new xe;h.setAttribute("position",new qt(c,3)),h.setAttribute("color",new qt(l,3));const d=new Ts({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function Wc(o,t,e,i){const n=Iu(i);switch(e){case Hl:return o*t;case Wl:return o*t;case Xl:return o*t*2;case $l:return o*t/n.components*n.byteLength;case za:return o*t/n.components*n.byteLength;case Yl:return o*t*2/n.components*n.byteLength;case Na:return o*t*2/n.components*n.byteLength;case Vl:return o*t*3/n.components*n.byteLength;case pi:return o*t*4/n.components*n.byteLength;case Fa:return o*t*4/n.components*n.byteLength;case wo:case _o:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case bo:case So:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case jr:case ta:return Math.max(o,16)*Math.max(t,8)/4;case Jr:case Qr:return Math.max(o,8)*Math.max(t,8)/2;case ea:case ia:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case na:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case sa:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case oa:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case ra:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case aa:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case ca:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case la:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case ha:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case da:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case ua:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case fa:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case pa:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case ma:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case ga:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case va:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Eo:case ya:case xa:return Math.ceil(o/4)*Math.ceil(t/4)*16;case ql:case Ma:return Math.ceil(o/4)*Math.ceil(t/4)*8;case wa:case _a:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Iu(o){switch(o){case Oi:case Bl:return{byteLength:1,components:1};case Ps:case kl:case Ls:return{byteLength:2,components:1};case Da:case Ua:return{byteLength:2,components:4};case xn:case Ia:case Di:return{byteLength:4,components:1};case Gl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:La}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=La);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yh(){let o=null,t=!1,e=null,i=null;function n(s,r){e(s,r),i=o.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=o.requestAnimationFrame(n),t=!0)},stop:function(){o.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){o=s}}}function Du(o){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,f=o.createBuffer();o.bindBuffer(c,f),o.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=o.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=o.HALF_FLOAT:u=o.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=o.SHORT;else if(l instanceof Uint32Array)u=o.UNSIGNED_INT;else if(l instanceof Int32Array)u=o.INT;else if(l instanceof Int8Array)u=o.BYTE;else if(l instanceof Uint8Array)u=o.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){const h=c.array,d=c.updateRanges;if(o.bindBuffer(l,a),d.length===0)o.bufferSubData(l,0,h);else{d.sort((u,p)=>u.start-p.start);let f=0;for(let u=1;u<d.length;u++){const p=d[f],v=d[u];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,d[f]=v)}d.length=f+1;for(let u=0,p=d.length;u<p;u++){const v=d[u];o.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(o.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:n,remove:s,update:r}}var Uu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zu=`#ifdef USE_ALPHAHASH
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
#endif`,Nu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ou=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ku=`#ifdef USE_AOMAP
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
#endif`,Gu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hu=`#ifdef USE_BATCHING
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
#endif`,Vu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$u=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yu=`#ifdef USE_IRIDESCENCE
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
#endif`,qu=`#ifdef USE_BUMPMAP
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
#endif`,Ku=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ju=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ju=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sf=`#define PI 3.141592653589793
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
} // validated`,of=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rf=`vec3 transformedNormal = objectNormal;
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
#endif`,af=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,df="gl_FragColor = linearToOutputTexel( gl_FragColor );",uf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ff=`#ifdef USE_ENVMAP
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
#endif`,pf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vf=`#ifdef USE_ENVMAP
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
#endif`,yf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_f=`#ifdef USE_GRADIENTMAP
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
}`,bf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tf=`uniform bool receiveShadow;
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
#endif`,Af=`#ifdef USE_ENVMAP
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
#endif`,Rf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,If=`PhysicalMaterial material;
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
#endif`,Df=`struct PhysicalMaterial {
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
}`,Uf=`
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
#endif`,zf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ff=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Of=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wf=`#if defined( USE_POINTS_UV )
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
#endif`,Xf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$f=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zf=`#ifdef USE_MORPHTARGETS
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
#endif`,Jf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ip=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,np=`#ifdef USE_NORMALMAP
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
#endif`,sp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ap=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,up=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xp=`float getShadowMask() {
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
}`,Mp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wp=`#ifdef USE_SKINNING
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
#endif`,_p=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bp=`#ifdef USE_SKINNING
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
#endif`,Sp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ep=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ap=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rp=`#ifdef USE_TRANSMISSION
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
#endif`,Pp=`#ifdef USE_TRANSMISSION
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zp=`uniform sampler2D t2D;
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
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kp=`#include <common>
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
}`,Gp=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Hp=`#define DISTANCE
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
}`,Vp=`#define DISTANCE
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`uniform float scale;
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
}`,Yp=`uniform vec3 diffuse;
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
}`,qp=`#include <common>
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
}`,Kp=`uniform vec3 diffuse;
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
}`,Zp=`#define LAMBERT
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
}`,Jp=`#define LAMBERT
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
}`,jp=`#define MATCAP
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
}`,Qp=`#define MATCAP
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
}`,tm=`#define NORMAL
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
}`,em=`#define NORMAL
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
}`,im=`#define PHONG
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
}`,nm=`#define PHONG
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
}`,sm=`#define STANDARD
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
}`,om=`#define STANDARD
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
}`,rm=`#define TOON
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
}`,am=`#define TOON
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
}`,cm=`uniform float size;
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
}`,lm=`uniform vec3 diffuse;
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
}`,hm=`#include <common>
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
}`,dm=`uniform vec3 color;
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
}`,um=`uniform float rotation;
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
}`,fm=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:Uu,alphahash_pars_fragment:zu,alphamap_fragment:Nu,alphamap_pars_fragment:Fu,alphatest_fragment:Ou,alphatest_pars_fragment:Bu,aomap_fragment:ku,aomap_pars_fragment:Gu,batching_pars_vertex:Hu,batching_vertex:Vu,begin_vertex:Wu,beginnormal_vertex:Xu,bsdfs:$u,iridescence_fragment:Yu,bumpmap_pars_fragment:qu,clipping_planes_fragment:Ku,clipping_planes_pars_fragment:Zu,clipping_planes_pars_vertex:Ju,clipping_planes_vertex:ju,color_fragment:Qu,color_pars_fragment:tf,color_pars_vertex:ef,color_vertex:nf,common:sf,cube_uv_reflection_fragment:of,defaultnormal_vertex:rf,displacementmap_pars_vertex:af,displacementmap_vertex:cf,emissivemap_fragment:lf,emissivemap_pars_fragment:hf,colorspace_fragment:df,colorspace_pars_fragment:uf,envmap_fragment:ff,envmap_common_pars_fragment:pf,envmap_pars_fragment:mf,envmap_pars_vertex:gf,envmap_physical_pars_fragment:Af,envmap_vertex:vf,fog_vertex:yf,fog_pars_vertex:xf,fog_fragment:Mf,fog_pars_fragment:wf,gradientmap_pars_fragment:_f,lightmap_pars_fragment:bf,lights_lambert_fragment:Sf,lights_lambert_pars_fragment:Ef,lights_pars_begin:Tf,lights_toon_fragment:Rf,lights_toon_pars_fragment:Pf,lights_phong_fragment:Cf,lights_phong_pars_fragment:Lf,lights_physical_fragment:If,lights_physical_pars_fragment:Df,lights_fragment_begin:Uf,lights_fragment_maps:zf,lights_fragment_end:Nf,logdepthbuf_fragment:Ff,logdepthbuf_pars_fragment:Of,logdepthbuf_pars_vertex:Bf,logdepthbuf_vertex:kf,map_fragment:Gf,map_pars_fragment:Hf,map_particle_fragment:Vf,map_particle_pars_fragment:Wf,metalnessmap_fragment:Xf,metalnessmap_pars_fragment:$f,morphinstance_vertex:Yf,morphcolor_vertex:qf,morphnormal_vertex:Kf,morphtarget_pars_vertex:Zf,morphtarget_vertex:Jf,normal_fragment_begin:jf,normal_fragment_maps:Qf,normal_pars_fragment:tp,normal_pars_vertex:ep,normal_vertex:ip,normalmap_pars_fragment:np,clearcoat_normal_fragment_begin:sp,clearcoat_normal_fragment_maps:op,clearcoat_pars_fragment:rp,iridescence_pars_fragment:ap,opaque_fragment:cp,packing:lp,premultiplied_alpha_fragment:hp,project_vertex:dp,dithering_fragment:up,dithering_pars_fragment:fp,roughnessmap_fragment:pp,roughnessmap_pars_fragment:mp,shadowmap_pars_fragment:gp,shadowmap_pars_vertex:vp,shadowmap_vertex:yp,shadowmask_pars_fragment:xp,skinbase_vertex:Mp,skinning_pars_vertex:wp,skinning_vertex:_p,skinnormal_vertex:bp,specularmap_fragment:Sp,specularmap_pars_fragment:Ep,tonemapping_fragment:Tp,tonemapping_pars_fragment:Ap,transmission_fragment:Rp,transmission_pars_fragment:Pp,uv_pars_fragment:Cp,uv_pars_vertex:Lp,uv_vertex:Ip,worldpos_vertex:Dp,background_vert:Up,background_frag:zp,backgroundCube_vert:Np,backgroundCube_frag:Fp,cube_vert:Op,cube_frag:Bp,depth_vert:kp,depth_frag:Gp,distanceRGBA_vert:Hp,distanceRGBA_frag:Vp,equirect_vert:Wp,equirect_frag:Xp,linedashed_vert:$p,linedashed_frag:Yp,meshbasic_vert:qp,meshbasic_frag:Kp,meshlambert_vert:Zp,meshlambert_frag:Jp,meshmatcap_vert:jp,meshmatcap_frag:Qp,meshnormal_vert:tm,meshnormal_frag:em,meshphong_vert:im,meshphong_frag:nm,meshphysical_vert:sm,meshphysical_frag:om,meshtoon_vert:rm,meshtoon_frag:am,points_vert:cm,points_frag:lm,shadow_vert:hm,shadow_frag:dm,sprite_vert:um,sprite_frag:fm},ht={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},yi={basic:{uniforms:Ge([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Ge([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Ge([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Ge([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Ge([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Ge([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Ge([ht.points,ht.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Ge([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Ge([ht.common,ht.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Ge([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Ge([ht.sprite,ht.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:Ge([ht.common,ht.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:Ge([ht.lights,ht.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};yi.physical={uniforms:Ge([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};const po={r:0,b:0,g:0},rn=new Mi,pm=new ue;function mm(o,t,e,i,n,s,r){const a=new Lt(0);let c=s===!0?0:1,l,h,d=null,f=0,u=null;function p(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function v(x){let y=!1;const T=p(x);T===null?m(a,c):T&&T.isColor&&(m(T,1),y=!0);const R=o.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(o.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function g(x,y){const T=p(y);T&&(T.isCubeTexture||T.mapping===No)?(h===void 0&&(h=new w(new B(1,1,1),new Ji({name:"BackgroundCubeMaterial",uniforms:ss(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),rn.copy(y.backgroundRotation),rn.x*=-1,rn.y*=-1,rn.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(rn.y*=-1,rn.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(pm.makeRotationFromEuler(rn)),h.material.toneMapped=ie.getTransfer(T.colorSpace)!==le,(d!==T||f!==T.version||u!==o.toneMapping)&&(h.material.needsUpdate=!0,d=T,f=T.version,u=o.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new w(new he(2,2),new Ji({name:"BackgroundMaterial",uniforms:ss(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ie.getTransfer(T.colorSpace)!==le,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||f!==T.version||u!==o.toneMapping)&&(l.material.needsUpdate=!0,d=T,f=T.version,u=o.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,y){x.getRGB(po,nh(o)),i.buffers.color.setClear(po.r,po.g,po.b,y,r)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),c=y,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,m(a,c)},render:v,addToRenderList:g,dispose:M}}function gm(o,t){const e=o.getParameter(o.MAX_VERTEX_ATTRIBS),i={},n=f(null);let s=n,r=!1;function a(_,E,z,N,F){let X=!1;const W=d(N,z,E);s!==W&&(s=W,l(s.object)),X=u(_,N,z,F),X&&p(_,N,z,F),F!==null&&t.update(F,o.ELEMENT_ARRAY_BUFFER),(X||r)&&(r=!1,y(_,E,z,N),F!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return o.createVertexArray()}function l(_){return o.bindVertexArray(_)}function h(_){return o.deleteVertexArray(_)}function d(_,E,z){const N=z.wireframe===!0;let F=i[_.id];F===void 0&&(F={},i[_.id]=F);let X=F[E.id];X===void 0&&(X={},F[E.id]=X);let W=X[N];return W===void 0&&(W=f(c()),X[N]=W),W}function f(_){const E=[],z=[],N=[];for(let F=0;F<e;F++)E[F]=0,z[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:z,attributeDivisors:N,object:_,attributes:{},index:null}}function u(_,E,z,N){const F=s.attributes,X=E.attributes;let W=0;const O=z.getAttributes();for(const G in O)if(O[G].location>=0){const it=F[G];let Q=X[G];if(Q===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor)),it===void 0||it.attribute!==Q||Q&&it.data!==Q.data)return!0;W++}return s.attributesNum!==W||s.index!==N}function p(_,E,z,N){const F={},X=E.attributes;let W=0;const O=z.getAttributes();for(const G in O)if(O[G].location>=0){let it=X[G];it===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(it=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(it=_.instanceColor));const Q={};Q.attribute=it,it&&it.data&&(Q.data=it.data),F[G]=Q,W++}s.attributes=F,s.attributesNum=W,s.index=N}function v(){const _=s.newAttributes;for(let E=0,z=_.length;E<z;E++)_[E]=0}function g(_){m(_,0)}function m(_,E){const z=s.newAttributes,N=s.enabledAttributes,F=s.attributeDivisors;z[_]=1,N[_]===0&&(o.enableVertexAttribArray(_),N[_]=1),F[_]!==E&&(o.vertexAttribDivisor(_,E),F[_]=E)}function M(){const _=s.newAttributes,E=s.enabledAttributes;for(let z=0,N=E.length;z<N;z++)E[z]!==_[z]&&(o.disableVertexAttribArray(z),E[z]=0)}function x(_,E,z,N,F,X,W){W===!0?o.vertexAttribIPointer(_,E,z,F,X):o.vertexAttribPointer(_,E,z,N,F,X)}function y(_,E,z,N){v();const F=N.attributes,X=z.getAttributes(),W=E.defaultAttributeValues;for(const O in X){const G=X[O];if(G.location>=0){let J=F[O];if(J===void 0&&(O==="instanceMatrix"&&_.instanceMatrix&&(J=_.instanceMatrix),O==="instanceColor"&&_.instanceColor&&(J=_.instanceColor)),J!==void 0){const it=J.normalized,Q=J.itemSize,rt=t.get(J);if(rt===void 0)continue;const Rt=rt.buffer,K=rt.type,ot=rt.bytesPerElement,Mt=K===o.INT||K===o.UNSIGNED_INT||J.gpuType===Ia;if(J.isInterleavedBufferAttribute){const dt=J.data,It=dt.stride,Ft=J.offset;if(dt.isInstancedInterleavedBuffer){for(let Vt=0;Vt<G.locationSize;Vt++)m(G.location+Vt,dt.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Vt=0;Vt<G.locationSize;Vt++)g(G.location+Vt);o.bindBuffer(o.ARRAY_BUFFER,Rt);for(let Vt=0;Vt<G.locationSize;Vt++)x(G.location+Vt,Q/G.locationSize,K,it,It*ot,(Ft+Q/G.locationSize*Vt)*ot,Mt)}else{if(J.isInstancedBufferAttribute){for(let dt=0;dt<G.locationSize;dt++)m(G.location+dt,J.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let dt=0;dt<G.locationSize;dt++)g(G.location+dt);o.bindBuffer(o.ARRAY_BUFFER,Rt);for(let dt=0;dt<G.locationSize;dt++)x(G.location+dt,Q/G.locationSize,K,it,Q*ot,Q/G.locationSize*dt*ot,Mt)}}else if(W!==void 0){const it=W[O];if(it!==void 0)switch(it.length){case 2:o.vertexAttrib2fv(G.location,it);break;case 3:o.vertexAttrib3fv(G.location,it);break;case 4:o.vertexAttrib4fv(G.location,it);break;default:o.vertexAttrib1fv(G.location,it)}}}}M()}function T(){C();for(const _ in i){const E=i[_];for(const z in E){const N=E[z];for(const F in N)h(N[F].object),delete N[F];delete E[z]}delete i[_]}}function R(_){if(i[_.id]===void 0)return;const E=i[_.id];for(const z in E){const N=E[z];for(const F in N)h(N[F].object),delete N[F];delete E[z]}delete i[_.id]}function L(_){for(const E in i){const z=i[E];if(z[_.id]===void 0)continue;const N=z[_.id];for(const F in N)h(N[F].object),delete N[F];delete z[_.id]}}function C(){S(),r=!0,s!==n&&(s=n,l(s.object))}function S(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:R,releaseStatesOfProgram:L,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function vm(o,t,e){let i;function n(l){i=l}function s(l,h){o.drawArrays(i,l,h),e.update(h,i,1)}function r(l,h,d){d!==0&&(o.drawArraysInstanced(i,l,h,d),e.update(h,i,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,d);let u=0;for(let p=0;p<d;p++)u+=h[p];e.update(u,i,1)}function c(l,h,d,f){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<l.length;p++)r(l[p],h[p],f[p]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,d);let p=0;for(let v=0;v<d;v++)p+=h[v]*f[v];e.update(p,i,1)}}this.setMode=n,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ym(o,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");n=o.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(L){return!(L!==pi&&i.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){const C=L===Ls&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Oi&&i.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Di&&!C)}function c(L){if(L==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),p=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=o.getParameter(o.MAX_TEXTURE_SIZE),g=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),m=o.getParameter(o.MAX_VERTEX_ATTRIBS),M=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),x=o.getParameter(o.MAX_VARYING_VECTORS),y=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,R=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:T,maxSamples:R}}function xm(o){const t=this;let e=null,i=0,n=!1,s=!1;const r=new Ci,a=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||i!==0||n;return n=f,i=d.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){const p=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,m=o.get(d);if(!n||p===null||p.length===0||s&&!g)s?h(null):l();else{const M=s?0:i,x=M*4;let y=m.clippingState||null;c.value=y,y=h(p,f,x,u);for(let T=0;T!==x;++T)y[T]=e[T];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,p){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=c.value,p!==!0||g===null){const m=u+v*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,y=u;x!==v;++x,y+=4)r.copy(d[x]).applyMatrix4(M,a),r.normal.toArray(g,y),g[y+3]=r.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Mm(o){let t=new WeakMap;function e(r,a){return a===qr?r.mapping=Qn:a===Kr&&(r.mapping=ts),r}function i(r){if(r&&r.isTexture){const a=r.mapping;if(a===qr||a===Kr)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new au(c.height);return l.fromEquirectangularTexture(o,r),t.set(r,l),r.addEventListener("dispose",n),e(l.texture,r.mapping)}else return null}}return r}function n(r){const a=r.target;a.removeEventListener("dispose",n);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const Yn=4,Xc=[.125,.215,.35,.446,.526,.582],vn=20,xr=new gh,$c=new Lt;let Mr=null,wr=0,_r=0,br=!1;const fn=(1+Math.sqrt(5))/2,Hn=1/fn,Yc=[new P(-fn,Hn,0),new P(fn,Hn,0),new P(-Hn,0,fn),new P(Hn,0,fn),new P(0,fn,-Hn),new P(0,fn,Hn),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class qc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){Mr=this._renderer.getRenderTarget(),wr=this._renderer.getActiveCubeFace(),_r=this._renderer.getActiveMipmapLevel(),br=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,n,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Mr,wr,_r),this._renderer.xr.enabled=br,t.scissorTest=!1,mo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qn||t.mapping===ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Mr=this._renderer.getRenderTarget(),wr=this._renderer.getActiveCubeFace(),_r=this._renderer.getActiveMipmapLevel(),br=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:Ls,format:pi,colorSpace:ns,depthBuffer:!1},n=Kc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kc(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wm(s)),this._blurMaterial=_m(s,t,e)}return n}_compileMaterial(t){const e=new w(this._lodPlanes[0],t);this._renderer.compile(e,xr)}_sceneToCubeUV(t,e,i,n){const a=new Ae(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor($c),h.toneMapping=Ki,h.autoClear=!1;const u=new ft({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),p=new w(new B,u);let v=!1;const g=t.background;g?g.isColor&&(u.color.copy(g),t.background=null,v=!0):(u.color.copy($c),v=!0);for(let m=0;m<6;m++){const M=m%3;M===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):M===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const x=this._cubeSize;mo(n,M*x,m>2?x:0,x,x),h.setRenderTarget(n),v&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===Qn||t.mapping===ts;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zc());const s=n?this._cubemapMaterial:this._equirectMaterial,r=new w(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;mo(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(r,xr)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Yc[(n-s-1)%Yc.length];this._blur(t,s-1,s,r,a)}e.autoClear=i}_blur(t,e,i,n,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,n,"latitudinal",s),this._halfBlur(r,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new w(this._lodPlanes[n],l),f=l.uniforms,u=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*vn-1),v=s/p,g=isFinite(s)?1+Math.floor(h*v):vn;g>vn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${vn}`);const m=[];let M=0;for(let L=0;L<vn;++L){const C=L/v,S=Math.exp(-C*C/2);m.push(S),L===0?M+=S:L<g&&(M+=2*S)}for(let L=0;L<m.length;L++)m[L]=m[L]/M;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=p,f.mipInt.value=x-i;const y=this._sizeLods[n],T=3*y*(n>x-Yn?n-x+Yn:0),R=4*(this._cubeSize-y);mo(e,T,R,3*y,2*y),c.setRenderTarget(e),c.render(d,xr)}}function wm(o){const t=[],e=[],i=[];let n=o;const s=o-Yn+1+Xc.length;for(let r=0;r<s;r++){const a=Math.pow(2,n);e.push(a);let c=1/a;r>o-Yn?c=Xc[r-o+Yn-1]:r===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,p=6,v=3,g=2,m=1,M=new Float32Array(v*p*u),x=new Float32Array(g*p*u),y=new Float32Array(m*p*u);for(let R=0;R<u;R++){const L=R%3*2/3-1,C=R>2?0:-1,S=[L,C,0,L+2/3,C,0,L+2/3,C+1,0,L,C,0,L+2/3,C+1,0,L,C+1,0];M.set(S,v*p*R),x.set(f,g*p*R);const _=[R,R,R,R,R,R];y.set(_,m*p*R)}const T=new xe;T.setAttribute("position",new ei(M,v)),T.setAttribute("uv",new ei(x,g)),T.setAttribute("faceIndex",new ei(y,m)),t.push(T),n>Yn&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Kc(o,t,e){const i=new Mn(o,t,e);return i.texture.mapping=No,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function mo(o,t,e,i,n){o.viewport.set(t,e,i,n),o.scissor.set(t,e,i,n)}function _m(o,t,e){const i=new Float32Array(vn),n=new P(0,1,0);return new Ji({name:"SphericalGaussianBlur",defines:{n:vn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Ya(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Zc(){return new Ji({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ya(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Jc(){return new Ji({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ya(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Ya(){return`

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
	`}function bm(o){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===qr||c===Kr,h=c===Qn||c===ts;if(l||h){let d=t.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new qc(o)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const u=a.image;return l&&u&&u.height>0||h&&u&&n(u)?(e===null&&(e=new qc(o)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function n(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function Sm(o){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=o.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&$n("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Em(o,t,e,i){const n={},s=new WeakMap;function r(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",r),delete n[f.id];const u=s.get(f);u&&(t.remove(u),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return n[f.id]===!0||(f.addEventListener("dispose",r),n[f.id]=!0,e.memory.geometries++),f}function c(d){const f=d.attributes;for(const u in f)t.update(f[u],o.ARRAY_BUFFER)}function l(d){const f=[],u=d.index,p=d.attributes.position;let v=0;if(u!==null){const M=u.array;v=u.version;for(let x=0,y=M.length;x<y;x+=3){const T=M[x+0],R=M[x+1],L=M[x+2];f.push(T,R,R,L,L,T)}}else if(p!==void 0){const M=p.array;v=p.version;for(let x=0,y=M.length/3-1;x<y;x+=3){const T=x+0,R=x+1,L=x+2;f.push(T,R,R,L,L,T)}}else return;const g=new(Jl(f)?ih:eh)(f,1);g.version=v;const m=s.get(d);m&&t.remove(m),s.set(d,g)}function h(d){const f=s.get(d);if(f){const u=d.index;u!==null&&f.version<u.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function Tm(o,t,e){let i;function n(f){i=f}let s,r;function a(f){s=f.type,r=f.bytesPerElement}function c(f,u){o.drawElements(i,u,s,f*r),e.update(u,i,1)}function l(f,u,p){p!==0&&(o.drawElementsInstanced(i,u,s,f*r,p),e.update(u,i,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,f,0,p);let g=0;for(let m=0;m<p;m++)g+=u[m];e.update(g,i,1)}function d(f,u,p,v){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/r,u[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(i,u,0,s,f,0,v,0,p);let m=0;for(let M=0;M<p;M++)m+=u[M]*v[M];e.update(m,i,1)}}this.setMode=n,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Am(o){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,a){switch(e.calls++,r){case o.TRIANGLES:e.triangles+=a*(s/3);break;case o.LINES:e.lines+=a*(s/2);break;case o.LINE_STRIP:e.lines+=a*(s-1);break;case o.LINE_LOOP:e.lines+=a*s;break;case o.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Rm(o,t,e){const i=new WeakMap,n=new de;function s(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==d){let _=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",_)};var u=_;f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;p===!0&&(y=1),v===!0&&(y=2),g===!0&&(y=3);let T=a.attributes.position.count*y,R=1;T>t.maxTextureSize&&(R=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const L=new Float32Array(T*R*4*d),C=new Ql(L,T,R,d);C.type=Di,C.needsUpdate=!0;const S=y*4;for(let E=0;E<d;E++){const z=m[E],N=M[E],F=x[E],X=T*R*4*E;for(let W=0;W<z.count;W++){const O=W*S;p===!0&&(n.fromBufferAttribute(z,W),L[X+O+0]=n.x,L[X+O+1]=n.y,L[X+O+2]=n.z,L[X+O+3]=0),v===!0&&(n.fromBufferAttribute(N,W),L[X+O+4]=n.x,L[X+O+5]=n.y,L[X+O+6]=n.z,L[X+O+7]=0),g===!0&&(n.fromBufferAttribute(F,W),L[X+O+8]=n.x,L[X+O+9]=n.y,L[X+O+10]=n.z,L[X+O+11]=F.itemSize===4?n.w:1)}}f={count:d,texture:C,size:new lt(T,R)},i.set(a,f),a.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(o,"morphTexture",r.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];const v=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(o,"morphTargetBaseInfluence",v),c.getUniforms().setValue(o,"morphTargetInfluences",l)}c.getUniforms().setValue(o,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(o,"morphTargetsTextureSize",f.size)}return{update:s}}function Pm(o,t,e,i){let n=new WeakMap;function s(c){const l=i.render.frame,h=c.geometry,d=t.get(c,h);if(n.get(d)!==l&&(t.update(d),n.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),n.get(c)!==l&&(e.update(c.instanceMatrix,o.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,o.ARRAY_BUFFER),n.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;n.get(f)!==l&&(f.update(),n.set(f,l))}return d}function r(){n=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:r}}const xh=new Ve,jc=new lh(1,1),Mh=new Ql,wh=new Xd,_h=new oh,Qc=[],tl=[],el=new Float32Array(16),il=new Float32Array(9),nl=new Float32Array(4);function rs(o,t,e){const i=o[0];if(i<=0||i>0)return o;const n=t*e;let s=Qc[n];if(s===void 0&&(s=new Float32Array(n),Qc[n]=s),t!==0){i.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,o[r].toArray(s,a)}return s}function Re(o,t){if(o.length!==t.length)return!1;for(let e=0,i=o.length;e<i;e++)if(o[e]!==t[e])return!1;return!0}function Pe(o,t){for(let e=0,i=t.length;e<i;e++)o[e]=t[e]}function Go(o,t){let e=tl[t];e===void 0&&(e=new Int32Array(t),tl[t]=e);for(let i=0;i!==t;++i)e[i]=o.allocateTextureUnit();return e}function Cm(o,t){const e=this.cache;e[0]!==t&&(o.uniform1f(this.addr,t),e[0]=t)}function Lm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;o.uniform2fv(this.addr,t),Pe(e,t)}}function Im(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;o.uniform3fv(this.addr,t),Pe(e,t)}}function Dm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;o.uniform4fv(this.addr,t),Pe(e,t)}}function Um(o,t){const e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;o.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,i))return;nl.set(i),o.uniformMatrix2fv(this.addr,!1,nl),Pe(e,i)}}function zm(o,t){const e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;o.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,i))return;il.set(i),o.uniformMatrix3fv(this.addr,!1,il),Pe(e,i)}}function Nm(o,t){const e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;o.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,i))return;el.set(i),o.uniformMatrix4fv(this.addr,!1,el),Pe(e,i)}}function Fm(o,t){const e=this.cache;e[0]!==t&&(o.uniform1i(this.addr,t),e[0]=t)}function Om(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;o.uniform2iv(this.addr,t),Pe(e,t)}}function Bm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;o.uniform3iv(this.addr,t),Pe(e,t)}}function km(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;o.uniform4iv(this.addr,t),Pe(e,t)}}function Gm(o,t){const e=this.cache;e[0]!==t&&(o.uniform1ui(this.addr,t),e[0]=t)}function Hm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;o.uniform2uiv(this.addr,t),Pe(e,t)}}function Vm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;o.uniform3uiv(this.addr,t),Pe(e,t)}}function Wm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;o.uniform4uiv(this.addr,t),Pe(e,t)}}function Xm(o,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n);let s;this.type===o.SAMPLER_2D_SHADOW?(jc.compareFunction=Zl,s=jc):s=xh,e.setTexture2D(t||s,n)}function $m(o,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||wh,n)}function Ym(o,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||_h,n)}function qm(o,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Mh,n)}function Km(o){switch(o){case 5126:return Cm;case 35664:return Lm;case 35665:return Im;case 35666:return Dm;case 35674:return Um;case 35675:return zm;case 35676:return Nm;case 5124:case 35670:return Fm;case 35667:case 35671:return Om;case 35668:case 35672:return Bm;case 35669:case 35673:return km;case 5125:return Gm;case 36294:return Hm;case 36295:return Vm;case 36296:return Wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Xm;case 35679:case 36299:case 36307:return $m;case 35680:case 36300:case 36308:case 36293:return Ym;case 36289:case 36303:case 36311:case 36292:return qm}}function Zm(o,t){o.uniform1fv(this.addr,t)}function Jm(o,t){const e=rs(t,this.size,2);o.uniform2fv(this.addr,e)}function jm(o,t){const e=rs(t,this.size,3);o.uniform3fv(this.addr,e)}function Qm(o,t){const e=rs(t,this.size,4);o.uniform4fv(this.addr,e)}function t0(o,t){const e=rs(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,e)}function e0(o,t){const e=rs(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,e)}function i0(o,t){const e=rs(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,e)}function n0(o,t){o.uniform1iv(this.addr,t)}function s0(o,t){o.uniform2iv(this.addr,t)}function o0(o,t){o.uniform3iv(this.addr,t)}function r0(o,t){o.uniform4iv(this.addr,t)}function a0(o,t){o.uniform1uiv(this.addr,t)}function c0(o,t){o.uniform2uiv(this.addr,t)}function l0(o,t){o.uniform3uiv(this.addr,t)}function h0(o,t){o.uniform4uiv(this.addr,t)}function d0(o,t,e){const i=this.cache,n=t.length,s=Go(e,n);Re(i,s)||(o.uniform1iv(this.addr,s),Pe(i,s));for(let r=0;r!==n;++r)e.setTexture2D(t[r]||xh,s[r])}function u0(o,t,e){const i=this.cache,n=t.length,s=Go(e,n);Re(i,s)||(o.uniform1iv(this.addr,s),Pe(i,s));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||wh,s[r])}function f0(o,t,e){const i=this.cache,n=t.length,s=Go(e,n);Re(i,s)||(o.uniform1iv(this.addr,s),Pe(i,s));for(let r=0;r!==n;++r)e.setTextureCube(t[r]||_h,s[r])}function p0(o,t,e){const i=this.cache,n=t.length,s=Go(e,n);Re(i,s)||(o.uniform1iv(this.addr,s),Pe(i,s));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||Mh,s[r])}function m0(o){switch(o){case 5126:return Zm;case 35664:return Jm;case 35665:return jm;case 35666:return Qm;case 35674:return t0;case 35675:return e0;case 35676:return i0;case 5124:case 35670:return n0;case 35667:case 35671:return s0;case 35668:case 35672:return o0;case 35669:case 35673:return r0;case 5125:return a0;case 36294:return c0;case 36295:return l0;case 36296:return h0;case 35678:case 36198:case 36298:case 36306:case 35682:return d0;case 35679:case 36299:case 36307:return u0;case 35680:case 36300:case 36308:case 36293:return f0;case 36289:case 36303:case 36311:case 36292:return p0}}class g0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Km(e.type)}}class v0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=m0(e.type)}}class y0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,r=n.length;s!==r;++s){const a=n[s];a.setValue(t,e[a.id],i)}}}const Sr=/(\w+)(\])?(\[|\.)?/g;function sl(o,t){o.seq.push(t),o.map[t.id]=t}function x0(o,t,e){const i=o.name,n=i.length;for(Sr.lastIndex=0;;){const s=Sr.exec(i),r=Sr.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===n){sl(e,l===void 0?new g0(a,o,t):new v0(a,o,t));break}else{let d=e.map[a];d===void 0&&(d=new y0(a),sl(e,d)),e=d}}}class Ao{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=t.getActiveUniform(e,n),r=t.getUniformLocation(e,s.name);x0(s,r,this)}}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,r=e.length;s!==r;++s){const a=e[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.id in e&&i.push(r)}return i}}function ol(o,t,e){const i=o.createShader(t);return o.shaderSource(i,e),o.compileShader(i),i}const M0=37297;let w0=0;function _0(o,t){const e=o.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=n;r<s;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const rl=new Ht;function b0(o){ie._getMatrix(rl,ie.workingColorSpace,o);const t=`mat3( ${rl.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(o)){case Po:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function al(o,t,e){const i=o.getShaderParameter(t,o.COMPILE_STATUS),n=o.getShaderInfoLog(t).trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+_0(o.getShaderSource(t),r)}else return n}function S0(o,t){const e=b0(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function E0(o,t){let e;switch(t){case nd:e="Linear";break;case sd:e="Reinhard";break;case od:e="Cineon";break;case Fl:e="ACESFilmic";break;case ad:e="AgX";break;case cd:e="Neutral";break;case rd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+o+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const go=new P;function T0(){ie.getLuminanceCoefficients(go);const o=go.x.toFixed(4),t=go.y.toFixed(4),e=go.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A0(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bs).join(`
`)}function R0(o){const t=[];for(const e in o){const i=o[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function P0(o,t){const e={},i=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=o.getActiveAttrib(t,n),r=s.name;let a=1;s.type===o.FLOAT_MAT2&&(a=2),s.type===o.FLOAT_MAT3&&(a=3),s.type===o.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:o.getAttribLocation(t,r),locationSize:a}}return e}function bs(o){return o!==""}function cl(o,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ll(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const C0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ra(o){return o.replace(C0,I0)}const L0=new Map;function I0(o,t){let e=Xt[t];if(e===void 0){const i=L0.get(t);if(i!==void 0)e=Xt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ra(e)}const D0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hl(o){return o.replace(D0,U0)}function U0(o,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function dl(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function z0(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Ul?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===zl?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Pi&&(t="SHADOWMAP_TYPE_VSM"),t}function N0(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Qn:case ts:t="ENVMAP_TYPE_CUBE";break;case No:t="ENVMAP_TYPE_CUBE_UV";break}return t}function F0(o){let t="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case ts:t="ENVMAP_MODE_REFRACTION";break}return t}function O0(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Nl:t="ENVMAP_BLENDING_MULTIPLY";break;case ed:t="ENVMAP_BLENDING_MIX";break;case id:t="ENVMAP_BLENDING_ADD";break}return t}function B0(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function k0(o,t,e,i){const n=o.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=z0(e),l=N0(e),h=F0(e),d=O0(e),f=B0(e),u=A0(e),p=R0(s),v=n.createProgram();let g,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(bs).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(bs).join(`
`),m.length>0&&(m+=`
`)):(g=[dl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bs).join(`
`),m=[dl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Ki?E0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,S0("linearToOutputTexel",e.outputColorSpace),T0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bs).join(`
`)),r=Ra(r),r=cl(r,e),r=ll(r,e),a=Ra(a),a=cl(a,e),a=ll(a,e),r=hl(r),a=hl(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=M+g+r,y=M+m+a,T=ol(n,n.VERTEX_SHADER,x),R=ol(n,n.FRAGMENT_SHADER,y);n.attachShader(v,T),n.attachShader(v,R),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function L(E){if(o.debug.checkShaderErrors){const z=n.getProgramInfoLog(v).trim(),N=n.getShaderInfoLog(T).trim(),F=n.getShaderInfoLog(R).trim();let X=!0,W=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(X=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(n,v,T,R);else{const O=al(n,T,"vertex"),G=al(n,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+z+`
`+O+`
`+G)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(N===""||F==="")&&(W=!1);W&&(E.diagnostics={runnable:X,programLog:z,vertexShader:{log:N,prefix:g},fragmentShader:{log:F,prefix:m}})}n.deleteShader(T),n.deleteShader(R),C=new Ao(n,v),S=P0(n,v)}let C;this.getUniforms=function(){return C===void 0&&L(this),C};let S;this.getAttributes=function(){return S===void 0&&L(this),S};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=n.getProgramParameter(v,M0)),_},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=w0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=R,this}let G0=0;class H0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new V0(t),e.set(t,i)),i}}class V0{constructor(t){this.id=G0++,this.code=t,this.usedTimes=0}}function W0(o,t,e,i,n,s,r){const a=new Ba,c=new H0,l=new Set,h=[],d=n.logarithmicDepthBuffer,f=n.vertexTextures;let u=n.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,_,E,z,N){const F=z.fog,X=N.geometry,W=S.isMeshStandardMaterial?z.environment:null,O=(S.isMeshStandardMaterial?e:t).get(S.envMap||W),G=O&&O.mapping===No?O.image.height:null,J=p[S.type];S.precision!==null&&(u=n.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));const it=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Q=it!==void 0?it.length:0;let rt=0;X.morphAttributes.position!==void 0&&(rt=1),X.morphAttributes.normal!==void 0&&(rt=2),X.morphAttributes.color!==void 0&&(rt=3);let Rt,K,ot,Mt;if(J){const oe=yi[J];Rt=oe.vertexShader,K=oe.fragmentShader}else Rt=S.vertexShader,K=S.fragmentShader,c.update(S),ot=c.getVertexShaderID(S),Mt=c.getFragmentShaderID(S);const dt=o.getRenderTarget(),It=o.state.buffers.depth.getReversed(),Ft=N.isInstancedMesh===!0,Vt=N.isBatchedMesh===!0,ce=!!S.map,Yt=!!S.matcap,ge=!!O,D=!!S.aoMap,Pt=!!S.lightMap,ut=!!S.bumpMap,Dt=!!S.normalMap,pt=!!S.displacementMap,Zt=!!S.emissiveMap,bt=!!S.metalnessMap,I=!!S.roughnessMap,b=S.anisotropy>0,$=S.clearcoat>0,tt=S.dispersion>0,nt=S.iridescence>0,j=S.sheen>0,Ct=S.transmission>0,vt=b&&!!S.anisotropyMap,St=$&&!!S.clearcoatMap,Jt=$&&!!S.clearcoatNormalMap,at=$&&!!S.clearcoatRoughnessMap,Et=nt&&!!S.iridescenceMap,Nt=nt&&!!S.iridescenceThicknessMap,Ot=j&&!!S.sheenColorMap,Tt=j&&!!S.sheenRoughnessMap,Kt=!!S.specularMap,Wt=!!S.specularColorMap,pe=!!S.specularIntensityMap,k=Ct&&!!S.transmissionMap,mt=Ct&&!!S.thicknessMap,Z=!!S.gradientMap,et=!!S.alphaMap,xt=S.alphaTest>0,yt=!!S.alphaHash,Gt=!!S.extensions;let Me=Ki;S.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Me=o.toneMapping);const ze={shaderID:J,shaderType:S.type,shaderName:S.name,vertexShader:Rt,fragmentShader:K,defines:S.defines,customVertexShaderID:ot,customFragmentShaderID:Mt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:Vt,batchingColor:Vt&&N._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&N.instanceColor!==null,instancingMorph:Ft&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:dt===null?o.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:ns,alphaToCoverage:!!S.alphaToCoverage,map:ce,matcap:Yt,envMap:ge,envMapMode:ge&&O.mapping,envMapCubeUVHeight:G,aoMap:D,lightMap:Pt,bumpMap:ut,normalMap:Dt,displacementMap:f&&pt,emissiveMap:Zt,normalMapObjectSpace:Dt&&S.normalMapType===ud,normalMapTangentSpace:Dt&&S.normalMapType===Kl,metalnessMap:bt,roughnessMap:I,anisotropy:b,anisotropyMap:vt,clearcoat:$,clearcoatMap:St,clearcoatNormalMap:Jt,clearcoatRoughnessMap:at,dispersion:tt,iridescence:nt,iridescenceMap:Et,iridescenceThicknessMap:Nt,sheen:j,sheenColorMap:Ot,sheenRoughnessMap:Tt,specularMap:Kt,specularColorMap:Wt,specularIntensityMap:pe,transmission:Ct,transmissionMap:k,thicknessMap:mt,gradientMap:Z,opaque:S.transparent===!1&&S.blending===zi&&S.alphaToCoverage===!1,alphaMap:et,alphaTest:xt,alphaHash:yt,combine:S.combine,mapUv:ce&&v(S.map.channel),aoMapUv:D&&v(S.aoMap.channel),lightMapUv:Pt&&v(S.lightMap.channel),bumpMapUv:ut&&v(S.bumpMap.channel),normalMapUv:Dt&&v(S.normalMap.channel),displacementMapUv:pt&&v(S.displacementMap.channel),emissiveMapUv:Zt&&v(S.emissiveMap.channel),metalnessMapUv:bt&&v(S.metalnessMap.channel),roughnessMapUv:I&&v(S.roughnessMap.channel),anisotropyMapUv:vt&&v(S.anisotropyMap.channel),clearcoatMapUv:St&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&v(S.sheenRoughnessMap.channel),specularMapUv:Kt&&v(S.specularMap.channel),specularColorMapUv:Wt&&v(S.specularColorMap.channel),specularIntensityMapUv:pe&&v(S.specularIntensityMap.channel),transmissionMapUv:k&&v(S.transmissionMap.channel),thicknessMapUv:mt&&v(S.thicknessMap.channel),alphaMapUv:et&&v(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Dt||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!X.attributes.uv&&(ce||et),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:It,skinning:N.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:rt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:o.shadowMap.enabled&&E.length>0,shadowMapType:o.shadowMap.type,toneMapping:Me,decodeVideoTexture:ce&&S.map.isVideoTexture===!0&&ie.getTransfer(S.map.colorSpace)===le,decodeVideoTextureEmissive:Zt&&S.emissiveMap.isVideoTexture===!0&&ie.getTransfer(S.emissiveMap.colorSpace)===le,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ye,flipSided:S.side===He,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Gt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&S.extensions.multiDraw===!0||Vt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function m(S){const _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(const E in S.defines)_.push(E),_.push(S.defines[E]);return S.isRawShaderMaterial===!1&&(M(_,S),x(_,S),_.push(o.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function M(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function x(S,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){const _=p[S.type];let E;if(_){const z=yi[_];E=nu.clone(z.uniforms)}else E=S.uniforms;return E}function T(S,_){let E;for(let z=0,N=h.length;z<N;z++){const F=h[z];if(F.cacheKey===_){E=F,++E.usedTimes;break}}return E===void 0&&(E=new k0(o,_,S,s),h.push(E)),E}function R(S){if(--S.usedTimes===0){const _=h.indexOf(S);h[_]=h[h.length-1],h.pop(),S.destroy()}}function L(S){c.remove(S)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:T,releaseProgram:R,releaseShaderCache:L,programs:h,dispose:C}}function X0(){let o=new WeakMap;function t(r){return o.has(r)}function e(r){let a=o.get(r);return a===void 0&&(a={},o.set(r,a)),a}function i(r){o.delete(r)}function n(r,a,c){o.get(r)[a]=c}function s(){o=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function $0(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function ul(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function fl(){const o=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function r(d,f,u,p,v,g){let m=o[t];return m===void 0?(m={id:d.id,object:d,geometry:f,material:u,groupOrder:p,renderOrder:d.renderOrder,z:v,group:g},o[t]=m):(m.id=d.id,m.object=d,m.geometry=f,m.material=u,m.groupOrder=p,m.renderOrder=d.renderOrder,m.z=v,m.group=g),t++,m}function a(d,f,u,p,v,g){const m=r(d,f,u,p,v,g);u.transmission>0?i.push(m):u.transparent===!0?n.push(m):e.push(m)}function c(d,f,u,p,v,g){const m=r(d,f,u,p,v,g);u.transmission>0?i.unshift(m):u.transparent===!0?n.unshift(m):e.unshift(m)}function l(d,f){e.length>1&&e.sort(d||$0),i.length>1&&i.sort(f||ul),n.length>1&&n.sort(f||ul)}function h(){for(let d=t,f=o.length;d<f;d++){const u=o[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:a,unshift:c,finish:h,sort:l}}function Y0(){let o=new WeakMap;function t(i,n){const s=o.get(i);let r;return s===void 0?(r=new fl,o.set(i,[r])):n>=s.length?(r=new fl,s.push(r)):r=s[n],r}function e(){o=new WeakMap}return{get:t,dispose:e}}function q0(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Lt};break;case"SpotLight":e={position:new P,direction:new P,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new P,halfWidth:new P,halfHeight:new P};break}return o[t.id]=e,e}}}function K0(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=e,e}}}let Z0=0;function J0(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function j0(o){const t=new q0,e=K0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new P);const n=new P,s=new ue,r=new ue;function a(l){let h=0,d=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let u=0,p=0,v=0,g=0,m=0,M=0,x=0,y=0,T=0,R=0,L=0;l.sort(J0);for(let S=0,_=l.length;S<_;S++){const E=l[S],z=E.color,N=E.intensity,F=E.distance,X=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=z.r*N,d+=z.g*N,f+=z.b*N;else if(E.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(E.sh.coefficients[W],N);L++}else if(E.isDirectionalLight){const W=t.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const O=E.shadow,G=e.get(E);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,i.directionalShadow[u]=G,i.directionalShadowMap[u]=X,i.directionalShadowMatrix[u]=E.shadow.matrix,M++}i.directional[u]=W,u++}else if(E.isSpotLight){const W=t.get(E);W.position.setFromMatrixPosition(E.matrixWorld),W.color.copy(z).multiplyScalar(N),W.distance=F,W.coneCos=Math.cos(E.angle),W.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),W.decay=E.decay,i.spot[v]=W;const O=E.shadow;if(E.map&&(i.spotLightMap[T]=E.map,T++,O.updateMatrices(E),E.castShadow&&R++),i.spotLightMatrix[v]=O.matrix,E.castShadow){const G=e.get(E);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,i.spotShadow[v]=G,i.spotShadowMap[v]=X,y++}v++}else if(E.isRectAreaLight){const W=t.get(E);W.color.copy(z).multiplyScalar(N),W.halfWidth.set(E.width*.5,0,0),W.halfHeight.set(0,E.height*.5,0),i.rectArea[g]=W,g++}else if(E.isPointLight){const W=t.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity),W.distance=E.distance,W.decay=E.decay,E.castShadow){const O=E.shadow,G=e.get(E);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,G.shadowCameraNear=O.camera.near,G.shadowCameraFar=O.camera.far,i.pointShadow[p]=G,i.pointShadowMap[p]=X,i.pointShadowMatrix[p]=E.shadow.matrix,x++}i.point[p]=W,p++}else if(E.isHemisphereLight){const W=t.get(E);W.skyColor.copy(E.color).multiplyScalar(N),W.groundColor.copy(E.groundColor).multiplyScalar(N),i.hemi[m]=W,m++}}g>0&&(o.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ht.LTC_FLOAT_1,i.rectAreaLTC2=ht.LTC_FLOAT_2):(i.rectAreaLTC1=ht.LTC_HALF_1,i.rectAreaLTC2=ht.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;const C=i.hash;(C.directionalLength!==u||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==M||C.numPointShadows!==x||C.numSpotShadows!==y||C.numSpotMaps!==T||C.numLightProbes!==L)&&(i.directional.length=u,i.spot.length=v,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=y+T-R,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=L,C.directionalLength=u,C.pointLength=p,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=M,C.numPointShadows=x,C.numSpotShadows=y,C.numSpotMaps=T,C.numLightProbes=L,i.version=Z0++)}function c(l,h){let d=0,f=0,u=0,p=0,v=0;const g=h.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){const x=l[m];if(x.isDirectionalLight){const y=i.directional[d];y.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(g),d++}else if(x.isSpotLight){const y=i.spot[u];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(g),u++}else if(x.isRectAreaLight){const y=i.rectArea[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),r.identity(),s.copy(x.matrixWorld),s.premultiply(g),r.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),p++}else if(x.isPointLight){const y=i.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:i}}function pl(o){const t=new j0(o),e=[],i=[];function n(h){l.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function r(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:r}}function Q0(o){let t=new WeakMap;function e(n,s=0){const r=t.get(n);let a;return r===void 0?(a=new pl(o),t.set(n,[a])):s>=r.length?(a=new pl(o),r.push(a)):a=r[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const tg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eg=`uniform sampler2D shadow_pass;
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
}`;function ig(o,t,e){let i=new ka;const n=new lt,s=new lt,r=new de,a=new Tu({depthPacking:dd}),c=new Au,l={},h=e.maxTextureSize,d={[Zi]:He,[He]:Zi,[ye]:ye},f=new Ji({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:tg,fragmentShader:eg}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const p=new xe;p.setAttribute("position",new ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new w(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ul;let m=this.type;this.render=function(R,L,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;const S=o.getRenderTarget(),_=o.getActiveCubeFace(),E=o.getActiveMipmapLevel(),z=o.state;z.setBlending(qi),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const N=m!==Pi&&this.type===Pi,F=m===Pi&&this.type!==Pi;for(let X=0,W=R.length;X<W;X++){const O=R[X],G=O.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);const J=G.getFrameExtents();if(n.multiply(J),s.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/J.x),n.x=s.x*J.x,G.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/J.y),n.y=s.y*J.y,G.mapSize.y=s.y)),G.map===null||N===!0||F===!0){const Q=this.type!==Pi?{minFilter:mi,magFilter:mi}:{};G.map!==null&&G.map.dispose(),G.map=new Mn(n.x,n.y,Q),G.map.texture.name=O.name+".shadowMap",G.camera.updateProjectionMatrix()}o.setRenderTarget(G.map),o.clear();const it=G.getViewportCount();for(let Q=0;Q<it;Q++){const rt=G.getViewport(Q);r.set(s.x*rt.x,s.y*rt.y,s.x*rt.z,s.y*rt.w),z.viewport(r),G.updateMatrices(O,Q),i=G.getFrustum(),y(L,C,G.camera,O,this.type)}G.isPointLightShadow!==!0&&this.type===Pi&&M(G,C),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,o.setRenderTarget(S,_,E)};function M(R,L){const C=t.update(v);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,u.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Mn(n.x,n.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,o.setRenderTarget(R.mapPass),o.clear(),o.renderBufferDirect(L,null,C,f,v,null),u.uniforms.shadow_pass.value=R.mapPass.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,o.setRenderTarget(R.map),o.clear(),o.renderBufferDirect(L,null,C,u,v,null)}function x(R,L,C,S){let _=null;const E=C.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(E!==void 0)_=E;else if(_=C.isPointLight===!0?c:a,o.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const z=_.uuid,N=L.uuid;let F=l[z];F===void 0&&(F={},l[z]=F);let X=F[N];X===void 0&&(X=_.clone(),F[N]=X,L.addEventListener("dispose",T)),_=X}if(_.visible=L.visible,_.wireframe=L.wireframe,S===Pi?_.side=L.shadowSide!==null?L.shadowSide:L.side:_.side=L.shadowSide!==null?L.shadowSide:d[L.side],_.alphaMap=L.alphaMap,_.alphaTest=L.alphaTest,_.map=L.map,_.clipShadows=L.clipShadows,_.clippingPlanes=L.clippingPlanes,_.clipIntersection=L.clipIntersection,_.displacementMap=L.displacementMap,_.displacementScale=L.displacementScale,_.displacementBias=L.displacementBias,_.wireframeLinewidth=L.wireframeLinewidth,_.linewidth=L.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const z=o.properties.get(_);z.light=C}return _}function y(R,L,C,S,_){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&_===Pi)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,R.matrixWorld);const N=t.update(R),F=R.material;if(Array.isArray(F)){const X=N.groups;for(let W=0,O=X.length;W<O;W++){const G=X[W],J=F[G.materialIndex];if(J&&J.visible){const it=x(R,J,S,_);R.onBeforeShadow(o,R,L,C,N,it,G),o.renderBufferDirect(C,null,N,it,R,G),R.onAfterShadow(o,R,L,C,N,it,G)}}}else if(F.visible){const X=x(R,F,S,_);R.onBeforeShadow(o,R,L,C,N,X,null),o.renderBufferDirect(C,null,N,X,R,null),R.onAfterShadow(o,R,L,C,N,X,null)}}const z=R.children;for(let N=0,F=z.length;N<F;N++)y(z[N],L,C,S,_)}function T(R){R.target.removeEventListener("dispose",T);for(const C in l){const S=l[C],_=R.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}const ng={[Gr]:Hr,[Vr]:$r,[Wr]:Yr,[jn]:Xr,[Hr]:Gr,[$r]:Vr,[Yr]:Wr,[Xr]:jn};function sg(o,t){function e(){let k=!1;const mt=new de;let Z=null;const et=new de(0,0,0,0);return{setMask:function(xt){Z!==xt&&!k&&(o.colorMask(xt,xt,xt,xt),Z=xt)},setLocked:function(xt){k=xt},setClear:function(xt,yt,Gt,Me,ze){ze===!0&&(xt*=Me,yt*=Me,Gt*=Me),mt.set(xt,yt,Gt,Me),et.equals(mt)===!1&&(o.clearColor(xt,yt,Gt,Me),et.copy(mt))},reset:function(){k=!1,Z=null,et.set(-1,0,0,0)}}}function i(){let k=!1,mt=!1,Z=null,et=null,xt=null;return{setReversed:function(yt){if(mt!==yt){const Gt=t.get("EXT_clip_control");mt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);const Me=xt;xt=null,this.setClear(Me)}mt=yt},getReversed:function(){return mt},setTest:function(yt){yt?dt(o.DEPTH_TEST):It(o.DEPTH_TEST)},setMask:function(yt){Z!==yt&&!k&&(o.depthMask(yt),Z=yt)},setFunc:function(yt){if(mt&&(yt=ng[yt]),et!==yt){switch(yt){case Gr:o.depthFunc(o.NEVER);break;case Hr:o.depthFunc(o.ALWAYS);break;case Vr:o.depthFunc(o.LESS);break;case jn:o.depthFunc(o.LEQUAL);break;case Wr:o.depthFunc(o.EQUAL);break;case Xr:o.depthFunc(o.GEQUAL);break;case $r:o.depthFunc(o.GREATER);break;case Yr:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}et=yt}},setLocked:function(yt){k=yt},setClear:function(yt){xt!==yt&&(mt&&(yt=1-yt),o.clearDepth(yt),xt=yt)},reset:function(){k=!1,Z=null,et=null,xt=null,mt=!1}}}function n(){let k=!1,mt=null,Z=null,et=null,xt=null,yt=null,Gt=null,Me=null,ze=null;return{setTest:function(oe){k||(oe?dt(o.STENCIL_TEST):It(o.STENCIL_TEST))},setMask:function(oe){mt!==oe&&!k&&(o.stencilMask(oe),mt=oe)},setFunc:function(oe,ai,bi){(Z!==oe||et!==ai||xt!==bi)&&(o.stencilFunc(oe,ai,bi),Z=oe,et=ai,xt=bi)},setOp:function(oe,ai,bi){(yt!==oe||Gt!==ai||Me!==bi)&&(o.stencilOp(oe,ai,bi),yt=oe,Gt=ai,Me=bi)},setLocked:function(oe){k=oe},setClear:function(oe){ze!==oe&&(o.clearStencil(oe),ze=oe)},reset:function(){k=!1,mt=null,Z=null,et=null,xt=null,yt=null,Gt=null,Me=null,ze=null}}}const s=new e,r=new i,a=new n,c=new WeakMap,l=new WeakMap;let h={},d={},f=new WeakMap,u=[],p=null,v=!1,g=null,m=null,M=null,x=null,y=null,T=null,R=null,L=new Lt(0,0,0),C=0,S=!1,_=null,E=null,z=null,N=null,F=null;const X=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,O=0;const G=o.getParameter(o.VERSION);G.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=O>=1):G.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=O>=2);let J=null,it={};const Q=o.getParameter(o.SCISSOR_BOX),rt=o.getParameter(o.VIEWPORT),Rt=new de().fromArray(Q),K=new de().fromArray(rt);function ot(k,mt,Z,et){const xt=new Uint8Array(4),yt=o.createTexture();o.bindTexture(k,yt),o.texParameteri(k,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(k,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Gt=0;Gt<Z;Gt++)k===o.TEXTURE_3D||k===o.TEXTURE_2D_ARRAY?o.texImage3D(mt,0,o.RGBA,1,1,et,0,o.RGBA,o.UNSIGNED_BYTE,xt):o.texImage2D(mt+Gt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,xt);return yt}const Mt={};Mt[o.TEXTURE_2D]=ot(o.TEXTURE_2D,o.TEXTURE_2D,1),Mt[o.TEXTURE_CUBE_MAP]=ot(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[o.TEXTURE_2D_ARRAY]=ot(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Mt[o.TEXTURE_3D]=ot(o.TEXTURE_3D,o.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),dt(o.DEPTH_TEST),r.setFunc(jn),ut(!1),Dt(sc),dt(o.CULL_FACE),D(qi);function dt(k){h[k]!==!0&&(o.enable(k),h[k]=!0)}function It(k){h[k]!==!1&&(o.disable(k),h[k]=!1)}function Ft(k,mt){return d[k]!==mt?(o.bindFramebuffer(k,mt),d[k]=mt,k===o.DRAW_FRAMEBUFFER&&(d[o.FRAMEBUFFER]=mt),k===o.FRAMEBUFFER&&(d[o.DRAW_FRAMEBUFFER]=mt),!0):!1}function Vt(k,mt){let Z=u,et=!1;if(k){Z=f.get(mt),Z===void 0&&(Z=[],f.set(mt,Z));const xt=k.textures;if(Z.length!==xt.length||Z[0]!==o.COLOR_ATTACHMENT0){for(let yt=0,Gt=xt.length;yt<Gt;yt++)Z[yt]=o.COLOR_ATTACHMENT0+yt;Z.length=xt.length,et=!0}}else Z[0]!==o.BACK&&(Z[0]=o.BACK,et=!0);et&&o.drawBuffers(Z)}function ce(k){return p!==k?(o.useProgram(k),p=k,!0):!1}const Yt={[gn]:o.FUNC_ADD,[Oh]:o.FUNC_SUBTRACT,[Bh]:o.FUNC_REVERSE_SUBTRACT};Yt[kh]=o.MIN,Yt[Gh]=o.MAX;const ge={[Hh]:o.ZERO,[Vh]:o.ONE,[Wh]:o.SRC_COLOR,[Br]:o.SRC_ALPHA,[Zh]:o.SRC_ALPHA_SATURATE,[qh]:o.DST_COLOR,[$h]:o.DST_ALPHA,[Xh]:o.ONE_MINUS_SRC_COLOR,[kr]:o.ONE_MINUS_SRC_ALPHA,[Kh]:o.ONE_MINUS_DST_COLOR,[Yh]:o.ONE_MINUS_DST_ALPHA,[Jh]:o.CONSTANT_COLOR,[jh]:o.ONE_MINUS_CONSTANT_COLOR,[Qh]:o.CONSTANT_ALPHA,[td]:o.ONE_MINUS_CONSTANT_ALPHA};function D(k,mt,Z,et,xt,yt,Gt,Me,ze,oe){if(k===qi){v===!0&&(It(o.BLEND),v=!1);return}if(v===!1&&(dt(o.BLEND),v=!0),k!==Fh){if(k!==g||oe!==S){if((m!==gn||y!==gn)&&(o.blendEquation(o.FUNC_ADD),m=gn,y=gn),oe)switch(k){case zi:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Yi:o.blendFunc(o.ONE,o.ONE);break;case oc:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case rc:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case zi:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Yi:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case oc:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case rc:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}M=null,x=null,T=null,R=null,L.set(0,0,0),C=0,g=k,S=oe}return}xt=xt||mt,yt=yt||Z,Gt=Gt||et,(mt!==m||xt!==y)&&(o.blendEquationSeparate(Yt[mt],Yt[xt]),m=mt,y=xt),(Z!==M||et!==x||yt!==T||Gt!==R)&&(o.blendFuncSeparate(ge[Z],ge[et],ge[yt],ge[Gt]),M=Z,x=et,T=yt,R=Gt),(Me.equals(L)===!1||ze!==C)&&(o.blendColor(Me.r,Me.g,Me.b,ze),L.copy(Me),C=ze),g=k,S=!1}function Pt(k,mt){k.side===ye?It(o.CULL_FACE):dt(o.CULL_FACE);let Z=k.side===He;mt&&(Z=!Z),ut(Z),k.blending===zi&&k.transparent===!1?D(qi):D(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),r.setFunc(k.depthFunc),r.setTest(k.depthTest),r.setMask(k.depthWrite),s.setMask(k.colorWrite);const et=k.stencilWrite;a.setTest(et),et&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Zt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?dt(o.SAMPLE_ALPHA_TO_COVERAGE):It(o.SAMPLE_ALPHA_TO_COVERAGE)}function ut(k){_!==k&&(k?o.frontFace(o.CW):o.frontFace(o.CCW),_=k)}function Dt(k){k!==zh?(dt(o.CULL_FACE),k!==E&&(k===sc?o.cullFace(o.BACK):k===Nh?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):It(o.CULL_FACE),E=k}function pt(k){k!==z&&(W&&o.lineWidth(k),z=k)}function Zt(k,mt,Z){k?(dt(o.POLYGON_OFFSET_FILL),(N!==mt||F!==Z)&&(o.polygonOffset(mt,Z),N=mt,F=Z)):It(o.POLYGON_OFFSET_FILL)}function bt(k){k?dt(o.SCISSOR_TEST):It(o.SCISSOR_TEST)}function I(k){k===void 0&&(k=o.TEXTURE0+X-1),J!==k&&(o.activeTexture(k),J=k)}function b(k,mt,Z){Z===void 0&&(J===null?Z=o.TEXTURE0+X-1:Z=J);let et=it[Z];et===void 0&&(et={type:void 0,texture:void 0},it[Z]=et),(et.type!==k||et.texture!==mt)&&(J!==Z&&(o.activeTexture(Z),J=Z),o.bindTexture(k,mt||Mt[k]),et.type=k,et.texture=mt)}function $(){const k=it[J];k!==void 0&&k.type!==void 0&&(o.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function tt(){try{o.compressedTexImage2D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function nt(){try{o.compressedTexImage3D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function j(){try{o.texSubImage2D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ct(){try{o.texSubImage3D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function vt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function St(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Jt(){try{o.texStorage2D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(){try{o.texStorage3D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(){try{o.texImage2D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Nt(){try{o.texImage3D.apply(o,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ot(k){Rt.equals(k)===!1&&(o.scissor(k.x,k.y,k.z,k.w),Rt.copy(k))}function Tt(k){K.equals(k)===!1&&(o.viewport(k.x,k.y,k.z,k.w),K.copy(k))}function Kt(k,mt){let Z=l.get(mt);Z===void 0&&(Z=new WeakMap,l.set(mt,Z));let et=Z.get(k);et===void 0&&(et=o.getUniformBlockIndex(mt,k.name),Z.set(k,et))}function Wt(k,mt){const et=l.get(mt).get(k);c.get(mt)!==et&&(o.uniformBlockBinding(mt,et,k.__bindingPointIndex),c.set(mt,et))}function pe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),r.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),h={},J=null,it={},d={},f=new WeakMap,u=[],p=null,v=!1,g=null,m=null,M=null,x=null,y=null,T=null,R=null,L=new Lt(0,0,0),C=0,S=!1,_=null,E=null,z=null,N=null,F=null,Rt.set(0,0,o.canvas.width,o.canvas.height),K.set(0,0,o.canvas.width,o.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:dt,disable:It,bindFramebuffer:Ft,drawBuffers:Vt,useProgram:ce,setBlending:D,setMaterial:Pt,setFlipSided:ut,setCullFace:Dt,setLineWidth:pt,setPolygonOffset:Zt,setScissorTest:bt,activeTexture:I,bindTexture:b,unbindTexture:$,compressedTexImage2D:tt,compressedTexImage3D:nt,texImage2D:Et,texImage3D:Nt,updateUBOMapping:Kt,uniformBlockBinding:Wt,texStorage2D:Jt,texStorage3D:at,texSubImage2D:j,texSubImage3D:Ct,compressedTexSubImage2D:vt,compressedTexSubImage3D:St,scissor:Ot,viewport:Tt,reset:pe}}function og(o,t,e,i,n,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new lt,h=new WeakMap;let d;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,b){return u?new OffscreenCanvas(I,b):Lo("canvas")}function v(I,b,$){let tt=1;const nt=bt(I);if((nt.width>$||nt.height>$)&&(tt=$/Math.max(nt.width,nt.height)),tt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const j=Math.floor(tt*nt.width),Ct=Math.floor(tt*nt.height);d===void 0&&(d=p(j,Ct));const vt=b?p(j,Ct):d;return vt.width=j,vt.height=Ct,vt.getContext("2d").drawImage(I,0,0,j,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+j+"x"+Ct+")."),vt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),I;return I}function g(I){return I.generateMipmaps}function m(I){o.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?o.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function x(I,b,$,tt,nt=!1){if(I!==null){if(o[I]!==void 0)return o[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let j=b;if(b===o.RED&&($===o.FLOAT&&(j=o.R32F),$===o.HALF_FLOAT&&(j=o.R16F),$===o.UNSIGNED_BYTE&&(j=o.R8)),b===o.RED_INTEGER&&($===o.UNSIGNED_BYTE&&(j=o.R8UI),$===o.UNSIGNED_SHORT&&(j=o.R16UI),$===o.UNSIGNED_INT&&(j=o.R32UI),$===o.BYTE&&(j=o.R8I),$===o.SHORT&&(j=o.R16I),$===o.INT&&(j=o.R32I)),b===o.RG&&($===o.FLOAT&&(j=o.RG32F),$===o.HALF_FLOAT&&(j=o.RG16F),$===o.UNSIGNED_BYTE&&(j=o.RG8)),b===o.RG_INTEGER&&($===o.UNSIGNED_BYTE&&(j=o.RG8UI),$===o.UNSIGNED_SHORT&&(j=o.RG16UI),$===o.UNSIGNED_INT&&(j=o.RG32UI),$===o.BYTE&&(j=o.RG8I),$===o.SHORT&&(j=o.RG16I),$===o.INT&&(j=o.RG32I)),b===o.RGB_INTEGER&&($===o.UNSIGNED_BYTE&&(j=o.RGB8UI),$===o.UNSIGNED_SHORT&&(j=o.RGB16UI),$===o.UNSIGNED_INT&&(j=o.RGB32UI),$===o.BYTE&&(j=o.RGB8I),$===o.SHORT&&(j=o.RGB16I),$===o.INT&&(j=o.RGB32I)),b===o.RGBA_INTEGER&&($===o.UNSIGNED_BYTE&&(j=o.RGBA8UI),$===o.UNSIGNED_SHORT&&(j=o.RGBA16UI),$===o.UNSIGNED_INT&&(j=o.RGBA32UI),$===o.BYTE&&(j=o.RGBA8I),$===o.SHORT&&(j=o.RGBA16I),$===o.INT&&(j=o.RGBA32I)),b===o.RGB&&$===o.UNSIGNED_INT_5_9_9_9_REV&&(j=o.RGB9_E5),b===o.RGBA){const Ct=nt?Po:ie.getTransfer(tt);$===o.FLOAT&&(j=o.RGBA32F),$===o.HALF_FLOAT&&(j=o.RGBA16F),$===o.UNSIGNED_BYTE&&(j=Ct===le?o.SRGB8_ALPHA8:o.RGBA8),$===o.UNSIGNED_SHORT_4_4_4_4&&(j=o.RGBA4),$===o.UNSIGNED_SHORT_5_5_5_1&&(j=o.RGB5_A1)}return(j===o.R16F||j===o.R32F||j===o.RG16F||j===o.RG32F||j===o.RGBA16F||j===o.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function y(I,b){let $;return I?b===null||b===xn||b===es?$=o.DEPTH24_STENCIL8:b===Di?$=o.DEPTH32F_STENCIL8:b===Ps&&($=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===xn||b===es?$=o.DEPTH_COMPONENT24:b===Di?$=o.DEPTH_COMPONENT32F:b===Ps&&($=o.DEPTH_COMPONENT16),$}function T(I,b){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==mi&&I.minFilter!==xi?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function R(I){const b=I.target;b.removeEventListener("dispose",R),C(b),b.isVideoTexture&&h.delete(b)}function L(I){const b=I.target;b.removeEventListener("dispose",L),_(b)}function C(I){const b=i.get(I);if(b.__webglInit===void 0)return;const $=I.source,tt=f.get($);if(tt){const nt=tt[b.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&S(I),Object.keys(tt).length===0&&f.delete($)}i.remove(I)}function S(I){const b=i.get(I);o.deleteTexture(b.__webglTexture);const $=I.source,tt=f.get($);delete tt[b.__cacheKey],r.memory.textures--}function _(I){const b=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(b.__webglFramebuffer[tt]))for(let nt=0;nt<b.__webglFramebuffer[tt].length;nt++)o.deleteFramebuffer(b.__webglFramebuffer[tt][nt]);else o.deleteFramebuffer(b.__webglFramebuffer[tt]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[tt])}else{if(Array.isArray(b.__webglFramebuffer))for(let tt=0;tt<b.__webglFramebuffer.length;tt++)o.deleteFramebuffer(b.__webglFramebuffer[tt]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let tt=0;tt<b.__webglColorRenderbuffer.length;tt++)b.__webglColorRenderbuffer[tt]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[tt]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const $=I.textures;for(let tt=0,nt=$.length;tt<nt;tt++){const j=i.get($[tt]);j.__webglTexture&&(o.deleteTexture(j.__webglTexture),r.memory.textures--),i.remove($[tt])}i.remove(I)}let E=0;function z(){E=0}function N(){const I=E;return I>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+n.maxTextures),E+=1,I}function F(I){const b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function X(I,b){const $=i.get(I);if(I.isVideoTexture&&pt(I),I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){const tt=I.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K($,I,b);return}}e.bindTexture(o.TEXTURE_2D,$.__webglTexture,o.TEXTURE0+b)}function W(I,b){const $=i.get(I);if(I.version>0&&$.__version!==I.version){K($,I,b);return}e.bindTexture(o.TEXTURE_2D_ARRAY,$.__webglTexture,o.TEXTURE0+b)}function O(I,b){const $=i.get(I);if(I.version>0&&$.__version!==I.version){K($,I,b);return}e.bindTexture(o.TEXTURE_3D,$.__webglTexture,o.TEXTURE0+b)}function G(I,b){const $=i.get(I);if(I.version>0&&$.__version!==I.version){ot($,I,b);return}e.bindTexture(o.TEXTURE_CUBE_MAP,$.__webglTexture,o.TEXTURE0+b)}const J={[fe]:o.REPEAT,[Ii]:o.CLAMP_TO_EDGE,[Zr]:o.MIRRORED_REPEAT},it={[mi]:o.NEAREST,[ld]:o.NEAREST_MIPMAP_NEAREST,[Os]:o.NEAREST_MIPMAP_LINEAR,[xi]:o.LINEAR,[Wo]:o.LINEAR_MIPMAP_NEAREST,[yn]:o.LINEAR_MIPMAP_LINEAR},Q={[fd]:o.NEVER,[xd]:o.ALWAYS,[pd]:o.LESS,[Zl]:o.LEQUAL,[md]:o.EQUAL,[yd]:o.GEQUAL,[gd]:o.GREATER,[vd]:o.NOTEQUAL};function rt(I,b){if(b.type===Di&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===xi||b.magFilter===Wo||b.magFilter===Os||b.magFilter===yn||b.minFilter===xi||b.minFilter===Wo||b.minFilter===Os||b.minFilter===yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(I,o.TEXTURE_WRAP_S,J[b.wrapS]),o.texParameteri(I,o.TEXTURE_WRAP_T,J[b.wrapT]),(I===o.TEXTURE_3D||I===o.TEXTURE_2D_ARRAY)&&o.texParameteri(I,o.TEXTURE_WRAP_R,J[b.wrapR]),o.texParameteri(I,o.TEXTURE_MAG_FILTER,it[b.magFilter]),o.texParameteri(I,o.TEXTURE_MIN_FILTER,it[b.minFilter]),b.compareFunction&&(o.texParameteri(I,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(I,o.TEXTURE_COMPARE_FUNC,Q[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===mi||b.minFilter!==Os&&b.minFilter!==yn||b.type===Di&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");o.texParameterf(I,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Rt(I,b){let $=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",R));const tt=b.source;let nt=f.get(tt);nt===void 0&&(nt={},f.set(tt,nt));const j=F(b);if(j!==I.__cacheKey){nt[j]===void 0&&(nt[j]={texture:o.createTexture(),usedTimes:0},r.memory.textures++,$=!0),nt[j].usedTimes++;const Ct=nt[I.__cacheKey];Ct!==void 0&&(nt[I.__cacheKey].usedTimes--,Ct.usedTimes===0&&S(b)),I.__cacheKey=j,I.__webglTexture=nt[j].texture}return $}function K(I,b,$){let tt=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(tt=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(tt=o.TEXTURE_3D);const nt=Rt(I,b),j=b.source;e.bindTexture(tt,I.__webglTexture,o.TEXTURE0+$);const Ct=i.get(j);if(j.version!==Ct.__version||nt===!0){e.activeTexture(o.TEXTURE0+$);const vt=ie.getPrimaries(ie.workingColorSpace),St=b.colorSpace===$i?null:ie.getPrimaries(b.colorSpace),Jt=b.colorSpace===$i||vt===St?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let at=v(b.image,!1,n.maxTextureSize);at=Zt(b,at);const Et=s.convert(b.format,b.colorSpace),Nt=s.convert(b.type);let Ot=x(b.internalFormat,Et,Nt,b.colorSpace,b.isVideoTexture);rt(tt,b);let Tt;const Kt=b.mipmaps,Wt=b.isVideoTexture!==!0,pe=Ct.__version===void 0||nt===!0,k=j.dataReady,mt=T(b,at);if(b.isDepthTexture)Ot=y(b.format===is,b.type),pe&&(Wt?e.texStorage2D(o.TEXTURE_2D,1,Ot,at.width,at.height):e.texImage2D(o.TEXTURE_2D,0,Ot,at.width,at.height,0,Et,Nt,null));else if(b.isDataTexture)if(Kt.length>0){Wt&&pe&&e.texStorage2D(o.TEXTURE_2D,mt,Ot,Kt[0].width,Kt[0].height);for(let Z=0,et=Kt.length;Z<et;Z++)Tt=Kt[Z],Wt?k&&e.texSubImage2D(o.TEXTURE_2D,Z,0,0,Tt.width,Tt.height,Et,Nt,Tt.data):e.texImage2D(o.TEXTURE_2D,Z,Ot,Tt.width,Tt.height,0,Et,Nt,Tt.data);b.generateMipmaps=!1}else Wt?(pe&&e.texStorage2D(o.TEXTURE_2D,mt,Ot,at.width,at.height),k&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,at.width,at.height,Et,Nt,at.data)):e.texImage2D(o.TEXTURE_2D,0,Ot,at.width,at.height,0,Et,Nt,at.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Wt&&pe&&e.texStorage3D(o.TEXTURE_2D_ARRAY,mt,Ot,Kt[0].width,Kt[0].height,at.depth);for(let Z=0,et=Kt.length;Z<et;Z++)if(Tt=Kt[Z],b.format!==pi)if(Et!==null)if(Wt){if(k)if(b.layerUpdates.size>0){const xt=Wc(Tt.width,Tt.height,b.format,b.type);for(const yt of b.layerUpdates){const Gt=Tt.data.subarray(yt*xt/Tt.data.BYTES_PER_ELEMENT,(yt+1)*xt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Z,0,0,yt,Tt.width,Tt.height,1,Et,Gt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Z,0,0,0,Tt.width,Tt.height,at.depth,Et,Tt.data)}else e.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Z,Ot,Tt.width,Tt.height,at.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?k&&e.texSubImage3D(o.TEXTURE_2D_ARRAY,Z,0,0,0,Tt.width,Tt.height,at.depth,Et,Nt,Tt.data):e.texImage3D(o.TEXTURE_2D_ARRAY,Z,Ot,Tt.width,Tt.height,at.depth,0,Et,Nt,Tt.data)}else{Wt&&pe&&e.texStorage2D(o.TEXTURE_2D,mt,Ot,Kt[0].width,Kt[0].height);for(let Z=0,et=Kt.length;Z<et;Z++)Tt=Kt[Z],b.format!==pi?Et!==null?Wt?k&&e.compressedTexSubImage2D(o.TEXTURE_2D,Z,0,0,Tt.width,Tt.height,Et,Tt.data):e.compressedTexImage2D(o.TEXTURE_2D,Z,Ot,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?k&&e.texSubImage2D(o.TEXTURE_2D,Z,0,0,Tt.width,Tt.height,Et,Nt,Tt.data):e.texImage2D(o.TEXTURE_2D,Z,Ot,Tt.width,Tt.height,0,Et,Nt,Tt.data)}else if(b.isDataArrayTexture)if(Wt){if(pe&&e.texStorage3D(o.TEXTURE_2D_ARRAY,mt,Ot,at.width,at.height,at.depth),k)if(b.layerUpdates.size>0){const Z=Wc(at.width,at.height,b.format,b.type);for(const et of b.layerUpdates){const xt=at.data.subarray(et*Z/at.data.BYTES_PER_ELEMENT,(et+1)*Z/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,et,at.width,at.height,1,Et,Nt,xt)}b.clearLayerUpdates()}else e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Et,Nt,at.data)}else e.texImage3D(o.TEXTURE_2D_ARRAY,0,Ot,at.width,at.height,at.depth,0,Et,Nt,at.data);else if(b.isData3DTexture)Wt?(pe&&e.texStorage3D(o.TEXTURE_3D,mt,Ot,at.width,at.height,at.depth),k&&e.texSubImage3D(o.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Et,Nt,at.data)):e.texImage3D(o.TEXTURE_3D,0,Ot,at.width,at.height,at.depth,0,Et,Nt,at.data);else if(b.isFramebufferTexture){if(pe)if(Wt)e.texStorage2D(o.TEXTURE_2D,mt,Ot,at.width,at.height);else{let Z=at.width,et=at.height;for(let xt=0;xt<mt;xt++)e.texImage2D(o.TEXTURE_2D,xt,Ot,Z,et,0,Et,Nt,null),Z>>=1,et>>=1}}else if(Kt.length>0){if(Wt&&pe){const Z=bt(Kt[0]);e.texStorage2D(o.TEXTURE_2D,mt,Ot,Z.width,Z.height)}for(let Z=0,et=Kt.length;Z<et;Z++)Tt=Kt[Z],Wt?k&&e.texSubImage2D(o.TEXTURE_2D,Z,0,0,Et,Nt,Tt):e.texImage2D(o.TEXTURE_2D,Z,Ot,Et,Nt,Tt);b.generateMipmaps=!1}else if(Wt){if(pe){const Z=bt(at);e.texStorage2D(o.TEXTURE_2D,mt,Ot,Z.width,Z.height)}k&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,Et,Nt,at)}else e.texImage2D(o.TEXTURE_2D,0,Ot,Et,Nt,at);g(b)&&m(tt),Ct.__version=j.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function ot(I,b,$){if(b.image.length!==6)return;const tt=Rt(I,b),nt=b.source;e.bindTexture(o.TEXTURE_CUBE_MAP,I.__webglTexture,o.TEXTURE0+$);const j=i.get(nt);if(nt.version!==j.__version||tt===!0){e.activeTexture(o.TEXTURE0+$);const Ct=ie.getPrimaries(ie.workingColorSpace),vt=b.colorSpace===$i?null:ie.getPrimaries(b.colorSpace),St=b.colorSpace===$i||Ct===vt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const Jt=b.isCompressedTexture||b.image[0].isCompressedTexture,at=b.image[0]&&b.image[0].isDataTexture,Et=[];for(let et=0;et<6;et++)!Jt&&!at?Et[et]=v(b.image[et],!0,n.maxCubemapSize):Et[et]=at?b.image[et].image:b.image[et],Et[et]=Zt(b,Et[et]);const Nt=Et[0],Ot=s.convert(b.format,b.colorSpace),Tt=s.convert(b.type),Kt=x(b.internalFormat,Ot,Tt,b.colorSpace),Wt=b.isVideoTexture!==!0,pe=j.__version===void 0||tt===!0,k=nt.dataReady;let mt=T(b,Nt);rt(o.TEXTURE_CUBE_MAP,b);let Z;if(Jt){Wt&&pe&&e.texStorage2D(o.TEXTURE_CUBE_MAP,mt,Kt,Nt.width,Nt.height);for(let et=0;et<6;et++){Z=Et[et].mipmaps;for(let xt=0;xt<Z.length;xt++){const yt=Z[xt];b.format!==pi?Ot!==null?Wt?k&&e.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt,0,0,yt.width,yt.height,Ot,yt.data):e.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt,Kt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?k&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt,0,0,yt.width,yt.height,Ot,Tt,yt.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt,Kt,yt.width,yt.height,0,Ot,Tt,yt.data)}}}else{if(Z=b.mipmaps,Wt&&pe){Z.length>0&&mt++;const et=bt(Et[0]);e.texStorage2D(o.TEXTURE_CUBE_MAP,mt,Kt,et.width,et.height)}for(let et=0;et<6;et++)if(at){Wt?k&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Et[et].width,Et[et].height,Ot,Tt,Et[et].data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Kt,Et[et].width,Et[et].height,0,Ot,Tt,Et[et].data);for(let xt=0;xt<Z.length;xt++){const Gt=Z[xt].image[et].image;Wt?k&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt+1,0,0,Gt.width,Gt.height,Ot,Tt,Gt.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt+1,Kt,Gt.width,Gt.height,0,Ot,Tt,Gt.data)}}else{Wt?k&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ot,Tt,Et[et]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Kt,Ot,Tt,Et[et]);for(let xt=0;xt<Z.length;xt++){const yt=Z[xt];Wt?k&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt+1,0,0,Ot,Tt,yt.image[et]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt+1,Kt,Ot,Tt,yt.image[et])}}}g(b)&&m(o.TEXTURE_CUBE_MAP),j.__version=nt.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Mt(I,b,$,tt,nt,j){const Ct=s.convert($.format,$.colorSpace),vt=s.convert($.type),St=x($.internalFormat,Ct,vt,$.colorSpace),Jt=i.get(b),at=i.get($);if(at.__renderTarget=b,!Jt.__hasExternalTextures){const Et=Math.max(1,b.width>>j),Nt=Math.max(1,b.height>>j);nt===o.TEXTURE_3D||nt===o.TEXTURE_2D_ARRAY?e.texImage3D(nt,j,St,Et,Nt,b.depth,0,Ct,vt,null):e.texImage2D(nt,j,St,Et,Nt,0,Ct,vt,null)}e.bindFramebuffer(o.FRAMEBUFFER,I),Dt(b)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,tt,nt,at.__webglTexture,0,ut(b)):(nt===o.TEXTURE_2D||nt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,tt,nt,at.__webglTexture,j),e.bindFramebuffer(o.FRAMEBUFFER,null)}function dt(I,b,$){if(o.bindRenderbuffer(o.RENDERBUFFER,I),b.depthBuffer){const tt=b.depthTexture,nt=tt&&tt.isDepthTexture?tt.type:null,j=y(b.stencilBuffer,nt),Ct=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,vt=ut(b);Dt(b)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,vt,j,b.width,b.height):$?o.renderbufferStorageMultisample(o.RENDERBUFFER,vt,j,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,j,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ct,o.RENDERBUFFER,I)}else{const tt=b.textures;for(let nt=0;nt<tt.length;nt++){const j=tt[nt],Ct=s.convert(j.format,j.colorSpace),vt=s.convert(j.type),St=x(j.internalFormat,Ct,vt,j.colorSpace),Jt=ut(b);$&&Dt(b)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Jt,St,b.width,b.height):Dt(b)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Jt,St,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,St,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function It(I,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(o.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=i.get(b.depthTexture);tt.__renderTarget=b,(!tt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),X(b.depthTexture,0);const nt=tt.__webglTexture,j=ut(b);if(b.depthTexture.format===qn)Dt(b)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,nt,0,j):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,nt,0);else if(b.depthTexture.format===is)Dt(b)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,nt,0,j):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Ft(I){const b=i.get(I),$=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){const tt=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),tt){const nt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,tt.removeEventListener("dispose",nt)};tt.addEventListener("dispose",nt),b.__depthDisposeCallback=nt}b.__boundDepthTexture=tt}if(I.depthTexture&&!b.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");It(b.__webglFramebuffer,I)}else if($){b.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[tt]),b.__webglDepthbuffer[tt]===void 0)b.__webglDepthbuffer[tt]=o.createRenderbuffer(),dt(b.__webglDepthbuffer[tt],I,!1);else{const nt=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[tt];o.bindRenderbuffer(o.RENDERBUFFER,j),o.framebufferRenderbuffer(o.FRAMEBUFFER,nt,o.RENDERBUFFER,j)}}else if(e.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),dt(b.__webglDepthbuffer,I,!1);else{const tt=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,nt=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,nt),o.framebufferRenderbuffer(o.FRAMEBUFFER,tt,o.RENDERBUFFER,nt)}e.bindFramebuffer(o.FRAMEBUFFER,null)}function Vt(I,b,$){const tt=i.get(I);b!==void 0&&Mt(tt.__webglFramebuffer,I,I.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),$!==void 0&&Ft(I)}function ce(I){const b=I.texture,$=i.get(I),tt=i.get(b);I.addEventListener("dispose",L);const nt=I.textures,j=I.isWebGLCubeRenderTarget===!0,Ct=nt.length>1;if(Ct||(tt.__webglTexture===void 0&&(tt.__webglTexture=o.createTexture()),tt.__version=b.version,r.memory.textures++),j){$.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(b.mipmaps&&b.mipmaps.length>0){$.__webglFramebuffer[vt]=[];for(let St=0;St<b.mipmaps.length;St++)$.__webglFramebuffer[vt][St]=o.createFramebuffer()}else $.__webglFramebuffer[vt]=o.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){$.__webglFramebuffer=[];for(let vt=0;vt<b.mipmaps.length;vt++)$.__webglFramebuffer[vt]=o.createFramebuffer()}else $.__webglFramebuffer=o.createFramebuffer();if(Ct)for(let vt=0,St=nt.length;vt<St;vt++){const Jt=i.get(nt[vt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=o.createTexture(),r.memory.textures++)}if(I.samples>0&&Dt(I)===!1){$.__webglMultisampledFramebuffer=o.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(o.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let vt=0;vt<nt.length;vt++){const St=nt[vt];$.__webglColorRenderbuffer[vt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,$.__webglColorRenderbuffer[vt]);const Jt=s.convert(St.format,St.colorSpace),at=s.convert(St.type),Et=x(St.internalFormat,Jt,at,St.colorSpace,I.isXRRenderTarget===!0),Nt=ut(I);o.renderbufferStorageMultisample(o.RENDERBUFFER,Nt,Et,I.width,I.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+vt,o.RENDERBUFFER,$.__webglColorRenderbuffer[vt])}o.bindRenderbuffer(o.RENDERBUFFER,null),I.depthBuffer&&($.__webglDepthRenderbuffer=o.createRenderbuffer(),dt($.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(o.FRAMEBUFFER,null)}}if(j){e.bindTexture(o.TEXTURE_CUBE_MAP,tt.__webglTexture),rt(o.TEXTURE_CUBE_MAP,b);for(let vt=0;vt<6;vt++)if(b.mipmaps&&b.mipmaps.length>0)for(let St=0;St<b.mipmaps.length;St++)Mt($.__webglFramebuffer[vt][St],I,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,St);else Mt($.__webglFramebuffer[vt],I,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);g(b)&&m(o.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let vt=0,St=nt.length;vt<St;vt++){const Jt=nt[vt],at=i.get(Jt);e.bindTexture(o.TEXTURE_2D,at.__webglTexture),rt(o.TEXTURE_2D,Jt),Mt($.__webglFramebuffer,I,Jt,o.COLOR_ATTACHMENT0+vt,o.TEXTURE_2D,0),g(Jt)&&m(o.TEXTURE_2D)}e.unbindTexture()}else{let vt=o.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(vt=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(vt,tt.__webglTexture),rt(vt,b),b.mipmaps&&b.mipmaps.length>0)for(let St=0;St<b.mipmaps.length;St++)Mt($.__webglFramebuffer[St],I,b,o.COLOR_ATTACHMENT0,vt,St);else Mt($.__webglFramebuffer,I,b,o.COLOR_ATTACHMENT0,vt,0);g(b)&&m(vt),e.unbindTexture()}I.depthBuffer&&Ft(I)}function Yt(I){const b=I.textures;for(let $=0,tt=b.length;$<tt;$++){const nt=b[$];if(g(nt)){const j=M(I),Ct=i.get(nt).__webglTexture;e.bindTexture(j,Ct),m(j),e.unbindTexture()}}}const ge=[],D=[];function Pt(I){if(I.samples>0){if(Dt(I)===!1){const b=I.textures,$=I.width,tt=I.height;let nt=o.COLOR_BUFFER_BIT;const j=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ct=i.get(I),vt=b.length>1;if(vt)for(let St=0;St<b.length;St++)e.bindFramebuffer(o.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+St,o.RENDERBUFFER,null),e.bindFramebuffer(o.FRAMEBUFFER,Ct.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+St,o.TEXTURE_2D,null,0);e.bindFramebuffer(o.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let St=0;St<b.length;St++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(nt|=o.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(nt|=o.STENCIL_BUFFER_BIT)),vt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ct.__webglColorRenderbuffer[St]);const Jt=i.get(b[St]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Jt,0)}o.blitFramebuffer(0,0,$,tt,0,0,$,tt,nt,o.NEAREST),c===!0&&(ge.length=0,D.length=0,ge.push(o.COLOR_ATTACHMENT0+St),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ge.push(j),D.push(j),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,D)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ge))}if(e.bindFramebuffer(o.READ_FRAMEBUFFER,null),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),vt)for(let St=0;St<b.length;St++){e.bindFramebuffer(o.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+St,o.RENDERBUFFER,Ct.__webglColorRenderbuffer[St]);const Jt=i.get(b[St]).__webglTexture;e.bindFramebuffer(o.FRAMEBUFFER,Ct.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+St,o.TEXTURE_2D,Jt,0)}e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const b=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function ut(I){return Math.min(n.maxSamples,I.samples)}function Dt(I){const b=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function pt(I){const b=r.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())}function Zt(I,b){const $=I.colorSpace,tt=I.format,nt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||$!==ns&&$!==$i&&(ie.getTransfer($)===le?(tt!==pi||nt!==Oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),b}function bt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=z,this.setTexture2D=X,this.setTexture2DArray=W,this.setTexture3D=O,this.setTextureCube=G,this.rebindTextures=Vt,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Dt}function rg(o,t){function e(i,n=$i){let s;const r=ie.getTransfer(n);if(i===Oi)return o.UNSIGNED_BYTE;if(i===Da)return o.UNSIGNED_SHORT_4_4_4_4;if(i===Ua)return o.UNSIGNED_SHORT_5_5_5_1;if(i===Gl)return o.UNSIGNED_INT_5_9_9_9_REV;if(i===Bl)return o.BYTE;if(i===kl)return o.SHORT;if(i===Ps)return o.UNSIGNED_SHORT;if(i===Ia)return o.INT;if(i===xn)return o.UNSIGNED_INT;if(i===Di)return o.FLOAT;if(i===Ls)return o.HALF_FLOAT;if(i===Hl)return o.ALPHA;if(i===Vl)return o.RGB;if(i===pi)return o.RGBA;if(i===Wl)return o.LUMINANCE;if(i===Xl)return o.LUMINANCE_ALPHA;if(i===qn)return o.DEPTH_COMPONENT;if(i===is)return o.DEPTH_STENCIL;if(i===$l)return o.RED;if(i===za)return o.RED_INTEGER;if(i===Yl)return o.RG;if(i===Na)return o.RG_INTEGER;if(i===Fa)return o.RGBA_INTEGER;if(i===wo||i===_o||i===bo||i===So)if(r===le)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===wo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_o)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===bo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===So)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===wo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_o)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===bo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===So)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jr||i===jr||i===Qr||i===ta)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Jr)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jr)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qr)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ta)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ea||i===ia||i===na)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ea||i===ia)return r===le?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===na)return r===le?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===sa||i===oa||i===ra||i===aa||i===ca||i===la||i===ha||i===da||i===ua||i===fa||i===pa||i===ma||i===ga||i===va)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===sa)return r===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===oa)return r===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ra)return r===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===aa)return r===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ca)return r===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===la)return r===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ha)return r===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===da)return r===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ua)return r===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fa)return r===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pa)return r===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ma)return r===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ga)return r===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===va)return r===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Eo||i===ya||i===xa)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Eo)return r===le?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ya)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ql||i===Ma||i===wa||i===_a)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Eo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ma)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_a)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===es?o.UNSIGNED_INT_24_8:o[i]!==void 0?o[i]:null}return{convert:e}}const ag={type:"move"};class Er{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,i),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;l.inputState.pinching&&f>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ag)))}return a!==null&&(a.visible=n!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ct;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lg=`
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

}`;class hg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new Ve,s=t.properties.get(n);s.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ji({vertexShader:cg,fragmentShader:lg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new w(new he(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dg extends os{constructor(t,e){super();const i=this;let n=null,s=1,r=null,a="local-floor",c=1,l=null,h=null,d=null,f=null,u=null,p=null;const v=new hg,g=e.getContextAttributes();let m=null,M=null;const x=[],y=[],T=new lt;let R=null;const L=new Ae;L.viewport=new de;const C=new Ae;C.viewport=new de;const S=[L,C],_=new Cu;let E=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ot=x[K];return ot===void 0&&(ot=new Er,x[K]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(K){let ot=x[K];return ot===void 0&&(ot=new Er,x[K]=ot),ot.getGripSpace()},this.getHand=function(K){let ot=x[K];return ot===void 0&&(ot=new Er,x[K]=ot),ot.getHandSpace()};function N(K){const ot=y.indexOf(K.inputSource);if(ot===-1)return;const Mt=x[ot];Mt!==void 0&&(Mt.update(K.inputSource,K.frame,l||r),Mt.dispatchEvent({type:K.type,data:K.inputSource}))}function F(){n.removeEventListener("select",N),n.removeEventListener("selectstart",N),n.removeEventListener("selectend",N),n.removeEventListener("squeeze",N),n.removeEventListener("squeezestart",N),n.removeEventListener("squeezeend",N),n.removeEventListener("end",F),n.removeEventListener("inputsourceschange",X);for(let K=0;K<x.length;K++){const ot=y[K];ot!==null&&(y[K]=null,x[K].disconnect(ot))}E=null,z=null,v.reset(),t.setRenderTarget(m),u=null,f=null,d=null,n=null,M=null,Rt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(K){if(n=K,n!==null){if(m=t.getRenderTarget(),n.addEventListener("select",N),n.addEventListener("selectstart",N),n.addEventListener("selectend",N),n.addEventListener("squeeze",N),n.addEventListener("squeezestart",N),n.addEventListener("squeezeend",N),n.addEventListener("end",F),n.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(T),n.enabledFeatures!==void 0&&n.enabledFeatures.includes("layers")){let Mt=null,dt=null,It=null;g.depth&&(It=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=g.stencil?is:qn,dt=g.stencil?es:xn);const Ft={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:s};d=new XRWebGLBinding(n,e),f=d.createProjectionLayer(Ft),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Mn(f.textureWidth,f.textureHeight,{format:pi,type:Oi,depthTexture:new lh(f.textureWidth,f.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{const Mt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(n,e,Mt),n.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Mn(u.framebufferWidth,u.framebufferHeight,{format:pi,type:Oi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await n.requestReferenceSpace(a),Rt.setContext(n),Rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(K){for(let ot=0;ot<K.removed.length;ot++){const Mt=K.removed[ot],dt=y.indexOf(Mt);dt>=0&&(y[dt]=null,x[dt].disconnect(Mt))}for(let ot=0;ot<K.added.length;ot++){const Mt=K.added[ot];let dt=y.indexOf(Mt);if(dt===-1){for(let Ft=0;Ft<x.length;Ft++)if(Ft>=y.length){y.push(Mt),dt=Ft;break}else if(y[Ft]===null){y[Ft]=Mt,dt=Ft;break}if(dt===-1)break}const It=x[dt];It&&It.connect(Mt)}}const W=new P,O=new P;function G(K,ot,Mt){W.setFromMatrixPosition(ot.matrixWorld),O.setFromMatrixPosition(Mt.matrixWorld);const dt=W.distanceTo(O),It=ot.projectionMatrix.elements,Ft=Mt.projectionMatrix.elements,Vt=It[14]/(It[10]-1),ce=It[14]/(It[10]+1),Yt=(It[9]+1)/It[5],ge=(It[9]-1)/It[5],D=(It[8]-1)/It[0],Pt=(Ft[8]+1)/Ft[0],ut=Vt*D,Dt=Vt*Pt,pt=dt/(-D+Pt),Zt=pt*-D;if(ot.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Zt),K.translateZ(pt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),It[10]===-1)K.projectionMatrix.copy(ot.projectionMatrix),K.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const bt=Vt+pt,I=ce+pt,b=ut-Zt,$=Dt+(dt-Zt),tt=Yt*ce/I*bt,nt=ge*ce/I*bt;K.projectionMatrix.makePerspective(b,$,tt,nt,bt,I),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function J(K,ot){ot===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ot.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(n===null)return;let ot=K.near,Mt=K.far;v.texture!==null&&(v.depthNear>0&&(ot=v.depthNear),v.depthFar>0&&(Mt=v.depthFar)),_.near=C.near=L.near=ot,_.far=C.far=L.far=Mt,(E!==_.near||z!==_.far)&&(n.updateRenderState({depthNear:_.near,depthFar:_.far}),E=_.near,z=_.far),L.layers.mask=K.layers.mask|2,C.layers.mask=K.layers.mask|4,_.layers.mask=L.layers.mask|C.layers.mask;const dt=K.parent,It=_.cameras;J(_,dt);for(let Ft=0;Ft<It.length;Ft++)J(It[Ft],dt);It.length===2?G(_,L,C):_.projectionMatrix.copy(L.projectionMatrix),it(K,_,dt)};function it(K,ot,Mt){Mt===null?K.matrix.copy(ot.matrixWorld):(K.matrix.copy(Mt.matrixWorld),K.matrix.invert(),K.matrix.multiply(ot.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ot.projectionMatrix),K.projectionMatrixInverse.copy(ot.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Cs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let Q=null;function rt(K,ot){if(h=ot.getViewerPose(l||r),p=ot,h!==null){const Mt=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let dt=!1;Mt.length!==_.cameras.length&&(_.cameras.length=0,dt=!0);for(let Ft=0;Ft<Mt.length;Ft++){const Vt=Mt[Ft];let ce=null;if(u!==null)ce=u.getViewport(Vt);else{const ge=d.getViewSubImage(f,Vt);ce=ge.viewport,Ft===0&&(t.setRenderTargetTextures(M,ge.colorTexture,f.ignoreDepthValues?void 0:ge.depthStencilTexture),t.setRenderTarget(M))}let Yt=S[Ft];Yt===void 0&&(Yt=new Ae,Yt.layers.enable(Ft),Yt.viewport=new de,S[Ft]=Yt),Yt.matrix.fromArray(Vt.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Vt.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(ce.x,ce.y,ce.width,ce.height),Ft===0&&(_.matrix.copy(Yt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),dt===!0&&_.cameras.push(Yt)}const It=n.enabledFeatures;if(It&&It.includes("depth-sensing")){const Ft=d.getDepthInformation(Mt[0]);Ft&&Ft.isValid&&Ft.texture&&v.init(t,Ft,n.renderState)}}for(let Mt=0;Mt<x.length;Mt++){const dt=y[Mt],It=x[Mt];dt!==null&&It!==void 0&&It.update(dt,ot,l||r)}Q&&Q(K,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),p=null}const Rt=new yh;Rt.setAnimationLoop(rt),this.setAnimationLoop=function(K){Q=K},this.dispose=function(){}}}const an=new Mi,ug=new ue;function fg(o,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,nh(o)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,M,x,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),d(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m)):m.isMeshStandardMaterial?(s(g,m),f(g,m),m.isMeshPhysicalMaterial&&u(g,m,y)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),v(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,M,x):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===He&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===He&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const M=t.get(m),x=M.envMap,y=M.envMapRotation;x&&(g.envMap.value=x,an.copy(y),an.x*=-1,an.y*=-1,an.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(an.y*=-1,an.z*=-1),g.envMapRotation.value.setFromMatrix4(ug.makeRotationFromEuler(an)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,M,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=x*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===He&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function pg(o,t,e,i){let n={},s={},r=[];const a=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,x){const y=x.program;i.uniformBlockBinding(M,y)}function l(M,x){let y=n[M.id];y===void 0&&(p(M),y=h(M),n[M.id]=y,M.addEventListener("dispose",g));const T=x.program;i.updateUBOMapping(M,T);const R=t.render.frame;s[M.id]!==R&&(f(M),s[M.id]=R)}function h(M){const x=d();M.__bindingPointIndex=x;const y=o.createBuffer(),T=M.__size,R=M.usage;return o.bindBuffer(o.UNIFORM_BUFFER,y),o.bufferData(o.UNIFORM_BUFFER,T,R),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,x,y),y}function d(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const x=n[M.id],y=M.uniforms,T=M.__cache;o.bindBuffer(o.UNIFORM_BUFFER,x);for(let R=0,L=y.length;R<L;R++){const C=Array.isArray(y[R])?y[R]:[y[R]];for(let S=0,_=C.length;S<_;S++){const E=C[S];if(u(E,R,S,T)===!0){const z=E.__offset,N=Array.isArray(E.value)?E.value:[E.value];let F=0;for(let X=0;X<N.length;X++){const W=N[X],O=v(W);typeof W=="number"||typeof W=="boolean"?(E.__data[0]=W,o.bufferSubData(o.UNIFORM_BUFFER,z+F,E.__data)):W.isMatrix3?(E.__data[0]=W.elements[0],E.__data[1]=W.elements[1],E.__data[2]=W.elements[2],E.__data[3]=0,E.__data[4]=W.elements[3],E.__data[5]=W.elements[4],E.__data[6]=W.elements[5],E.__data[7]=0,E.__data[8]=W.elements[6],E.__data[9]=W.elements[7],E.__data[10]=W.elements[8],E.__data[11]=0):(W.toArray(E.__data,F),F+=O.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,z,E.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function u(M,x,y,T){const R=M.value,L=x+"_"+y;if(T[L]===void 0)return typeof R=="number"||typeof R=="boolean"?T[L]=R:T[L]=R.clone(),!0;{const C=T[L];if(typeof R=="number"||typeof R=="boolean"){if(C!==R)return T[L]=R,!0}else if(C.equals(R)===!1)return C.copy(R),!0}return!1}function p(M){const x=M.uniforms;let y=0;const T=16;for(let L=0,C=x.length;L<C;L++){const S=Array.isArray(x[L])?x[L]:[x[L]];for(let _=0,E=S.length;_<E;_++){const z=S[_],N=Array.isArray(z.value)?z.value:[z.value];for(let F=0,X=N.length;F<X;F++){const W=N[F],O=v(W),G=y%T,J=G%O.boundary,it=G+J;y+=J,it!==0&&T-it<O.storage&&(y+=T-it),z.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=O.storage}}}const R=y%T;return R>0&&(y+=T-R),M.__size=y,M.__cache={},this}function v(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function g(M){const x=M.target;x.removeEventListener("dispose",g);const y=r.indexOf(x.__bindingPointIndex);r.splice(y,1),o.deleteBuffer(n[x.id]),delete n[x.id],delete s[x.id]}function m(){for(const M in n)o.deleteBuffer(n[M]);r=[],n={},s={}}return{bind:c,update:l,dispose:m}}class mg{constructor(t={}){const{canvas:e=Nd(),context:i=null,depth:n=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=r;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const M=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=te,this.toneMapping=Ki,this.toneMappingExposure=1;const y=this;let T=!1,R=0,L=0,C=null,S=-1,_=null;const E=new de,z=new de;let N=null;const F=new Lt(0);let X=0,W=e.width,O=e.height,G=1,J=null,it=null;const Q=new de(0,0,W,O),rt=new de(0,0,W,O);let Rt=!1;const K=new ka;let ot=!1,Mt=!1;this.transmissionResolutionScale=1;const dt=new ue,It=new ue,Ft=new P,Vt=new de,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function ge(){return C===null?G:1}let D=i;function Pt(A,H){return e.getContext(A,H)}try{const A={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${La}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),D===null){const H="webgl2";if(D=Pt(H,A),D===null)throw Pt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ut,Dt,pt,Zt,bt,I,b,$,tt,nt,j,Ct,vt,St,Jt,at,Et,Nt,Ot,Tt,Kt,Wt,pe,k;function mt(){ut=new Sm(D),ut.init(),Wt=new rg(D,ut),Dt=new ym(D,ut,t,Wt),pt=new sg(D,ut),Dt.reverseDepthBuffer&&f&&pt.buffers.depth.setReversed(!0),Zt=new Am(D),bt=new X0,I=new og(D,ut,pt,bt,Dt,Wt,Zt),b=new Mm(y),$=new bm(y),tt=new Du(D),pe=new gm(D,tt),nt=new Em(D,tt,Zt,pe),j=new Pm(D,nt,tt,Zt),Ot=new Rm(D,Dt,I),at=new xm(bt),Ct=new W0(y,b,$,ut,Dt,pe,at),vt=new fg(y,bt),St=new Y0,Jt=new Q0(ut),Nt=new mm(y,b,$,pt,j,u,c),Et=new ig(y,j,Dt),k=new pg(D,Zt,Dt,pt),Tt=new vm(D,ut,Zt),Kt=new Tm(D,ut,Zt),Zt.programs=Ct.programs,y.capabilities=Dt,y.extensions=ut,y.properties=bt,y.renderLists=St,y.shadowMap=Et,y.state=pt,y.info=Zt}mt();const Z=new dg(y,D);this.xr=Z,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const A=ut.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ut.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(A){A!==void 0&&(G=A,this.setSize(W,O,!1))},this.getSize=function(A){return A.set(W,O)},this.setSize=function(A,H,Y=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=A,O=H,e.width=Math.floor(A*G),e.height=Math.floor(H*G),Y===!0&&(e.style.width=A+"px",e.style.height=H+"px"),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(W*G,O*G).floor()},this.setDrawingBufferSize=function(A,H,Y){W=A,O=H,G=Y,e.width=Math.floor(A*Y),e.height=Math.floor(H*Y),this.setViewport(0,0,A,H)},this.getCurrentViewport=function(A){return A.copy(E)},this.getViewport=function(A){return A.copy(Q)},this.setViewport=function(A,H,Y,q){A.isVector4?Q.set(A.x,A.y,A.z,A.w):Q.set(A,H,Y,q),pt.viewport(E.copy(Q).multiplyScalar(G).round())},this.getScissor=function(A){return A.copy(rt)},this.setScissor=function(A,H,Y,q){A.isVector4?rt.set(A.x,A.y,A.z,A.w):rt.set(A,H,Y,q),pt.scissor(z.copy(rt).multiplyScalar(G).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(A){pt.setScissorTest(Rt=A)},this.setOpaqueSort=function(A){J=A},this.setTransparentSort=function(A){it=A},this.getClearColor=function(A){return A.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(A=!0,H=!0,Y=!0){let q=0;if(A){let V=!1;if(C!==null){const st=C.texture.format;V=st===Fa||st===Na||st===za}if(V){const st=C.texture.type,gt=st===Oi||st===xn||st===Ps||st===es||st===Da||st===Ua,wt=Nt.getClearColor(),At=Nt.getClearAlpha(),Bt=wt.r,kt=wt.g,Ut=wt.b;gt?(p[0]=Bt,p[1]=kt,p[2]=Ut,p[3]=At,D.clearBufferuiv(D.COLOR,0,p)):(v[0]=Bt,v[1]=kt,v[2]=Ut,v[3]=At,D.clearBufferiv(D.COLOR,0,v))}else q|=D.COLOR_BUFFER_BIT}H&&(q|=D.DEPTH_BUFFER_BIT),Y&&(q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Nt.dispose(),St.dispose(),Jt.dispose(),bt.dispose(),b.dispose(),$.dispose(),j.dispose(),pe.dispose(),k.dispose(),Ct.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Ja),Z.removeEventListener("sessionend",ja),Qi.stop()};function et(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const A=Zt.autoReset,H=Et.enabled,Y=Et.autoUpdate,q=Et.needsUpdate,V=Et.type;mt(),Zt.autoReset=A,Et.enabled=H,Et.autoUpdate=Y,Et.needsUpdate=q,Et.type=V}function yt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Gt(A){const H=A.target;H.removeEventListener("dispose",Gt),Me(H)}function Me(A){ze(A),bt.remove(A)}function ze(A){const H=bt.get(A).programs;H!==void 0&&(H.forEach(function(Y){Ct.releaseProgram(Y)}),A.isShaderMaterial&&Ct.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,Y,q,V,st){H===null&&(H=ce);const gt=V.isMesh&&V.matrixWorld.determinant()<0,wt=Ph(A,H,Y,q,V);pt.setMaterial(q,gt);let At=Y.index,Bt=1;if(q.wireframe===!0){if(At=nt.getWireframeAttribute(Y),At===void 0)return;Bt=2}const kt=Y.drawRange,Ut=Y.attributes.position;let jt=kt.start*Bt,ne=(kt.start+kt.count)*Bt;st!==null&&(jt=Math.max(jt,st.start*Bt),ne=Math.min(ne,(st.start+st.count)*Bt)),At!==null?(jt=Math.max(jt,0),ne=Math.min(ne,At.count)):Ut!=null&&(jt=Math.max(jt,0),ne=Math.min(ne,Ut.count));const be=ne-jt;if(be<0||be===1/0)return;pe.setup(V,q,wt,Y,At);let we,ee=Tt;if(At!==null&&(we=tt.get(At),ee=Kt,ee.setIndex(we)),V.isMesh)q.wireframe===!0?(pt.setLineWidth(q.wireframeLinewidth*ge()),ee.setMode(D.LINES)):ee.setMode(D.TRIANGLES);else if(V.isLine){let zt=q.linewidth;zt===void 0&&(zt=1),pt.setLineWidth(zt*ge()),V.isLineSegments?ee.setMode(D.LINES):V.isLineLoop?ee.setMode(D.LINE_LOOP):ee.setMode(D.LINE_STRIP)}else V.isPoints?ee.setMode(D.POINTS):V.isSprite&&ee.setMode(D.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ee.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))ee.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const zt=V._multiDrawStarts,Ie=V._multiDrawCounts,se=V._multiDrawCount,ci=At?tt.get(At).bytesPerElement:1,Sn=bt.get(q).currentProgram.getUniforms();for(let qe=0;qe<se;qe++)Sn.setValue(D,"_gl_DrawID",qe),ee.render(zt[qe]/ci,Ie[qe])}else if(V.isInstancedMesh)ee.renderInstances(jt,be,V.count);else if(Y.isInstancedBufferGeometry){const zt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ie=Math.min(Y.instanceCount,zt);ee.renderInstances(jt,be,Ie)}else ee.render(jt,be)};function oe(A,H,Y){A.transparent===!0&&A.side===ye&&A.forceSinglePass===!1?(A.side=He,A.needsUpdate=!0,Fs(A,H,Y),A.side=Zi,A.needsUpdate=!0,Fs(A,H,Y),A.side=ye):Fs(A,H,Y)}this.compile=function(A,H,Y=null){Y===null&&(Y=A),m=Jt.get(Y),m.init(H),x.push(m),Y.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),A!==Y&&A.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights();const q=new Set;return A.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const st=V.material;if(st)if(Array.isArray(st))for(let gt=0;gt<st.length;gt++){const wt=st[gt];oe(wt,Y,V),q.add(wt)}else oe(st,Y,V),q.add(st)}),x.pop(),m=null,q},this.compileAsync=function(A,H,Y=null){const q=this.compile(A,H,Y);return new Promise(V=>{function st(){if(q.forEach(function(gt){bt.get(gt).currentProgram.isReady()&&q.delete(gt)}),q.size===0){V(A);return}setTimeout(st,10)}ut.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let ai=null;function bi(A){ai&&ai(A)}function Ja(){Qi.stop()}function ja(){Qi.start()}const Qi=new yh;Qi.setAnimationLoop(bi),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(A){ai=A,Z.setAnimationLoop(A),A===null?Qi.stop():Qi.start()},Z.addEventListener("sessionstart",Ja),Z.addEventListener("sessionend",ja),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(H),H=Z.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,H,C),m=Jt.get(A,x.length),m.init(H),x.push(m),It.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),K.setFromProjectionMatrix(It),Mt=this.localClippingEnabled,ot=at.init(this.clippingPlanes,Mt),g=St.get(A,M.length),g.init(),M.push(g),Z.enabled===!0&&Z.isPresenting===!0){const st=y.xr.getDepthSensingMesh();st!==null&&Ho(st,H,-1/0,y.sortObjects)}Ho(A,H,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(J,it),Yt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Yt&&Nt.addToRenderList(g,A),this.info.render.frame++,ot===!0&&at.beginShadows();const Y=m.state.shadowsArray;Et.render(Y,A,H),ot===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=g.opaque,V=g.transmissive;if(m.setupLights(),H.isArrayCamera){const st=H.cameras;if(V.length>0)for(let gt=0,wt=st.length;gt<wt;gt++){const At=st[gt];tc(q,V,A,At)}Yt&&Nt.render(A);for(let gt=0,wt=st.length;gt<wt;gt++){const At=st[gt];Qa(g,A,At,At.viewport)}}else V.length>0&&tc(q,V,A,H),Yt&&Nt.render(A),Qa(g,A,H);C!==null&&L===0&&(I.updateMultisampleRenderTarget(C),I.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(y,A,H),pe.resetDefaultState(),S=-1,_=null,x.pop(),x.length>0?(m=x[x.length-1],ot===!0&&at.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Ho(A,H,Y,q){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||K.intersectsSprite(A)){q&&Vt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(It);const gt=j.update(A),wt=A.material;wt.visible&&g.push(A,gt,wt,Y,Vt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||K.intersectsObject(A))){const gt=j.update(A),wt=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Vt.copy(A.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Vt.copy(gt.boundingSphere.center)),Vt.applyMatrix4(A.matrixWorld).applyMatrix4(It)),Array.isArray(wt)){const At=gt.groups;for(let Bt=0,kt=At.length;Bt<kt;Bt++){const Ut=At[Bt],jt=wt[Ut.materialIndex];jt&&jt.visible&&g.push(A,gt,jt,Y,Vt.z,Ut)}}else wt.visible&&g.push(A,gt,wt,Y,Vt.z,null)}}const st=A.children;for(let gt=0,wt=st.length;gt<wt;gt++)Ho(st[gt],H,Y,q)}function Qa(A,H,Y,q){const V=A.opaque,st=A.transmissive,gt=A.transparent;m.setupLightsView(Y),ot===!0&&at.setGlobalState(y.clippingPlanes,Y),q&&pt.viewport(E.copy(q)),V.length>0&&Ns(V,H,Y),st.length>0&&Ns(st,H,Y),gt.length>0&&Ns(gt,H,Y),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function tc(A,H,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new Mn(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?Ls:Oi,minFilter:yn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const st=m.state.transmissionRenderTarget[q.id],gt=q.viewport||E;st.setSize(gt.z*y.transmissionResolutionScale,gt.w*y.transmissionResolutionScale);const wt=y.getRenderTarget();y.setRenderTarget(st),y.getClearColor(F),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),Yt&&Nt.render(Y);const At=y.toneMapping;y.toneMapping=Ki;const Bt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),ot===!0&&at.setGlobalState(y.clippingPlanes,q),Ns(A,Y,q),I.updateMultisampleRenderTarget(st),I.updateRenderTargetMipmap(st),ut.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Ut=0,jt=H.length;Ut<jt;Ut++){const ne=H[Ut],be=ne.object,we=ne.geometry,ee=ne.material,zt=ne.group;if(ee.side===ye&&be.layers.test(q.layers)){const Ie=ee.side;ee.side=He,ee.needsUpdate=!0,ec(be,Y,q,we,ee,zt),ee.side=Ie,ee.needsUpdate=!0,kt=!0}}kt===!0&&(I.updateMultisampleRenderTarget(st),I.updateRenderTargetMipmap(st))}y.setRenderTarget(wt),y.setClearColor(F,X),Bt!==void 0&&(q.viewport=Bt),y.toneMapping=At}function Ns(A,H,Y){const q=H.isScene===!0?H.overrideMaterial:null;for(let V=0,st=A.length;V<st;V++){const gt=A[V],wt=gt.object,At=gt.geometry,Bt=q===null?gt.material:q,kt=gt.group;wt.layers.test(Y.layers)&&ec(wt,H,Y,At,Bt,kt)}}function ec(A,H,Y,q,V,st){A.onBeforeRender(y,H,Y,q,V,st),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),V.onBeforeRender(y,H,Y,q,A,st),V.transparent===!0&&V.side===ye&&V.forceSinglePass===!1?(V.side=He,V.needsUpdate=!0,y.renderBufferDirect(Y,H,q,V,A,st),V.side=Zi,V.needsUpdate=!0,y.renderBufferDirect(Y,H,q,V,A,st),V.side=ye):y.renderBufferDirect(Y,H,q,V,A,st),A.onAfterRender(y,H,Y,q,V,st)}function Fs(A,H,Y){H.isScene!==!0&&(H=ce);const q=bt.get(A),V=m.state.lights,st=m.state.shadowsArray,gt=V.state.version,wt=Ct.getParameters(A,V.state,st,H,Y),At=Ct.getProgramCacheKey(wt);let Bt=q.programs;q.environment=A.isMeshStandardMaterial?H.environment:null,q.fog=H.fog,q.envMap=(A.isMeshStandardMaterial?$:b).get(A.envMap||q.environment),q.envMapRotation=q.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,Bt===void 0&&(A.addEventListener("dispose",Gt),Bt=new Map,q.programs=Bt);let kt=Bt.get(At);if(kt!==void 0){if(q.currentProgram===kt&&q.lightsStateVersion===gt)return nc(A,wt),kt}else wt.uniforms=Ct.getUniforms(A),A.onBeforeCompile(wt,y),kt=Ct.acquireProgram(wt,At),Bt.set(At,kt),q.uniforms=wt.uniforms;const Ut=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ut.clippingPlanes=at.uniform),nc(A,wt),q.needsLights=Lh(A),q.lightsStateVersion=gt,q.needsLights&&(Ut.ambientLightColor.value=V.state.ambient,Ut.lightProbe.value=V.state.probe,Ut.directionalLights.value=V.state.directional,Ut.directionalLightShadows.value=V.state.directionalShadow,Ut.spotLights.value=V.state.spot,Ut.spotLightShadows.value=V.state.spotShadow,Ut.rectAreaLights.value=V.state.rectArea,Ut.ltc_1.value=V.state.rectAreaLTC1,Ut.ltc_2.value=V.state.rectAreaLTC2,Ut.pointLights.value=V.state.point,Ut.pointLightShadows.value=V.state.pointShadow,Ut.hemisphereLights.value=V.state.hemi,Ut.directionalShadowMap.value=V.state.directionalShadowMap,Ut.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ut.spotShadowMap.value=V.state.spotShadowMap,Ut.spotLightMatrix.value=V.state.spotLightMatrix,Ut.spotLightMap.value=V.state.spotLightMap,Ut.pointShadowMap.value=V.state.pointShadowMap,Ut.pointShadowMatrix.value=V.state.pointShadowMatrix),q.currentProgram=kt,q.uniformsList=null,kt}function ic(A){if(A.uniformsList===null){const H=A.currentProgram.getUniforms();A.uniformsList=Ao.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function nc(A,H){const Y=bt.get(A);Y.outputColorSpace=H.outputColorSpace,Y.batching=H.batching,Y.batchingColor=H.batchingColor,Y.instancing=H.instancing,Y.instancingColor=H.instancingColor,Y.instancingMorph=H.instancingMorph,Y.skinning=H.skinning,Y.morphTargets=H.morphTargets,Y.morphNormals=H.morphNormals,Y.morphColors=H.morphColors,Y.morphTargetsCount=H.morphTargetsCount,Y.numClippingPlanes=H.numClippingPlanes,Y.numIntersection=H.numClipIntersection,Y.vertexAlphas=H.vertexAlphas,Y.vertexTangents=H.vertexTangents,Y.toneMapping=H.toneMapping}function Ph(A,H,Y,q,V){H.isScene!==!0&&(H=ce),I.resetTextureUnits();const st=H.fog,gt=q.isMeshStandardMaterial?H.environment:null,wt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ns,At=(q.isMeshStandardMaterial?$:b).get(q.envMap||gt),Bt=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,kt=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ut=!!Y.morphAttributes.position,jt=!!Y.morphAttributes.normal,ne=!!Y.morphAttributes.color;let be=Ki;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(be=y.toneMapping);const we=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ee=we!==void 0?we.length:0,zt=bt.get(q),Ie=m.state.lights;if(ot===!0&&(Mt===!0||A!==_)){const Be=A===_&&q.id===S;at.setState(q,A,Be)}let se=!1;q.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Ie.state.version||zt.outputColorSpace!==wt||V.isBatchedMesh&&zt.batching===!1||!V.isBatchedMesh&&zt.batching===!0||V.isBatchedMesh&&zt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&zt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&zt.instancing===!1||!V.isInstancedMesh&&zt.instancing===!0||V.isSkinnedMesh&&zt.skinning===!1||!V.isSkinnedMesh&&zt.skinning===!0||V.isInstancedMesh&&zt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&zt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&zt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&zt.instancingMorph===!1&&V.morphTexture!==null||zt.envMap!==At||q.fog===!0&&zt.fog!==st||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==at.numPlanes||zt.numIntersection!==at.numIntersection)||zt.vertexAlphas!==Bt||zt.vertexTangents!==kt||zt.morphTargets!==Ut||zt.morphNormals!==jt||zt.morphColors!==ne||zt.toneMapping!==be||zt.morphTargetsCount!==ee)&&(se=!0):(se=!0,zt.__version=q.version);let ci=zt.currentProgram;se===!0&&(ci=Fs(q,H,V));let Sn=!1,qe=!1,as=!1;const ve=ci.getUniforms(),ii=zt.uniforms;if(pt.useProgram(ci.program)&&(Sn=!0,qe=!0,as=!0),q.id!==S&&(S=q.id,qe=!0),Sn||_!==A){pt.buffers.depth.getReversed()?(dt.copy(A.projectionMatrix),Od(dt),Bd(dt),ve.setValue(D,"projectionMatrix",dt)):ve.setValue(D,"projectionMatrix",A.projectionMatrix),ve.setValue(D,"viewMatrix",A.matrixWorldInverse);const We=ve.map.cameraPosition;We!==void 0&&We.setValue(D,Ft.setFromMatrixPosition(A.matrixWorld)),Dt.logarithmicDepthBuffer&&ve.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ve.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),_!==A&&(_=A,qe=!0,as=!0)}if(V.isSkinnedMesh){ve.setOptional(D,V,"bindMatrix"),ve.setOptional(D,V,"bindMatrixInverse");const Be=V.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),ve.setValue(D,"boneTexture",Be.boneTexture,I))}V.isBatchedMesh&&(ve.setOptional(D,V,"batchingTexture"),ve.setValue(D,"batchingTexture",V._matricesTexture,I),ve.setOptional(D,V,"batchingIdTexture"),ve.setValue(D,"batchingIdTexture",V._indirectTexture,I),ve.setOptional(D,V,"batchingColorTexture"),V._colorsTexture!==null&&ve.setValue(D,"batchingColorTexture",V._colorsTexture,I));const ni=Y.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&Ot.update(V,Y,ci),(qe||zt.receiveShadow!==V.receiveShadow)&&(zt.receiveShadow=V.receiveShadow,ve.setValue(D,"receiveShadow",V.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(ii.envMap.value=At,ii.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&H.environment!==null&&(ii.envMapIntensity.value=H.environmentIntensity),qe&&(ve.setValue(D,"toneMappingExposure",y.toneMappingExposure),zt.needsLights&&Ch(ii,as),st&&q.fog===!0&&vt.refreshFogUniforms(ii,st),vt.refreshMaterialUniforms(ii,q,G,O,m.state.transmissionRenderTarget[A.id]),Ao.upload(D,ic(zt),ii,I)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ao.upload(D,ic(zt),ii,I),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ve.setValue(D,"center",V.center),ve.setValue(D,"modelViewMatrix",V.modelViewMatrix),ve.setValue(D,"normalMatrix",V.normalMatrix),ve.setValue(D,"modelMatrix",V.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Be=q.uniformsGroups;for(let We=0,Vo=Be.length;We<Vo;We++){const tn=Be[We];k.update(tn,ci),k.bind(tn,ci)}}return ci}function Ch(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function Lh(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,H,Y){bt.get(A.texture).__webglTexture=H,bt.get(A.depthTexture).__webglTexture=Y;const q=bt.get(A);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=Y===void 0,q.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,H){const Y=bt.get(A);Y.__webglFramebuffer=H,Y.__useDefaultFramebuffer=H===void 0};const Ih=D.createFramebuffer();this.setRenderTarget=function(A,H=0,Y=0){C=A,R=H,L=Y;let q=!0,V=null,st=!1,gt=!1;if(A){const At=bt.get(A);if(At.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(D.FRAMEBUFFER,null),q=!1;else if(At.__webglFramebuffer===void 0)I.setupRenderTarget(A);else if(At.__hasExternalTextures)I.rebindTextures(A,bt.get(A.texture).__webglTexture,bt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ut=A.depthTexture;if(At.__boundDepthTexture!==Ut){if(Ut!==null&&bt.has(Ut)&&(A.width!==Ut.image.width||A.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(A)}}const Bt=A.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(gt=!0);const kt=bt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(kt[H])?V=kt[H][Y]:V=kt[H],st=!0):A.samples>0&&I.useMultisampledRTT(A)===!1?V=bt.get(A).__webglMultisampledFramebuffer:Array.isArray(kt)?V=kt[Y]:V=kt,E.copy(A.viewport),z.copy(A.scissor),N=A.scissorTest}else E.copy(Q).multiplyScalar(G).floor(),z.copy(rt).multiplyScalar(G).floor(),N=Rt;if(Y!==0&&(V=Ih),pt.bindFramebuffer(D.FRAMEBUFFER,V)&&q&&pt.drawBuffers(A,V),pt.viewport(E),pt.scissor(z),pt.setScissorTest(N),st){const At=bt.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+H,At.__webglTexture,Y)}else if(gt){const At=bt.get(A.texture),Bt=H;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,At.__webglTexture,Y,Bt)}else if(A!==null&&Y!==0){const At=bt.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,At.__webglTexture,Y)}S=-1},this.readRenderTargetPixels=function(A,H,Y,q,V,st,gt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=bt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&gt!==void 0&&(wt=wt[gt]),wt){pt.bindFramebuffer(D.FRAMEBUFFER,wt);try{const At=A.texture,Bt=At.format,kt=At.type;if(!Dt.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-q&&Y>=0&&Y<=A.height-V&&D.readPixels(H,Y,q,V,Wt.convert(Bt),Wt.convert(kt),st)}finally{const At=C!==null?bt.get(C).__webglFramebuffer:null;pt.bindFramebuffer(D.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(A,H,Y,q,V,st,gt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=bt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&gt!==void 0&&(wt=wt[gt]),wt){const At=A.texture,Bt=At.format,kt=At.type;if(!Dt.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=A.width-q&&Y>=0&&Y<=A.height-V){pt.bindFramebuffer(D.FRAMEBUFFER,wt);const Ut=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ut),D.bufferData(D.PIXEL_PACK_BUFFER,st.byteLength,D.STREAM_READ),D.readPixels(H,Y,q,V,Wt.convert(Bt),Wt.convert(kt),0);const jt=C!==null?bt.get(C).__webglFramebuffer:null;pt.bindFramebuffer(D.FRAMEBUFFER,jt);const ne=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Fd(D,ne,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ut),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,st),D.deleteBuffer(Ut),D.deleteSync(ne),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,H=null,Y=0){A.isTexture!==!0&&($n("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,A=arguments[1]);const q=Math.pow(2,-Y),V=Math.floor(A.image.width*q),st=Math.floor(A.image.height*q),gt=H!==null?H.x:0,wt=H!==null?H.y:0;I.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,gt,wt,V,st),pt.unbindTexture()};const Dh=D.createFramebuffer(),Uh=D.createFramebuffer();this.copyTextureToTexture=function(A,H,Y=null,q=null,V=0,st=null){A.isTexture!==!0&&($n("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,A=arguments[1],H=arguments[2],st=arguments[3]||0,Y=null),st===null&&(V!==0?($n("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=V,V=0):st=0);let gt,wt,At,Bt,kt,Ut,jt,ne,be;const we=A.isCompressedTexture?A.mipmaps[st]:A.image;if(Y!==null)gt=Y.max.x-Y.min.x,wt=Y.max.y-Y.min.y,At=Y.isBox3?Y.max.z-Y.min.z:1,Bt=Y.min.x,kt=Y.min.y,Ut=Y.isBox3?Y.min.z:0;else{const ni=Math.pow(2,-V);gt=Math.floor(we.width*ni),wt=Math.floor(we.height*ni),A.isDataArrayTexture?At=we.depth:A.isData3DTexture?At=Math.floor(we.depth*ni):At=1,Bt=0,kt=0,Ut=0}q!==null?(jt=q.x,ne=q.y,be=q.z):(jt=0,ne=0,be=0);const ee=Wt.convert(H.format),zt=Wt.convert(H.type);let Ie;H.isData3DTexture?(I.setTexture3D(H,0),Ie=D.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(I.setTexture2DArray(H,0),Ie=D.TEXTURE_2D_ARRAY):(I.setTexture2D(H,0),Ie=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,H.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,H.unpackAlignment);const se=D.getParameter(D.UNPACK_ROW_LENGTH),ci=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Sn=D.getParameter(D.UNPACK_SKIP_PIXELS),qe=D.getParameter(D.UNPACK_SKIP_ROWS),as=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,we.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,we.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Bt),D.pixelStorei(D.UNPACK_SKIP_ROWS,kt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ut);const ve=A.isDataArrayTexture||A.isData3DTexture,ii=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){const ni=bt.get(A),Be=bt.get(H),We=bt.get(ni.__renderTarget),Vo=bt.get(Be.__renderTarget);pt.bindFramebuffer(D.READ_FRAMEBUFFER,We.__webglFramebuffer),pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Vo.__webglFramebuffer);for(let tn=0;tn<At;tn++)ve&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bt.get(A).__webglTexture,V,Ut+tn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bt.get(H).__webglTexture,st,be+tn)),D.blitFramebuffer(Bt,kt,gt,wt,jt,ne,gt,wt,D.DEPTH_BUFFER_BIT,D.NEAREST);pt.bindFramebuffer(D.READ_FRAMEBUFFER,null),pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(V!==0||A.isRenderTargetTexture||bt.has(A)){const ni=bt.get(A),Be=bt.get(H);pt.bindFramebuffer(D.READ_FRAMEBUFFER,Dh),pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Uh);for(let We=0;We<At;We++)ve?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ni.__webglTexture,V,Ut+We):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ni.__webglTexture,V),ii?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Be.__webglTexture,st,be+We):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Be.__webglTexture,st),V!==0?D.blitFramebuffer(Bt,kt,gt,wt,jt,ne,gt,wt,D.COLOR_BUFFER_BIT,D.NEAREST):ii?D.copyTexSubImage3D(Ie,st,jt,ne,be+We,Bt,kt,gt,wt):D.copyTexSubImage2D(Ie,st,jt,ne,Bt,kt,gt,wt);pt.bindFramebuffer(D.READ_FRAMEBUFFER,null),pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ii?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Ie,st,jt,ne,be,gt,wt,At,ee,zt,we.data):H.isCompressedArrayTexture?D.compressedTexSubImage3D(Ie,st,jt,ne,be,gt,wt,At,ee,we.data):D.texSubImage3D(Ie,st,jt,ne,be,gt,wt,At,ee,zt,we):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,st,jt,ne,gt,wt,ee,zt,we.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,st,jt,ne,we.width,we.height,ee,we.data):D.texSubImage2D(D.TEXTURE_2D,st,jt,ne,gt,wt,ee,zt,we);D.pixelStorei(D.UNPACK_ROW_LENGTH,se),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ci),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Sn),D.pixelStorei(D.UNPACK_SKIP_ROWS,qe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,as),st===0&&H.generateMipmaps&&D.generateMipmap(Ie),pt.unbindTexture()},this.copyTextureToTexture3D=function(A,H,Y=null,q=null,V=0){return A.isTexture!==!0&&($n("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,q=arguments[1]||null,A=arguments[2],H=arguments[3],V=arguments[4]||0),$n('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,H,Y,q,V)},this.initRenderTarget=function(A){bt.get(A).__webglFramebuffer===void 0&&I.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?I.setTextureCube(A,0):A.isData3DTexture?I.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?I.setTexture2DArray(A,0):I.setTexture2D(A,0),pt.unbindTexture()},this.resetState=function(){R=0,L=0,C=null,pt.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}const Li={skybound:{id:"skybound",title:"Skybound Circuit",genre:"3D Platformer",shortDescription:"Leap floating islands, ride moving slabs, and toggle cyan/violet phase bridges to ignite the Sky Beacon.",difficulty:"Easy",accent:"#22d3ee",accentHex:2282478,coverImage:"/covers/skybound.png",controlsSummary:["WASD: Move (camera-relative)","Drag Mouse / Arrow L/R: Camera","Space: Jump (coyote + buffer)","Shift: Air Dash (cooldown)","E / Q: Toggle Phase Bridge / Beacon","R: Restart • Esc: Pause"],objective:"Cross all sky sectors and activate the Final Beacon to recover the Sky Fragment.",optionalGoal:"Collect all 3 Energy Shards • Optional: clear with 0 falls.",medalCriteria:"Gold: ≥ 900 pts (fast, shards, low falls) • Silver: ≥ 650 • Bronze: Finish",moduleVersion:1,supportsTouch:!0,estimatedMinutes:3,fragmentName:"Sky Fragment"},loopline:{id:"loopline",title:"Loopline",genre:"Time-Loop Puzzle",shortDescription:"Record your route each turn; your translucent echo replays it to hold switches while you escape.",difficulty:"Medium",accent:"#a78bfa",accentHex:10980346,coverImage:"/covers/loopline.png",controlsSummary:["WASD / Arrows: Move 1 tile (1 turn)","Space / F: Wait 1 turn","E: End loop & spawn echo","Z: Undo room echoes • H: Hint","R: Reset room • Esc: Pause"],objective:"Activate linked switches with your past echoes and guide the real explorer to the open exit.",optionalGoal:"Grab the Memory Fragment before exiting • Beat par loops.",medalCriteria:"Gold: Clear all 8 rooms ≤ 19 total loops • Silver: ≤ 26 • Bronze: Clear",moduleVersion:1,supportsTouch:!0,estimatedMinutes:5,fragmentName:"Echo Fragment"},cubestack:{id:"cubestack",title:"Cube Stack",genre:"3D Block Puzzle",shortDescription:"Drop curated polycube pieces inside a 4×4×7 chamber and clear full horizontal layers for combos.",difficulty:"Medium",accent:"#fbbf24",accentHex:16498468,coverImage:"/covers/cubestack.png",controlsSummary:["WASD / Arrows: Shift piece on XZ","Q / E: Rotate Y (90°)","Z / X: Rotate X / Z (90°)","Space: Hard drop • C: Soft drop","Drag Mouse: Orbit • R: Restart • Esc: Pause"],objective:"Clear 5 full horizontal layers to recover the Stack Fragment (or play on for a high score).",optionalGoal:"Trigger a multi-layer clear for a combo bonus.",medalCriteria:"Gold: ≥ 1,400 pts • Silver: ≥ 900 pts • Bronze: 5 layers cleared",moduleVersion:1,supportsTouch:!0,estimatedMinutes:4,fragmentName:"Cube Fragment"},bounce:{id:"bounce",title:"Bounce Reactor",genre:"3D Physics Arena",shortDescription:"Deflect a supercharged orb across a sunlit coastal arena to shatter floating energy prisms.",difficulty:"Easy",accent:"#06b6d4",accentHex:440020,coverImage:"/covers/bounce.png",controlsSummary:["A/D or Arrows: Move deflector","Space: Launch orb","Drag Mouse: Aim","R: Restart • Esc: Pause"],objective:"Smash all energy prisms using angled 3D rebounds before losing 3 orbs.",optionalGoal:"Chain rapid rebounds for combo bonuses • Clear moving prisms.",medalCriteria:"Gold: ≥ 1,400 pts • Silver: ≥ 900 pts • Bronze: Clear all prisms",moduleVersion:1,supportsTouch:!0,estimatedMinutes:3,fragmentName:"Reactor Core"},driftcity:{id:"driftcity",title:"Drift City",genre:"Open World Driving",shortDescription:"Explore a sunlit coastal island city, drift through wide boulevards to charge nitro, and launch off stunt ramps.",difficulty:"Easy",accent:"#f97316",accentHex:16347926,coverImage:"/covers/driftcity.png",controlsSummary:["W/S: Throttle / Reverse","A/D: Steer","Space: Handbrake Drift","Shift: Nitro Boost","V: Switch Vehicle (GTR / Hypercar / SUV / Muscle)","1–4: Side Missions","R: Reset Car • Esc: Pause"],objective:"Freely explore the sunlit coastal city, hit stunt ramps, drift to charge nitro, and clear 6 beacon gates!",optionalGoal:"Hit stunt ramps and drift corners for bonus score.",medalCriteria:"Gold: ≥ 1,500 pts • Silver: ≥ 1,000 pts • Bronze: Clear 6 beacon gates",moduleVersion:1,supportsTouch:!0,estimatedMinutes:4,fragmentName:"City Key"},zombies:{id:"zombies",title:"Zombie Outbreak",genre:"3D Arcade Shooter",shortDescription:"Defend the Sunset Boardwalk against 3 escalating waves of stylized zombies with your plasma blaster.",difficulty:"Medium",accent:"#10b981",accentHex:1096065,coverImage:"/covers/zombies.png",controlsSummary:["WASD: Move","Mouse: Aim camera","Click / Space: Fire plasma blaster","Shift: Dash","R: Restart • Esc: Pause"],objective:"Defend the Sunset Boardwalk! Blast 3 waves of stylized zombies before your shield hits 0.",optionalGoal:"Clear with ≥ 80% shield intact • Grab glowing Shield Orbs.",medalCriteria:"Gold: ≥ 1,600 pts • Silver: ≥ 1,000 • Bronze: Survive 3 waves",moduleVersion:1,supportsTouch:!0,estimatedMinutes:4,fragmentName:"Outbreak Badge"}},bh=[{id:"circuit",title:"Circuit Architect",genre:"Connection / Logic",wave:1,coreVerb:"Connect and redirect energy",summary:"Place and rotate track pieces and splitters to route energy to ordered receivers."},{id:"tideline",title:"Tideline",genre:"Environmental State Puzzle",wave:1,coreVerb:"Change discrete water levels",summary:"Shift water between Low, Mid, and High states to move objects and reveal routes."},{id:"shadow",title:"Shadow Courier",genre:"Light / Spatial Logic",wave:1,coreVerb:"Reshape safe shadow paths",summary:"Rotate mirrors and move blockers to carve safe shadow corridors."},{id:"portal",title:"Portal Courier",genre:"Spatial Logistics",wave:2,coreVerb:"Route parcels through paired portals",summary:"Send energy parcels through paired portals that preserve or rotate direction."},{id:"mazemorph",title:"Maze Morph",genre:"Spatial Graph Puzzle",wave:2,coreVerb:"Rotate connected room modules",summary:"Rotate rooms in 90° steps to align doors and build connected escape paths."},{id:"serpent",title:"Serpent Shift",genre:"3D Grid Navigation",wave:2,coreVerb:"Route a growing body through layers",summary:"Guide an energy serpent across layered grids and ordered circuit tiles."},{id:"magnetron",title:"Magnetron",genre:"Polarity / Object Routing",wave:3,coreVerb:"Attract or repel objects",summary:"Switch bounded magnetic polarity to slide marked metallic blocks onto switches."},{id:"skytunnel",title:"Sky Tunnel",genre:"3D Flying / Timing",wave:3,coreVerb:"Pilot through depth lanes",summary:"Fly a glider through rings across three depth lanes with controlled boost charges."},{id:"orbit",title:"Orbit Runner",genre:"Momentum / Timing",wave:3,coreVerb:"Transfer between circular paths",summary:"Attach to circular gravity arcs and time launches between orbital zones."},{id:"gravity",title:"Gravity Lab",genre:"Deterministic Physics Puzzle",wave:4,coreVerb:"Change gravity direction",summary:"Rotate discrete gravity vectors so blocks settle cleanly onto pressure plates."},{id:"microbuilder",title:"Micro Builder",genre:"Constrained Construction",wave:4,coreVerb:"Construct a valid route from parts",summary:"Assemble platforms, ramps, and switches within budget so a test avatar reaches the goal."}],Jn=[{id:"first_portal",title:"First Portal",description:"Enter your first Nexus trial portal.",icon:"🌀"},{id:"first_trial",title:"First Trial Complete",description:"Finish any priority trial.",icon:"✨"},{id:"first_silver",title:"Silver Standard",description:"Earn a Silver medal or better.",icon:"🥈"},{id:"first_gold",title:"Gold Mastery",description:"Earn a Gold medal in any trial.",icon:"🥇"},{id:"all_fragments",title:"Fragment Seeker",description:"Recover all three Core Fragments.",icon:"💎"},{id:"nexus_restored",title:"Nexus Restored",description:"Reactivate the central Nexus Core.",icon:"🌟"},{id:"clean_run",title:"Clean Run",description:"Finish Skybound Circuit with zero falls.",icon:"🪽"},{id:"collector",title:"Shard Collector",description:"Collect all 3 shards in Skybound or 4+ memory nodes in Loopline.",icon:"🔷"},{id:"replay_improver",title:"Replay Improver",description:"Beat a previous best score on a replay.",icon:"📈"},{id:"master_explorer",title:"Master Explorer",description:"Earn Gold in all three priority trials.",icon:"👑"}];class gg{ctx=null;masterGain=null;sfxGain=null;musicGain=null;ambientOscs=[];ambientStarted=!1;settings;constructor(t){this.settings=t}updateSettings(t){if(this.settings=t,!this.ctx||!this.masterGain||!this.sfxGain||!this.musicGain)return;const e=this.ctx.currentTime,i=t.muted?0:t.masterVolume;this.masterGain.gain.setTargetAtTime(i,e,.04),this.sfxGain.gain.setTargetAtTime(t.sfxVolume,e,.04),this.musicGain.gain.setTargetAtTime(t.musicVolume*.14,e,.08)}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.musicGain=this.ctx.createGain(),this.sfxGain.connect(this.masterGain),this.musicGain.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.updateSettings(this.settings)}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ambientStarted||this.startAmbient()}startAmbient(){if(!this.ctx||!this.musicGain||this.ambientStarted)return;this.ambientStarted=!0,[110,164.81,220].forEach((e,i)=>{if(!this.ctx||!this.musicGain)return;const n=this.ctx.createOscillator(),s=this.ctx.createBiquadFilter(),r=this.ctx.createGain();n.type=i===0?"sine":"triangle",n.frequency.value=e,s.type="lowpass",s.frequency.value=340+i*120,r.gain.value=i===0?.35:.14,n.connect(s),s.connect(r),r.connect(this.musicGain),n.start(),this.ambientOscs.push(n)})}tone(t,e,i,n="sine",s=.16,r=0){if(!this.ctx||!this.sfxGain||this.settings.muted||this.ctx.state!=="running")return;const a=this.ctx.currentTime+r,c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type=n,c.frequency.setValueAtTime(t,a),e!==t&&c.frequency.exponentialRampToValueAtTime(Math.max(20,e),a+i),l.gain.setValueAtTime(1e-4,a),l.gain.linearRampToValueAtTime(s,a+.012),l.gain.exponentialRampToValueAtTime(1e-4,a+i),c.connect(l),l.connect(this.sfxGain),c.start(a),c.stop(a+i+.02)}playClick(){this.tone(520,680,.06,"triangle",.08)}playJump(){this.tone(240,520,.14,"triangle",.12)}playLand(){this.tone(130,65,.08,"sine",.1)}playDash(){this.tone(620,190,.16,"sawtooth",.09)}playStep(){this.tone(190,130,.04,"triangle",.04)}playPortal(){this.tone(330,660,.28,"sine",.12),this.tone(495,990,.34,"triangle",.08,.06)}playPhase(){this.tone(420,630,.12,"square",.05),this.tone(280,560,.16,"sine",.08,.04)}playPickup(){this.tone(660,880,.1,"triangle",.12),this.tone(990,1320,.18,"sine",.1,.06)}playSwitch(){this.tone(392,587,.12,"triangle",.1)}playGate(){this.tone(220,330,.22,"sawtooth",.06)}playInvalid(){this.tone(160,110,.12,"sawtooth",.07)}playDrop(){this.tone(180,90,.09,"triangle",.1)}playClear(t){const e=440+Math.min(t,4)*60;this.tone(e,e*1.25,.14,"triangle",.14),this.tone(e*1.5,e*2,.24,"sine",.12,.08)}playVictory(){[523.25,659.25,783.99,1046.5].forEach((e,i)=>this.tone(e,e,.26,"triangle",.12,i*.09))}playRestore(){[261.63,329.63,392,523.25,659.25,783.99,1046.5].forEach((e,i)=>this.tone(e,e*1.01,.45,"sine",.11,i*.08))}}const vg=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);function Tr(o){if(!(o instanceof HTMLElement))return!1;const t=o.tagName;return!!(t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||o.isContentEditable)}class yg{context="menu";heldKeys=new Set;windowFocused=!0;listeners=[];disposed=!1;constructor(){const t=r=>{Tr(r.target)||(this.context!=="menu"&&vg.has(r.code)&&r.preventDefault(),this.heldKeys.add(r.code))},e=r=>{this.heldKeys.delete(r.code)},i=()=>{this.windowFocused=!1,this.clearHeldKeys()},n=()=>{this.windowFocused=!0},s=()=>{document.hidden&&this.clearHeldKeys()};window.addEventListener("keydown",t,{passive:!1}),window.addEventListener("keyup",e),window.addEventListener("blur",i),window.addEventListener("focus",n),document.addEventListener("visibilitychange",s),this.listeners.push(()=>{window.removeEventListener("keydown",t),window.removeEventListener("keyup",e),window.removeEventListener("blur",i),window.removeEventListener("focus",n),document.removeEventListener("visibilitychange",s)})}setContext(t){this.context!==t&&(this.context=t,this.clearHeldKeys())}getContext(){return this.context}isKeyDown(t){return this.windowFocused?this.heldKeys.has(t):!1}clearHeldKeys(){this.heldKeys.clear()}shouldSuppressGameplay(t){return Tr(t.target)||this.context==="menu"}getSnapshot(){return{context:this.context,heldKeys:Array.from(this.heldKeys),suppressedByTextInput:Tr(document.activeElement),windowFocused:this.windowFocused}}dispose(){if(!this.disposed){this.disposed=!0,this.clearHeldKeys();for(const t of this.listeners)t();this.listeners=[]}}}const ml="playlab_nexus_profile_v2",gl="playlab_nexus_profile_v2_backup",xg="playlab_nexus_profile_v1",Sh=2,vl=100,Ss={none:0,bronze:1,silver:2,gold:3},Ar=["skybound","loopline","cubestack"],Mg=["skybound","loopline","cubestack","bounce","driftcity","zombies"],Eh=[{id:"cyan",label:"Nexus Cyan",hex:"#22d3ee"},{id:"violet",label:"Echo Violet",hex:"#a78bfa"},{id:"gold",label:"Solar Gold",hex:"#fbbf24"},{id:"emerald",label:"Pulse Mint",hex:"#34d399"},{id:"coral",label:"Nova Coral",hex:"#fb7185"},{id:"slate",label:"Orbital White",hex:"#e2e8f0"}],Pa=[{id:"none",label:"Standard",cost:0},{id:"visor",label:"Pulse Visor",cost:0},{id:"wings",label:"Aero Fins",cost:40},{id:"cape",label:"Signal Cape",cost:60},{id:"halo",label:"Core Halo",cost:100}];function pn(){return{completed:!1,bestScore:0,bestTimeMs:null,bestMedal:"none",bestCollectibles:0,bestLoops:null,bestMoves:null,attempts:0,lastPlayedAt:null}}function wg(){return{masterVolume:.7,musicVolume:.45,sfxVolume:.85,muted:!1,graphicsQuality:"high",cameraSensitivity:1,invertY:!1,reducedMotion:!1}}function vo(){return{schemaVersion:Sh,playerId:`nx-${Math.random().toString(36).slice(2,10)}`,displayName:"Explorer",introSeen:!1,nexusRestored:!1,playerLevel:1,xp:0,labTokens:20,fragments:{skybound:!1,loopline:!1,cubestack:!1,bounce:!1,driftcity:!1,zombies:!1},trialRecords:{skybound:pn(),loopline:pn(),cubestack:pn(),bounce:pn(),driftcity:pn(),zombies:pn()},achievements:[],processedAttemptIds:[],cosmetics:{color:"#22d3ee",accessory:"visor",unlockedColors:Eh.map(o=>o.hex),unlockedAccessories:["none","visor"]},settings:wg(),recentGames:[]}}function vi(o,t,e,i){return typeof o=="number"&&Number.isFinite(o)?Math.min(e,Math.max(t,o)):i}function Vn(o){const t=pn();if(!o||typeof o!="object")return t;const e=o,i=e.bestMedal&&e.bestMedal in Ss?e.bestMedal:"none";return{completed:!!e.completed,bestScore:vi(e.bestScore??0,0,1e6,0),bestTimeMs:typeof e.bestTimeMs=="number"&&Number.isFinite(e.bestTimeMs)&&e.bestTimeMs>0?e.bestTimeMs:null,bestMedal:i,bestCollectibles:vi(e.bestCollectibles??0,0,99,0),bestLoops:typeof e.bestLoops=="number"&&Number.isFinite(e.bestLoops)?e.bestLoops:null,bestMoves:typeof e.bestMoves=="number"&&Number.isFinite(e.bestMoves)?e.bestMoves:null,attempts:vi(e.attempts??0,0,99999,0),lastPlayedAt:typeof e.lastPlayedAt=="number"&&Number.isFinite(e.lastPlayedAt)?e.lastPlayedAt:null}}class _g{profile;submittedRunKeys=new Set;lastSaveOk=!0;lastSaveError=null;constructor(){this.profile=this.load();for(const t of this.profile.processedAttemptIds??[])this.submittedRunKeys.add(t)}parseProfile(t){if(!t)return null;try{const e=JSON.parse(t);if(!e||typeof e!="object")return null;const i=vo(),n=e.settings??{},s=n.graphicsQuality==="low"||n.graphicsQuality==="medium"||n.graphicsQuality==="high"?n.graphicsQuality:"high",r=e.cosmetics??{},a=Array.isArray(r.unlockedAccessories)?r.unlockedAccessories.filter(d=>Pa.some(f=>f.id===d)):i.cosmetics.unlockedAccessories;a.includes("none")||a.push("none"),a.includes("visor")||a.push("visor");const c={skybound:!!e.fragments?.skybound,loopline:!!e.fragments?.loopline,cubestack:!!e.fragments?.cubestack,bounce:!!e.fragments?.bounce,driftcity:!!e.fragments?.driftcity,zombies:!!e.fragments?.zombies},l=new Set(Jn.map(d=>d.id)),h=Array.isArray(e.processedAttemptIds)?e.processedAttemptIds.filter(d=>typeof d=="string"&&d.length>0).slice(-vl):[];return{schemaVersion:Sh,playerId:typeof e.playerId=="string"&&e.playerId.length>0?e.playerId:i.playerId,displayName:typeof e.displayName=="string"&&e.displayName.trim().length>0?e.displayName.trim().slice(0,20):"Explorer",introSeen:!!e.introSeen,nexusRestored:!!e.nexusRestored,playerLevel:vi(e.playerLevel??1,1,99,1),xp:vi(e.xp??0,0,999999,0),labTokens:vi(e.labTokens??20,0,999999,20),fragments:c,trialRecords:{skybound:Vn(e.trialRecords?.skybound),loopline:Vn(e.trialRecords?.loopline),cubestack:Vn(e.trialRecords?.cubestack),bounce:Vn(e.trialRecords?.bounce),driftcity:Vn(e.trialRecords?.driftcity),zombies:Vn(e.trialRecords?.zombies)},achievements:Array.isArray(e.achievements)?Array.from(new Set(e.achievements.filter(d=>typeof d=="string"&&l.has(d)))):[],processedAttemptIds:h,cosmetics:{color:typeof r.color=="string"&&/^#[0-9a-fA-F]{6}$/.test(r.color)?r.color:i.cosmetics.color,accessory:r.accessory&&a.includes(r.accessory)?r.accessory:"visor",unlockedColors:i.cosmetics.unlockedColors,unlockedAccessories:a},settings:{masterVolume:vi(n.masterVolume??.7,0,1,.7),musicVolume:vi(n.musicVolume??.45,0,1,.45),sfxVolume:vi(n.sfxVolume??.85,0,1,.85),muted:!!n.muted,graphicsQuality:s,cameraSensitivity:vi(n.cameraSensitivity??1,.4,2,1),invertY:!!n.invertY,reducedMotion:!!n.reducedMotion},recentGames:Array.isArray(e.recentGames)?e.recentGames.filter(d=>Mg.includes(d)).slice(0,5):[]}}catch{return null}}load(){try{const t=this.parseProfile(localStorage.getItem(ml));if(t)return t;const e=this.parseProfile(localStorage.getItem(gl));if(e)return e;const i=this.parseProfile(localStorage.getItem(xg));return i?(this.profile=i,this.save(),i):vo()}catch{return vo()}}save(){try{const t=JSON.stringify(this.profile);return localStorage.setItem(ml,t),localStorage.setItem(gl,t),this.lastSaveOk=!0,this.lastSaveError=null,!0}catch(t){return this.lastSaveOk=!1,this.lastSaveError=t instanceof Error?t.message:"Local storage unavailable",!1}}retrySave(){return this.save()}get(){return this.profile}getFragmentCount(){return Ar.filter(t=>this.profile.fragments[t]).length}allFragmentsCollected(){return this.getFragmentCount()===Ar.length}markIntroSeen(){this.profile.introSeen=!0,this.save()}setDisplayName(t){const e=t.trim().slice(0,20);this.profile.displayName=e||"Explorer",this.save()}updateSettings(t){this.profile.settings={...this.profile.settings,...t},this.save()}setColor(t){/^#[0-9a-fA-F]{6}$/.test(t)&&(this.profile.cosmetics.color=t,this.save())}selectOrUnlockAccessory(t){const e=Pa.find(i=>i.id===t);return e?this.profile.cosmetics.unlockedAccessories.includes(t)?(this.profile.cosmetics.accessory=t,this.save(),{ok:!0}):this.profile.labTokens<e.cost?{ok:!1,reason:`Need ${e.cost} Lab Tokens`}:(this.profile.labTokens-=e.cost,this.profile.cosmetics.unlockedAccessories.push(t),this.profile.cosmetics.accessory=t,this.save(),{ok:!0}):{ok:!1,reason:"Unknown accessory"}}recordPortalEntry(t){const e=this.profile.trialRecords[t];e.attempts+=1,e.lastPlayedAt=Date.now(),this.profile.recentGames=[t,...this.profile.recentGames.filter(n=>n!==t)].slice(0,5);const i=this.unlockAchievement("first_portal");return this.save(),i}unlockAchievement(t){return this.profile.achievements.includes(t)?[]:Jn.some(e=>e.id===t)?(this.profile.achievements.push(t),[t]):[]}getXpForNextLevel(t=this.profile.playerLevel){return 150+(t-1)*100}addXp(t){this.profile.xp+=t;let e=!1;for(;this.profile.xp>=this.getXpForNextLevel(this.profile.playerLevel);)this.profile.xp-=this.getXpForNextLevel(this.profile.playerLevel),this.profile.playerLevel+=1,e=!0;return e}submitTrialResult(t){const e=t.attemptId||`${t.gameId}:${t.completedAt}:${t.score}`;if(this.submittedRunKeys.has(e))return{xpEarned:0,tokensEarned:0,fragmentGranted:!1,newMedal:!1,newBestScore:!1,unlockedAchievements:[],leveledUp:!1};this.submittedRunKeys.add(e);const i=[...this.profile.processedAttemptIds??[],e];this.profile.processedAttemptIds=i.slice(-vl);const n=this.profile.trialRecords[t.gameId],s=n.bestScore,r=Ss[n.bestMedal],a=Ss[t.medal];let c=0,l=0,h=!1,d=!1,f=!1;const u=[];if(t.score>n.bestScore&&(n.bestScore=t.score,f=!0,s>0&&u.push(...this.unlockAchievement("replay_improver"))),t.collectiblesFound>n.bestCollectibles&&(n.bestCollectibles=t.collectiblesFound),n.lastPlayedAt=t.completedAt,t.completed){const v=!n.completed;if(n.completed=!0,(n.bestTimeMs===null||t.durationMs<n.bestTimeMs)&&(n.bestTimeMs=t.durationMs),typeof t.loopsUsed=="number"&&(n.bestLoops==null||t.loopsUsed<n.bestLoops)&&(n.bestLoops=t.loopsUsed),typeof t.movesUsed=="number"&&(n.bestMoves==null||t.movesUsed<n.bestMoves)&&(n.bestMoves=t.movesUsed),this.profile.fragments[t.gameId]?(c+=v?80:25,l+=10):(this.profile.fragments[t.gameId]=!0,h=!0,c+=120,l+=35),a>r){n.bestMedal=t.medal,d=!0;const g=a-r;c+=g*40,l+=g*15}u.push(...this.unlockAchievement("first_trial")),a>=Ss.silver&&u.push(...this.unlockAchievement("first_silver")),a>=Ss.gold&&u.push(...this.unlockAchievement("first_gold")),t.gameId==="skybound"&&(t.deathsOrFalls??0)===0&&u.push(...this.unlockAchievement("clean_run")),(t.gameId==="skybound"&&t.collectiblesFound>=3||t.gameId==="loopline"&&t.collectiblesFound>=4)&&u.push(...this.unlockAchievement("collector")),this.allFragmentsCollected()&&u.push(...this.unlockAchievement("all_fragments")),Ar.every(g=>this.profile.trialRecords[g].bestMedal==="gold")&&u.push(...this.unlockAchievement("master_explorer"))}else t.score>0&&(c+=15,l+=5);this.profile.labTokens+=l;const p=this.addXp(c);return this.save(),{xpEarned:c,tokensEarned:l,fragmentGranted:h,fragmentName:h?Li[t.gameId].fragmentName:void 0,newMedal:d,newBestScore:f,unlockedAchievements:Jn.filter(v=>u.includes(v.id)),leveledUp:p}}markNexusRestored(){const t=!this.profile.nexusRestored;this.profile.nexusRestored=!0;const e=this.unlockAchievement("nexus_restored");return t&&(this.profile.labTokens+=50,this.addXp(180)),this.save(),e}resetProgress(){const t=this.profile.settings;this.profile=vo(),this.profile.settings=t,this.submittedRunKeys.clear(),this.save()}}function wi(o,t){const e=document.createElement("canvas");e.width=o,e.height=t;const i=e.getContext("2d");return[e,i]}function zs(o){let t=o>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Ca(o){const t=o.replace("#",""),e=t.length===3?t.split("").map(n=>n+n).join(""):t,i=parseInt(e,16);return Number.isNaN(i)?[215,224,234]:[i>>16&255,i>>8&255,i&255]}function qa(o,t="#ffe7b3"){const[n,s]=wi(256,512),[r,a,c]=Ca(o),l=r*73856093^a*19349663^c*83492791,h=zs(l),d=s.createLinearGradient(0,0,0,512);d.addColorStop(0,`rgb(${Math.min(255,r+24)},${Math.min(255,a+14)},${Math.min(255,c+10)})`),d.addColorStop(.38,`rgb(${r},${a},${c})`),d.addColorStop(1,`rgb(${Math.max(0,r-36)},${Math.max(0,a-34)},${Math.max(0,c-28)})`),s.fillStyle=d,s.fillRect(0,0,256,512);const f=s.createLinearGradient(0,0,256,0);f.addColorStop(0,"rgba(15, 23, 42, 0.16)"),f.addColorStop(.08,"rgba(255, 255, 255, 0.12)"),f.addColorStop(.5,"rgba(255, 244, 224, 0.04)"),f.addColorStop(.92,"rgba(255, 255, 255, 0.08)"),f.addColorStop(1,"rgba(15, 23, 42, 0.18)"),s.fillStyle=f,s.fillRect(0,0,256,512);const u=6,p=14,v=14,g=18,m=24,M=10,x=10,y=(256-v*2-M*(u-1))/u,T=(512-g-m-x*(p-1))/p,[R,L,C]=Ca(t);for(let _=0;_<p;_++){const E=g+_*(T+x),z=1-_/p;s.fillStyle="rgba(255, 250, 240, 0.24)",s.fillRect(4,E-4,248,2),s.fillStyle="rgba(15, 23, 42, 0.18)",s.fillRect(4,E+T+2,248,2),_===1&&(s.fillStyle="rgba(255, 255, 255, 0.35)",s.fillRect(0,E-7,256,3));for(let N=0;N<u;N++){const F=v+N*(y+M),X=_<2?.52:.26+Math.sin(_*.9+N*1.4)*.1;if(h()<X){const O=s.createLinearGradient(F,E,F,E+T);O.addColorStop(0,`rgb(${Math.min(255,R+18)},${Math.min(255,L+16)},${Math.min(255,C+12)})`),O.addColorStop(.65,t),O.addColorStop(1,`rgb(${Math.max(0,R-42)},${Math.max(0,L-52)},${Math.max(0,C-55)})`),s.fillStyle=O,s.fillRect(F,E,y,T),h()>.55&&(s.fillStyle="rgba(120, 72, 24, 0.2)",s.fillRect(F,E,y,T*.3))}else{const O=s.createLinearGradient(F,E,F+y,E+T),G=Math.round(32+z*56),J=Math.round(62+z*46),it=Math.round(98+z*54);O.addColorStop(0,`rgb(${G+28},${J+14},${it+12})`),O.addColorStop(.55,`rgb(${G},${J},${it})`),O.addColorStop(1,"rgb(18, 30, 48)"),s.fillStyle=O,s.fillRect(F,E,y,T),h()>.35&&(s.fillStyle=z>.55?"rgba(255, 204, 168, 0.24)":"rgba(186, 230, 253, 0.18)",s.beginPath(),s.moveTo(F,E+T*.65),s.lineTo(F+y*.72,E),s.lineTo(F+y,E),s.lineTo(F+y*.28,E+T),s.closePath(),s.fill())}s.strokeStyle="rgba(15, 23, 42, 0.42)",s.lineWidth=1.5,s.strokeRect(F,E,y,T),s.fillStyle="rgba(255, 255, 255, 0.22)",s.fillRect(F+y*.5-.5,E,1,T)}}for(let _=0;_<900;_++){const E=h()*256,z=h()*512,N=h()*.04;s.fillStyle=h()>.5?`rgba(255,255,255,${N})`:`rgba(15,23,42,${N})`,s.fillRect(E,z,2,2)}const S=new Ee(n);return S.wrapS=S.wrapT=fe,S.colorSpace=te,S}function yl(){const[t,e]=wi(512,512),i=zs(40219);e.fillStyle="#333a47",e.fillRect(0,0,512,512);const n=[.22,.36,.64,.78];for(const r of n){const a=r*512,c=e.createLinearGradient(a-34,0,a+34,0);c.addColorStop(0,"rgba(15, 23, 42, 0)"),c.addColorStop(.5,"rgba(214, 224, 238, 0.075)"),c.addColorStop(1,"rgba(15, 23, 42, 0)"),e.fillStyle=c,e.fillRect(a-34,0,68,512)}for(let r=0;r<28;r++){const a=i()*512,c=i()*512,l=28+i()*58,h=e.createRadialGradient(a,c,2,a,c,l),d=i()>.5;h.addColorStop(0,d?"rgba(226,232,240,0.035)":"rgba(15,23,42,0.06)"),h.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=h,e.beginPath(),e.arc(a,c,l,0,Math.PI*2),e.fill()}for(let r=0;r<9500;r++){const a=i()*512,c=i()*512,l=i();if(l>.72){const d=.06+i()*.1;e.fillStyle=`rgba(210, 218, 230, ${d})`}else if(l>.58){const d=.04+i()*.06;e.fillStyle=`rgba(226, 200, 165, ${d})`}else{const d=.08+i()*.12;e.fillStyle=`rgba(12, 16, 24, ${d})`}const h=i()>.85?2:1.3;e.fillRect(a,c,h,h)}e.strokeStyle="rgba(15, 23, 42, 0.28)",e.lineWidth=1.2;for(let r=0;r<5;r++){let a=i()*512,c=i()*512;e.beginPath(),e.moveTo(a,c);for(let l=0;l<6;l++)a+=(i()-.5)*30,c+=12+i()*22,e.lineTo(a,c);e.stroke()}const s=new Ee(t);return s.wrapS=s.wrapT=fe,s.repeat.set(2,2),s.colorSpace=te,s}function Ka(){const[t,e]=wi(512,512),i=zs(77315),n=8,s=512/n,r=["#bf8a5a","#c99666","#b37d4e","#cf9f72","#b88354","#c59262","#ad784b","#cc9b6e"];e.fillStyle="#4a301a",e.fillRect(0,0,512,512);for(let c=0;c<n;c++){const l=c*s,h=r[c%r.length],[d,f,u]=Ca(h),p=e.createLinearGradient(0,l,0,l+s);p.addColorStop(0,`rgb(${Math.min(255,d+18)},${Math.min(255,f+16)},${Math.min(255,u+12)})`),p.addColorStop(.5,`rgb(${d},${f},${u})`),p.addColorStop(1,`rgb(${Math.max(0,d-22)},${Math.max(0,f-18)},${Math.max(0,u-14)})`),e.fillStyle=p,e.fillRect(0,l+2,512,s-4);for(let m=0;m<26;m++){const M=l+3+i()*(s-6);e.strokeStyle=i()>.45?`rgba(88, 52, 24, ${.06+i()*.09})`:`rgba(255, 232, 200, ${.06+i()*.08})`,e.lineWidth=.8+i()*1.4,e.beginPath(),e.moveTo(0,M);const x=(i()-.5)*4;e.bezierCurveTo(512*.33,M+x,512*.66,M-x,512,M),e.stroke()}if(i()>.45){const m=48+i()*416,M=l+12+i()*(s-24);e.fillStyle="rgba(76, 44, 20, 0.28)",e.beginPath(),e.ellipse(m,M,10+i()*6,4+i()*2,0,0,Math.PI*2),e.fill()}const v=(c*173+96)%448+32;e.fillStyle="#3f2715",e.fillRect(v-2,l+2,4,s-4),e.fillStyle="rgba(255, 234, 208, 0.22)",e.fillRect(v+2,l+2,1.5,s-4);const g=[v-10,v+10,14,498];for(const m of g)for(const M of[l+14,l+s-14])e.fillStyle="rgba(42, 28, 18, 0.72)",e.beginPath(),e.arc(m,M,2.3,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255, 238, 212, 0.25)",e.beginPath(),e.arc(m-.6,M-.6,.9,0,Math.PI*2),e.fill();e.fillStyle="rgba(255, 240, 218, 0.28)",e.fillRect(0,l+2,512,1.5)}const a=new Ee(t);return a.wrapS=a.wrapT=fe,a.repeat.set(3,3),a.colorSpace=te,a}function Th(){const[t,e]=wi(512,512),i=zs(99103);e.fillStyle="#f1d6a6",e.fillRect(0,0,512,512);for(let s=0;s<512;s+=2){const r=Math.sin(s/512*Math.PI*16);r>0?e.fillStyle=`rgba(255, 248, 224, ${r*.16})`:e.fillStyle=`rgba(196, 152, 92, ${-r*.13})`,e.fillRect(0,s,512,2)}for(let s=0;s<14;s++){const r=s/14*512;e.strokeStyle="rgba(255, 250, 232, 0.22)",e.lineWidth=4,e.beginPath();for(let a=0;a<=512;a+=16){const c=r+Math.sin(a/512*Math.PI*4+s)*6;a===0?e.moveTo(a,c):e.lineTo(a,c)}e.stroke(),e.strokeStyle="rgba(182, 138, 82, 0.14)",e.lineWidth=3,e.beginPath();for(let a=0;a<=512;a+=16){const c=r+5+Math.sin(a/512*Math.PI*4+s)*6;a===0?e.moveTo(a,c):e.lineTo(a,c)}e.stroke()}for(let s=0;s<8200;s++){const r=i()*512,a=i()*512,c=i();c>.78?e.fillStyle=`rgba(255, 253, 244, ${.18+i()*.25})`:c>.45?e.fillStyle=`rgba(196, 148, 84, ${.08+i()*.1})`:e.fillStyle=`rgba(164, 118, 66, ${.06+i()*.08})`,e.fillRect(r,a,i()>.85?2.2:1.3,1.3)}const n=new Ee(t);return n.wrapS=n.wrapT=fe,n.repeat.set(4,4),n.colorSpace=te,n}function Ah(){const[t,e]=wi(512,512),[i,n]=wi(512,512),s=zs(55123);e.fillStyle="#d4cbb8",e.fillRect(0,0,512,512),n.fillStyle="#505050",n.fillRect(0,0,512,512);const r=36,a=r*1.5,c=r*Math.sqrt(3),l=["#fcf8f2","#f4ede1","#eee6d6","#f8f3ea"];for(let f=-1;f<512/c+2;f++)for(let u=-1;u<512/a+2;u++){const p=u*a,v=f*c+(u%2===0?0:c/2),g=(x,y)=>{x.beginPath();for(let T=0;T<6;T++){const R=Math.PI/3*T,L=p+Math.cos(R)*y,C=v+Math.sin(R)*y;T===0?x.moveTo(L,C):x.lineTo(L,C)}x.closePath()},m=Math.abs(f*7+u*13)%l.length;e.fillStyle=l[m],g(e,r-2.5),e.fill(),e.save(),g(e,r-2.5),e.clip();const M=e.createLinearGradient(p-r,v-r,p+r,v+r);M.addColorStop(0,"rgba(255, 252, 246, 0.25)"),M.addColorStop(1,"rgba(196, 174, 144, 0.1)"),e.fillStyle=M,e.fillRect(p-r,v-r,r*2,r*2),e.restore(),n.fillStyle=m%2===0?"#adadad":"#9e9e9e",g(n,r-2.5),n.fill(),e.strokeStyle="rgba(255, 255, 255, 0.8)",e.lineWidth=1.5,g(e,r-4.2),e.stroke(),e.strokeStyle="rgba(176, 156, 126, 0.68)",e.lineWidth=3,g(e,r-1.5),e.stroke(),e.strokeStyle="rgba(6, 182, 212, 0.34)",e.lineWidth=1.5,g(e,r-1.2),e.stroke(),n.strokeStyle="#343434",n.lineWidth=4,g(n,r-1.5),n.stroke()}for(let f=0;f<3800;f++){const u=s()*512,p=s()*512,v=s()*.048,g=s()>.45;e.fillStyle=g?`rgba(255,253,248,${v*1.7})`:`rgba(148,132,108,${v*1.5})`,e.fillRect(u,p,s()>.72?3.5:2,1.5);const m=g?190+Math.floor(s()*32):104+Math.floor(s()*26);n.fillStyle=`rgba(${m},${m},${m},0.26)`,n.fillRect(u,p,2,2)}const h=new Ee(t);h.wrapS=h.wrapT=fe,h.repeat.set(3,3),h.colorSpace=te;const d=new Ee(i);return d.wrapS=d.wrapT=fe,d.repeat.set(3,3),{map:h,bumpMap:d}}function Ro(o="#0891b2"){const[t,e]=wi(256,256),i=e.createLinearGradient(0,0,0,256);i.addColorStop(0,"#fffdf9"),i.addColorStop(.55,"#eef2f6"),i.addColorStop(1,"#dfe6ee"),e.fillStyle=i,e.fillRect(0,0,256,256);for(let s=0;s<256;s+=2)e.fillStyle=s%4===0?"rgba(255,255,255,0.5)":"rgba(100,116,139,0.065)",e.fillRect(0,s,256,1);e.strokeStyle="rgba(71,85,105,0.34)",e.lineWidth=4,e.strokeRect(10,10,236,236),e.strokeStyle="rgba(255,255,255,0.9)",e.lineWidth=2,e.strokeRect(14,14,228,228),e.fillStyle="rgba(71,85,105,0.4)";for(const[s,r]of[[24,24],[232,24],[24,232],[232,232]])e.beginPath(),e.arc(s,r,2.5,0,Math.PI*2),e.fill();e.fillStyle=o,e.globalAlpha=.95,e.fillRect(10,10,34,5),e.fillRect(10,10,5,34),e.fillRect(212,241,34,5),e.fillRect(241,212,5,34),e.globalAlpha=1;const n=new Ee(t);return n.colorSpace=te,n}function xl(o){const[t,e]=wi(256,256),i=o==="A"?"#22d3ee":"#a78bfa",n=o==="A"?"#0891b2":"#7c3aed",s=o==="A"?"#0e7490":"#5b21b6",r=o==="A"?"#083344":"#2e1065",a=e.createLinearGradient(0,0,256,256);a.addColorStop(0,i),a.addColorStop(1,n),e.fillStyle=a,e.fillRect(0,0,256,256),e.strokeStyle="rgba(255, 255, 255, 0.52)",e.lineWidth=14;for(let l=-256;l<512;l+=48)e.beginPath(),e.moveTo(l,0),e.lineTo(l+128,256),e.stroke();e.strokeStyle=s,e.lineWidth=14,e.strokeRect(7,7,242,242),e.strokeStyle="rgba(255, 255, 255, 0.9)",e.lineWidth=5,e.strokeRect(16,16,224,224),e.font='bold 116px "Space Grotesk", "Segoe UI", sans-serif',e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.strokeStyle=r,e.lineWidth=12,e.strokeText(o,128,134),e.fillStyle="#ffffff",e.fillText(o,128,134);const c=new Ee(t);return c.colorSpace=te,c}function bg(){const[o,t]=wi(128,128);t.fillStyle="#ffffff",t.fillRect(0,0,128,128);const e=t.createLinearGradient(0,0,128,128);e.addColorStop(0,"rgba(255,255,255,0.48)"),e.addColorStop(.45,"rgba(255,255,255,0.06)"),e.addColorStop(.55,"rgba(15,23,42,0.0)"),e.addColorStop(1,"rgba(15,23,42,0.18)"),t.fillStyle=e,t.fillRect(0,0,128,128),t.fillStyle="rgba(255,255,255,0.26)",t.beginPath(),t.moveTo(10,10),t.lineTo(118,10),t.lineTo(10,74),t.closePath(),t.fill(),t.strokeStyle="rgba(15,23,42,0.26)",t.lineWidth=8,t.strokeRect(4,4,120,120),t.strokeStyle="rgba(255,255,255,0.88)",t.lineWidth=3,t.strokeRect(12,12,104,104),t.fillStyle="rgba(255,255,255,0.65)",t.beginPath(),t.arc(24,24,4,0,Math.PI*2),t.fill();const i=new Ee(o);return i.colorSpace=te,i}function yo(o,t,e){const[i,n]=wi(512,160),s=24,r=(d,f,u,p,v)=>{n.beginPath(),n.moveTo(d+v,f),n.lineTo(d+u-v,f),n.quadraticCurveTo(d+u,f,d+u,f+v),n.lineTo(d+u,f+p-v),n.quadraticCurveTo(d+u,f+p,d+u-v,f+p),n.lineTo(d+v,f+p),n.quadraticCurveTo(d,f+p,d,f+p-v),n.lineTo(d,f+v),n.quadraticCurveTo(d,f,d+v,f),n.closePath()};n.save(),n.shadowColor="rgba(15, 23, 42, 0.26)",n.shadowBlur=15,n.shadowOffsetY=5,n.fillStyle="rgba(255, 253, 250, 0.94)",r(14,14,484,128,s),n.fill(),n.restore(),n.save(),r(14,14,484,128,s),n.clip();const a=n.createLinearGradient(0,14,0,56);a.addColorStop(0,"rgba(255, 255, 255, 0.85)"),a.addColorStop(1,"rgba(255, 255, 255, 0)"),n.fillStyle=a,n.fillRect(14,14,484,42),n.restore(),n.strokeStyle=e,n.lineWidth=5,r(14,14,484,128,s),n.stroke(),n.fillStyle=e,n.fillRect(32,40,8,76),n.fillStyle="#0f172a",n.font='bold 42px "Space Grotesk", "Segoe UI", sans-serif',n.textAlign="left",n.textBaseline="middle",n.fillText(o,56,64),n.fillStyle=e,n.font='700 24px "Inter", "Segoe UI", sans-serif',n.fillText(t,56,110);const c=new Ee(i);c.colorSpace=te;const l=new rh({map:c,transparent:!0,depthWrite:!1}),h=new lu(l);return h.scale.set(4.8,1.5,1),h}function Sg(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#06b6d4",e.fillRect(0,0,256,256);for(let n=0;n<90;n++){const s=n*53%256,r=n*97%256,a=20+n%5*10,c=5+n%3*3;e.fillStyle=n%3===0?"rgba(103, 232, 249, 0.24)":"rgba(8, 145, 178, 0.22)",e.beginPath(),e.ellipse(s,r,a,c,0,0,Math.PI*2),e.fill()}e.fillStyle="rgba(255, 255, 255, 0.38)";for(let n=0;n<48;n++){const s=(n*71+13)%256,r=(n*41+29)%256,a=10+n%4*6;e.beginPath(),e.ellipse(s,r,a,1.8,0,0,Math.PI*2),e.fill()}const i=new Ee(t);return i.wrapS=fe,i.wrapT=fe,i.repeat.set(18,18),i.colorSpace=te,i}class Za{root=new ct;bodyPivot=new ct;bodyMat;accentMat;sneakerAccentMat;leftArmPivot=new ct;rightArmPivot=new ct;leftLegPivot=new ct;rightLegPivot=new ct;accessoryGroup=new ct;bobPhase=0;currentAccessory="visor";shadowMesh;wasGrounded=!0;scaleY=1;leanX=0;constructor(t="#22d3ee",e="visor"){this.root.add(this.bodyPivot),this.bodyMat=new U({color:new Lt(t),roughness:.36,metalness:.14,emissive:new Lt(t),emissiveIntensity:.08}),this.accentMat=new U({color:16317180,roughness:.28,metalness:.22}),this.sneakerAccentMat=new U({color:new Lt(t),roughness:.32,metalness:.18});const i=new U({color:15843995,roughness:.62,metalness:.02}),n=new U({color:1976635,roughness:.55,metalness:.08}),s=new U({color:1981023,roughness:.58,metalness:.08}),r=new U({color:988970,roughness:.42,metalness:.25}),a=new U({color:3359061,roughness:.48,metalness:.2}),c=new U({color:16498468,roughness:.25,metalness:.72}),l=new w(new _t(.26,.2,.56,12),this.bodyMat);l.scale.set(1.06,1,.76),l.position.y=1.07,l.castShadow=!0,this.bodyPivot.add(l);const h=new w(new ae(.145,.042,8,18),this.accentMat);h.rotation.x=Math.PI/2,h.position.set(0,1.35,0),this.bodyPivot.add(h);const d=new w(new B(.075,.62,.36),a);d.position.set(.02,1.08,.01),d.rotation.z=-.62,this.bodyPivot.add(d);const f=new w(new _t(.208,.208,.085,12),r);f.scale.set(1.06,1,.78),f.position.y=.78,this.bodyPivot.add(f);const u=new w(new B(.1,.075,.05),c);u.position.set(0,.78,.165),this.bodyPivot.add(u);const p=new w(new De(.072,0),new U({color:16777215,emissive:new Lt(t),emissiveIntensity:1.15,roughness:.15}));p.position.set(-.08,1.14,.19),this.bodyPivot.add(p);const v=new w(new B(.32,.4,.14),r);v.position.set(0,1.1,-.2),v.castShadow=!0,this.bodyPivot.add(v);const g=new w(new B(.22,.06,.03),this.accentMat);g.position.set(0,1.2,-.275),this.bodyPivot.add(g);const m=new _t(.045,.062,.1,10),M=new U({color:3718648,emissive:959977,emissiveIntensity:1.35});[-.085,.085].forEach(Q=>{const rt=new w(m,M);rt.position.set(Q,.87,-.21),this.bodyPivot.add(rt)});const x=new w(new _t(.075,.09,.12,10),i);x.position.y=1.4,this.bodyPivot.add(x);const y=new ct;y.position.y=1.61;const T=new w(new me(.198,16,14),i);T.scale.set(.96,1.07,1),T.castShadow=!0,y.add(T);const R=new U({color:988970,roughness:.2}),L=new ft({color:16777215});[-.068,.068].forEach(Q=>{const rt=new w(new me(.026,8,8),R);rt.scale.set(1,1.15,.55),rt.position.set(Q,.015,.184),y.add(rt);const Rt=new w(new me(.0085,6,6),L);Rt.position.set(Q+.009,.024,.197),y.add(Rt);const K=new w(new B(.062,.016,.018),n);K.position.set(Q,.062,.182),K.rotation.z=Q<0?.12:-.12,y.add(K)});const C=new w(new me(.208,14,12,0,Math.PI*2,0,Math.PI*.56),n);C.scale.set(1,1.06,1.04),C.position.set(0,.015,-.015),C.rotation.x=-.22,y.add(C);const S=new w(new Qe(.095,.22,8),n);S.scale.set(1.35,.9,1.15),S.position.set(.02,.22,.06),S.rotation.x=.72,S.rotation.z=-.18,y.add(S);const _=new w(new me(.145,10,8),n);_.scale.set(1.05,.78,.9),_.position.set(0,.03,-.135),y.add(_),this.bodyPivot.add(y);const E=new _t(.072,.056,.44,10),z=new me(.092,10,10),N=new me(.062,10,10),F=(Q,rt)=>{Q.position.set(rt*.31,1.31,0);const Rt=new w(z,this.bodyMat);Rt.castShadow=!0,Q.add(Rt);const K=new w(E,this.accentMat);K.position.set(rt*.015,-.23,0),K.rotation.z=rt*.09,K.castShadow=!0,Q.add(K);const ot=new w(N,r);ot.position.set(rt*.038,-.46,.01),ot.castShadow=!0,Q.add(ot),this.bodyPivot.add(Q)};F(this.leftArmPivot,-1),F(this.rightArmPivot,1);const X=new w(new _t(.195,.175,.18,12),s);X.scale.set(1.06,1,.8),X.position.y=.68,this.bodyPivot.add(X);const W=new _t(.088,.066,.5,10),O=new B(.16,.065,.27),G=new B(.145,.095,.22),J=new B(.152,.028,.13),it=(Q,rt)=>{Q.position.set(rt*.125,.64,0);const Rt=new w(W,s);Rt.position.set(0,-.26,0),Rt.castShadow=!0,Q.add(Rt);const K=new w(O,this.accentMat);K.position.set(0,-.605,.045),K.castShadow=!0,Q.add(K);const ot=new w(G,this.sneakerAccentMat);ot.position.set(0,-.535,.03),ot.castShadow=!0,Q.add(ot);const Mt=new w(J,this.accentMat);Mt.position.set(0,-.535,.035),Q.add(Mt),this.bodyPivot.add(Q)};it(this.leftLegPivot,-1),it(this.rightLegPivot,1),this.shadowMesh=new w(new Ye(.46,24),new ft({color:988970,transparent:!0,opacity:.3,depthWrite:!1})),this.shadowMesh.rotation.x=-Math.PI/2,this.shadowMesh.position.y=.03,this.root.add(this.shadowMesh),this.bodyPivot.add(this.accessoryGroup),this.applyCosmetics({color:t,accessory:e,unlockedColors:[],unlockedAccessories:[]})}applyCosmetics(t){const e=new Lt(t.color);if(this.bodyMat.color.copy(e),this.bodyMat.emissive.copy(e),this.sneakerAccentMat.color.copy(e),t.accessory!==this.currentAccessory||this.accessoryGroup.children.length===0){for(this.currentAccessory=t.accessory;this.accessoryGroup.children.length>0;)this.accessoryGroup.remove(this.accessoryGroup.children[0]);const i=new U({color:e,emissive:e,emissiveIntensity:.55,roughness:.22,metalness:.45});if(t.accessory==="visor"){const n=new w(new B(.32,.075,.08),new U({color:e,emissive:e,emissiveIntensity:.72,roughness:.12,metalness:.65,transparent:!0,opacity:.88}));n.position.set(0,1.625,.175);const s=new w(new ae(.195,.018,6,20),i);s.rotation.x=Math.PI/2,s.position.set(0,1.625,-.005),this.accessoryGroup.add(n,s)}else if(t.accessory==="wings"){const n=new B(.56,.22,.045),s=new w(n,i);s.position.set(-.44,1.24,-.25),s.rotation.z=.38,s.rotation.y=.26;const r=new w(n,i);r.position.set(.44,1.24,-.25),r.rotation.z=-.38,r.rotation.y=-.26,this.accessoryGroup.add(s,r)}else if(t.accessory==="cape"){const n=new w(new B(.48,.88,.045),new U({color:e,emissive:e,emissiveIntensity:.2,roughness:.58}));n.position.set(0,.9,-.29),n.rotation.x=.18,this.accessoryGroup.add(n)}else if(t.accessory==="halo"){const n=new w(new ae(.24,.028,10,32),i);n.rotation.x=Math.PI/2,n.position.set(0,1.98,0),this.accessoryGroup.add(n)}}}setShadowOffset(t){const e=Math.max(0,t);this.shadowMesh.position.y=-e+.03;const i=Math.max(.4,1-e*.08);this.shadowMesh.scale.set(i,i,1)}animate(t,e,i){this.wasGrounded&&!i?this.scaleY=1.18:!this.wasGrounded&&i&&(this.scaleY=.78),this.wasGrounded=i;const n=Math.min(1,t*11);this.scaleY+=(1-this.scaleY)*n;const s=1/Math.sqrt(Math.max(.5,this.scaleY));this.bodyPivot.scale.set(s,this.scaleY,s);const r=i&&e>.05?.14*e:0;if(this.leanX+=(r-this.leanX)*Math.min(1,t*10),this.bodyPivot.rotation.x=this.leanX,!i){this.leftLegPivot.rotation.x=-.35,this.rightLegPivot.rotation.x=.35,this.leftArmPivot.rotation.x=-.7,this.rightArmPivot.rotation.x=-.7;return}if(e>.05){this.bobPhase+=t*(7.5+e*5);const a=Math.sin(this.bobPhase)*.56*e;this.leftLegPivot.rotation.x=a,this.rightLegPivot.rotation.x=-a,this.leftArmPivot.rotation.x=-a*.85,this.rightArmPivot.rotation.x=a*.85}else{this.bobPhase+=t*2.2;const a=Math.sin(this.bobPhase)*.035;this.leftLegPivot.rotation.x*=.82,this.rightLegPivot.rotation.x*=.82,this.leftArmPivot.rotation.x=a,this.rightArmPivot.rotation.x=-a}}}class Eg{scene=new _n;camera;avatar;audio;getProfile;coreMesh;coreRings=[];coreLight;socketMeshes={};socketBeams={};portalRings={};portalExtraRings=[];portalInners={};portalBeacons={};bridgeGlowMats={};pylonCaps=[];guideStripMat;oceanTex;cloudRingGroup=new ct;cloudClusters=[];palmCrowns=[];marinaBoats=[];fountainDrops=[];sunHaloGroup=new ct;spireGroup=new ct;futureRings=[];starField;dustField;floatingShards=[];interactZones=[];keys=new Set;yaw=0;pitch=.28;dragging=!1;lastPointerX=0;lastPointerY=0;playerPos=new P(0,0,16.5);playerVelY=0;grounded=!0;coyoteTimer=0;jumpBufferTimer=0;currentTarget=null;time=0;restorationBoost=0;stepTimer=0;active=!0;inputBlocked=!1;touchMove={x:0,y:0};hubRadius=22.8;coreTrialIds=["skybound","loopline","cubestack"];allPortalIds=["skybound","loopline","cubestack","bounce","driftcity","zombies"];constructor(t,e,i){this.audio=e,this.getProfile=i,this.scene.background=new Lt(7650800),this.scene.fog=new wn(16765624,.0076),this.camera=new Ae(58,window.innerWidth/window.innerHeight,.1,260);const n=new bn(13430527,16765624,1.15);this.scene.add(n);const s=new Ue(16770237,2);s.position.set(24,30,20),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),s.shadow.camera.near=5,s.shadow.camera.far=85;const r=26;s.shadow.camera.left=-r,s.shadow.camera.right=r,s.shadow.camera.top=r,s.shadow.camera.bottom=-r,this.scene.add(s);const a=new Ue(3718648,.52);a.position.set(-20,14,-18),this.scene.add(a);const c=new Ue(16478597,.58);c.position.set(22,8,-14),this.scene.add(c);const l=Ah(),h=Ro("#0ea5e9");this.oceanTex=Sg();const d=new w(new Ye(210,48),new U({map:this.oceanTex,color:440020,emissive:561586,emissiveIntensity:.16,roughness:.18,metalness:.25}));d.rotation.x=-Math.PI/2,d.position.y=-11,this.scene.add(d);const f=new w(new Oe(15,18.2,56),new ft({color:15792639,transparent:!0,opacity:.52}));f.rotation.x=-Math.PI/2,f.position.y=-10.92,this.scene.add(f);const u=new _t(23.5,22.6,1.4,56),p=new U({map:l.map,bumpMap:l.bumpMap,bumpScale:.05,color:16710888,roughness:.48,metalness:.12}),v=new U({color:15857145,roughness:.42,metalness:.18}),g=new w(u,[v,p,v]);g.position.y=-.7,g.receiveShadow=!0,this.scene.add(g);const m=new w(new Qe(21.8,11.4,20),new U({color:14074789,roughness:.88,metalness:.05,flatShading:!0}));m.rotation.x=Math.PI,m.position.y=-7,this.scene.add(m);const M=new w(new Oe(23,24.9,64),new U({color:2282478,emissive:440020,emissiveIntensity:.35,roughness:.1,metalness:.35,transparent:!0,opacity:.88}));M.rotation.x=-Math.PI/2,M.position.y=-.18,this.scene.add(M);const x=new w(new ae(25,.3,12,64),new U({color:16317180,roughness:.3,metalness:.18}));x.rotation.x=Math.PI/2,x.position.y=-.08,this.scene.add(x);const y=new w(new ae(23.3,.24,12,64),new U({color:16317180,emissive:959977,emissiveIntensity:.2,metalness:.32,roughness:.25}));y.rotation.x=Math.PI/2,y.position.y=.02,this.scene.add(y);const T=16,R=22.7,L=new B(.32,1.32,.32),C=new U({color:16317180,roughness:.32,metalness:.18}),S=new B(.36,.2,.36),_=.026,E=Math.PI*2/T-_*2,z=new ae(R,.045,6,12,E),N=new ae(R,.028,6,12,E),F=new U({color:16317180,emissive:959977,emissiveIntensity:.14,metalness:.25,roughness:.24,transparent:!0,opacity:.92});for(let D=0;D<T;D++){const Pt=D/T*Math.PI*2,ut=Math.cos(Pt)*R,Dt=Math.sin(Pt)*R,pt=new w(L,C);pt.position.set(ut,.66,Dt),pt.lookAt(0,.66,0),pt.castShadow=!0,this.scene.add(pt);const Zt=new U({color:D%3===0?440020:D%3===1?9133302:16096779,emissive:D%3===0?561586:D%3===1?8141549:14251782,emissiveIntensity:.55}),bt=new w(S,Zt);bt.position.set(ut,1.42,Dt),this.scene.add(bt),this.pylonCaps.push(Zt);const I=new w(z,F);I.rotation.set(Math.PI/2,0,Pt+_),I.position.y=.96,this.scene.add(I);const b=new w(N,F);b.rotation.set(Math.PI/2,0,Pt+_),b.position.y=.56,this.scene.add(b)}this.buildMarinaPier(),this.buildBeachUmbrellas(),this.buildCoastalCabanas(),this.buildPalmTrees(),this.buildSunHalo(),this.buildDaylightClouds(),[4.4,10.6,17.6,20.6].forEach((D,Pt)=>{const ut=new w(new Oe(D-.09,D+.09,64),new ft({color:Pt===0?561586:Pt===1?959977:3718648,transparent:!0,opacity:Pt===0?.72:Pt===3?.28:.36}));ut.rotation.x=-Math.PI/2,ut.position.y=.02,this.scene.add(ut)});const X=new w(new _t(2.5,2.9,.1,36),new U({color:16317180,emissive:959977,emissiveIntensity:.14,roughness:.28,metalness:.2}));X.position.set(0,.05,16.5),X.receiveShadow=!0,this.scene.add(X);const W=new w(new Oe(2.56,2.78,36),new ft({color:165063,transparent:!0,opacity:.85}));W.rotation.x=-Math.PI/2,W.position.set(0,.025,16.5),this.scene.add(W);const O=new w(new B(5.8,.04,12.6),new U({color:16317180,roughness:.34,metalness:.14}));O.position.set(0,.02,9.6),O.receiveShadow=!0,this.scene.add(O),this.guideStripMat=new U({color:440020,emissive:561586,emissiveIntensity:.68,roughness:.2,metalness:.35,transparent:!0,opacity:.9});const G=new w(new B(.18,.022,9.6),this.guideStripMat);G.position.set(0,.046,9.4),this.scene.add(G);const J=new B(.07,.018,9.2);[-1.4,1.4].forEach(D=>{const Pt=new w(J,this.guideStripMat);Pt.position.set(D,.045,9.6),this.scene.add(Pt)});const it=new B(.09,.024,.85);[5.8,8.4,11,13.4].forEach(D=>{const Pt=new w(it,this.guideStripMat);Pt.position.set(-.28,.048,D),Pt.rotation.y=Math.PI*.22;const ut=new w(it,this.guideStripMat);ut.position.set(.28,.048,D),ut.rotation.y=-Math.PI*.22,this.scene.add(Pt,ut)}),this.buildArrivalPromenadeDetails();const Q=new w(new _t(3.2,3.8,.35,8),new U({map:h,color:16317180,roughness:.34,metalness:.28}));Q.position.y=.175,Q.receiveShadow=!0,this.scene.add(Q);const rt=new w(new _t(2.25,2.75,.6,8),new U({color:15857145,roughness:.28,metalness:.35}));rt.position.y=.62,rt.receiveShadow=!0,rt.castShadow=!0,this.scene.add(rt);for(let D=0;D<4;D++){const Pt=D/4*Math.PI*2+Math.PI*.25,ut=new w(new Qe(.28,2.8,4),new U({color:16498468,emissive:14251782,emissiveIntensity:.72,roughness:.15,metalness:.55}));ut.position.set(Math.cos(Pt)*3.1,1.5,Math.sin(Pt)*3.1),this.spireGroup.add(ut)}this.spireGroup.visible=!1,this.scene.add(this.spireGroup),this.coreMesh=new w(new De(1.18,0),new U({color:959977,emissive:165063,emissiveIntensity:.65,roughness:.1,metalness:.45})),this.coreMesh.position.y=2.85,this.coreMesh.castShadow=!0,this.scene.add(this.coreMesh),this.coreLight=new mh(2282478,2.8,24),this.coreLight.position.set(0,3.5,0),this.scene.add(this.coreLight),[1.82,2.35,2.88].forEach((D,Pt)=>{const ut=new w(new ae(D,.058,10,56),new U({color:Pt===0?440020:Pt===1?8141549:16096779,emissive:Pt===0?561586:Pt===1?7153881:14251782,emissiveIntensity:Pt===2?.3:.58,roughness:.18,metalness:.62}));ut.position.y=2.85,ut.rotation.x=Pt===0?Math.PI*.36:Pt===1?Math.PI*.64:Math.PI*.5,this.scene.add(ut),this.coreRings.push(ut)});const Rt=yo("NEXUS CORE","3 FRAGMENTS TO RESTORE","#0284c7");Rt.position.set(0,5.9,0),Rt.scale.set(4.4,1.38,1),this.scene.add(Rt),[{id:"skybound",angle:Math.PI*.78,color:440020},{id:"loopline",angle:Math.PI*.5,color:8141549},{id:"cubestack",angle:Math.PI*.22,color:16096779}].forEach(({id:D,angle:Pt,color:ut})=>{const Dt=new P(Math.cos(Pt)*2.35,1.25,Math.sin(Pt)*2.35),pt=new w(new De(.32,0),new U({color:9741240,emissive:ut,emissiveIntensity:.08,roughness:.22,metalness:.45}));pt.position.copy(Dt),this.scene.add(pt),this.socketMeshes[D]=pt;const bt=new P(0,2.85,0).clone().sub(Dt),I=bt.length(),b=new w(new _t(.048,.048,I,8),new ft({color:ut,transparent:!0,opacity:0}));b.position.copy(Dt).addScaledVector(bt,.5),b.quaternion.setFromUnitVectors(new P(0,1,0),bt.normalize()),this.scene.add(b),this.socketBeams[D]=b}),this.interactZones.push({position:new P(0,0,0),radius:4.3,getTarget:()=>{const D=this.getProfile(),Pt=["skybound","loopline","cubestack"].filter(ut=>D.fragments[ut]).length;return D.nexusRestored?{kind:"core",title:"Nexus Core (Restored)",subtitle:"All 3 Core Fragments are synchronized. Replay any trial for Gold medals!",actionLabel:"View Finale",ready:!0,restored:!0}:Pt>=3?{kind:"core",title:"Restore Nexus Core",subtitle:"All 3 Core Fragments recovered! Press E to reactivate the Nexus.",actionLabel:"Restore Core",ready:!0,restored:!1}:{kind:"core",title:`Nexus Core (${Pt}/3 Fragments)`,subtitle:"Complete Skybound Circuit, Loopline, and Cube Stack to restore the Core.",actionLabel:"Open Library",ready:!1,restored:!1}}});const ot=new P(0,0,4),Mt=[{id:"driftcity",pos:new P(0,0,-14.8)},{id:"zombies",pos:new P(-10.6,0,-11.4)},{id:"skybound",pos:new P(10.6,0,-11.4)},{id:"loopline",pos:new P(-15.8,0,-2.6)},{id:"cubestack",pos:new P(15.8,0,-2.6)},{id:"bounce",pos:new P(13.2,0,7.6)}];Mt.forEach(({id:D,pos:Pt})=>{const ut=Math.atan2(ot.x-Pt.x,ot.z-Pt.z);this.buildPortal(D,Pt,ut,h)}),this.buildStation(new P(-9.5,0,12.2),165063,"CHALLENGE BOARD","LIBRARY & RECORDS",()=>({kind:"board",title:"Challenge Board",subtitle:"Browse all trials, best medals, search, and launch any mode.",actionLabel:"Open Library"})),this.buildStation(new P(9.5,0,12.2),14251782,"AVATAR STATION","COLORS & COSMETICS",()=>({kind:"avatar",title:"Avatar Station",subtitle:"Customize your Explorer suit color and unlock accessories with Lab Tokens.",actionLabel:"Customize"})),this.buildStation(new P(-13.2,0,7.6),8141549,"TROPHY GALLERY","MEDALS & ACHIEVEMENTS",()=>({kind:"trophy",title:"Trophy Gallery",subtitle:`Earned ${this.getProfile().achievements.length}/10 achievements & trial medals.`,actionLabel:"View Profile"})),bh.slice(0,3).forEach((D,Pt)=>{const ut=-Math.PI*.72+Pt*(Math.PI*.22),Dt=new P(Math.cos(ut)*20.1,.2,Math.sin(ut)*20.1);if(Mt.some(b=>Dt.distanceTo(b.pos)<5.6))return;const pt=new ct;pt.position.copy(Dt),pt.lookAt(0,.2,0);const Zt=new w(new ae(1.1,.1,8,28),new U({color:9741240,roughness:.45,metalness:.3}));Zt.position.y=1.5,pt.add(Zt),this.futureRings.push(Zt);const bt=new w(new _t(.95,1.2,.28,12),new U({color:14870768,roughness:.42}));bt.position.y=.14,pt.add(bt);const I=yo(D.title.toUpperCase(),"EXPANSION • LOCKED","#64748b");I.position.set(0,3.25,0),I.scale.set(3.4,1.06,1),pt.add(I),this.scene.add(pt),this.interactZones.push({position:Dt.clone(),radius:2.6,getTarget:()=>({kind:"future",title:`${D.title} (Locked)`,subtitle:D.summary,actionLabel:"Roadmap Info",genre:D.genre})})}),this.buildCoastalHorizon();for(let D=0;D<16;D++){const Pt=D/16*Math.PI*2,ut=26.4+D%3*3.8,Dt=new w(new De(.24+D%2*.13,0),new U({color:D%3===0?440020:D%3===1?9133302:16096779,emissive:D%3===0?561586:D%3===1?8141549:14251782,emissiveIntensity:.65,roughness:.15,metalness:.35})),pt=1.8+D%4*1.25;Dt.position.set(Math.cos(Pt)*ut,pt,Math.sin(Pt)*ut),this.scene.add(Dt),this.floatingShards.push({mesh:Dt,baseY:pt,phase:D*.85,speed:.85+D%3*.25})}const dt=240,It=new Float32Array(dt*3);for(let D=0;D<dt;D++){const Pt=Math.random()*Math.PI*2,ut=Math.acos(2*Math.random()-1),Dt=55+Math.random()*48;It[D*3]=Dt*Math.sin(ut)*Math.cos(Pt),It[D*3+1]=Math.abs(Dt*Math.cos(ut))+4,It[D*3+2]=Dt*Math.sin(ut)*Math.sin(Pt)}const Ft=new xe;Ft.setAttribute("position",new ei(It,3)),this.starField=new zc(Ft,new Sa({color:16777215,size:.35,transparent:!0,opacity:.42})),this.scene.add(this.starField);const Vt=110,ce=new Float32Array(Vt*3);for(let D=0;D<Vt;D++){const Pt=Math.random()*Math.PI*2,ut=3+Math.random()*17;ce[D*3]=Math.cos(Pt)*ut,ce[D*3+1]=.8+Math.random()*9.5,ce[D*3+2]=Math.sin(Pt)*ut}const Yt=new xe;Yt.setAttribute("position",new ei(ce,3)),this.dustField=new zc(Yt,new Sa({color:16708551,size:.14,transparent:!0,opacity:.65})),this.scene.add(this.dustField);const ge=this.getProfile();this.avatar=new Za(ge.cosmetics.color,ge.cosmetics.accessory),this.avatar.root.position.copy(this.playerPos),this.scene.add(this.avatar.root),this.bindInput(t),this.syncVisualsFromProfile()}buildArrivalPromenadeDetails(){const t=new U({color:16317180,roughness:.3,metalness:.16}),e=new U({color:2282478,emissive:440020,emissiveIntensity:.42,roughness:.08,metalness:.38,transparent:!0,opacity:.9}),i=new U({color:16317180,roughness:.3,metalness:.25}),n=new U({color:16478597,emissive:16007006,emissiveIntensity:.9}),s=new U({color:16707722,emissive:16096779,emissiveIntensity:.95}),r=8.4,a=2.15,c=9.5,l=new _t(.11,.14,.62,10),h=new me(.11,10,10);[-4.35,4.35].forEach((y,T)=>{const R=new w(new B(a+.46,.16,r+.46),t);R.position.set(y,.08,c),R.receiveShadow=!0,R.castShadow=!0,this.scene.add(R);const L=new w(new B(a,.12,r),e);L.position.set(y,.125,c),this.scene.add(L);const C=new ft({color:14742270,transparent:!0,opacity:.72}),S=new me(.085,6,6),_=new _t(.16,.22,.16,10),E=T===0?1:-1;[7.1,9.5,11.9].forEach((z,N)=>{const F=new w(_,t);F.position.set(y,.22,z),this.scene.add(F);const X=new w(new ae(.68,.045,6,14,Math.PI),C);X.position.set(y+E*.42,.24,z),X.rotation.y=E>0?0:Math.PI,this.scene.add(X);for(let W=0;W<4;W++){const O=new w(S,C),G=N*.9+W*.25+T*1.3;O.position.set(y,.4,z),this.scene.add(O),this.fountainDrops.push({mesh:O,baseX:y,baseZ:z,phase:G,dirX:E})}})}),[5.8,8.2,10.6,13,15.2].forEach((y,T)=>{[-2.75,2.75].forEach(R=>{const L=new w(l,i);L.position.set(R,.31,y),L.castShadow=!0,this.scene.add(L);const C=new w(h,T%2===0?s:n);C.position.set(R,.68,y),this.scene.add(C)})});const d=new U({color:10576391,roughness:.88,metalness:.02}),f=new U({color:16317180,roughness:.35,metalness:.1}),u=new U({color:2278750,roughness:.85,metalness:0}),p=new U({color:1483594,roughness:.65,metalness:.04}),v=new U({color:4906624,roughness:.6,metalness:.04}),g=new _t(.14,.2,.82,7),m=new _t(.68,.78,.28,8),M=new _t(.6,.6,.08,8),x=new B(.38,.055,2.05);[6.6,11.2,15.6].forEach((y,T)=>{[-6.5,6.5].forEach((R,L)=>{const C=new ct;C.position.set(R,0,y),C.rotation.y=L===0?Math.PI*.5:-Math.PI*.5;const S=new w(m,f);S.position.y=.14,C.add(S);const _=new w(M,u);_.position.y=.3,C.add(_);let E=.36,z=0;for(let F=0;F<5;F++){const X=F/5,W=new w(g,d),O=1-X*.32;W.scale.set(O,1,O),W.position.set(0,E+.34,z);const G=.06+X*.12;W.rotation.x=G,W.castShadow=!0,C.add(W),E+=.72*Math.cos(G),z+=.72*Math.sin(G)}const N=new ct;N.position.set(0,E+.05,z);for(let F=0;F<7;F++){const X=F/7*Math.PI*2+T*.4,W=new ct;W.rotation.y=X;const O=new w(x,F%2===0?p:v);O.position.set(0,.04,.96),O.rotation.x=.36+F%2*.12,O.castShadow=!0,W.add(O),N.add(W)}C.add(N),this.palmCrowns.push({group:N,phase:T*1.1+L*1.7}),this.scene.add(C)})})}buildMarinaPier(){const t=Ka();t.wrapS=fe,t.wrapT=fe,t.repeat.set(3,1);const e=new U({map:t,roughness:.72,metalness:.05}),i=new U({color:14074789,roughness:.85,metalness:.02}),n=new U({color:16317180,roughness:.22,metalness:.26}),s=new U({color:14267266,roughness:.62,metalness:.05}),r=new U({color:988970,roughness:.1,metalness:.82}),a=new U({color:440020,roughness:.28,metalness:.35}),c=new U({color:6809849,emissive:440020,emissiveIntensity:.75}),l=new U({color:16347926,roughness:.28,metalness:.35}),h=new U({color:16707722,emissive:16498468,emissiveIntensity:.8}),d=new ct;d.rotation.y=-.28;const f=new w(new B(12.2,.35,3.6),e);f.position.set(29.2,-.35,0),f.receiveShadow=!0,f.castShadow=!0,d.add(f),[-1.72,1.72].forEach(z=>{const N=new w(new B(12.2,.22,.18),n);N.position.set(29.2,-.1,z),d.add(N)});const u=new _t(.18,.22,11.2,8);[25.2,29,33,35].forEach(z=>{[-1.55,1.55].forEach(N=>{const F=new w(u,i);F.position.set(z,-5.8,N),d.add(F);const X=new w(new _t(.2,.2,.24,8),h);X.position.set(z,.35,N),d.add(X)})});const p=new w(new B(7.2,.32,6.4),e);p.position.set(34.5,-10.55,0),d.add(p);const v=(z,N,F,X,W)=>{const O=new ct;O.position.set(z,-10.65,N),O.rotation.y=F;const G=new w(new B(4.4,.72,1.75),n);G.position.y=.25,G.castShadow=!0,O.add(G);const J=new w(new Qe(.95,1.85,4),n);J.rotation.z=-Math.PI/2,J.rotation.x=Math.PI*.25,J.scale.set(.76,1,1.28),J.position.set(3,.28,0),O.add(J);const it=new w(new B(4.2,.14,1.82),X);it.position.y=.36,O.add(it);const Q=new w(new B(1.15,.55,1.38),r);Q.position.set(.55,.75,0),Q.rotation.z=-.35,O.add(Q);const rt=new w(new Oe(1.8,2.5,20),new ft({color:15792639,transparent:!0,opacity:.48}));rt.rotation.x=-Math.PI/2,rt.scale.set(1.5,.8,1),rt.position.y=-.22,O.add(rt),d.add(O),this.marinaBoats.push({group:O,baseY:-10.65,phase:W})};v(31.8,-4.4,.08,a,.4),v(32.2,4.4,-.06,l,2.1);const g=new ct;g.position.set(42.5,-10.55,-2.2),g.rotation.y=Math.PI*.46;const m=new w(new B(12.2,1.85,4),n);m.position.y=.85,m.castShadow=!0,g.add(m);const M=new w(new Qe(2.15,4.4,4),n);M.rotation.z=-Math.PI/2,M.rotation.x=Math.PI*.25,M.scale.set(.82,1,1.3),M.position.set(8.2,.92,0),g.add(M);const x=new w(new B(12,.18,4.12),c);x.position.y=.22,g.add(x);const y=new w(new B(4,.12,3.6),s);y.position.set(-4,1.82,0),g.add(y);const T=new w(new B(7.6,1.65,3.35),n);T.position.set(.6,2.55,0),T.castShadow=!0,g.add(T);const R=new w(new B(6.8,.72,3.45),r);R.position.set(.8,2.68,0),g.add(R);const L=new w(new B(5.2,1.05,2.65),n);L.position.set(-.2,3.85,0),g.add(L);const C=new w(new B(4.6,.42,2.75),r);C.position.set(.05,3.92,0),g.add(C);const S=new w(new _t(.09,.14,2.2,8),n);S.position.set(-.5,5.25,0),S.rotation.z=.24,g.add(S);const _=new w(new me(.16,8,8),h);_.position.set(-.78,6.28,0),g.add(_);const E=new w(new Oe(4.8,6,28),new ft({color:15792639,transparent:!0,opacity:.44}));E.rotation.x=-Math.PI/2,E.scale.set(1.55,.78,1),E.position.y=-.32,g.add(E),d.add(g),this.marinaBoats.push({group:g,baseY:-10.55,phase:1.25}),this.scene.add(d)}buildCoastalCabanas(){const t=new U({color:16317180,roughness:.3,metalness:.18}),e=new U({color:15193011,roughness:.78}),i=new U({color:16775149,roughness:.65}),n=new U({color:16478597,roughness:.55}),s=new U({color:2282478,roughness:.55}),r=new U({color:16708551,roughness:.85});[{x:-16.8,z:12.6,rotY:2.25,trim:n},{x:16.8,z:12.6,rotY:-2.25,trim:s}].forEach(({x:c,z:l,rotY:h,trim:d})=>{const f=new ct;f.position.set(c,0,l),f.rotation.y=h;const u=new w(new B(3.4,.16,2.8),e);u.position.y=.08,u.receiveShadow=!0,f.add(u),[[-1.5,-1.2],[1.5,-1.2],[-1.5,1.2],[1.5,1.2]].forEach(([g,m])=>{const M=new w(new B(.14,2.55,.14),t);M.position.set(g,1.35,m),M.castShadow=!0,f.add(M)});const p=new w(new B(3.7,.18,3.1),i);p.position.y=2.65,p.castShadow=!0,f.add(p);const v=new w(new B(3.76,.22,.08),d);v.position.set(0,2.52,1.54),f.add(v),[-.78,.78].forEach(g=>{const m=new w(new B(1.15,.22,1.95),r);m.position.set(g,.27,.05),m.receiveShadow=!0,f.add(m);const M=new w(new B(.95,.16,.42),d);M.position.set(g,.42,-.68),f.add(M)}),this.scene.add(f)})}buildSunHalo(){this.sunHaloGroup.position.set(0,14,-145);const t=new w(new Ye(14,36),new ft({color:16775149,fog:!1,transparent:!0,opacity:.94}));this.sunHaloGroup.add(t);const e=new w(new Ye(24,36),new ft({color:16639626,fog:!1,transparent:!0,opacity:.36,depthWrite:!1}));e.position.z=-.5,this.sunHaloGroup.add(e);const i=new w(new Ye(38,36),new ft({color:16478597,fog:!1,transparent:!0,opacity:.16,depthWrite:!1}));i.position.z=-1,this.sunHaloGroup.add(i),this.scene.add(this.sunHaloGroup)}buildBeachUmbrellas(){const t=new U({color:16317180,roughness:.3,metalness:.35}),e=new U({color:16708551,roughness:.9}),i=[16478597,2282478,16498468,10980346,3462041],n=new _t(.06,.06,2.6,8),s=new Qe(1.85,.72,10),r=new B(1.4,.12,.72);[.24,1.05,1.98,2.38,3.85].forEach((c,l)=>{const d=new ct;d.position.set(Math.cos(c)*20.9,0,Math.sin(c)*20.9),d.rotation.y=-c+Math.PI*.5;const f=new w(n,t);f.position.y=1.3,f.castShadow=!0,d.add(f);const u=new w(s,new U({color:i[l%i.length],roughness:.62}));u.position.y=2.65,u.castShadow=!0,d.add(u);const p=new w(r,e);p.position.set(0,.08,.95),p.receiveShadow=!0,d.add(p),this.scene.add(d)})}buildPalmTrees(){const t=new U({color:10576391,roughness:.88,metalness:.02}),e=new U({color:16317180,roughness:.35,metalness:.1}),i=new U({color:2278750,roughness:.85,metalness:0}),n=new U({color:1483594,roughness:.65,metalness:.04}),s=new U({color:4906624,roughness:.6,metalness:.04}),r=new _t(.16,.23,.92,7),a=new _t(.75,.85,.32,8),c=new _t(.68,.68,.08,8),l=new B(.42,.06,2.25);[.05,.88,1.24,1.92,2.38,2.86,3.35,3.85,4.35,4.92,5.45,5.98].forEach((d,f)=>{const p=new ct;p.position.set(Math.cos(d)*23.95,-.05,Math.sin(d)*23.95);const v=d+(f%2===0?.15:-.15);p.rotation.y=-v+Math.PI*.5;const g=new w(a,e);g.position.y=.16,p.add(g);const m=new w(c,i);m.position.y=.34,p.add(m);const M=5+f%2;let x=0,y=.4,T=0;for(let C=0;C<M;C++){const S=C/M,_=new w(r,t),E=1-S*.34;_.scale.set(E,1,E),_.position.set(x,y+.38,T);const z=.08+S*.16;_.rotation.x=z,_.castShadow=!0,p.add(_),y+=.78*Math.cos(z),T+=.78*Math.sin(z)}const R=new ct;R.position.set(x,y+.06,T);const L=7;for(let C=0;C<L;C++){const S=C/L*Math.PI*2+f*.3,_=new ct;_.rotation.y=S;const E=new w(l,C%2===0?n:s);E.position.set(0,.05,1.05),E.rotation.x=.36+C%2*.12,E.castShadow=!0,_.add(E),R.add(_)}p.add(R),this.palmCrowns.push({group:R,phase:f*.9}),this.scene.add(p)})}buildDaylightClouds(){const t=new ko(1,1),e=[new U({color:16777215,emissive:14742270,emissiveIntensity:.25,roughness:.95,metalness:0,transparent:!0,opacity:.92}),new U({color:15792639,emissive:12248829,emissiveIntensity:.22,roughness:.95,metalness:0,transparent:!0,opacity:.78,depthWrite:!1})];for(let i=0;i<12;i++){const n=i/12*Math.PI*2+i%2*.18,s=32+i%3*14,r=17+i%4*3.4,a=new ct,c=e[0];for(let l=0;l<4;l++){const h=new w(t,c),d=l===0?4.8:2.8+l%2*.9,f=l===0?1.85:1.3,u=l===0?3.2:2.2;h.scale.set(d,f,u),h.position.set(l===0?0:l===1?-3.1:l===2?3.2:.4,l===0?.3:l===3?.95:-.15,l===0?0:l===1?.5:l===2?-.45:-.2),a.add(h)}a.position.set(Math.cos(n)*s,r,Math.sin(n)*s),a.rotation.y=-n+Math.PI*.5,this.cloudRingGroup.add(a),this.cloudClusters.push({group:a,baseY:r,phase:i*.65})}for(let i=0;i<10;i++){const n=i/10*Math.PI*2+.25,s=26+i%3*5,r=-5.4-i%3*1.4,a=new ct,c=e[1];for(let l=0;l<3;l++){const h=new w(t,c);h.scale.set(l===0?4:2.5,l===0?.72:.55,l===0?2.6:1.9),h.position.set(l===0?0:l===1?-2.3:2.4,l===0?0:-.12,l===0?0:.4),a.add(h)}a.position.set(Math.cos(n)*s,r,Math.sin(n)*s),a.rotation.y=-n+Math.PI*.5,this.cloudRingGroup.add(a),this.cloudClusters.push({group:a,baseY:r,phase:i*.8+1.4})}this.scene.add(this.cloudRingGroup)}buildCoastalHorizon(){const t=new U({color:16639626,roughness:.92}),e=new U({color:14074789,roughness:.88,flatShading:!0}),i=new U({color:2278750,roughness:.82,flatShading:!0}),n=new U({color:16708551,emissive:16096779,emissiveIntensity:.35,roughness:.3}),r=[{base:"#f472b6",lit:"#fde68a"},{base:"#38bdf8",lit:"#e0f2fe"},{base:"#fde68a",lit:"#fff7ed"},{base:"#34d399",lit:"#fef3c7"},{base:"#fb7185",lit:"#ffedd5"},{base:"#a78bfa",lit:"#e0f2fe"}].map(({base:c,lit:l})=>{const h=qa(c,l);return new U({map:h,roughness:.32,metalness:.28})});[{x:-58,z:-56,r:12,count:4},{x:58,z:-56,r:12.5,count:4},{x:-28,z:-82,r:11.5,count:4},{x:28,z:-84,r:11.5,count:4},{x:-74,z:8,r:9.5,count:2},{x:74,z:12,r:10,count:2}].forEach((c,l)=>{const h=new ct;h.position.set(c.x,-11,c.z);const d=new w(new _t(c.r,c.r*1.18,2.2,12),t);d.position.y=1,h.add(d);const f=new w(new Qe(c.r*.72,c.r*.65,8),e);f.position.set(0,2.2+c.r*.25,0),h.add(f);const u=new w(new Qe(c.r*.56,2.2,8),i);u.position.set(0,2.15,0),h.add(u);for(let p=0;p<c.count;p++){const v=3.2+(l+p)%3*.9,g=3.2+(l+p+1)%3*.75,m=14+(l*3+p*5)%4*5.2,M=new w(new B(v,m,g),r[(l*2+p)%r.length]),x=(p-(c.count-1)*.5)*4.8,y=(p%2===0?-1:1)*2.1;M.position.set(x,2+m*.5,y),h.add(M);const T=new w(new B(v*.72,1.4,g*.72),n);T.position.set(x,2+m+.7,y),h.add(T)}this.scene.add(h)})}buildPortal(t,e,i,n){const s=Li[t],r=new ct;r.position.copy(e),r.rotation.y=i;const a=new w(new _t(2.45,2.95,.36,8),new U({map:n,color:16317180,roughness:.3,metalness:.28}));a.position.y=.18,a.receiveShadow=!0,r.add(a);const c=new U({color:15857145,roughness:.28,metalness:.3}),l=new w(new B(.46,4.35,.58),c);l.position.set(-2.08,2.18,0),l.castShadow=!0;const h=l.clone();if(h.position.x=2.08,r.add(l,h),t==="skybound"){const x=new B(1.15,.24,.32),y=new U({color:s.accentHex,emissive:s.accentHex,emissiveIntensity:.5}),T=new w(x,y);T.position.set(-2.55,3.6,0),T.rotation.z=.5;const R=new w(x,y);R.position.set(2.55,3.6,0),R.rotation.z=-.5,r.add(T,R)}else if(t==="loopline"){const x=new w(new ae(2.15,.085,10,48),new U({color:11032055,emissive:8141549,emissiveIntensity:.55}));x.position.y=2.35,r.add(x),this.portalExtraRings.push(x)}else if(t==="cubestack"){const x=new U({color:16096779,emissive:14251782,emissiveIntensity:.55});[[-.3,0],[.3,0],[0,.38]].forEach(([y,T])=>{const R=new w(new B(.32,.32,.32),x);R.position.set(y,4.95+T,0),r.add(R)})}else if(t==="bounce"){const x=new U({color:440020,emissive:561586,emissiveIntensity:.6}),y=new w(new B(1.1,.2,.28),x);y.position.set(-1.35,4.75,0),y.rotation.z=.42;const T=new w(new B(1.1,.2,.28),x);T.position.set(1.35,4.75,0),T.rotation.z=-.42;const R=new w(new me(.3,14,14),new U({color:16707722,emissive:16096779,emissiveIntensity:.85}));R.position.set(0,5.15,0),r.add(y,T,R)}else if(t==="driftcity"){const x=new U({color:16347926,emissive:15357964,emissiveIntensity:.62}),y=new w(new ae(2.2,.095,10,40,Math.PI),x);y.position.y=2.45,r.add(y);const T=new ct;T.position.set(0,4.98,0);const R=new w(new B(1.35,.28,.66),x),L=new w(new B(.68,.22,.56),new U({color:988970,roughness:.18,metalness:.72}));L.position.set(-.08,.22,0);const C=new w(new B(.16,.12,.68),c);C.position.set(-.62,.22,0);const S=new _t(.13,.13,.1,10),_=new U({color:1976635,roughness:.75});[[-.42,-.34],[.42,-.34],[-.42,.34],[.42,.34]].forEach(([E,z])=>{const N=new w(S,_);N.rotation.x=Math.PI/2,N.position.set(E,-.1,z),T.add(N)}),T.add(R,L,C),r.add(T)}else if(t==="zombies"){const x=new U({color:1096065,emissive:366185,emissiveIntensity:.72}),y=new U({color:16478597,emissive:16007006,emissiveIntensity:.65}),T=new ct;T.position.set(0,5.05,0);const R=new w(new B(1.15,.34,.28),x),L=new w(new _t(.11,.13,.72,10),c);L.rotation.z=Math.PI/2,L.position.set(.72,.05,0);const C=new w(new me(.14,10,10),y);C.position.set(1.12,.05,0);const S=new w(new B(.22,.42,.24),y);S.position.set(-.22,-.32,0),S.rotation.z=.22;const _=new w(new B(.38,.16,.32),y);_.position.set(.1,.22,0),T.add(R,L,C,S,_),r.add(T)}const d=new w(new ae(1.78,.16,14,48),new U({color:s.accentHex,emissive:s.accentHex,emissiveIntensity:.72,roughness:.16,metalness:.45}));d.position.y=2.35,r.add(d),this.portalRings[t]=d;const f=new w(new Ye(1.62,36),new ft({color:s.accentHex,transparent:!0,opacity:.38,side:ye}));f.position.y=2.35,r.add(f),this.portalInners[t]=f;const u=new w(new De(.32,0),new U({color:s.accentHex,emissive:s.accentHex,emissiveIntensity:.85}));u.position.set(0,4.65,0),r.add(u),this.portalBeacons[t]=u;const p=yo(s.title.toUpperCase(),`${s.genre.toUpperCase()} • ${s.difficulty.toUpperCase()}`,s.accent);p.position.set(0,5.85,0),r.add(p),this.scene.add(r);const v=e.clone().setY(0).normalize(),g=e.length()-4.7,m=new U({color:14870768,emissive:s.accentHex,emissiveIntensity:.25,roughness:.25,metalness:.32}),M=new w(new B(1.45,.06,g),m);M.position.copy(v.clone().multiplyScalar(2.85+g*.5)),M.position.y=.035,M.rotation.y=Math.atan2(v.x,v.z),this.scene.add(M),this.bridgeGlowMats[t]=m,this.interactZones.push({position:e.clone(),radius:3.5,getTarget:()=>{const x=this.getProfile().trialRecords[t],y=x.completed?"completed":x.attempts>0?"inProgress":"available",T=x.completed?`Best: ${x.bestScore} pts • ${x.bestMedal.toUpperCase()}`:s.shortDescription;return{kind:"portal",trialId:t,title:s.title,subtitle:T,actionLabel:x.completed?"Replay Trial":"Enter Trial",state:y}}})}buildStation(t,e,i,n,s){const r=new ct;r.position.copy(t),r.lookAt(0,0,0);const a=new w(new _t(1.35,1.6,.26,8),new U({color:16317180,roughness:.32,metalness:.22}));a.position.y=.13,a.receiveShadow=!0,r.add(a);const c=new w(new B(1.45,1.75,.18),new U({color:14742270,emissive:e,emissiveIntensity:.28,roughness:.18,metalness:.35}));c.position.set(0,1.25,0),c.castShadow=!0,r.add(c);const l=new w(new De(.24,0),new U({color:e,emissive:e,emissiveIntensity:.85}));l.position.set(0,2.55,0),r.add(l);const h=yo(i,n,`#${e.toString(16).padStart(6,"0")}`);h.position.set(0,3.65,0),h.scale.set(3.5,1.09,1),r.add(h),this.scene.add(r),this.interactZones.push({position:t.clone(),radius:2.95,getTarget:s})}bindInput(t){window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),t.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp)}onKeyDown=t=>{!this.active||this.inputBlocked||document.activeElement instanceof HTMLInputElement||document.activeElement instanceof HTMLTextAreaElement||(t.code==="Space"&&!t.repeat&&(t.preventDefault(),this.jumpBufferTimer=.14),this.keys.add(t.code))};onKeyUp=t=>{this.keys.delete(t.code)};onPointerDown=t=>{!this.active||this.inputBlocked||(this.dragging=!0,this.lastPointerX=t.clientX,this.lastPointerY=t.clientY)};onPointerMove=t=>{if(!this.dragging||!this.active||this.inputBlocked)return;const e=this.getProfile().settings.cameraSensitivity,i=this.getProfile().settings.invertY?-1:1,n=t.clientX-this.lastPointerX,s=t.clientY-this.lastPointerY;this.lastPointerX=t.clientX,this.lastPointerY=t.clientY,this.yaw-=n*.0055*e,this.pitch=Qt.clamp(this.pitch+s*.004*e*i,.08,.85)};onPointerUp=()=>{this.dragging=!1};setActive(t,e=!1){this.active=t,this.inputBlocked=e,(!t||e)&&(this.keys.clear(),this.dragging=!1,this.touchMove={x:0,y:0})}setTouchMove(t,e){this.touchMove.x=t,this.touchMove.y=e}triggerJump(){this.jumpBufferTimer=.14}resetToSpawn(){this.playerPos.set(0,0,16.5),this.playerVelY=0,this.grounded=!0,this.yaw=0,this.pitch=.24,this.avatar.root.position.copy(this.playerPos),this.avatar.root.rotation.y=Math.PI,this.syncVisualsFromProfile()}triggerRestorationPulse(){this.restorationBoost=1,this.syncVisualsFromProfile()}syncVisualsFromProfile(){const t=this.getProfile();this.avatar.applyCosmetics(t.cosmetics);let e=0;this.coreTrialIds.forEach(n=>{const s=t.fragments[n];s&&(e+=1);const r=Li[n],a=this.socketMeshes[n].material;a.color.setHex(s?r.accentHex:9741240),a.emissiveIntensity=s?1.2:.08;const c=this.socketBeams[n].material;c.opacity=s?.62:0}),this.allPortalIds.forEach(n=>{const s=t.fragments[n]||t.trialRecords[n]?.completed,r=Li[n],a=this.portalInners[n].material;a.opacity=s?.56:.36;const c=this.bridgeGlowMats[n];c.emissiveIntensity=s?.78:.25;const l=this.portalBeacons[n].material;l.color.setHex(s?16096779:r.accentHex),l.emissive.setHex(s?14251782:r.accentHex)}),this.spireGroup.visible=t.fragments.cubestack||t.nexusRestored,this.pylonCaps.forEach(n=>{n.emissiveIntensity=t.nexusRestored?1.2:.45+e*.22});const i=this.coreMesh.material;t.nexusRestored?(i.color.setHex(16498468),i.emissive.setHex(14251782),i.emissiveIntensity=1.2,this.coreLight.color.setHex(16498468),this.coreLight.intensity=4.2):(i.color.setHex(e>=2?440020:959977),i.emissive.setHex(165063),i.emissiveIntensity=.55+e*.28,this.coreLight.color.setHex(2282478),this.coreLight.intensity=2.4+e*.6)}getInteractTarget(){return this.currentTarget}resize(t,e){this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix()}update(t,e=!1){this.time+=t;const i=this.getProfile().settings.reducedMotion,n=i?.3:1;if(this.restorationBoost>0&&(this.restorationBoost=Math.max(0,this.restorationBoost-t*.35)),this.coreMesh.rotation.y+=t*(.65+this.restorationBoost*3)*n,this.coreMesh.position.y=2.85+Math.sin(this.time*1.8)*.16*n,this.coreRings.forEach((y,T)=>{y.rotation.z+=t*(T===0?.55:T===1?-.42:.25)*(1+this.restorationBoost*2)*n,y.rotation.y+=t*(T===0?.25:-.3)*n}),this.allPortalIds.forEach((y,T)=>{this.portalRings[y].rotation.z+=t*(.35+T*.06)*n,this.portalBeacons[y].rotation.y+=t*1.4*n,this.portalBeacons[y].position.y=4.65+Math.sin(this.time*2.2+T)*.12*n}),this.coreTrialIds.forEach(y=>{this.socketMeshes[y].rotation.y+=t*1.1*n}),this.portalExtraRings.forEach(y=>{y.rotation.z-=t*.5*n}),this.futureRings.forEach((y,T)=>{y.rotation.z+=t*.12*(T%2===0?1:-1)*n}),this.floatingShards.forEach(y=>{y.mesh.rotation.y+=t*y.speed*n,y.mesh.position.y=y.baseY+Math.sin(this.time*y.speed+y.phase)*.35*n}),this.oceanTex.offset.x+=t*.025*n,this.oceanTex.offset.y+=t*.015*n,this.marinaBoats.forEach(y=>{y.group.position.y=y.baseY+Math.sin(this.time*1.5+y.phase)*.16*n,y.group.rotation.z=Math.sin(this.time*1.15+y.phase)*.045*n}),this.fountainDrops.forEach(y=>{const T=(this.time*1.35*(i?.35:1)+y.phase)%1;y.mesh.position.x=y.baseX+y.dirX*T*.92,y.mesh.position.y=.28+Math.sin(T*Math.PI)*1.25,y.mesh.position.z=y.baseZ;const R=.55+Math.sin(T*Math.PI)*.65;y.mesh.scale.setScalar(R)}),this.palmCrowns.forEach(y=>{y.group.rotation.z=Math.sin(this.time*1.3+y.phase)*.055*n,y.group.rotation.x=Math.cos(this.time*1.05+y.phase)*.035*n}),this.cloudRingGroup.rotation.y+=t*.014*n,this.cloudClusters.forEach(y=>{y.group.position.y=y.baseY+Math.sin(this.time*.42+y.phase)*.25*n}),this.guideStripMat.emissiveIntensity=.52+Math.sin(this.time*2.4)*.2*n,this.starField.rotation.y+=t*.006*n,this.dustField.rotation.y-=t*.022*n,e){const y=Math.sin(this.time*.22*n)*.36;this.camera.position.set(Math.sin(y)*24.5,9.6,Math.cos(y)*24.5),this.camera.lookAt(0,2.2,-3.5),this.avatar.animate(t,0,!0);return}let s=this.touchMove.y,r=this.touchMove.x;this.inputBlocked||((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(s+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(s-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(r+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(r-=1));const a=new P(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),c=new P(Math.cos(this.yaw),0,-Math.sin(this.yaw)),l=new P().addScaledVector(a,s).addScaledVector(c,r),h=7.4;let d=0;if(l.lengthSq()>.001){l.normalize(),this.playerPos.addScaledVector(l,h*t),d=1;let T=Math.atan2(l.x,l.z)-this.avatar.root.rotation.y;for(;T>Math.PI;)T-=Math.PI*2;for(;T<-Math.PI;)T+=Math.PI*2;this.avatar.root.rotation.y+=T*Math.min(1,t*12),this.grounded&&(this.stepTimer+=t,this.stepTimer>.34&&(this.stepTimer=0,this.audio.playStep()))}const f=Math.hypot(this.playerPos.x,this.playerPos.z);if(f<3.4){const y=3.4/Math.max(.01,f);this.playerPos.x*=y,this.playerPos.z*=y}if(f>this.hubRadius-.9){const y=(this.hubRadius-.9)/f;this.playerPos.x*=y,this.playerPos.z*=y}this.grounded?this.coyoteTimer=.12:this.coyoteTimer=Math.max(0,this.coyoteTimer-t),this.jumpBufferTimer>0&&(this.jumpBufferTimer=Math.max(0,this.jumpBufferTimer-t)),this.jumpBufferTimer>0&&this.coyoteTimer>0&&(this.playerVelY=7.6,this.grounded=!1,this.coyoteTimer=0,this.jumpBufferTimer=0,this.audio.playJump());const u=this.grounded;this.playerVelY-=21*t,this.playerPos.y+=this.playerVelY*t,this.playerPos.y<=0&&(this.playerPos.y=0,this.playerVelY=0,this.grounded=!0,u||this.audio.playLand()),this.avatar.root.position.copy(this.playerPos),this.avatar.setShadowOffset(this.playerPos.y),this.avatar.animate(t,d,this.grounded);const p=8.8,v=2.4+Math.sin(this.pitch)*p,g=Math.cos(this.pitch)*p,m=new P(this.playerPos.x+Math.sin(this.yaw)*g,this.playerPos.y+v,this.playerPos.z+Math.cos(this.yaw)*g);this.camera.position.lerp(m,Math.min(1,t*10)),this.camera.lookAt(this.playerPos.x,this.playerPos.y+1.55,this.playerPos.z);let M=null,x=1/0;for(const y of this.interactZones){const T=Math.hypot(this.playerPos.x-y.position.x,this.playerPos.z-y.position.z);T<=y.radius&&T<x&&(M=y,x=T)}this.currentTarget=M?M.getTarget():null}dispose(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("pointerup",this.onPointerUp),this.oceanTex.dispose()}}class Tg{id="skybound";ctx;scene=new _n;camera;avatar;platforms=[];shards=[];beaconMesh;beaconRing;beaconBeamCore;beaconBeamHalo;oceanMesh;cloudGroups=[];movingCornerMats=[];checkpointMats=[];particlePool=[];particleGeo;baseFov=62;dashFov=70;keys=new Set;playerPos=new P(0,.2,0);playerVel=new P(0,0,0);yaw=0;pitch=.26;dragging=!1;lastPX=0;lastPY=0;grounded=!1;standingPlatform=null;coyoteTimer=0;jumpBufferTimer=0;dashTimer=0;dashCooldown=0;dashDir=new P(0,0,-1);phase="A";phaseWarnTimer=0;pendingPhase=null;checkpointPos=new P(0,.4,0);maxCheckpoint=0;falls=0;shardsCollected=0;dashUsed=!1;elapsedMs=0;running=!1;paused=!1;completed=!1;disposed=!1;result=null;time=0;hudTimer=0;diagnosticsEnabled=!1;touchMove={x:0,y:0};create(t){this.ctx=t,this.scene.background=new Lt(7259903),this.scene.fog=new wn(13167871,.0072),this.camera=new Ae(this.baseFov,window.innerWidth/window.innerHeight,.1,260);const e=new bn(12248829,16639626,1.15),i=new Ue(16773839,1.85);i.position.set(22,36,14),i.castShadow=!0;const n=new Ue(8246268,.45);n.position.set(-18,12,-45),this.scene.add(e,i,n),this.oceanMesh=new w(new he(380,380,1,1),new U({color:440020,emissive:947344,emissiveIntensity:.22,roughness:.18,metalness:.35})),this.oceanMesh.rotation.x=-Math.PI/2,this.oceanMesh.position.set(0,-16,-38),this.scene.add(this.oceanMesh);const s=new he(14,.7),r=new ft({color:14742270,transparent:!0,opacity:.35,depthWrite:!1});for(let f=0;f<22;f++){const u=new w(s,r);u.rotation.x=-Math.PI/2,u.position.set(f*37%140-70,-15.92,-f*5.2+24),u.scale.set(.6+f%4*.35,1,1),this.scene.add(u)}const a=new ko(1,1),c=new U({color:16777215,roughness:.96,metalness:0,transparent:!0,opacity:.92});for(let f=0;f<14;f++){const u=new ct,p=3+f%3;for(let m=0;m<p;m++){const M=new w(a,c),x=2.2+(m===1?1.4:.4)+f%3*.5,y=1+(m===1?.8:.15),T=1.8+f%2*.5;M.scale.set(x,y,T),M.position.set((m-(p-1)*.5)*2.5,m%2*.55,(m%3-1)*.8),u.add(M)}const v=f%2===0?-1:1,g=-6.5+f%4*3.8+(f>9?6:0);u.position.set(v*(16+f%5*5.5),g,-f*6+6),this.scene.add(u),this.cloudGroups.push({group:u,baseY:g,phase:f*1.13,speed:.45+f%3*.18})}[-10,-29,-52,-71].forEach((f,u)=>{const p=new w(new ae(6.5,.16,8,48,Math.PI),new U({color:u%2===0?440020:8141549,emissive:u%2===0?561586:7153881,emissiveIntensity:.35,roughness:.25}));p.position.set(0,u*.9+1,f),this.scene.add(p)});const l=new ft({color:165063,transparent:!0,opacity:.6}),h=new w(new B(7.6,.08,.12),l);h.position.set(0,.85,-26.2),this.scene.add(h);const d=new w(new B(.12,2.8,.12),l);d.position.set(0,3.4,-68.4),this.scene.add(d),this.addPlatform(0,0,0,6.2,.8,6.2,"static",{checkpointIndex:0}),this.addPlatform(0,.4,-7.2,4.4,.7,3.6,"static"),this.addPlatform(0,.9,-13.4,4.2,.7,3.6,"static"),this.addPlatform(0,1.2,-19.8,5.2,.8,4.6,"static",{checkpointIndex:1}),this.addPlatform(0,1.2,-26.2,3.8,.65,3.4,"moving",{moveAxis:"x",moveAmp:3.4,moveSpeed:1.35}),this.addPlatform(5.6,1.8,-19.8,2.8,.6,2.8,"static"),this.addShard(5.6,3.1,-19.8),this.addPlatform(0,1.4,-33.2,5.2,.8,4.6,"static",{checkpointIndex:2}),this.addPlatform(-2.2,1.7,-39.2,3.2,.65,3.4,"phaseA"),this.addPlatform(2.2,2,-44.6,3.2,.65,3.4,"phaseB"),this.addPlatform(-2.2,2.3,-50,3.2,.65,3.4,"phaseA"),this.addShard(2.2,3.5,-44.6),this.addPlatform(0,2.5,-56.4,5.2,.8,4.6,"static",{checkpointIndex:3}),this.addPlatform(0,3.1,-62.5,3.4,.65,3.2,"phaseB"),this.addPlatform(0,3.7,-68.4,3.6,.65,3.2,"moving",{moveAxis:"y",moveAmp:1,moveSpeed:1.5}),this.addShard(-3.8,4.6,-62.5),this.addPlatform(-3.8,3.4,-62.5,2.6,.55,2.6,"phaseA"),this.addPlatform(0,4,-75.8,6.4,.9,6.4,"finish"),this.beaconMesh=new w(new De(.95,0),new U({color:2282478,emissive:440020,emissiveIntensity:1.4,roughness:.15})),this.beaconMesh.position.set(0,6,-75.8),this.scene.add(this.beaconMesh),this.beaconRing=new w(new ae(1.7,.12,12,40),new U({color:16498468,emissive:14251782,emissiveIntensity:.9})),this.beaconRing.rotation.x=Math.PI/2,this.beaconRing.position.set(0,4.58,-75.8),this.scene.add(this.beaconRing),this.beaconBeamCore=new w(new _t(.24,.48,44,16,1,!0),new ft({color:440020,transparent:!0,opacity:.62,blending:zi,side:ye,depthWrite:!1,fog:!1})),this.beaconBeamCore.position.set(0,26.5,-75.8),this.scene.add(this.beaconBeamCore),this.beaconBeamHalo=new w(new _t(.62,1.15,44,16,1,!0),new ft({color:16498468,transparent:!0,opacity:.28,blending:zi,side:ye,depthWrite:!1,fog:!1})),this.beaconBeamHalo.position.set(0,26.5,-75.8),this.scene.add(this.beaconBeamHalo),this.particleGeo=new B(.14,.14,.14);for(let f=0;f<48;f++){const u=new ft({color:440020,transparent:!0,opacity:0,blending:zi,depthWrite:!1}),p=new w(this.particleGeo,u);p.visible=!1,this.scene.add(p),this.particlePool.push({mesh:p,mat:u,vel:new P,life:0,maxLife:.4,gravity:9.8,baseScale:1})}this.avatar=new Za("#22d3ee","visor"),this.scene.add(this.avatar.root),this.applyPhaseVisuals(),this.resetRunState()}addPlatform(t,e,i,n,s,r,a,c={}){const l={static:15857145,moving:14742270,phaseA:440020,phaseB:8141549,finish:16710888},h={static:440020,moving:165063,phaseA:440020,phaseB:8141549,finish:16096779},d={static:Ro("#06b6d4"),moving:Ro("#0284c7"),phaseA:xl("A"),phaseB:xl("B"),finish:Ro("#f59e0b")},f=new U({map:d[a],color:a==="phaseA"||a==="phaseB"?16777215:l[a],emissive:h[a],emissiveIntensity:a==="static"?.06:a==="moving"?.14:a==="finish"?.18:.32,roughness:a==="static"||a==="finish"?.42:.28,metalness:a==="static"||a==="finish"?.12:.25,transparent:a==="phaseA"||a==="phaseB",opacity:1}),u=new w(new B(n,s,r),f);if(u.position.set(t,e-s*.5,i),u.receiveShadow=!0,u.castShadow=!0,this.scene.add(u),a==="moving"){const p=new B(.24,.12,.24),v=new U({color:440020,emissive:561586,emissiveIntensity:1,roughness:.2,metalness:.25});this.movingCornerMats.push(v);const g=Math.max(.2,n*.5-.18),m=Math.max(.2,r*.5-.18),M=s*.5+.06,x=[[-g,-m],[g,-m],[-g,m],[g,m]];for(const[y,T]of x){const R=new w(p,v);R.position.set(y,M,T),u.add(R)}}if(typeof c.checkpointIndex=="number"&&c.checkpointIndex>0){const p=new U({color:4674921,emissive:2282478,emissiveIntensity:.2}),v=new w(new _t(.16,.22,1.5,10),p);v.position.set(-n*.38,e+.75,r*.32),this.scene.add(v),this.checkpointMats[c.checkpointIndex]=p}this.platforms.push({mesh:u,basePos:new P(t,e-s*.5,i),prevPos:new P(t,e-s*.5,i),size:new P(n,s,r),kind:a,mat:f,...c})}addShard(t,e,i){const n=new w(new De(.42,0),new U({color:16638023,emissive:16096779,emissiveIntensity:1.4,roughness:.15}));n.position.set(t,e,i),this.scene.add(n),this.shards.push({mesh:n,collected:!1,baseY:e})}mount(){window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),this.ctx.canvas.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp)}start(){this.running=!0,this.paused=!1,this.pushHud()}pause(){this.paused=!0,this.keys.clear(),this.dragging=!1}resume(){this.paused=!1}restart(){this.resetRunState(),this.running=!0,this.paused=!1,this.ctx.audio.playPortal(),this.pushHud()}resetRunState(){this.playerPos.set(0,.25,0),this.playerVel.set(0,0,0),this.checkpointPos.set(0,.25,0),this.maxCheckpoint=0,this.yaw=0,this.pitch=.26,this.grounded=!1,this.standingPlatform=null,this.coyoteTimer=0,this.jumpBufferTimer=0,this.dashTimer=0,this.dashCooldown=0,this.phase="A",this.pendingPhase=null,this.phaseWarnTimer=0,this.falls=0,this.shardsCollected=0,this.dashUsed=!1,this.elapsedMs=0,this.completed=!1,this.result=null,this.shards.forEach(t=>{t.collected=!1,t.mesh.visible=!0}),this.checkpointMats.forEach(t=>{t&&(t.color.setHex(4674921),t.emissiveIntensity=.2)});for(const t of this.particlePool)t.life=0,t.mesh.visible=!1;this.camera&&this.camera.fov!==this.baseFov&&(this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix()),this.applyPhaseVisuals(),this.avatar.root.position.copy(this.playerPos),this.avatar.root.rotation.y=Math.PI}requestPhaseToggle(){if(this.pendingPhase)return;const t=this.phase==="A"?"B":"A",e=this.standingPlatform?.kind;if(e==="phaseA"&&t==="B"||e==="phaseB"&&t==="A"){this.ctx.audio.playInvalid(),this.ctx.onNotify("Safe lock: jump off this phase bridge before switching!","warn");return}this.pendingPhase=t,this.phaseWarnTimer=.35,this.ctx.audio.playPhase()}spawnBurst(t,e,i,n,s,r,a,c=10,l=1){if(this.ctx.getSettings().reducedMotion)return;let h=0;for(const d of this.particlePool){if(d.life>0)continue;const f=Math.random()*Math.PI*2,u=n+Math.random()*(s-n);if(d.vel.set(Math.cos(f)*u,r+Math.random()*u*.55,Math.sin(f)*u),d.mesh.position.copy(t),d.mesh.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,0),d.mat.color.setHex(e),d.mat.opacity=.95,d.life=a*(.8+Math.random()*.35),d.maxLife=d.life,d.gravity=c,d.baseScale=l*(.75+Math.random()*.5),d.mesh.scale.setScalar(d.baseScale),d.mesh.visible=!0,h+=1,h>=i)break}}applyPhaseVisuals(){for(const t of this.platforms)if(t.kind==="phaseA"){const e=this.phase==="A";t.mat.opacity=e?.96:.16,t.mat.emissiveIntensity=e?.6:.05}else if(t.kind==="phaseB"){const e=this.phase==="B";t.mat.opacity=e?.96:.16,t.mat.emissiveIntensity=e?.6:.05}}isPlatformSolid(t){return t.kind==="phaseA"?this.phase==="A":t.kind==="phaseB"?this.phase==="B":!0}tryDash(){if(this.dashCooldown>0||this.paused||this.completed)return;const t=new P(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),e=new P(Math.cos(this.yaw),0,-Math.sin(this.yaw)),i=new P;this.keys.has("KeyW")&&i.add(t),this.keys.has("KeyS")&&i.sub(t),this.keys.has("KeyD")&&i.add(e),this.keys.has("KeyA")&&i.sub(e),i.lengthSq()<.001&&i.copy(t),i.normalize(),this.dashDir.copy(i),this.dashTimer=.18,this.dashCooldown=1.15,this.dashUsed=!0,this.playerVel.y=Math.max(.5,this.playerVel.y*.2),this.ctx.audio.playDash()}triggerAction(t){t==="jump"?this.jumpBufferTimer=.14:t==="dash"?this.tryDash():t==="phase"?this.requestPhaseToggle():t==="move:left"?this.touchMove.x=-1:t==="move:right"?this.touchMove.x=1:t==="move:up"?this.touchMove.y=1:t==="move:down"?this.touchMove.y=-1:t==="move:stop"&&(this.touchMove={x:0,y:0})}onKeyDown=t=>{this.paused||!this.running||this.completed||(t.code==="Space"&&!t.repeat?(t.preventDefault(),this.jumpBufferTimer=.14):(t.code==="ShiftLeft"||t.code==="ShiftRight")&&!t.repeat?this.tryDash():(t.code==="KeyE"||t.code==="KeyQ")&&!t.repeat?this.requestPhaseToggle():t.code==="KeyR"&&!t.repeat&&this.restart(),this.keys.add(t.code))};onKeyUp=t=>{this.keys.delete(t.code)};onPointerDown=t=>{this.paused||!this.running||(this.dragging=!0,this.lastPX=t.clientX,this.lastPY=t.clientY)};onPointerMove=t=>{if(!this.dragging||this.paused)return;const e=this.ctx.getSettings(),i=e.invertY?-1:1;this.yaw-=(t.clientX-this.lastPX)*.0055*e.cameraSensitivity,this.pitch=Qt.clamp(this.pitch+(t.clientY-this.lastPY)*.004*e.cameraSensitivity*i,.08,.8),this.lastPX=t.clientX,this.lastPY=t.clientY};onPointerUp=()=>{this.dragging=!1};update(t){if(!this.running||this.paused)return;this.time+=t,this.completed||(this.elapsedMs+=t*1e3);for(const p of this.platforms)if(p.prevPos.copy(p.mesh.position),p.kind==="moving"&&p.moveAxis&&p.moveAmp&&p.moveSpeed){const v=Math.sin(this.time*p.moveSpeed+(p.movePhase??0))*p.moveAmp;p.mesh.position.copy(p.basePos),p.mesh.position[p.moveAxis]+=v}if(this.grounded&&this.standingPlatform){const p=this.standingPlatform.mesh.position.clone().sub(this.standingPlatform.prevPos);this.playerPos.add(p)}if(this.pendingPhase){this.phaseWarnTimer-=t;const p=Math.sin(this.time*42)>0;for(const v of this.platforms)(this.pendingPhase==="B"&&v.kind==="phaseA"||this.pendingPhase==="A"&&v.kind==="phaseB")&&(v.mat.opacity=p?.85:.25);this.phaseWarnTimer<=0&&(this.phase=this.pendingPhase,this.pendingPhase=null,this.applyPhaseVisuals())}this.keys.has("ArrowLeft")&&(this.yaw+=1.9*t),this.keys.has("ArrowRight")&&(this.yaw-=1.9*t),this.dashCooldown>0&&(this.dashCooldown=Math.max(0,this.dashCooldown-t)),this.coyoteTimer>0&&(this.coyoteTimer=Math.max(0,this.coyoteTimer-t)),this.jumpBufferTimer>0&&(this.jumpBufferTimer=Math.max(0,this.jumpBufferTimer-t));let e=0;if(this.dashTimer>0)this.dashTimer-=t,this.playerPos.addScaledVector(this.dashDir,19.5*t),e=1;else{let p=this.touchMove.y,v=this.touchMove.x;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(p+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(p-=1),this.keys.has("KeyD")&&(v+=1),this.keys.has("KeyA")&&(v-=1);const g=new P(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),m=new P(Math.cos(this.yaw),0,-Math.sin(this.yaw)),M=new P().addScaledVector(g,p).addScaledVector(m,v);M.lengthSq()>.001&&(M.normalize(),this.playerPos.addScaledVector(M,7.8*t),e=1,this.avatar.root.rotation.y=Math.atan2(M.x,M.z))}this.jumpBufferTimer>0&&this.coyoteTimer>0&&(this.playerVel.y=9.4,this.grounded=!1,this.standingPlatform=null,this.coyoteTimer=0,this.jumpBufferTimer=0,this.ctx.audio.playJump());const i=this.playerPos.y,n=this.grounded;this.playerVel.y-=23*t,this.playerPos.y+=this.playerVel.y*t,this.grounded=!1,this.standingPlatform=null;for(const p of this.platforms){if(!this.isPlatformSolid(p))continue;const v=p.size.x*.5+.34,g=p.size.z*.5+.34,m=p.mesh.position.y+p.size.y*.5;if(Math.abs(this.playerPos.x-p.mesh.position.x)<=v&&Math.abs(this.playerPos.z-p.mesh.position.z)<=g&&this.playerVel.y<=0&&i>=m-.35&&this.playerPos.y<=m+.05){if(this.playerPos.y=m,this.playerVel.y=0,this.grounded=!0,this.standingPlatform=p,this.coyoteTimer=.13,n||(this.ctx.audio.playLand(),this.spawnBurst(new P(this.playerPos.x,m+.08,this.playerPos.z),12248829,8,2,3.8,1.4,.36,9,.85)),typeof p.checkpointIndex=="number"&&p.checkpointIndex>this.maxCheckpoint){this.maxCheckpoint=p.checkpointIndex,this.checkpointPos.set(p.mesh.position.x,m+.25,p.mesh.position.z);const x=this.checkpointMats[p.checkpointIndex];x&&(x.color.setHex(2282478),x.emissiveIntensity=1.6),this.spawnBurst(new P(p.mesh.position.x,m+.9,p.mesh.position.z),2282478,18,1.8,4.6,4.2,.7,7.5,1.15),this.ctx.audio.playSwitch(),this.ctx.onNotify(`Checkpoint ${p.checkpointIndex} reached!`,"success")}break}}this.playerPos.y<-9.5&&(this.falls+=1,this.playerPos.copy(this.checkpointPos),this.playerVel.set(0,0,0),this.dashTimer=0,this.ctx.audio.playInvalid(),this.ctx.onNotify("Returned to last checkpoint.","warn")),this.shards.forEach((p,v)=>{p.collected||(p.mesh.rotation.y+=t*2.2,p.mesh.position.y=p.baseY+Math.sin(this.time*3+v)*.22,p.mesh.position.distanceTo(this.playerPos.clone().add(new P(0,1,0)))<1.35&&(p.collected=!0,p.mesh.visible=!1,this.shardsCollected+=1,this.spawnBurst(p.mesh.position,16638023,16,2.5,5.2,2.6,.58,6.5,1.1),this.ctx.audio.playPickup(),this.ctx.onNotify(`Energy Shard ${this.shardsCollected}/3 collected!`,"success")))});for(const p of this.particlePool){if(p.life<=0)continue;if(p.life-=t,p.life<=0){p.mesh.visible=!1;continue}p.vel.y-=p.gravity*t,p.mesh.position.addScaledVector(p.vel,t),p.mesh.rotation.x+=t*4,p.mesh.rotation.y+=t*5;const v=p.life/p.maxLife;p.mat.opacity=v*.95,p.mesh.scale.setScalar(p.baseScale*(.4+v*.6))}const s=this.ctx.getSettings().reducedMotion;this.beaconMesh.rotation.y+=t*1.6,this.beaconMesh.position.y=6+Math.sin(this.time*2.5)*.22,this.beaconRing.rotation.z+=t*.9;const r=this.beaconBeamCore.material,a=this.beaconBeamHalo.material,c=this.oceanMesh.material;if(s){r.opacity=.62,a.opacity=.28,this.beaconBeamCore.scale.set(1,1,1),c.emissiveIntensity=.22;for(const p of this.movingCornerMats)p.emissiveIntensity=1}else{const p=.5+.5*Math.sin(this.time*3.2);r.opacity=.54+p*.18,a.opacity=.22+p*.12;const v=.94+p*.12;this.beaconBeamCore.scale.set(v,1,v),c.emissiveIntensity=.18+(.5+.5*Math.sin(this.time*1.8))*.1;for(const m of this.cloudGroups)m.group.position.y=m.baseY+Math.sin(this.time*m.speed+m.phase)*.45;const g=.85+(.5+.5*Math.sin(this.time*4.5))*.65;for(const m of this.movingCornerMats)m.emissiveIntensity=g}!this.completed&&this.playerPos.distanceTo(new P(0,4,-75.8))<2.9&&this.finishTrial(),this.avatar.root.position.copy(this.playerPos),this.avatar.setShadowOffset(this.grounded?0:1.5),this.avatar.animate(t,e,this.grounded);const l=7.6,h=new P(this.playerPos.x+Math.sin(this.yaw)*Math.cos(this.pitch)*l,this.playerPos.y+2.4+Math.sin(this.pitch)*l,this.playerPos.z+Math.cos(this.yaw)*Math.cos(this.pitch)*l);this.camera.position.lerp(h,Math.min(1,t*11)),this.camera.lookAt(this.playerPos.x,this.playerPos.y+1.5,this.playerPos.z);const d=!s&&this.dashTimer>0?this.dashFov:this.baseFov,f=Math.min(1,t*(this.dashTimer>0?16:6.5)),u=Qt.lerp(this.camera.fov,d,f);Math.abs(u-this.camera.fov)>.01&&(this.camera.fov=u,this.camera.updateProjectionMatrix()),this.hudTimer+=t,this.hudTimer>.08&&(this.hudTimer=0,this.pushHud())}finishTrial(){this.completed=!0;const t=this.elapsedMs/1e3,e=Math.max(250,Math.round(700+this.shardsCollected*150-this.falls*90-Math.max(0,t-45)*4+(this.dashUsed?0:100))),i=e>=900?"gold":e>=650?"silver":"bronze",n=[];this.shardsCollected===3&&n.push("All 3 Energy Shards"),this.falls===0&&n.push("Zero-Fall Clean Run"),this.dashUsed||n.push("No-Dash Mastery"),this.result={attemptId:`sky-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,gameId:"skybound",completed:!0,score:e,durationMs:Math.round(this.elapsedMs),medal:i,collectiblesFound:this.shardsCollected,collectiblesTotal:3,deathsOrFalls:this.falls,optionalObjectives:n,completedAt:Date.now(),summaryNote:`Cleared in ${t.toFixed(1)}s • ${this.falls} fall${this.falls===1?"":"s"} • ${this.shardsCollected}/3 shards`},this.ctx.audio.playVictory(),this.disposed=!0,this.ctx.onComplete(this.result)}pushHud(){const t=(this.elapsedMs/1e3).toFixed(1);this.ctx.onHudUpdate({title:"Skybound Circuit",objective:"Reach the Final Beacon at the summit. Press E to toggle Phase Bridges.",metrics:[{label:"Time",value:`${t}s`},{label:"Shards",value:`${this.shardsCollected}/3`,accent:"#fde047"},{label:"Falls",value:`${this.falls}`,accent:this.falls===0?"#34d399":"#fb7185"}],phaseLabel:this.pendingPhase?`SWITCHING → ${this.pendingPhase}`:`PHASE ${this.phase}`,phaseColor:this.phase==="A"?"#22d3ee":"#a78bfa",dashCooldownRatio:1-this.dashCooldown/1.15,statusHint:"Space: Jump • Shift: Dash • E: Phase",touchControls:"skybound"})}getScene(){return this.scene}getCamera(){return this.camera}getResult(){return this.result}getDiagnostics(){return{moduleId:this.id,mounted:!!this.ctx,paused:this.paused,disposed:this.disposed,activeObjects:this.platforms.length+this.shards.length,geometries:0,materials:0}}resize(t,e){this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix()}dispose(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("pointerup",this.onPointerUp),this.scene.traverse(t=>{t instanceof w&&(t.geometry.dispose(),Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose())})}}const Rr=[{id:1,name:"First Step",size:7,actionLimit:10,maxEchoes:1,parLoops:1,hint:"Step onto the exit tile to clear the room. Space waits 1 turn.",start:{x:1,y:5},exit:{x:5,y:1},walls:[{x:3,y:2},{x:3,y:3},{x:3,y:4}],switches:[],gates:[]},{id:2,name:"Echo Anchor",size:7,actionLimit:8,maxEchoes:1,parLoops:2,hint:"Walk onto the violet plate, then press E to spawn an echo holding it while you exit!",start:{x:1,y:5},exit:{x:5,y:1},walls:[{x:4,y:0},{x:4,y:2},{x:5,y:2},{x:6,y:2}],switches:[{id:"A",pos:{x:1,y:1},color:10980346}],gates:[{pos:{x:4,y:1},requires:["A"]}]},{id:3,name:"Dual Link",size:7,actionLimit:10,maxEchoes:2,parLoops:3,hint:"Both plates must be held simultaneously to open the gate.",start:{x:3,y:6},exit:{x:3,y:0},walls:[{x:0,y:2},{x:1,y:2},{x:2,y:2},{x:4,y:2},{x:5,y:2},{x:6,y:2}],switches:[{id:"A",pos:{x:1,y:4},color:2282478},{id:"B",pos:{x:5,y:4},color:10980346}],gates:[{pos:{x:3,y:2},requires:["A","B"]}]},{id:4,name:"Wait & Pass",size:7,actionLimit:9,maxEchoes:1,parLoops:2,hint:"Echo 1 reaches the plate, then press Space to wait there before ending the loop.",start:{x:0,y:3},exit:{x:6,y:3},walls:[{x:4,y:0},{x:4,y:1},{x:4,y:2},{x:4,y:4},{x:4,y:5},{x:4,y:6}],switches:[{id:"A",pos:{x:2,y:1},color:2282478}],gates:[{pos:{x:4,y:3},requires:["A"]}],memory:{x:2,y:5}},{id:5,name:"Two Voices",size:8,actionLimit:10,maxEchoes:2,parLoops:3,hint:"Record Echo 1 on the top plate, Echo 2 on the bottom plate, then dash right!",start:{x:1,y:4},exit:{x:6,y:4},walls:[{x:5,y:0},{x:5,y:1},{x:5,y:2},{x:5,y:3},{x:5,y:5},{x:5,y:6},{x:5,y:7}],switches:[{id:"A",pos:{x:2,y:1},color:2282478},{id:"B",pos:{x:2,y:6},color:16498468}],gates:[{pos:{x:5,y:4},requires:["A","B"]}]},{id:6,name:"Memory Lane",size:8,actionLimit:14,maxEchoes:2,parLoops:2,hint:"Grab the golden Memory Fragment on your run — either you or an echo can pass by it.",start:{x:0,y:6},exit:{x:7,y:1},walls:[{x:2,y:2},{x:2,y:3},{x:2,y:4},{x:2,y:5},{x:5,y:0},{x:5,y:2},{x:5,y:3},{x:5,y:4},{x:5,y:5},{x:5,y:6},{x:5,y:7}],switches:[{id:"A",pos:{x:1,y:1},color:10980346}],gates:[{pos:{x:5,y:1},requires:["A"]}],memory:{x:3,y:3}},{id:7,name:"Relay Gates",size:8,actionLimit:12,maxEchoes:2,parLoops:3,hint:"Plate A opens the inner gate so Echo 2 can reach Plate B and unlock the exit.",start:{x:1,y:6},exit:{x:6,y:1},walls:[{x:3,y:0},{x:3,y:1},{x:3,y:2},{x:3,y:4},{x:3,y:5},{x:3,y:6},{x:3,y:7},{x:5,y:0},{x:5,y:2},{x:5,y:3}],switches:[{id:"A",pos:{x:1,y:2},color:2282478},{id:"B",pos:{x:4,y:6},color:16498468}],gates:[{pos:{x:3,y:3},requires:["A"]},{pos:{x:5,y:1},requires:["B"]}],memory:{x:6,y:6}},{id:8,name:"Nexus Synthesis",size:8,actionLimit:16,maxEchoes:2,parLoops:3,hint:"Final room: use both echoes efficiently to hold the twin locks while reaching the exit.",start:{x:0,y:7},exit:{x:7,y:0},walls:[{x:2,y:5},{x:3,y:5},{x:4,y:5},{x:5,y:1},{x:5,y:2},{x:5,y:3},{x:6,y:1},{x:7,y:1}],switches:[{id:"A",pos:{x:1,y:1},color:2282478},{id:"B",pos:{x:6,y:6},color:10980346}],gates:[{pos:{x:5,y:0},requires:["A","B"]}],memory:{x:3,y:2}}];class Ag{id="loopline";ctx;scene=new _n;camera;boardGroup=new ct;sanctuaryGroup=new ct;obelisks=[];waterMesh=null;waterMat=null;roomIndex=0;room;playerPos={x:0,y:0};echoes=[];currentRoute=[];turn=0;totalLoops=0;totalMoves=0;memoryCollected=0;roomMemoryGot=!1;showHint=!1;hintsUsed=0;playerMesh;playerTarget=new P;echoMeshes=[];echoTargets=[];switchVisuals=new Map;gateMeshes=[];memoryMesh=null;exitMesh;running=!1;paused=!1;completed=!1;result=null;elapsedMs=0;time=0;create(t){this.ctx=t,this.scene.background=new Lt(8573183),this.scene.fog=new wn(14151935,.02),this.camera=new Ae(48,window.innerWidth/window.innerHeight,.1,140);const e=new bn(12248829,16639626,1.05),i=new Ue(16774618,1.45);i.position.set(10,18,12),i.castShadow=!0;const n=new Ue(3718648,.5);n.position.set(-10,9,-8),this.scene.add(e,i,n,this.sanctuaryGroup,this.boardGroup),this.buildSanctuary(),this.loadRoom(0,!0)}buildSanctuary(){this.waterMat=new U({color:959977,emissive:440020,emissiveIntensity:.18,roughness:.18,metalness:.18,transparent:!0,opacity:.88}),this.waterMesh=new w(new he(160,160),this.waterMat),this.waterMesh.rotation.x=-Math.PI/2,this.waterMesh.position.y=-2.2,this.waterMesh.receiveShadow=!0,this.sanctuaryGroup.add(this.waterMesh),[{angle:.25,radius:11.5,h:9,w:.9,y:-1.8,speed:.45,amp:.18},{angle:.85,radius:14,h:13,w:1.15,y:-2.4,speed:.32,amp:.24},{angle:1.45,radius:12.5,h:7.5,w:.78,y:-1.4,speed:.52,amp:.15},{angle:2.05,radius:15.5,h:15,w:1.3,y:-3.2,speed:.28,amp:.28},{angle:2.6,radius:11.2,h:8.5,w:.85,y:-1.6,speed:.48,amp:.17},{angle:3.18,radius:14.8,h:12,w:1.1,y:-2.2,speed:.36,amp:.22},{angle:3.72,radius:12.2,h:10,w:.95,y:-1.9,speed:.42,amp:.2},{angle:4.25,radius:16,h:16,w:1.4,y:-3.4,speed:.26,amp:.3},{angle:4.82,radius:11.8,h:8,w:.82,y:-1.5,speed:.5,amp:.16},{angle:5.38,radius:13.6,h:11.5,w:1.05,y:-2.1,speed:.34,amp:.23},{angle:5.9,radius:12.8,h:9.5,w:.9,y:-1.8,speed:.46,amp:.18},{angle:.55,radius:17.5,h:14.5,w:1.25,y:-2.9,speed:.24,amp:.26},{angle:2.9,radius:18,h:17,w:1.45,y:-3.8,speed:.22,amp:.32},{angle:5.1,radius:17,h:13.5,w:1.2,y:-2.6,speed:.3,amp:.25}].forEach((e,i)=>{const n=new ct,s=new _t(e.w*.34,e.w*.62,e.h,4),r=new U({color:i%2===0?16117990:15261649,emissive:16708551,emissiveIntensity:.06,roughness:.62,metalness:.08,transparent:!0,opacity:i%2===0?.92:.84}),a=new w(s,r);n.add(a);const c=new De(e.w*.36,0),l=new U({color:16498468,emissive:14251782,emissiveIntensity:.35,roughness:.24,metalness:.72}),h=new w(c,l);h.position.y=e.h*.5+e.w*.55,n.add(h);const d=Math.cos(e.angle)*e.radius,f=Math.sin(e.angle)*e.radius;n.position.set(d,e.y,f),n.rotation.y=e.angle+Math.PI*.25,this.sanctuaryGroup.add(n),this.obelisks.push({mesh:n,baseY:e.y,amp:e.amp,speed:e.speed,phase:i*.9})})}gridToWorld(t){const e=(this.room.size-1)*.5;return new P(t.x-e,0,t.y-e)}loadRoom(t,e){for(this.roomIndex=t,this.room=Rr[t],this.playerPos={...this.room.start},this.currentRoute=[{...this.room.start}],this.turn=0,this.roomMemoryGot=!1,this.showHint=!1,e&&(this.echoes=[],this.totalLoops+=1);this.boardGroup.children.length>0;){const a=this.boardGroup.children[0];this.boardGroup.remove(a),a instanceof w&&(a.geometry.dispose(),Array.isArray(a.material)?a.material.forEach(c=>c.dispose()):a.material.dispose())}this.echoMeshes=[],this.echoTargets=[],this.switchVisuals.clear(),this.gateMeshes=[],this.memoryMesh=null;for(let a=0;a<this.room.size;a++)for(let c=0;c<this.room.size;c++){const l=this.gridToWorld({x:c,y:a}),h=new w(new B(.94,.2,.94),new U({color:(c+a)%2===0?16317180:14870768,roughness:.42,metalness:.08}));h.position.set(l.x,-.1,l.z),h.receiveShadow=!0,this.boardGroup.add(h)}const i=new w(new B(this.room.size+.42,.2,this.room.size+.42),new U({color:15193011,emissive:14251782,emissiveIntensity:.04,roughness:.65,metalness:.05}));i.position.y=-.24,i.receiveShadow=!0,this.boardGroup.add(i),this.room.walls.forEach(a=>{const c=this.gridToWorld(a),l=new w(new B(.9,1.05,.9),new U({color:(a.x+a.y)%2===0?3900150:1981066,roughness:.38,metalness:.16}));l.position.set(c.x,.52,c.z),l.castShadow=!0,l.receiveShadow=!0,this.boardGroup.add(l)}),this.room.switches.forEach((a,c)=>{const l=this.gridToWorld(a.pos),h=new U({color:a.color,emissive:a.color,emissiveIntensity:.25,roughness:.28}),d=new w(new _t(.36,.44,.12,20),h);d.position.set(l.x,.06,l.z),this.boardGroup.add(d);const f=new ft({color:a.color,transparent:!0,opacity:0,side:ye,depthWrite:!1}),u=new w(new Oe(.46,.62,32),f);u.rotation.x=-Math.PI/2,u.position.set(l.x,.02,l.z),u.visible=!1,this.boardGroup.add(u),this.switchVisuals.set(a.id,{mat:h,halo:u,haloMat:f,active:!1,phase:c*1.4}),this.room.gates.forEach(p=>{if(!p.requires.includes(a.id))return;const g=this.gridToWorld(p.pos).clone().sub(l),m=g.length(),M=new w(new B(.08,.025,m),new ft({color:a.color,transparent:!0,opacity:.62}));M.position.copy(l).addScaledVector(g,.5),M.position.y=.015,M.rotation.y=Math.atan2(g.x,g.z),this.boardGroup.add(M)})}),this.room.gates.forEach(a=>{const c=this.gridToWorld(a.pos),l=new w(new B(.86,1.2,.86),new U({color:16007006,emissive:14753096,emissiveIntensity:.45,transparent:!0,opacity:.92}));l.position.set(c.x,.6,c.z),this.boardGroup.add(l),this.gateMeshes.push({def:a,mesh:l,open:!1})});const n=this.gridToWorld(this.room.exit);if(this.exitMesh=new w(new ae(.36,.08,12,28),new U({color:3462041,emissive:1096065,emissiveIntensity:1.3})),this.exitMesh.rotation.x=Math.PI/2,this.exitMesh.position.set(n.x,.1,n.z),this.boardGroup.add(this.exitMesh),this.room.memory){const a=this.gridToWorld(this.room.memory);this.memoryMesh=new w(new De(.26,0),new U({color:16638023,emissive:16096779,emissiveIntensity:1.4})),this.memoryMesh.position.set(a.x,.52,a.z),this.boardGroup.add(this.memoryMesh)}const s=this.gridToWorld(this.playerPos);this.playerMesh=new w(new _t(.26,.32,.82,16),new U({color:2282478,emissive:440020,emissiveIntensity:.65,roughness:.25})),this.playerMesh.position.set(s.x,.41,s.z),this.playerTarget.set(s.x,.41,s.z),this.playerMesh.castShadow=!0,this.boardGroup.add(this.playerMesh),this.echoes.forEach((a,c)=>{const l=this.gridToWorld(this.room.start),h=new w(new _t(.22,.28,.72,16),new U({color:c===0?12616956:16498468,emissive:c===0?9647082:14251782,emissiveIntensity:.7,transparent:!0,opacity:.58}));h.position.set(l.x,.36,l.z),this.boardGroup.add(h),this.echoMeshes.push(h),this.echoTargets.push(new P(l.x,.36,l.z))});const r=this.room.size*1.18;this.camera.position.set(0,r*.92,r*.78),this.camera.lookAt(0,0,0),this.evaluateSwitchesAndGates(),this.pushHud()}getEchoPosAt(t,e){const i=this.echoes[t];return!i||i.length===0?this.room.start:i[Math.min(e,i.length-1)]}isBlocked(t){return!!(t.x<0||t.y<0||t.x>=this.room.size||t.y>=this.room.size||this.room.walls.some(e=>e.x===t.x&&e.y===t.y)||this.gateMeshes.some(e=>!e.open&&e.def.pos.x===t.x&&e.def.pos.y===t.y))}evaluateSwitchesAndGates(){const t=new Set,e=[this.playerPos,...this.echoes.map((i,n)=>this.getEchoPosAt(n,this.turn))];this.room.switches.forEach(i=>{const n=e.some(r=>r.x===i.pos.x&&r.y===i.pos.y);n&&t.add(i.id);const s=this.switchVisuals.get(i.id);s&&(s.active=n,s.mat.emissiveIntensity=n?1.8:.2,n&&(s.halo.visible=!0))}),this.gateMeshes.forEach(i=>{const n=i.def.requires.every(s=>t.has(s));n!==i.open&&(i.open=n,this.ctx.audio.playGate()),i.open||(i.mesh.visible=!0)})}stepTurn(t,e){if(this.paused||this.completed||!this.running)return;if(this.turn>=this.room.actionLimit){this.ctx.audio.playInvalid(),this.ctx.onNotify("Action limit reached! Press E to spawn an echo or R to reset.","warn");return}const i=t===0&&e===0,n={x:this.playerPos.x+t,y:this.playerPos.y+e};if(!i&&this.isBlocked(n)){this.ctx.audio.playInvalid();return}this.turn+=1,this.totalMoves+=1,this.echoes.forEach((r,a)=>{const c=this.getEchoPosAt(a,this.turn),l=this.gridToWorld(c);this.echoTargets[a]&&this.echoTargets[a].set(l.x,.36,l.z)}),i||(this.playerPos=n),this.currentRoute.push({...this.playerPos});const s=this.gridToWorld(this.playerPos);if(this.playerTarget.set(s.x,.41,s.z),this.ctx.audio.playStep(),this.room.memory&&!this.roomMemoryGot&&this.memoryMesh&&[this.playerPos,...this.echoes.map((a,c)=>this.getEchoPosAt(c,this.turn))].some(a=>a.x===this.room.memory.x&&a.y===this.room.memory.y)&&(this.roomMemoryGot=!0,this.memoryCollected+=1,this.memoryMesh.visible=!1,this.ctx.audio.playPickup(),this.ctx.onNotify("Memory Fragment captured!","success")),this.evaluateSwitchesAndGates(),this.playerPos.x===this.room.exit.x&&this.playerPos.y===this.room.exit.y){this.roomIndex+1<Rr.length?(this.ctx.audio.playClear(2),this.ctx.onNotify(`Room ${this.room.id} cleared!`,"success"),this.loadRoom(this.roomIndex+1,!0)):this.finishTrial();return}this.pushHud()}endLoopAndSpawnEcho(){this.paused||this.completed||!this.running||(this.echoes.length>=this.room.maxEchoes&&this.echoes.shift(),this.echoes.push(this.currentRoute.map(t=>({...t}))),this.totalLoops+=1,this.ctx.audio.playPhase(),this.ctx.onNotify(`Echo ${this.echoes.length} spawned! Your past route now replays.`,"info"),this.loadRoom(this.roomIndex,!1))}triggerAction(t){t==="up"?this.stepTurn(0,-1):t==="down"?this.stepTurn(0,1):t==="left"?this.stepTurn(-1,0):t==="right"?this.stepTurn(1,0):t==="wait"?this.stepTurn(0,0):t==="loop"?this.endLoopAndSpawnEcho():t==="hint"?(this.showHint=!0,this.hintsUsed+=1,this.pushHud()):t==="undo"&&this.loadRoom(this.roomIndex,!0)}onKeyDown=t=>{this.paused||!this.running||this.completed||t.repeat||(t.code==="ArrowUp"||t.code==="KeyW"?(t.preventDefault(),this.stepTurn(0,-1)):t.code==="ArrowDown"||t.code==="KeyS"?(t.preventDefault(),this.stepTurn(0,1)):t.code==="ArrowLeft"||t.code==="KeyA"?(t.preventDefault(),this.stepTurn(-1,0)):t.code==="ArrowRight"||t.code==="KeyD"?(t.preventDefault(),this.stepTurn(1,0)):t.code==="Space"||t.code==="KeyF"?(t.preventDefault(),this.stepTurn(0,0)):t.code==="KeyE"?this.endLoopAndSpawnEcho():t.code==="KeyZ"||t.code==="KeyR"?this.loadRoom(this.roomIndex,!0):t.code==="KeyH"&&(this.showHint=!this.showHint,this.showHint&&(this.hintsUsed+=1),this.pushHud()))};finishTrial(){this.completed=!0;const t=Math.max(300,Math.round(1e3+this.memoryCollected*100-Math.max(0,this.totalLoops-16)*25-this.hintsUsed*20)),e=this.totalLoops<=19?"gold":this.totalLoops<=26?"silver":"bronze",i=[];this.memoryCollected>=4&&i.push("All 4 Memory Fragments"),this.hintsUsed===0&&i.push("No Hints Used"),this.totalLoops<=19&&i.push("Par Loop Master"),this.result={attemptId:`loop-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,gameId:"loopline",completed:!0,score:t,durationMs:Math.round(this.elapsedMs),medal:e,collectiblesFound:this.memoryCollected,collectiblesTotal:4,loopsUsed:this.totalLoops,movesUsed:this.totalMoves,optionalObjectives:i,completedAt:Date.now(),summaryNote:`Cleared 8/8 rooms • ${this.totalLoops} loops • ${this.totalMoves} moves`},this.ctx.audio.playVictory(),this.ctx.onComplete(this.result)}mount(){window.addEventListener("keydown",this.onKeyDown)}start(){this.running=!0,this.paused=!1,this.pushHud()}pause(){this.paused=!0}resume(){this.paused=!1}restart(){this.totalLoops=0,this.totalMoves=0,this.memoryCollected=0,this.hintsUsed=0,this.elapsedMs=0,this.completed=!1,this.result=null,this.loadRoom(0,!0),this.running=!0,this.paused=!1}update(t){if(!this.running||this.paused)return;const e=Math.min(t,.1);this.time+=e,this.completed||(this.elapsedMs+=e*1e3);const i=1-Math.exp(-16*e);this.playerMesh&&this.playerMesh.position.lerp(this.playerTarget,i);for(let r=0;r<this.echoMeshes.length;r++)this.echoTargets[r]&&this.echoMeshes[r].position.lerp(this.echoTargets[r],i);const n=1-Math.exp(-10*e);for(const r of this.gateMeshes){const a=r.open?-.62:.6,c=r.open?0:.92;r.mesh.position.y+=(a-r.mesh.position.y)*n;const l=r.mesh.material;l.opacity+=(c-l.opacity)*n,r.open&&r.mesh.position.y<=-.58&&l.opacity<=.02?r.mesh.visible=!1:r.mesh.visible=!0}const s=1-Math.exp(-12*e);this.switchVisuals.forEach(r=>{if(r.active){const a=Math.sin(this.time*4.5+r.phase),c=1+.14*a;r.halo.scale.set(c,c,1),r.haloMat.opacity+=(.42+.24*a-r.haloMat.opacity)*s,r.halo.visible=!0}else if(r.halo.visible){r.haloMat.opacity+=(0-r.haloMat.opacity)*s;const a=r.halo.scale.x+(.94-r.halo.scale.x)*s;r.halo.scale.set(a,a,1),r.haloMat.opacity<.01&&(r.halo.visible=!1)}}),this.waterMesh&&this.waterMat&&(this.waterMesh.position.y=-2.2+Math.sin(this.time*.9)*.08,this.waterMat.emissiveIntensity=.16+Math.sin(this.time*1.6)*.05);for(const r of this.obelisks)r.mesh.position.y=r.baseY+Math.sin(this.time*r.speed+r.phase)*r.amp,r.mesh.rotation.y+=e*.025;this.exitMesh&&(this.exitMesh.rotation.z+=e*1.4),this.memoryMesh&&this.memoryMesh.visible&&(this.memoryMesh.rotation.y+=e*2,this.memoryMesh.position.y=.52+Math.sin(this.time*3)*.1)}pushHud(){this.ctx.onHudUpdate({title:"Loopline",objective:"Hold switches with recorded echoes (E) and move your explorer to the green exit.",roomLabel:`Room ${this.room.id}/${Rr.length} — ${this.room.name}`,metrics:[{label:"Actions",value:`${this.turn}/${this.room.actionLimit}`,accent:"#22d3ee"},{label:"Echoes",value:`${this.echoes.length}/${this.room.maxEchoes}`,accent:"#c084fc"},{label:"Loops",value:`${this.totalLoops}`},{label:"Memory",value:`${this.memoryCollected}/4`,accent:"#fde047"}],statusHint:"WASD: Move • Space: Wait • E: Spawn Echo • H: Hint • R: Reset",hintText:this.showHint?this.room.hint:void 0,touchControls:"loopline"})}getScene(){return this.scene}getCamera(){return this.camera}getResult(){return this.result}resize(t,e){this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix()}dispose(){window.removeEventListener("keydown",this.onKeyDown),this.sanctuaryGroup.traverse(t=>{t instanceof w&&(t.geometry.dispose(),Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose())})}}const Xe=4,ui=4,Je=7,Wn=5,Pr=[{name:"Slab 2×2",color:2282478,cells:[{x:0,y:0,z:0},{x:1,y:0,z:0},{x:0,y:0,z:1},{x:1,y:0,z:1}]},{name:"Bar 3",color:10980346,cells:[{x:0,y:0,z:0},{x:1,y:0,z:0},{x:2,y:0,z:0}]},{name:"Corner L",color:16498468,cells:[{x:0,y:0,z:0},{x:1,y:0,z:0},{x:0,y:0,z:1}]},{name:"Bar 4",color:3462041,cells:[{x:0,y:0,z:0},{x:1,y:0,z:0},{x:2,y:0,z:0},{x:3,y:0,z:0}]},{name:"Triad T",color:16478597,cells:[{x:0,y:0,z:0},{x:1,y:0,z:0},{x:2,y:0,z:0},{x:1,y:0,z:1}]},{name:"Core Duo",color:3718648,cells:[{x:0,y:0,z:0},{x:1,y:0,z:0}]},{name:"Tower 2",color:12616956,cells:[{x:0,y:0,z:0},{x:0,y:1,z:0},{x:1,y:0,z:0}]}],Ml=[0,0,0,0,3,1,2,0];function Rh(o){let t=1/0,e=1/0,i=1/0;for(const n of o)n.x<t&&(t=n.x),n.y<e&&(e=n.y),n.z<i&&(i=n.z);return o.map(n=>({x:n.x-t,y:n.y-e,z:n.z-i}))}function Rg(o,t){const e=o.map(({x:i,y:n,z:s})=>t==="y"?{x:-s,y:n,z:i}:t==="x"?{x:i,y:-s,z:n}:{x:-n,y:i,z:s});return Rh(e)}const vs=72;class Pg{id="cubestack";ctx;scene=new _n;camera;cellGroup=new ct;activeGroup=new ct;ghostGroup=new ct;particleGroup=new ct;floorRing;floorRingMat;tickRingLines=[];particleGeo=new B(.14,.14,.14);particles=[];pulseTime=0;grid=[];activeShape;activeCells=[];activeOrigin={x:1,y:5,z:1};nextIndex=0;pieceCounter=0;score=0;layersCleared=0;combo=0;dropTimer=0;dropInterval=1.15;elapsedMs=0;orbitAngle=Math.PI*.25;orbitPitch=.56;dragging=!1;lastX=0;lastY=0;running=!1;paused=!1;completed=!1;gameOver=!1;result=null;flashTimer=0;cubeFaceTex=bg();create(t){this.ctx=t,this.scene.background=new Lt(10148095),this.scene.fog=new wn(14480127,.015),this.camera=new Ae(48,window.innerWidth/window.innerHeight,.1,100);const e=new bn(14742270,16708551,1.15),i=new Ue(16774619,1.55);i.position.set(10,18,12);const n=new Ue(8246268,.75);n.position.set(-10,10,-10),this.scene.add(e,i,n);const s=new w(new B(Xe+.35,.24,ui+.35),new U({color:15857145,roughness:.28,metalness:.12}));s.position.set(0,-.14,0),this.scene.add(s);const r=new Oc(new B(Xe,Je,ui)),a=new To(r,new Ts({color:165063,transparent:!0,opacity:.72}));a.position.set(0,Je*.5,0),this.scene.add(a);const c=new U({color:165063,emissive:223649,emissiveIntensity:.18,metalness:.45,roughness:.28});[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([u,p])=>{const v=new w(new B(.12,Je+.1,.12),c);v.position.set(u*(Xe*.5+.06),Je*.5,p*(ui*.5+.06)),this.scene.add(v)});const l=Xe*.5+.04,h=ui*.5+.04;for(let u=1;u<Je;u++){const p=[new P(-l,u,-h),new P(l,u,-h),new P(l,u,h),new P(-l,u,h)],v=new xe().setFromPoints(p),g=new Ts({color:u===3||u===4?223649:165063,transparent:!0,opacity:u===3||u===4?.36:.22,depthWrite:!1}),m=new Dc(v,g);this.tickRingLines.push(m),this.scene.add(m)}const d=new Oe(3.2,3.31,64);this.floorRingMat=new ft({color:440020,side:ye,transparent:!0,opacity:.52,depthWrite:!1}),this.floorRing=new w(d,this.floorRingMat),this.floorRing.rotation.x=-Math.PI*.5,this.floorRing.position.set(0,-.22,0),this.scene.add(this.floorRing);for(let u=0;u<vs;u++){const p=new ft({color:561586,transparent:!0,opacity:0,depthWrite:!1}),v=new w(this.particleGeo,p);v.visible=!1,this.particleGroup.add(v),this.particles.push({mesh:v,mat:p,vx:0,vy:0,vz:0,life:0,maxLife:.6,active:!1})}const f=new Lu(Xe,Xe,165063,9741240);f.position.y=.01,this.scene.add(f),this.scene.add(this.cellGroup,this.ghostGroup,this.activeGroup,this.particleGroup),this.resetGame()}createEmptyGrid(){const t=[];for(let e=0;e<Je;e++){const i=[];for(let n=0;n<ui;n++)i.push(new Array(Xe).fill(null));t.push(i)}return t}pickNextIndex(){return this.pieceCounter<Ml.length?Ml[this.pieceCounter]:Math.floor(Math.random()*Pr.length)}cellToWorld(t){return new P(t.x-Xe*.5+.5,t.y+.5,t.z-ui*.5+.5)}canPlace(t,e){for(const i of t){const n=e.x+i.x,s=e.y+i.y,r=e.z+i.z;if(n<0||n>=Xe||r<0||r>=ui||s<0||s>=Je||this.grid[s][r][n]!==null)return!1}return!0}spawnPiece(){const t=this.nextIndex;this.pieceCounter+=1,this.nextIndex=this.pickNextIndex(),this.activeShape=Pr[t],this.activeCells=Rh(this.activeShape.cells.map(n=>({...n})));const e=Math.max(...this.activeCells.map(n=>n.y)),i={x:1,y:Je-1-e,z:1};if(this.canPlace(this.activeCells,i))this.activeOrigin=i;else{let n=!1;for(let s=0;s<ui&&!n;s++)for(let r=0;r<Xe&&!n;r++){const a={x:r,y:Je-1-e,z:s};this.canPlace(this.activeCells,a)&&(this.activeOrigin=a,n=!0)}if(!n){this.endGame();return}}this.rebuildVisuals()}tryMove(t,e,i){const n={x:this.activeOrigin.x+t,y:this.activeOrigin.y+e,z:this.activeOrigin.z+i};return this.canPlace(this.activeCells,n)?(this.activeOrigin=n,this.rebuildVisuals(),!0):!1}tryRotate(t){const e=Rg(this.activeCells,t),i=[{x:0,y:0,z:0},{x:-1,y:0,z:0},{x:1,y:0,z:0},{x:0,y:0,z:-1},{x:0,y:0,z:1},{x:0,y:-1,z:0}];for(const n of i){const s={x:this.activeOrigin.x+n.x,y:this.activeOrigin.y+n.y,z:this.activeOrigin.z+n.z};if(this.canPlace(e,s)){this.activeCells=e,this.activeOrigin=s,this.ctx.audio.playStep(),this.rebuildVisuals();return}}this.ctx.audio.playInvalid()}getGhostY(){let t=this.activeOrigin.y;for(;this.canPlace(this.activeCells,{x:this.activeOrigin.x,y:t-1,z:this.activeOrigin.z});)t-=1;return t}lockPiece(){for(const n of this.activeCells){const s=this.activeOrigin.x+n.x,r=this.activeOrigin.y+n.y,a=this.activeOrigin.z+n.z;r>=0&&r<Je&&(this.grid[r][a][s]=this.activeShape.color)}this.score+=this.activeCells.length*10,this.ctx.audio.playDrop();const t=[],e=[];let i=0;for(let n=0;n<Je;n++){let s=!0;for(let r=0;r<ui&&s;r++)for(let a=0;a<Xe&&s;a++)this.grid[n][r][a]===null&&(s=!1);s?(i+=1,e.push({y:n,color:this.grid[n][0][0]??3718648})):t.push(this.grid[n])}if(i>0){for(this.ctx.getSettings().reducedMotion||this.spawnClearBurst(e);t.length<Je;){const s=[];for(let r=0;r<ui;r++)s.push(new Array(Xe).fill(null));t.push(s)}this.grid=t,this.layersCleared+=i,this.combo+=1;const n=i*i*220+this.combo*50;if(this.score+=n,this.flashTimer=.25,this.dropInterval=Math.max(.55,1.15-this.layersCleared*.06),this.ctx.audio.playClear(i),this.ctx.onNotify(i>1?`DOUBLE+ CLEAR ×${i}! +${n}`:`Layer cleared! +${n}`,"success"),this.layersCleared>=Wn&&!this.completed){this.finishSuccess();return}}else this.combo=0;this.spawnPiece(),this.pushHud()}hardDrop(){const t=this.getGhostY();this.score+=Math.max(0,(this.activeOrigin.y-t)*6),this.activeOrigin.y=t,this.lockPiece()}spawnClearBurst(t){const e=Math.max(8,Math.floor(vs/Math.max(1,t.length)));let i=0;for(const n of t){const s=n.y+.5;for(let r=0;r<e;r++){let a=null;for(let d=0;d<vs;d++){const f=(i+d)%vs;if(!this.particles[f].active){a=this.particles[f],i=(f+1)%vs;break}}if(!a)return;const c=r/e*Math.PI*2+(Math.random()-.5)*.35,l=Xe*.48+Math.random()*.25,h=2.6+Math.random()*2.8;a.mesh.position.set(Math.cos(c)*l,s+(Math.random()-.5)*.3,Math.sin(c)*l),a.mesh.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,0),a.mesh.scale.setScalar(.85+Math.random()*.45),a.mat.color.setHex(r%3===0?16498468:n.color),a.mat.opacity=.95,a.vx=Math.cos(c)*h,a.vy=1.4+Math.random()*2.4,a.vz=Math.sin(c)*h,a.maxLife=.52+Math.random()*.28,a.life=a.maxLife,a.active=!0,a.mesh.visible=!0}}}resetParticles(){for(const t of this.particles)t.active=!1,t.life=0,t.mat.opacity=0,t.mesh.visible=!1}clearGroup(t){for(;t.children.length>0;){const e=t.children[0];t.remove(e),(e instanceof w||e instanceof To||e instanceof Dc)&&(e.geometry.dispose(),Array.isArray(e.material)?e.material.forEach(i=>i.dispose()):e.material.dispose())}}rebuildVisuals(){this.clearGroup(this.cellGroup),this.clearGroup(this.activeGroup),this.clearGroup(this.ghostGroup);const t=new B(.92,.92,.92);for(let e=0;e<Je;e++)for(let i=0;i<ui;i++)for(let n=0;n<Xe;n++){const s=this.grid[e][i][n];if(s===null)continue;const r=new w(t.clone(),new U({map:this.cubeFaceTex,color:s,emissive:s,emissiveIntensity:this.flashTimer>0?.72:.08,roughness:.2,metalness:.22}));r.position.copy(this.cellToWorld({x:n,y:e,z:i})),this.cellGroup.add(r)}if(t.dispose(),!this.gameOver&&!this.completed){const e=this.getGhostY(),i=new Lt(this.activeShape.color).multiplyScalar(.68);for(const n of this.activeCells){const s=new w(new B(.93,.93,.93),new U({map:this.cubeFaceTex,color:this.activeShape.color,emissive:this.activeShape.color,emissiveIntensity:.16,roughness:.16,metalness:.25}));s.position.copy(this.cellToWorld({x:this.activeOrigin.x+n.x,y:this.activeOrigin.y+n.y,z:this.activeOrigin.z+n.z})),this.activeGroup.add(s);const r=this.cellToWorld({x:this.activeOrigin.x+n.x,y:e+n.y,z:this.activeOrigin.z+n.z}),a=new w(new B(.88,.88,.88),new ft({color:this.activeShape.color,transparent:!0,opacity:.18,depthWrite:!1}));a.position.copy(r),this.ghostGroup.add(a);const c=new B(.91,.91,.91),l=new Oc(c);c.dispose();const h=new To(l,new Ts({color:i,transparent:!0,opacity:.92,depthWrite:!1}));h.position.copy(r),this.ghostGroup.add(h)}}}resetGame(){this.grid=this.createEmptyGrid(),this.score=0,this.layersCleared=0,this.combo=0,this.pieceCounter=0,this.dropTimer=0,this.dropInterval=1.15,this.elapsedMs=0,this.completed=!1,this.gameOver=!1,this.result=null,this.flashTimer=0,this.resetParticles(),this.nextIndex=this.pickNextIndex(),this.spawnPiece(),this.updateCamera()}finishSuccess(){this.completed=!0;const t=this.score>=1400?"gold":this.score>=900?"silver":"bronze",e=[];this.combo>=2&&e.push("Combo Chain"),this.score>=1400&&e.push("Gold Score Target"),this.result={attemptId:`cube-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,gameId:"cubestack",completed:!0,score:this.score,durationMs:Math.round(this.elapsedMs),medal:t,collectiblesFound:this.layersCleared,collectiblesTotal:Wn,layersCleared:this.layersCleared,optionalObjectives:e,completedAt:Date.now(),summaryNote:`Cleared ${this.layersCleared} layers • Score ${this.score}`},this.rebuildVisuals(),this.ctx.audio.playVictory(),this.ctx.onComplete(this.result)}endGame(){this.gameOver=!0,this.result={attemptId:`cube-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,gameId:"cubestack",completed:!1,score:this.score,durationMs:Math.round(this.elapsedMs),medal:"none",collectiblesFound:this.layersCleared,collectiblesTotal:Wn,layersCleared:this.layersCleared,optionalObjectives:[],completedAt:Date.now(),summaryNote:`Chamber full • ${this.layersCleared}/${Wn} layers cleared`},this.rebuildVisuals(),this.ctx.audio.playInvalid(),this.ctx.onComplete(this.result)}triggerAction(t){this.paused||this.completed||this.gameOver||(t==="left"?this.tryMove(-1,0,0):t==="right"?this.tryMove(1,0,0):t==="back"?this.tryMove(0,0,-1):t==="forward"?this.tryMove(0,0,1):t==="rotY"?this.tryRotate("y"):t==="rotX"?this.tryRotate("x"):t==="rotZ"?this.tryRotate("z"):t==="drop"?this.hardDrop():t==="soft"&&(this.tryMove(0,-1,0)||this.lockPiece()))}onKeyDown=t=>{this.paused||!this.running||this.completed||this.gameOver||(t.code==="ArrowLeft"||t.code==="KeyA"?(t.preventDefault(),this.tryMove(-1,0,0)):t.code==="ArrowRight"||t.code==="KeyD"?(t.preventDefault(),this.tryMove(1,0,0)):t.code==="ArrowUp"||t.code==="KeyW"?(t.preventDefault(),this.tryMove(0,0,-1)):t.code==="ArrowDown"||t.code==="KeyS"?(t.preventDefault(),this.tryMove(0,0,1)):t.code==="KeyQ"||t.code==="KeyE"?t.repeat||this.tryRotate("y"):t.code==="KeyZ"?t.repeat||this.tryRotate("x"):t.code==="KeyX"?t.repeat||this.tryRotate("z"):t.code==="KeyC"?this.tryMove(0,-1,0)||this.lockPiece():t.code==="Space"&&!t.repeat?(t.preventDefault(),this.hardDrop()):t.code==="KeyR"&&!t.repeat&&this.restart())};onPointerDown=t=>{this.paused||!this.running||(this.dragging=!0,this.lastX=t.clientX,this.lastY=t.clientY)};onPointerMove=t=>{this.dragging&&(this.orbitAngle-=(t.clientX-this.lastX)*.008,this.orbitPitch=Qt.clamp(this.orbitPitch+(t.clientY-this.lastY)*.006,.25,1.2),this.lastX=t.clientX,this.lastY=t.clientY,this.updateCamera())};onPointerUp=()=>{this.dragging=!1};updateCamera(){this.camera.position.set(Math.sin(this.orbitAngle)*Math.cos(this.orbitPitch)*12.2,2.8+Math.sin(this.orbitPitch)*12.2,Math.cos(this.orbitAngle)*Math.cos(this.orbitPitch)*12.2),this.camera.lookAt(0,2.7,0)}mount(){window.addEventListener("keydown",this.onKeyDown),this.ctx.canvas.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp)}start(){this.running=!0,this.paused=!1,this.pushHud()}pause(){this.paused=!0,this.dragging=!1}resume(){this.paused=!1}restart(){this.resetGame(),this.running=!0,this.paused=!1,this.pushHud()}update(t){if(!this.running||this.paused)return;if(this.ctx.getSettings().reducedMotion)this.floorRingMat.opacity=.52,this.floorRing.scale.setScalar(1);else{this.pulseTime+=t;const i=Math.sin(this.pulseTime*2.2);this.floorRingMat.opacity=.48+i*.16,this.floorRing.scale.setScalar(1+i*.016)}for(const i of this.particles){if(!i.active)continue;if(i.life-=t,i.life<=0){i.active=!1,i.mesh.visible=!1,i.mat.opacity=0;continue}const n=i.life/i.maxLife;i.vy-=6.5*t,i.mesh.position.x+=i.vx*t,i.mesh.position.y+=i.vy*t,i.mesh.position.z+=i.vz*t,i.mesh.rotation.x+=4.2*t,i.mesh.rotation.y+=3.6*t,i.mesh.scale.setScalar(Math.max(.15,n)),i.mat.opacity=n*.95}this.completed||this.gameOver||(this.elapsedMs+=t*1e3,this.flashTimer>0&&(this.flashTimer=Math.max(0,this.flashTimer-t),this.flashTimer===0&&this.rebuildVisuals()),this.dropTimer+=t,this.dropTimer>=this.dropInterval&&(this.dropTimer=0,this.tryMove(0,-1,0)||this.lockPiece()))}pushHud(){this.ctx.onHudUpdate({title:"Cube Stack",objective:`Fill complete 4×4 horizontal layers to clear ${Wn} layers.`,metrics:[{label:"Score",value:`${this.score}`,accent:"#fbbf24"},{label:"Layers",value:`${this.layersCleared}/${Wn}`,accent:"#34d399"},{label:"Next",value:Pr[this.nextIndex].name,accent:"#22d3ee"}],statusHint:"Arrows/WASD: Move • Q/E: Rot Y • Z/X: Rot X/Z • Space: Drop",touchControls:"cubestack"})}getScene(){return this.scene}getCamera(){return this.camera}getResult(){return this.result}resize(t,e){this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix()}dispose(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("pointerup",this.onPointerUp),this.clearGroup(this.cellGroup),this.clearGroup(this.activeGroup),this.clearGroup(this.ghostGroup);for(const t of this.particles)t.mat.dispose();this.particles=[],this.particleGeo.dispose(),this.floorRing.geometry.dispose(),this.floorRingMat.dispose();for(const t of this.tickRingLines)t.geometry.dispose(),t.material.dispose();this.tickRingLines=[]}}const _e=8.4,je=-11.2,cn=9.4,Xi=7.35,ln=3.5,Cr=.46,ys=.88,Cg=14.5,Le=.44,Lr=11.8,wl=20.5,Lg=1/120,_l=4,gi=.72,xs=1.68,hn=2.6,Ig=96,Dg=14,Ms=3;function Ug(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),i=e.createLinearGradient(0,0,256,256);i.addColorStop(0,"#06b6d4"),i.addColorStop(.5,"#0891b2"),i.addColorStop(1,"#0ea5e9"),e.fillStyle=i,e.fillRect(0,0,256,256);for(let s=0;s<42;s++){const r=Math.random()*256,a=Math.random()*256,c=10+Math.random()*28;e.strokeStyle=`rgba(224, 247, 255, ${.08+Math.random()*.14})`,e.lineWidth=2+Math.random()*2,e.beginPath(),e.ellipse(r,a,c*1.4,c*.55,(Math.random()-.5)*.6,0,Math.PI*2),e.stroke()}const n=new Ee(t);return n.wrapS=n.wrapT=fe,n.repeat.set(8,8),n.colorSpace=te,n}function zg(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.fillStyle="#f8fafc",e.fillRect(0,0,512,512);for(let s=0;s<18;s++){e.strokeStyle=`rgba(148, 163, 184, ${.07+Math.random()*.06})`,e.lineWidth=1.5+Math.random()*3,e.beginPath();const r=Math.random()*512;e.moveTo(0,r),e.bezierCurveTo(512*.3,r+(Math.random()-.5)*60,512*.7,r+(Math.random()-.5)*60,512,r+(Math.random()-.5)*40),e.stroke()}e.strokeStyle="rgba(6, 182, 212, 0.22)",e.lineWidth=2;const i=64;for(let s=0;s<=512;s+=i)e.beginPath(),e.moveTo(s,0),e.lineTo(s,512),e.stroke(),e.beginPath(),e.moveTo(0,s),e.lineTo(512,s),e.stroke();const n=new Ee(t);return n.wrapS=n.wrapT=fe,n.repeat.set(2,2.5),n.colorSpace=te,n}class Ng{id="bounce";ctx;scene=new _n;camera;targetGroup=new ct;particleGroup=new ct;cloudGroup=new ct;oceanMesh;oceanTex;deckTex;arenaGridTex;paddleGroup=new ct;paddleCoreMat;paddleX=0;paddleTilt=0;paddleRecoil=0;orbGroup=new ct;orbCoreMat;orbHaloMat;orbShadow;orbPos=new P(0,gi,Xi-.95);orbVel=new P(0,0,0);orbSpeed=Lr;orbLaunched=!1;orbSpin=0;targetOrbY=gi;orbTrail=[];trailTimer=0;trailIndex=0;targets=[];totalTargets=0;targetsDestroyed=0;particles=[];particleGeo=new De(.16,0);trailGeo=new me(.28,8,8);bumperFlashes={};missLineMat;keys=new Set;touchDir=0;dragging=!1;dragPointerId=null;dragLastX=0;lives=Ms;score=0;combo=0;maxCombo=0;elapsedMs=0;animTime=0;shakeTimer=0;shakeAmp=0;bounceCooldown=0;aimAngle=0;attemptCounter=0;lastResultSentAttempt="";running=!1;paused=!1;disposed=!1;completed=!1;gameOver=!1;result=null;raycaster=new vh;groundPlane=new Ci(new P(0,1,0),-gi);hitPoint=new P;prismGeo=new De(.72,0);bonusGeo=new B(1.45,.72,.92);create(t){this.ctx=t,this.scene.background=new Lt(7654399),this.scene.fog=new wn(13496063,.0115),this.camera=new Ae(48,Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),.1,240),this.camera.position.set(0,17.6,18.8),this.camera.lookAt(0,.4,-.8);const e=new bn(14742270,3718648,1.25),i=new Ue(16775132,1.75);i.position.set(14,26,16);const n=new Ue(6809849,.85);n.position.set(-16,12,-14);const s=new Ue(16698835,.42);s.position.set(12,8,-18),this.scene.add(e,i,n,s),this.oceanTex=Ug(),this.deckTex=Ah(),this.arenaGridTex=zg(),this.buildEnvironment(),this.buildArena(),this.buildPaddle(),this.buildOrbAndTrail(),this.buildParticlePool(),this.scene.add(this.targetGroup),this.scene.add(this.particleGroup),this.scene.add(this.cloudGroup),this.resetMatchState(),this.pushHud()}buildEnvironment(){const t=new he(240,240,1,1),e=new U({map:this.oceanTex,color:959977,roughness:.24,metalness:.12});this.oceanMesh=new w(t,e),this.oceanMesh.rotation.x=-Math.PI/2,this.oceanMesh.position.y=-6,this.scene.add(this.oceanMesh);const i=new Oe(15.5,17.8,48),n=new ft({color:14743551,transparent:!0,opacity:.42,side:ye}),s=new w(i,n);s.rotation.x=-Math.PI/2,s.position.set(0,-5.88,-1),this.scene.add(s);const r=[16708551,14482663,14742270,16770278],a=[[-34,-26,8.5,4.2],[36,-24,9.2,4.8],[-26,-42,11,6.2],[28,-46,10.5,5.6],[0,-54,14,3.8]];for(let d=0;d<a.length;d++){const[f,u,p,v]=a[d],g=new w(new _t(p*.65,p,v,7),new U({color:r[d%r.length],roughness:.85,metalness:.02}));g.position.set(f,-6+v*.5-.2,u),this.scene.add(g)}const c=new U({color:16777215,roughness:.9,metalness:0,emissive:14742270,emissiveIntensity:.16}),l=new me(2.1,10,8),h=[[-24,10,-28,1.2],[22,12,-32,1.35],[-8,14,-40,1.5],[30,8,-16,1],[-32,9,-12,1.05]];for(const[d,f,u,p]of h){const v=new ct;for(let g=-1;g<=1;g++){const m=new w(l,c);m.position.set(g*1.9,g===0?.55:0,g%2*.4),m.scale.set(g===0?1.2:.9,.72,.9),v.add(m)}v.position.set(d,f,u),v.scale.setScalar(p),this.cloudGroup.add(v)}}buildArena(){const t=_e*2,e=cn-je,i=(je+cn)*.5,n=new U({map:this.deckTex.map,bumpMap:this.deckTex.bumpMap,bumpScale:.08,color:16777215,roughness:.42,metalness:.06}),s=new w(new B(t+2.8,1.4,e+2.6),n);s.position.set(0,-.95,i),this.scene.add(s);const r=new w(new _t(13.2,7.6,5.2,8),new U({color:15721940,roughness:.85,metalness:.02}));r.rotation.y=Math.PI/8,r.position.set(0,-3.7,i),this.scene.add(r);const a=new U({map:this.arenaGridTex,color:16777215,roughness:.28,metalness:.08}),c=new w(new he(t,e),a);c.rotation.x=-Math.PI/2,c.position.set(0,-.02,i),this.scene.add(c);const l=new w(new he(t-.8,5.6),new ft({color:2282478,transparent:!0,opacity:.08}));l.rotation.x=-Math.PI/2,l.position.set(0,.01,-5.8),this.scene.add(l);const h=new U({color:16317180,roughness:.32,metalness:.1}),d=(N,F=440020)=>{const X=new U({color:F,emissive:F,emissiveIntensity:.42,roughness:.2,metalness:.25});return this.bumperFlashes[N]={mat:X,baseIntensity:.42,timer:0},X},f=.72,u=1.25,p=new w(new B(f,u,e+.8),h);p.position.set(-_e-f*.5,u*.5-.1,i),this.scene.add(p);const v=new w(new B(.24,.42,e-.4),d("left",440020));v.position.set(-_e-.06,.58,i+.1),this.scene.add(v);const g=new w(new B(f,u,e+.8),h);g.position.set(_e+f*.5,u*.5-.1,i),this.scene.add(g);const m=new w(new B(.24,.42,e-.4),d("right",440020));m.position.set(_e+.06,.58,i+.1),this.scene.add(m);const M=new w(new B(t+f*2,u+.45,f),h);M.position.set(0,(u+.45)*.5-.1,je-f*.5),this.scene.add(M);const x=new w(new B(t-.2,.46,.24),d("back",2282478));x.position.set(0,.65,je-.06),this.scene.add(x);const y=Math.hypot(hn,hn)+.15,T=new B(y,.85,.42),R=new w(T,d("cornerL",1357990));R.position.set(-_e+hn*.5,.56,je+hn*.5),R.rotation.y=Math.PI/4,this.scene.add(R);const L=new w(T,d("cornerR",1357990));L.position.set(_e-hn*.5,.56,je+hn*.5),L.rotation.y=-Math.PI/4,this.scene.add(L),this.missLineMat=new ft({color:16478597,transparent:!0,opacity:.45});const C=new w(new B(t,.08,.2),this.missLineMat);C.position.set(0,.04,cn-.2),this.scene.add(C);const S=new _t(.42,.52,2.35,12),_=new me(.32,12,10),E=new U({color:6809849,emissive:440020,emissiveIntensity:.85,roughness:.2}),z=[[-_e-.45,je-.45],[_e+.45,je-.45],[-_e-.45,cn+.1],[_e+.45,cn+.1]];for(const[N,F]of z){const X=new w(S,h);X.position.set(N,1.05,F),this.scene.add(X);const W=new w(_,E);W.position.set(N,2.4,F),this.scene.add(W)}}buildPaddle(){const t=new U({color:16317180,roughness:.22,metalness:.35}),e=new w(new B(ln,Cr,ys),t);this.paddleGroup.add(e),this.paddleCoreMat=new U({color:2282478,emissive:440020,emissiveIntensity:.8,roughness:.15,metalness:.3});const i=new w(new B(ln-.24,Cr*.56,.2),this.paddleCoreMat);i.position.set(0,.04,-ys*.46),this.paddleGroup.add(i);const n=new U({color:16498468,emissive:16096779,emissiveIntensity:.45,roughness:.25,metalness:.5}),s=new B(.28,Cr+.06,ys+.08),r=new w(s,n);r.position.x=-ln*.5+.08;const a=new w(s,n);a.position.x=ln*.5-.08,this.paddleGroup.add(r,a);const c=new w(new he(ln+.6,ys+.6),new ft({color:440020,transparent:!0,opacity:.25}));c.rotation.x=-Math.PI/2,c.position.y=-.34,this.paddleGroup.add(c),this.paddleGroup.position.set(0,.46,Xi),this.scene.add(this.paddleGroup)}buildOrbAndTrail(){this.orbCoreMat=new U({color:16776171,emissive:440020,emissiveIntensity:1.15,roughness:.1,metalness:.2});const t=new w(new me(Le,20,20),this.orbCoreMat);this.orbGroup.add(t);const e=new w(new ae(Le*1.15,.065,8,24),new U({color:16638023,emissive:16096779,emissiveIntensity:.7,roughness:.2,metalness:.6}));e.rotation.x=Math.PI*.35,this.orbGroup.add(e),this.orbHaloMat=new ft({color:6809849,transparent:!0,opacity:.32,blending:Yi,depthWrite:!1});const i=new w(new me(Le*1.55,14,14),this.orbHaloMat);this.orbGroup.add(i),this.scene.add(this.orbGroup),this.orbShadow=new w(new Ye(Le*1.05,16),new ft({color:805486,transparent:!0,opacity:.26})),this.orbShadow.rotation.x=-Math.PI/2,this.orbShadow.position.y=.025,this.scene.add(this.orbShadow);for(let n=0;n<Dg;n++){const s=new ft({color:2282478,transparent:!0,opacity:0,blending:Yi,depthWrite:!1}),r=new w(this.trailGeo,s);r.visible=!1,this.scene.add(r),this.orbTrail.push({mesh:r,mat:s})}}buildParticlePool(){for(let t=0;t<Ig;t++){const e=new ft({color:16777215,transparent:!0,opacity:0}),i=new w(this.particleGeo,e);i.visible=!1,this.particleGroup.add(i),this.particles.push({mesh:i,mat:e,vx:0,vy:0,vz:0,life:0,maxLife:.5,active:!1})}}clearTargets(){for(const t of this.targets)this.targetGroup.remove(t.mesh),t.bodyMat.dispose();this.targets=[]}spawnTargets(){this.clearTargets();const t=[440020,1096065,16020150,3718648,16486972],e=[11032055,16007006,3003583,16436245];let i=0;const n=[-3.2,-5];for(let r=0;r<n.length;r++){const a=n[r];for(let c=0;c<5;c++){const l=(c-2)*2.75,h=t[(c+r*2)%t.length];this.addPrismTarget(i++,l,gi,a,0,!1,h,45,0,0)}}const s=[-6.95,-8.8];for(let r=0;r<s.length;r++){const a=s[r];for(let c=0;c<4;c++){const l=(c-1.5)*3.15,h=e[(c+r)%e.length];this.addPrismTarget(i++,l,xs,a,1,!1,h,60,0,0)}}this.addPrismTarget(i++,-2.8,gi+.12,-1.15,0,!0,16498468,125,3.8,1.55),this.addPrismTarget(i++,2.8,xs+.08,-10.05,1,!0,16478597,125,4.4,-1.85),this.totalTargets=this.targets.length,this.targetsDestroyed=0}addPrismTarget(t,e,i,n,s,r,a,c,l,h){const d=new ct,f=new U({color:a,emissive:a,emissiveIntensity:r?.68:.38,roughness:.18,metalness:.25}),u=new w(r?this.bonusGeo:this.prismGeo,f);r||u.scale.set(1.25,.85,.92),d.add(u);const p=Math.max(.15,i-.15),v=new w(new _t(.045,.045,p,6),new ft({color:a,transparent:!0,opacity:r?.42:.22}));if(v.position.y=-p*.5-.1,d.add(v),r||s===1){const g=new w(new ae(r?.82:.64,.045,6,18),new ft({color:r?16707722:16777215,transparent:!0,opacity:r?.72:.38}));g.rotation.x=Math.PI/2,d.add(g)}d.position.set(e,i,n),this.targetGroup.add(d),this.targets.push({id:t,mesh:d,bodyMat:f,x:e,y:i,z:n,hx:r?.86:.82,hy:.78,hz:r?.58:.66,tier:s,isBonus:r,alive:!0,baseX:e,moveAmp:l,moveSpeed:h,movePhase:t*1.1,bobPhase:t*.65,points:c,color:a})}resetMatchState(){this.lives=Ms,this.score=0,this.combo=0,this.maxCombo=0,this.elapsedMs=0,this.completed=!1,this.gameOver=!1,this.result=null,this.paddleX=0,this.paddleTilt=0,this.paddleRecoil=0,this.touchDir=0,this.bounceCooldown=0,this.aimAngle=.22,this.attemptCounter+=1,this.spawnTargets(),this.parkOrbOnPaddle(),this.hideAllTrail()}parkOrbOnPaddle(){this.orbLaunched=!1,this.orbSpeed=Lr,this.targetOrbY=gi,this.orbPos.set(this.paddleX,gi,Xi-.92),this.orbVel.set(0,0,0),this.orbGroup.position.copy(this.orbPos),this.orbShadow.position.set(this.orbPos.x,.025,this.orbPos.z)}hideAllTrail(){for(const t of this.orbTrail)t.mesh.visible=!1,t.mat.opacity=0}launchOrb(){if(this.orbLaunched||this.completed||this.gameOver||this.paused)return;this.orbLaunched=!0;const e=Math.max(-.55,Math.min(.55,this.paddleX/_e))*.55+(this.aimAngle>=0?.22:-.22);this.aimAngle=-this.aimAngle,this.orbSpeed=Lr,this.orbVel.set(Math.sin(e)*this.orbSpeed,0,-Math.cos(e)*this.orbSpeed),this.targetOrbY=gi,this.paddleRecoil=.28,this.ctx.audio.playDash(),this.emitBurst(this.orbPos.x,this.orbPos.y,this.orbPos.z,6809849,10,4.5),this.pushHud()}mount(){window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),this.ctx.canvas.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp)}start(){this.running=!0,this.paused=!1,this.pushHud()}pause(){this.paused=!0}resume(){this.paused=!1}restart(){this.resetMatchState(),this.running=!0,this.paused=!1,this.pushHud()}triggerAction(t){t==="left"?this.touchDir=-1:t==="right"?this.touchDir=1:t==="stop"?this.touchDir=0:t==="launch"&&this.launchOrb()}onKeyDown=t=>{const e=t.key.toLowerCase();["arrowleft","arrowright"," "].includes(e)&&t.preventDefault(),this.keys.add(e),!(!this.running||this.paused)&&(e===" "?this.launchOrb():e==="r"&&this.restart())};onKeyUp=t=>{this.keys.delete(t.key.toLowerCase())};onPointerDown=t=>{!this.running||this.paused||this.completed||this.gameOver||(this.dragging=!0,this.dragPointerId=t.pointerId,this.dragLastX=t.clientX,this.movePaddleToPointer(t.clientX,t.clientY))};onPointerMove=t=>{if(!this.dragging||this.dragPointerId!==null&&t.pointerId!==this.dragPointerId||!this.running||this.paused)return;const e=t.clientX-this.dragLastX;this.dragLastX=t.clientX,this.movePaddleToPointer(t.clientX,t.clientY)||this.setPaddleX(this.paddleX+e*.035)};onPointerUp=t=>{(this.dragPointerId===null||t.pointerId===this.dragPointerId)&&(this.dragging=!1,this.dragPointerId=null)};movePaddleToPointer(t,e){const i=this.ctx.canvas.getBoundingClientRect();if(i.width<=0||i.height<=0)return!1;const n=(t-i.left)/i.width*2-1,s=-((e-i.top)/i.height*2-1);return this.raycaster.setFromCamera(new lt(n,s),this.camera),this.raycaster.ray.intersectPlane(this.groundPlane,this.hitPoint)?(this.setPaddleX(this.hitPoint.x),!0):!1}setPaddleX(t){const e=_e-ln*.5-.14,i=Math.max(-e,Math.min(e,t)),n=i-this.paddleX;this.paddleX=i,this.paddleTilt=Qt.clamp(-n*.5,-.22,.22),this.orbLaunched||(this.orbPos.x=this.paddleX)}emitBurst(t,e,i,n,s,r){if(this.ctx.getSettings().reducedMotion)return;let a=0;for(let c=0;c<this.particles.length&&a<s;c++){const l=this.particles[c];if(l.active)continue;l.active=!0,l.life=0,l.maxLife=.34+Math.random()*.28,l.mat.color.setHex(n),l.mat.opacity=1,l.mesh.visible=!0,l.mesh.position.set(t,e,i),l.mesh.scale.setScalar(.85+Math.random()*.7);const h=Math.random()*Math.PI*2,d=r*(.45+Math.random()*.75);l.vx=Math.cos(h)*d,l.vy=1.6+Math.random()*3.8,l.vz=Math.sin(h)*d,a++}}flashBumper(t){const e=this.bumperFlashes[t];e&&(e.timer=.22,e.mat.emissiveIntensity=1.85)}triggerShake(t,e=.14){this.ctx.getSettings().reducedMotion||(this.shakeAmp=Math.max(this.shakeAmp,t),this.shakeTimer=Math.max(this.shakeTimer,e))}normalizeOrbSpeed(){const t=Math.hypot(this.orbVel.x,this.orbVel.z);if(t<1e-4){this.orbVel.set(.25*this.orbSpeed,0,-.97*this.orbSpeed);return}const e=this.orbSpeed*.34;let i=this.orbVel.x/t*this.orbSpeed,n=this.orbVel.z/t*this.orbSpeed;if(Math.abs(n)<e){n=(n>=0?1:-1)*e;const r=Math.sqrt(Math.max(.01,this.orbSpeed*this.orbSpeed-n*n));i=(i>=0?1:-1)*r}this.orbVel.x=i,this.orbVel.z=n}stepPhysics(t){let e=this.touchDir;this.keys.has("a")||this.keys.has("arrowleft")?e=-1:(this.keys.has("d")||this.keys.has("arrowright"))&&(e=1),e!==0&&this.setPaddleX(this.paddleX+e*Cg*t);for(const p of this.targets)if(p.alive&&p.moveAmp>0){p.movePhase+=p.moveSpeed*t,p.x=p.baseX+Math.sin(p.movePhase)*p.moveAmp;const v=_e-p.hx-.55;p.x>v&&(p.x=v),p.x<-v&&(p.x=-v)}if(!this.orbLaunched||this.completed||this.gameOver)return;this.bounceCooldown=Math.max(0,this.bounceCooldown-t),this.orbPos.x+=this.orbVel.x*t,this.orbPos.z+=this.orbVel.z*t,this.orbPos.y=Qt.lerp(this.orbPos.y,this.targetOrbY,Math.min(1,t*8.5)),this.orbSpin+=t*(4+this.orbSpeed*.45),this.orbPos.x-Le<-_e?(this.orbPos.x=-_e+Le,this.orbVel.x=Math.abs(this.orbVel.x),this.flashBumper("left"),this.emitBurst(-_e,this.orbPos.y,this.orbPos.z,2282478,6,3.2),this.ctx.audio.playStep()):this.orbPos.x+Le>_e&&(this.orbPos.x=_e-Le,this.orbVel.x=-Math.abs(this.orbVel.x),this.flashBumper("right"),this.emitBurst(_e,this.orbPos.y,this.orbPos.z,2282478,6,3.2),this.ctx.audio.playStep()),this.orbPos.z-Le<je&&(this.orbPos.z=je+Le,this.orbVel.z=Math.abs(this.orbVel.z),this.targetOrbY=xs,this.flashBumper("back"),this.emitBurst(this.orbPos.x,this.orbPos.y,je,6809849,8,3.8),this.ctx.audio.playStep());const i=Math.SQRT1_2,n=(this.orbPos.x- -_e+(this.orbPos.z-je))*i,s=hn*i+Le;if(n<s){const p=s-n;this.orbPos.x+=i*p,this.orbPos.z+=i*p;const v=this.orbVel.x*i+this.orbVel.z*i;v<0&&(this.orbVel.x-=2*v*i,this.orbVel.z-=2*v*i,this.normalizeOrbSpeed(),this.flashBumper("cornerL"),this.emitBurst(this.orbPos.x,this.orbPos.y,this.orbPos.z,3003583,9,4.2),this.ctx.audio.playSwitch())}const r=(_e-this.orbPos.x+(this.orbPos.z-je))*i;if(r<s){const p=s-r;this.orbPos.x-=i*p,this.orbPos.z+=i*p;const v=-this.orbVel.x*i+this.orbVel.z*i;v<0&&(this.orbVel.x+=2*v*i,this.orbVel.z-=2*v*i,this.normalizeOrbSpeed(),this.flashBumper("cornerR"),this.emitBurst(this.orbPos.x,this.orbPos.y,this.orbPos.z,3003583,9,4.2),this.ctx.audio.playSwitch())}const a=ln*.5,c=ys*.5,l=Qt.clamp(this.orbPos.x,this.paddleX-a,this.paddleX+a),h=Qt.clamp(this.orbPos.z,Xi-c,Xi+c),d=this.orbPos.x-l,f=this.orbPos.z-h;if(d*d+f*f<=Le*Le&&this.orbVel.z>0&&this.bounceCooldown<=0){this.bounceCooldown=.08,this.orbPos.z=Xi-c-Le;const p=Qt.clamp((this.orbPos.x-this.paddleX)/a,-1,1),g=p*1.08;this.orbSpeed=Math.min(wl,this.orbSpeed+.28+Math.abs(p)*.22),this.orbVel.x=Math.sin(g)*this.orbSpeed,this.orbVel.z=-Math.cos(g)*this.orbSpeed,this.normalizeOrbSpeed(),this.targetOrbY=Math.abs(p)>.45?xs:gi,this.combo=0,this.paddleRecoil=.34,this.paddleCoreMat.emissiveIntensity=1.9,this.ctx.audio.playLand(),this.emitBurst(this.orbPos.x,this.orbPos.y,Xi-c,16638023,10,4.4),this.pushHud()}for(const p of this.targets){if(!p.alive)continue;const v=Qt.clamp(this.orbPos.x,p.x-p.hx,p.x+p.hx),g=Qt.clamp(this.orbPos.y,p.y-p.hy,p.y+p.hy),m=Qt.clamp(this.orbPos.z,p.z-p.hz,p.z+p.hz),M=this.orbPos.x-v,x=this.orbPos.y-g,y=this.orbPos.z-m;if(M*M+x*x+y*y<=Le*Le){const R=p.hx+Le-Math.abs(this.orbPos.x-p.x),L=p.hz+Le-Math.abs(this.orbPos.z-p.z);R<L?(this.orbVel.x=this.orbPos.x<p.x?-Math.abs(this.orbVel.x):Math.abs(this.orbVel.x),this.orbPos.x+=this.orbPos.x<p.x?-R:R):(this.orbVel.z=this.orbPos.z<p.z?-Math.abs(this.orbVel.z):Math.abs(this.orbVel.z),this.orbPos.z+=this.orbPos.z<p.z?-L:L),this.normalizeOrbSpeed(),this.destroyTarget(p);break}}this.orbPos.z>cn&&this.handleOrbMissed()}destroyTarget(t){t.alive=!1,t.mesh.visible=!1,this.targetsDestroyed++,this.combo++,this.maxCombo=Math.max(this.maxCombo,this.combo);const e=Math.min(this.combo-1,6)*(t.isBonus?20:18),i=t.points+e;this.score+=i,this.orbSpeed=Math.min(wl,this.orbSpeed+(t.isBonus?.35:.14)),this.normalizeOrbSpeed(),this.targetOrbY=t.tier===0?xs:gi,this.emitBurst(t.x,t.y,t.z,t.color,t.isBonus?20:14,t.isBonus?6.8:5.2),this.triggerShake(t.isBonus?.22:.1,.12),this.combo>=3||t.isBonus?(this.ctx.audio.playClear(this.combo),this.ctx.onNotify(t.isBonus?`Bonus Prism! +${i} pts`:`${this.combo}× Combo! +${i}`,"success")):this.ctx.audio.playPickup(),this.targetsDestroyed>=this.totalTargets?this.finishRun(!0):this.pushHud()}handleOrbMissed(){this.lives--,this.combo=0,this.ctx.audio.playInvalid(),this.triggerShake(.28,.2),this.emitBurst(this.orbPos.x,.4,cn-.3,16478597,16,4.8),this.hideAllTrail(),this.lives<=0?this.finishRun(!1):(this.parkOrbOnPaddle(),this.ctx.onNotify(`Orb lost! ${this.lives} left — press Space to launch`,"warn"),this.pushHud())}finishRun(t){if(this.completed||this.gameOver)return;t?(this.completed=!0,this.score+=this.lives*100,this.ctx.audio.playVictory(),this.emitBurst(0,1.4,-4,16638023,26,7.5)):this.gameOver=!0;const e=t?this.score>=1400?"gold":this.score>=900?"silver":"bronze":"none",i=[];this.maxCombo>=4&&i.push(`Chain ${this.maxCombo}× prism combo`),t&&this.lives===Ms&&i.push("Flawless — all 3 orbs kept"),this.targets.filter(s=>s.isBonus&&!s.alive).length===2&&i.push("Both moving bonus prisms cleared");const n=`bounce-${this.attemptCounter}-${Date.now()}`;this.result={attemptId:n,gameId:"bounce",completed:t,score:Math.round(this.score),durationMs:Math.round(this.elapsedMs),medal:e,collectiblesFound:this.targetsDestroyed,collectiblesTotal:this.totalTargets,optionalObjectives:i,deathsOrFalls:Ms-this.lives,completedAt:Date.now(),summaryNote:t?`All ${this.totalTargets} energy prisms shattered with ${this.lives} orb${this.lives===1?"":"s"} remaining!`:`Cleared ${this.targetsDestroyed}/${this.totalTargets} prisms before running out of orbs.`},this.pushHud(),this.lastResultSentAttempt!==n&&(this.lastResultSentAttempt=n,this.ctx.onComplete(this.result))}update(t){if(!this.running||this.paused||this.disposed)return;const e=Math.min(t,.05);this.animTime+=e,!this.completed&&!this.gameOver&&(this.elapsedMs+=e*1e3);const i=Math.min(e/_l,Lg);for(let c=0;c<_l;c++)this.stepPhysics(i);this.oceanTex.offset.x+=e*.032,this.oceanTex.offset.y+=e*.018,this.cloudGroup.position.x=Math.sin(this.animTime*.08)*1.4,this.paddleRecoil=Math.max(0,this.paddleRecoil-e*2.4),this.paddleTilt=Qt.lerp(this.paddleTilt,0,Math.min(1,e*10)),this.paddleGroup.position.x=this.paddleX,this.paddleGroup.position.z=Xi+this.paddleRecoil,this.paddleGroup.rotation.z=this.paddleTilt,this.paddleCoreMat.emissiveIntensity=Qt.lerp(this.paddleCoreMat.emissiveIntensity,.78,Math.min(1,e*8)),this.orbGroup.position.copy(this.orbPos),this.orbGroup.rotation.x=this.orbSpin*.7,this.orbGroup.rotation.y=this.orbSpin,this.orbHaloMat.opacity=this.orbLaunched?.34+Math.sin(this.animTime*10)*.06:.25,this.orbShadow.position.set(this.orbPos.x,.025,this.orbPos.z);const n=Math.max(.65,1.15-(this.orbPos.y-.5)*.22);if(this.orbShadow.scale.setScalar(n),this.orbLaunched&&!this.ctx.getSettings().reducedMotion&&(this.trailTimer+=e,this.trailTimer>=.024)){this.trailTimer=0;const c=this.orbTrail[this.trailIndex];this.trailIndex=(this.trailIndex+1)%this.orbTrail.length,c.mesh.visible=!0,c.mesh.position.copy(this.orbPos),c.mesh.scale.setScalar(1),c.mat.color.setHex(this.combo>=3?16638023:2282478),c.mat.opacity=.55}for(const c of this.orbTrail)c.mesh.visible&&(c.mat.opacity-=e*2.2,c.mesh.scale.multiplyScalar(Math.max(.85,1-e*3.1)),c.mat.opacity<=.02&&(c.mesh.visible=!1));for(const c of this.targets)c.alive&&(c.mesh.position.x=c.x,c.mesh.position.y=c.y+Math.sin(this.animTime*2.4+c.bobPhase)*.12,c.mesh.position.z=c.z,c.mesh.rotation.y+=e*(c.isBonus?1.8:.85));for(const c of Object.keys(this.bumperFlashes)){const l=this.bumperFlashes[c];l.timer>0&&(l.timer=Math.max(0,l.timer-e),l.mat.emissiveIntensity=l.baseIntensity+l.timer/.22*1.4)}this.missLineMat.opacity=.36+Math.sin(this.animTime*4)*.1;for(const c of this.particles){if(!c.active)continue;if(c.life+=e,c.life>=c.maxLife){c.active=!1,c.mesh.visible=!1;continue}const l=1-c.life/c.maxLife;c.vy-=9.8*e,c.mesh.position.x+=c.vx*e,c.mesh.position.y+=c.vy*e,c.mesh.position.z+=c.vz*e,c.mesh.rotation.x+=5.2*e,c.mesh.rotation.y+=4.4*e,c.mesh.scale.setScalar(Math.max(.15,l)),c.mat.opacity=l}const s=this.paddleX*.2;let r=0,a=0;if(this.shakeTimer>0){this.shakeTimer=Math.max(0,this.shakeTimer-e);const c=this.shakeTimer/.2;r=(Math.random()-.5)*this.shakeAmp*c,a=(Math.random()-.5)*this.shakeAmp*c}this.camera.position.x=Qt.lerp(this.camera.position.x,s,Math.min(1,e*4.5))+r,this.camera.position.y=17.6+a,this.camera.position.z=18.8,this.camera.lookAt(this.paddleX*.1,.4,-.8)}pushHud(){const t="●".repeat(Math.max(0,this.lives))+"○".repeat(Math.max(0,Ms-this.lives));this.ctx.onHudUpdate({title:"Bounce Reactor",objective:"Smash all energy prisms using angled 3D rebounds before losing 3 orbs.",metrics:[{label:"Score",value:`${Math.round(this.score)}`,accent:"#06b6d4"},{label:"Prisms",value:`${this.targetsDestroyed}/${this.totalTargets}`,accent:"#f59e0b"},{label:"Orbs",value:t,accent:this.lives===1?"#fb7185":"#34d399"},...this.combo>1?[{label:"Combo",value:`${this.combo}×`,accent:"#f472b6"}]:[]],statusHint:this.orbLaunched?"A/D or Drag: Move deflector • Hit edges for sharp angles":"Press Space or tap Launch to fire the orb!",touchControls:"bounce"})}getScene(){return this.scene}getCamera(){return this.camera}getResult(){return this.result}getDiagnostics(){return{moduleId:this.id,mounted:this.running,paused:this.paused,disposed:this.disposed,activeObjects:this.targets.filter(t=>t.alive).length,geometries:2+this.targets.length,materials:4+this.targets.length,notes:`score=${this.score}, lives=${this.lives}, combo=${this.combo}`}}resize(t,e){this.camera.aspect=Math.max(1,t)/Math.max(1,e),this.camera.updateProjectionMatrix()}dispose(){if(!this.disposed){this.disposed=!0,this.running=!1,window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),this.ctx.canvas.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerUp),this.clearTargets();for(const t of this.particles)t.mat.dispose();this.particles=[];for(const t of this.orbTrail)t.mat.dispose();this.orbTrail=[],this.particleGeo.dispose(),this.trailGeo.dispose(),this.prismGeo.dispose(),this.bonusGeo.dispose(),this.oceanTex.dispose(),this.arenaGridTex.dispose(),this.deckTex.map.dispose(),this.deckTex.bumpMap.dispose(),this.scene.traverse(t=>{if(t instanceof w){t.geometry.dispose();const e=Array.isArray(t.material)?t.material:[t.material];for(const i of e)i.dispose()}})}}}const Ir=["gtr","hyper","suv","muscle"],ws={gtr:{id:"gtr",name:"GT-R Coupe",bodyColor:440020,accentColor:16317180,hudColor:"#22d3ee",topSpeed:44,boostSpeed:60,accel:35,boostAccel:28,grip:8.2,driftGrip:1.85,driftKick:.36,steerRate:2.25,nitroCharge:26,ramPower:1,pitchScale:1,rollScale:1},hyper:{id:"hyper",name:"Hypercar",bodyColor:16731501,accentColor:16498468,hudColor:"#fb7185",topSpeed:56,boostSpeed:72,accel:44,boostAccel:34,grip:9,driftGrip:2.05,driftKick:.32,steerRate:2.35,nitroCharge:38,ramPower:.85,pitchScale:.8,rollScale:.78},suv:{id:"suv",name:"Coastal SUV",bodyColor:1096065,accentColor:16708551,hudColor:"#34d399",topSpeed:39,boostSpeed:52,accel:30,boostAccel:24,grip:7.4,driftGrip:2.2,driftKick:.25,steerRate:1.9,nitroCharge:22,ramPower:1.9,pitchScale:1.35,rollScale:1.35},muscle:{id:"muscle",name:"Vice Muscle",bodyColor:9133302,accentColor:16777215,hudColor:"#a78bfa",topSpeed:46,boostSpeed:62,accel:39,boostAccel:30,grip:6.8,driftGrip:1.45,driftKick:.52,steerRate:2.2,nitroCharge:32,ramPower:1.3,pitchScale:1.2,rollScale:1.15}},$e=156,dn=170,xo=1.45,Fg=1.5,Xn=4,Og=28,Mo=45,bl=2.5,Dr=400;class Bg{id="driftcity";ctx;scene=new _n;camera;oceanMesh;oceanMat;waterTime=0;currentVehicle="gtr";minimapCanvas=null;minimapCtx=null;carRoot=new ct;carBodyTilt=new ct;frontWheelPivots=[];wheelMeshes=[];flameLeft;flameRight;brakeLightMat;colliders=[];ramps=[];palms=[];archMats=[];trafficCars=[];particles=[];particleGeo;skidPool=[];skidCursor=0;skidGeo;skidMat;skidTimer=0;clouds=[];texturesToDispose=[];waypointGroup=new ct;waypointBeamMat;waypointRing;waypointRingMat;deliveryStops=[{x:0,z:-12,rotY:0},{x:74,z:-48,rotY:0},{x:74,z:54,rotY:0},{x:-74,z:-14,rotY:0}];blitzRings=[];keys=new Set;touchNitro=!1;touchDrift=!1;dragActive=!1;lastDragX=0;lastDragY=0;orbitYawOffset=0;orbitPitchOffset=0;carPos=new P(0,0,26);carVel=new P(0,0,0);carHeading=0;steerVisual=0;bodyPitch=0;bodyRoll=0;bodySquash=0;grounded=!0;airTime=0;wheelSpin=0;nitro=65;drifting=!1;boosting=!1;bumpCooldown=0;smokeTimer=0;lastRampTime=0;activeMission=1;completedMissions=[!1,!1,!1,!1];deliveryIndex=0;deliveryTimeLeft=Mo;stuntAirtime=0;driftMissionPts=0;blitzCleared=0;totalScore=0;totalDriftPts=0;driftChain=0;driftChainTimer=0;totalJumps=0;elapsedMs=0;hudTimer=0;time=0;running=!1;paused=!1;disposed=!1;completed=!1;result=null;baseFov=60;nitroFov=72;create(t){this.ctx=t,this.scene.background=new Lt(6800895),this.scene.fog=new Oo(13364991,105,315);const e=t.canvas.clientWidth||window.innerWidth,i=t.canvas.clientHeight||window.innerHeight;this.camera=new Ae(this.baseFov,e/Math.max(1,i),.25,520),this.particleGeo=new B(.32,.32,.32),this.buildLights(),this.buildSunsetSkyProps(),this.buildIslandAndRoads(),this.buildCoastalCauseway(),this.buildParkPlazas(),this.buildBuildings(),this.buildStuntRamps(),this.buildPalmsAndProps(),this.buildBeachUmbrellas(),this.buildCoastalArchways(),this.buildBlitzRings(),this.buildWaypointBeam(),this.buildTraffic(),this.buildSportsCoupe(),this.buildParticlePool(),this.buildSkidPool(),this.resetCar(!1),this.selectMission(1,!1),this.updateCamera(1),window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),this.ctx.canvas.addEventListener("pointerdown",this.onPointerDown)}mount(){this.paused=!1,this.ensureMinimap()}ensureMinimap(){if(this.minimapCanvas||this.disposed)return;const t=document.createElement("canvas");t.width=136,t.height=136,t.id="driftcity-minimap",t.style.cssText=["position:fixed","left:16px","bottom:68px","width:136px","height:136px","border-radius:14px","border:2px solid rgba(255,255,255,0.65)","box-shadow:0 8px 24px rgba(15,23,42,0.28)","background:rgba(8,145,178,0.88)","backdrop-filter:blur(6px)","z-index:25","pointer-events:none"].join(";"),document.body.appendChild(t),this.minimapCanvas=t,this.minimapCtx=t.getContext("2d")}getCurrentDistrict(){return this.carPos.z>92?"Ocean Beach Pier":this.carPos.z>40?"Ocean Beach":this.carPos.x>40?"Marina Pier":this.carPos.x<-40?"Sunset Palms":"Vice Downtown"}drawMinimap(){const t=this.minimapCtx;if(!t)return;const e=136,i=e*.5,n=e/420,s=u=>i+(u-12)*n,r=u=>i+(u-12)*n;t.clearRect(0,0,e,e),t.fillStyle="#0891b2",t.fillRect(0,0,e,e),t.fillStyle="#f6d899";const a=(dn*2+28)*n;t.fillRect(s(-dn-14),r(-dn-14),a,a),t.fillStyle="#e6e2d8";const c=($e*2+8)*n;t.fillRect(s(-$e-4),r(-$e-4),c,c),t.fillStyle="#cbd5e1",t.fillRect(s(-11),r(156),22*n,52*n),t.fillRect(s(156),r(-11),52*n,22*n),t.fillStyle="#334155",t.fillRect(s(-8),r(156),16*n,52*n),t.fillRect(s(156),r(-8),52*n,16*n),t.fillStyle="#334155",t.fillRect(s(-10),r(-143),20*n,286*n),t.fillRect(s(-143),r(-10),286*n,20*n),t.fillRect(s(-85),r(-85),170*n,22*n),t.fillRect(s(-85),r(63),170*n,22*n),t.fillRect(s(-85),r(-85),22*n,170*n),t.fillRect(s(63),r(-85),22*n,170*n),t.fillRect(s(-142),r(-142),284*n,24*n),t.fillRect(s(-142),r(118),284*n,24*n),t.fillRect(s(-142),r(-142),24*n,284*n),t.fillRect(s(118),r(-142),24*n,284*n),t.fillStyle="rgba(255,143,163,0.9)";for(const u of this.colliders)t.fillRect(s(u.minX),r(u.minZ),Math.max(1.5,(u.maxX-u.minX)*n),Math.max(1.5,(u.maxZ-u.minZ)*n));t.fillStyle="#38bdf8";for(const u of this.trafficCars)t.beginPath(),t.arc(s(u.x),r(u.z),1.85,0,Math.PI*2),t.fill();const l=this.getActiveTarget();if(l){const u=4.2+Math.sin(this.time*6)*1.4,p="#"+l.color.toString(16).padStart(6,"0");t.strokeStyle=p,t.lineWidth=2,t.beginPath(),t.arc(s(l.x),r(l.z),u,0,Math.PI*2),t.stroke(),t.fillStyle=p,t.beginPath(),t.arc(s(l.x),r(l.z),2.3,0,Math.PI*2),t.fill()}const h=s(this.carPos.x),d=r(this.carPos.z);t.save(),t.translate(h,d),t.rotate(-this.carHeading),t.fillStyle="#ffffff",t.strokeStyle="#0f172a",t.lineWidth=1.6,t.beginPath(),t.moveTo(0,-6.5),t.lineTo(4.5,4.8),t.lineTo(-4.5,4.8),t.closePath(),t.fill(),t.stroke(),t.restore();const f=this.getCurrentDistrict();t.fillStyle="rgba(15,23,42,0.75)",t.fillRect(4,e-20,e-8,16),t.fillStyle="#f8fafc",t.font='bold 9.5px "Inter", "Segoe UI", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(f,i,e-11.5)}start(){this.running=!0,this.paused=!1,this.completed=!1,this.result=null,this.elapsedMs=0,this.totalScore=0,this.totalDriftPts=0,this.driftChain=0,this.driftChainTimer=0,this.totalJumps=0,this.nitro=65,this.completedMissions=[!1,!1,!1,!1],this.deliveryIndex=0,this.deliveryTimeLeft=Mo,this.stuntAirtime=0,this.driftMissionPts=0,this.blitzCleared=0,this.blitzRings.forEach(t=>{t.passed=!1}),this.resetCar(!1),this.selectMission(1,!1),this.pushHud(),this.ctx.onNotify("Welcome to Drift City! Keys 1–4 switch Side Missions. Space drifts, Shift boosts!","info")}restart(){this.start()}pause(){this.paused=!0,this.keys.clear(),this.touchDrift=!1,this.touchNitro=!1}resume(){this.paused=!1}triggerAction(t){!this.running||this.paused||(t==="nitro"?this.nitro>8?(this.touchNitro=!0,setTimeout(()=>{this.touchNitro=!1},900),this.ctx.audio.playDash()):this.ctx.onNotify("Drift with Space to charge Nitro!","warn"):t==="drift"?(this.touchDrift=!0,setTimeout(()=>{this.touchDrift=!1},800)):t==="reset"?this.resetCar(!0):t==="mission:1"?this.selectMission(1,!0):t==="mission:2"?this.selectMission(2,!0):t==="mission:3"?this.selectMission(3,!0):t==="mission:4"?this.selectMission(4,!0):t==="vehicle:gtr"?this.setVehicle("gtr",!0):t==="vehicle:hyper"?this.setVehicle("hyper",!0):t==="vehicle:suv"?this.setVehicle("suv",!0):t==="vehicle:muscle"?this.setVehicle("muscle",!0):t==="vehicle:next"&&this.cycleVehicle())}cycleVehicle(){const t=Ir.indexOf(this.currentVehicle),e=Ir[(t+1)%Ir.length];this.setVehicle(e,!0)}setVehicle(t,e){if(!(this.currentVehicle===t&&e)&&(this.currentVehicle=t,this.rebuildCarMesh(),e)){const i=ws[t];this.ctx.audio.playPortal(),this.emitBurst(this.carPos.clone().add(new P(0,1,0)),14,i.bodyColor,9,10),this.ctx.onNotify(`Switched to ${i.name}!`,"success")}}selectMission(t,e){if(this.activeMission=t,t===1&&!this.completedMissions[0]?(this.deliveryIndex=0,this.deliveryTimeLeft=Mo):t===4&&!this.completedMissions[3]&&(this.blitzCleared=0,this.blitzRings.forEach(i=>{i.passed=!1})),this.refreshMissionVisuals(),e){this.ctx.audio.playSwitch();const i={1:"M1 Express Delivery: Hit 4 golden stops in 45s!",2:"M2 Stunt Jump: Rack up 2.5s airtime off ramps!",3:"M3 Drift Fever: Slide with Space for 400 drift pts!",4:"M4 Ring Blitz: Dash through 5 glowing arches!"};this.ctx.onNotify(i[t],"info")}}getCompletedCount(){return this.completedMissions.filter(Boolean).length}completeMission(t,e){const i=t-1;if(!this.completedMissions[i]){if(this.completedMissions[i]=!0,this.totalScore+=400,this.nitro=Math.min(100,this.nitro+40),this.ctx.audio.playClear(this.getCompletedCount()),this.emitBurst(this.carPos.clone().add(new P(0,2.2,0)),20,16638023,14,10),this.ctx.onNotify(`${e} Complete! +400 pts (${this.getCompletedCount()}/${Xn})`,"success"),this.getCompletedCount()>=Xn&&!this.completed){this.finishAllMissions();return}for(const n of[1,2,3,4])if(!this.completedMissions[n-1]){this.selectMission(n,!1);break}this.refreshMissionVisuals()}}resetCar(t){this.carPos.set(0,0,26),this.carVel.set(0,0,0),this.carHeading=0,this.steerVisual=0,this.bodyPitch=0,this.bodyRoll=0,this.bodySquash=0,this.grounded=!0,this.airTime=0,this.orbitYawOffset=0,this.orbitPitchOffset=0,this.carRoot.position.copy(this.carPos),this.carRoot.rotation.y=this.carHeading,t&&(this.ctx.audio.playPortal(),this.ctx.onNotify("Car reset onto Center Boulevard.","info"))}onKeyDown=t=>{const e=t.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e)&&t.preventDefault(),this.keys.add(e),!(!this.running||this.paused)&&(e==="KeyR"?this.resetCar(!0):e==="Digit1"?this.selectMission(1,!0):e==="Digit2"?this.selectMission(2,!0):e==="Digit3"?this.selectMission(3,!0):e==="Digit4"?this.selectMission(4,!0):e==="KeyV"&&this.cycleVehicle())};onKeyUp=t=>{this.keys.delete(t.code)};onPointerDown=t=>{t.button!==0&&t.pointerType==="mouse"||(this.dragActive=!0,this.lastDragX=t.clientX,this.lastDragY=t.clientY)};onPointerMove=t=>{if(!this.dragActive||this.paused)return;const e=t.clientX-this.lastDragX,i=t.clientY-this.lastDragY;this.lastDragX=t.clientX,this.lastDragY=t.clientY;const n=(this.ctx.getSettings().cameraSensitivity||1)*.0055;this.orbitYawOffset=Qt.clamp(this.orbitYawOffset-e*n,-1.65,1.65),this.orbitPitchOffset=Qt.clamp(this.orbitPitchOffset+i*n*.6,-.18,.55)};onPointerUp=()=>{this.dragActive=!1};makeWindowTexture(t,e,i,n,s){const r=document.createElement("canvas");r.width=256,r.height=512;const a=r.getContext("2d");a.fillStyle=t,a.fillRect(0,0,256,512);const c=a.createLinearGradient(0,0,0,512);c.addColorStop(0,"rgba(255,255,255,0.22)"),c.addColorStop(.5,"rgba(255,255,255,0.0)"),c.addColorStop(1,"rgba(15,23,42,0.12)"),a.fillStyle=c,a.fillRect(0,0,256,512),a.fillStyle=e,a.fillRect(0,0,256,18),a.fillRect(0,484,256,28);for(let p=64;p<460;p+=96)a.fillRect(0,p,256,6);const l=16,h=26,d=(256-l*2)/n,f=(456-h)/s;for(let p=0;p<s;p++)for(let v=0;v<n;v++){const g=l+v*d+d*.16,m=h+p*f+f*.2,M=d*.68,x=f*.58;a.fillStyle=i,a.fillRect(g,m,M,x),a.fillStyle="rgba(255,255,255,0.34)",a.beginPath(),a.moveTo(g,m),a.lineTo(g+M*.65,m),a.lineTo(g,m+x*.72),a.closePath(),a.fill(),a.strokeStyle="rgba(255,255,255,0.55)",a.lineWidth=2,a.strokeRect(g,m,M,x)}const u=new Ee(r);return u.colorSpace=te,u.wrapS=Ii,u.wrapT=Ii,this.texturesToDispose.push(u),u}makeOceanTexture(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.fillStyle="#0ea5c6",e.fillRect(0,0,512,512);for(let n=0;n<110;n++){const s=Math.random()*512,r=Math.random()*512,a=36+Math.random()*88,c=4+Math.random()*8;e.fillStyle=n%3===0?"rgba(255,255,255,0.22)":"rgba(103,232,249,0.26)",e.beginPath(),e.ellipse(s,r,a*.5,c*.5,0,0,Math.PI*2),e.fill()}const i=new Ee(t);return i.colorSpace=te,i.wrapS=fe,i.wrapT=fe,i.repeat.set(16,16),this.texturesToDispose.push(i),i}makeRampTexture(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#0f172a",e.fillRect(0,0,256,256),e.fillStyle="#fbbf24",e.fillRect(0,0,20,256),e.fillRect(236,0,20,256),e.strokeStyle="#22d3ee",e.lineWidth=20,e.lineCap="round",e.lineJoin="round";for(let n=50;n<=230;n+=84)e.beginPath(),e.moveTo(56,n+36),e.lineTo(128,n-16),e.lineTo(200,n+36),e.stroke();const i=new Ee(t);return i.colorSpace=te,this.texturesToDispose.push(i),i}buildLights(){const t=new bn(11462399,15913364,.95);this.scene.add(t);const e=new Ue(16774624,2.05);e.position.set(85,128,70),e.castShadow=!0;const n=this.ctx.getSettings().graphicsQuality==="low"?1024:2048;e.shadow.mapSize.set(n,n),e.shadow.camera.near=20,e.shadow.camera.far=360;const s=128;e.shadow.camera.left=-s,e.shadow.camera.right=s,e.shadow.camera.top=s,e.shadow.camera.bottom=-s,e.shadow.bias=-5e-4,this.scene.add(e);const r=new Ue(16760453,.85);r.position.set(-95,42,-85),this.scene.add(r);const a=new Ue(3718648,.35);a.position.set(0,35,-110),this.scene.add(a)}buildSunsetSkyProps(){const t=new w(new Ye(46,36),new ft({color:16764794,fog:!1}));t.position.set(-165,62,-310),t.lookAt(0,0,0),this.scene.add(t);const e=new w(new Ye(66,36),new ft({color:16747625,transparent:!0,opacity:.28,fog:!1}));e.position.set(-168,62,-314),e.lookAt(0,0,0),this.scene.add(e);const i=new ft({color:16775154,transparent:!0,opacity:.88,fog:!1}),n=new ft({color:16769740,transparent:!0,opacity:.78,fog:!1});for(let s=0;s<12;s++){const r=new ct,a=(Math.random()-.5)*420,c=74+Math.random()*42,l=(Math.random()-.5)*420,h=3+s%3;for(let d=0;d<h;d++){const f=12+Math.random()*14,u=new w(new me(f*.55,10,8),s%2===0?i:n);u.scale.set(1.5,.55,1),u.position.set((d-h*.5)*11,(Math.random()-.5)*4,(Math.random()-.5)*8),r.add(u)}r.position.set(a,c,l),this.scene.add(r),this.clouds.push({group:r,baseX:a,speed:2.2+Math.random()*2.5})}}buildBeachUmbrellas(){const t=new U({color:16317180,roughness:.5}),i=[16739211,2282478,16498468,10980346,3462041].map(s=>new U({color:s,roughness:.6}));let n=0;for(let s=-132;s<=132;s+=44)for(const r of[{x:s,z:-162},{x:s,z:162},{x:-162,z:s},{x:162,z:s}]){if(Math.abs(r.x)<18&&r.z>150||Math.abs(r.z)<18&&r.x>150)continue;const a=new w(new _t(.08,.08,2.8,6),t);a.position.set(r.x,1.4,r.z),this.scene.add(a);const c=new w(new Qe(2.3,.85,8),i[n%i.length]);c.position.set(r.x,2.75,r.z),c.castShadow=!0,this.scene.add(c),n++}}buildSkidPool(){this.skidGeo=new he(.42,1.15),this.skidGeo.rotateX(-Math.PI/2),this.skidMat=new ft({color:988970,transparent:!0,opacity:.44,depthWrite:!1});for(let t=0;t<120;t++){const e=new w(this.skidGeo,this.skidMat);e.visible=!1,this.scene.add(e),this.skidPool.push(e)}}buildCoastalCauseway(){const t=Ka();t.wrapS=t.wrapT=fe,t.repeat.set(3,3),this.texturesToDispose.push(t);const e=new U({map:t,roughness:.78}),i=new U({color:14870768,roughness:.72}),n=yl();n.wrapS=n.wrapT=fe,n.repeat.set(1,3),this.texturesToDispose.push(n);const s=new U({map:n,roughness:.85}),r=new U({color:16739211,emissive:16731501,emissiveIntensity:.95}),a=new U({color:2282478,emissive:440020,emissiveIntensity:.95}),c=new U({color:16777215,roughness:.3,metalness:.25}),l=(f,u,p,v)=>{const g=new ct;g.position.set(f,0,u),v&&(g.rotation.y=Math.PI/2);const m=new w(new B(22,1,p),i);m.position.set(0,-.45,0),m.receiveShadow=!0,g.add(m);const M=new w(new he(16,p),s);M.rotation.x=-Math.PI/2,M.position.set(0,.03,0),M.receiveShadow=!0,g.add(M);for(const x of[-1,1]){const y=new w(new B(.9,1.2,p),c);y.position.set(x*10.6,.6,0),g.add(y);const T=new w(new B(.35,.35,p-2),x<0?a:r);T.position.set(x*10.6,1.32,0),g.add(T);const R=new w(new ae(14,.65,8,24,Math.PI),c);R.rotation.y=Math.PI/2,R.position.set(x*10.6,.2,0),g.add(R)}this.scene.add(g)};l(0,181,52,!1);const h=new w(new B(38,1.1,20),e);h.position.set(0,-.5,214),h.receiveShadow=!0,this.scene.add(h),l(181,0,52,!0);const d=new w(new B(20,1.1,38),e);d.position.set(214,-.5,0),d.receiveShadow=!0,this.scene.add(d)}buildIslandAndRoads(){const t=this.makeOceanTexture(),e=new he(1200,1200);this.oceanMat=new U({map:t,color:440020,emissive:165063,emissiveIntensity:.16,roughness:.22,metalness:.15}),this.oceanMesh=new w(e,this.oceanMat),this.oceanMesh.rotation.x=-Math.PI/2,this.oceanMesh.position.y=-1.2,this.scene.add(this.oceanMesh);const i=new B(dn*2+28,1.35,dn*2+28),n=Th();n.wrapS=n.wrapT=fe,n.repeat.set(16,16),this.texturesToDispose.push(n);const s=new U({map:n,color:16770229,roughness:.92,metalness:0}),r=new w(i,s);r.position.y=-.9,r.receiveShadow=!0,this.scene.add(r);const a=new B(dn*2+34,.18,dn*2+34),c=new ft({color:14742270,transparent:!0,opacity:.6}),l=new w(a,c);l.position.y=-1.12,this.scene.add(l);const h=new B($e*2+8,1,$e*2+8),d=new U({color:15131352,roughness:.85,metalness:.04}),f=new w(h,d);f.position.y=-.5,f.receiveShadow=!0,this.scene.add(f);const u=new U({color:16498468,roughness:.6}),p=new B($e*2+10,.28,1.2),v=new B(1.2,.28,$e*2+10);for(const T of[-1,1]){const R=new w(p,u);R.position.set(0,.04,T*($e+4)),this.scene.add(R);const L=new w(v,u);L.position.set(T*($e+4),.04,0),this.scene.add(L)}const g=yl();g.wrapS=g.wrapT=fe,g.repeat.set(4,4),this.texturesToDispose.push(g);const m=new U({map:g,roughness:.85,metalness:.08}),M=new ft({color:16777215}),x=new ft({color:16436245}),y=(T,R,L,C,S)=>{const _=new he(L,C),E=new w(_,m);E.rotation.x=-Math.PI/2,E.position.set(T,.02,R),E.receiveShadow=!0,this.scene.add(E);const z=(S?C:L)*.5-.35;if(S){for(const N of[-1,1]){const F=new w(new he(L,.45),x);F.rotation.x=-Math.PI/2,F.position.set(T,.03,R+N*z),this.scene.add(F)}for(let N=-L/2+4;N<L/2-4;N+=8){const F=new w(new he(3.6,.34),M);F.rotation.x=-Math.PI/2,F.position.set(T+N,.032,R),this.scene.add(F)}}else{for(const N of[-1,1]){const F=new w(new he(.45,C),x);F.rotation.x=-Math.PI/2,F.position.set(T+N*z,.03,R),this.scene.add(F)}for(let N=-C/2+4;N<C/2-4;N+=8){const F=new w(new he(.34,3.6),M);F.rotation.x=-Math.PI/2,F.position.set(T,.032,R+N),this.scene.add(F)}}};y(0,0,20,286,!1),y(0,0,286,20,!0),y(0,-74,170,22,!0),y(0,74,170,22,!0),y(-74,0,22,170,!1),y(74,0,22,170,!1),y(0,-130,284,24,!0),y(0,130,284,24,!0),y(-130,0,24,284,!1),y(130,0,24,284,!1);for(const T of[-1,1])for(let R=-7;R<=7;R+=2.8){const L=new w(new he(1.4,3.2),M);L.rotation.x=-Math.PI/2,L.position.set(R,.035,T*12.2),this.scene.add(L);const C=new w(new he(3.2,1.4),M);C.rotation.x=-Math.PI/2,C.position.set(T*12.2,.035,R),this.scene.add(C)}}buildParkPlazas(){const t=new U({color:3462041,roughness:.9}),e=new U({color:16317180,roughness:.7}),i=new U({color:2282478,emissive:440020,emissiveIntensity:.35,roughness:.15}),n=[{x:-24,z:-24},{x:24,z:-24},{x:-24,z:24},{x:24,z:24}];for(const s of n){const r=new w(new B(22,.16,22),t);r.position.set(s.x,.08,s.z),r.receiveShadow=!0,this.scene.add(r);const a=new w(new B(23.2,.1,23.2),e);a.position.set(s.x,.05,s.z),this.scene.add(a);const c=new w(new _t(3.2,3.6,.65,16),e);c.position.set(s.x,.4,s.z),c.castShadow=!0,this.scene.add(c);const l=new w(new _t(2.65,2.65,.18,16),i);l.position.set(s.x,.68,s.z),this.scene.add(l)}}buildBuildings(){const e=[{base:"#ff8fa3",trim:"#fff1f2",glass:"#38bdf8",crown:16761553},{base:"#6ee7b7",trim:"#ecfdf5",glass:"#0284c7",crown:11006928},{base:"#fef3c7",trim:"#ffffff",glass:"#0ea5e9",crown:16639626},{base:"#7dd3fc",trim:"#e0f2fe",glass:"#0369a1",crown:12248829},{base:"#fdba74",trim:"#fff7ed",glass:"#0284c7",crown:16701354},{base:"#c4b5fd",trim:"#f5f3ff",glass:"#38bdf8",crown:14538494}].map(c=>{const l=qa(c.base,c.trim);return this.texturesToDispose.push(l),{mat:new U({map:l,roughness:.36,metalness:.28}),crownMat:new U({color:c.crown,roughness:.35,metalness:.2})}}),i=new U({color:16777215,emissive:6809849,emissiveIntensity:.42,roughness:.25}),n=new U({color:16748451,emissive:16731501,emissiveIntensity:.52,roughness:.25}),s=new U({color:14870768,roughness:.65}),r=new ft({color:16638023}),a=[{x:-49,z:-49,w:14,d:14,h:34,pal:0,deco:!0,helipad:!0},{x:-29,z:-49,w:13,d:12,h:22,pal:2},{x:-49,z:-29,w:12,d:13,h:26,pal:3,deco:!0},{x:-48,z:-13,w:10,d:7,h:12,pal:1},{x:-16,z:-51,w:9,d:10,h:16,pal:4},{x:-37,z:-37,w:8,d:8,h:18,pal:5},{x:49,z:-49,w:14,d:14,h:42,pal:3,deco:!0,helipad:!0},{x:29,z:-49,w:13,d:12,h:24,pal:0},{x:49,z:-29,w:12,d:13,h:30,pal:1,deco:!0},{x:48,z:-13,w:10,d:7,h:11,pal:2},{x:16,z:-51,w:9,d:10,h:19,pal:5},{x:37,z:-37,w:8,d:8,h:15,pal:4},{x:-49,z:49,w:14,d:14,h:32,pal:1,deco:!0},{x:-29,z:49,w:13,d:12,h:20,pal:4},{x:-49,z:29,w:12,d:13,h:25,pal:0,deco:!0},{x:-48,z:13,w:10,d:7,h:11,pal:3},{x:-16,z:51,w:9,d:10,h:15,pal:2},{x:-37,z:37,w:8,d:8,h:17,pal:3},{x:49,z:49,w:14,d:14,h:38,pal:2,deco:!0,helipad:!0},{x:29,z:49,w:13,d:12,h:23,pal:5},{x:49,z:29,w:12,d:13,h:27,pal:4,deco:!0},{x:48,z:13,w:10,d:7,h:12,pal:0},{x:16,z:51,w:9,d:10,h:18,pal:1},{x:37,z:37,w:8,d:8,h:16,pal:0},{x:-102,z:-102,w:18,d:16,h:36,pal:3,deco:!0},{x:-56,z:-102,w:16,d:14,h:28,pal:0,deco:!0},{x:-26,z:-102,w:14,d:14,h:22,pal:2},{x:26,z:-102,w:15,d:14,h:32,pal:5,deco:!0},{x:58,z:-102,w:16,d:14,h:40,pal:3,deco:!0,helipad:!0},{x:102,z:-102,w:18,d:16,h:30,pal:1},{x:-102,z:102,w:18,d:15,h:24,pal:4,deco:!0},{x:-52,z:102,w:16,d:14,h:19,pal:1},{x:52,z:102,w:16,d:14,h:26,pal:0,deco:!0},{x:102,z:102,w:18,d:15,h:29,pal:2},{x:-102,z:-56,w:15,d:16,h:27,pal:5},{x:-102,z:56,w:15,d:16,h:22,pal:3,deco:!0},{x:-102,z:-26,w:14,d:13,h:18,pal:0},{x:102,z:-56,w:15,d:16,h:35,pal:2,deco:!0},{x:102,z:56,w:15,d:16,h:28,pal:1},{x:102,z:26,w:14,d:13,h:21,pal:4}];for(const c of a){const l=e[c.pal%e.length],h=new w(new B(c.w,c.h,c.d),l.mat);h.position.set(c.x,c.h*.5,c.z),h.castShadow=!0,h.receiveShadow=!0,this.scene.add(h);const d=new w(new B(c.w+1.2,.45,c.d+1.2),l.crownMat);d.position.set(c.x,3.6,c.z),this.scene.add(d);const f=new w(new B(c.w+.9,.9,c.d+.9),l.crownMat);f.position.set(c.x,c.h+.35,c.z),f.castShadow=!0,this.scene.add(f);const u=new w(new B(1.8,1,1.4),s);if(u.position.set(c.x+c.w*.22,c.h+1.2,c.z+c.d*.22),this.scene.add(u),c.deco){const p=new w(new B(c.w*.68,3.4,c.d*.68),l.crownMat);p.position.set(c.x,c.h+2.2,c.z),p.castShadow=!0,this.scene.add(p);const v=new w(new B(c.w*.72,.48,c.d*.72),c.pal%2===0?n:i);v.position.set(c.x,c.h+3.85,c.z),this.scene.add(v);const g=new w(new _t(.18,.44,5.2,8),i);g.position.set(c.x,c.h+6.4,c.z),this.scene.add(g)}if(c.helipad&&!c.deco){const p=new w(new Oe(2,2.5,16),r);p.rotation.x=-Math.PI/2,p.position.set(c.x,c.h+.85,c.z),this.scene.add(p)}else if(c.helipad&&c.deco){const p=new w(new Oe(1.5,1.9,16),r);p.rotation.x=-Math.PI/2,p.position.set(c.x,c.h+4.15,c.z),this.scene.add(p)}this.colliders.push({minX:c.x-c.w*.5,maxX:c.x+c.w*.5,minZ:c.z-c.d*.5,maxZ:c.z+c.d*.5,height:c.h})}}buildStuntRamps(){const t=this.makeRampTexture(),e=new U({map:t,roughness:.45,metalness:.25}),i=new U({color:16498468,roughness:.5}),n=[{x:0,z:-38,rotY:0,width:7.4,length:12,height:3.1},{x:74,z:-2,rotY:0,width:7.8,length:12,height:3.2},{x:-74,z:22,rotY:Math.PI,width:7.8,length:12,height:3.2},{x:24,z:74,rotY:-Math.PI/2,width:7.8,length:12,height:3.1}];for(const s of n){const r=Math.hypot(s.length,s.height),a=Math.atan2(s.height,s.length),c=new ct;c.position.set(s.x,0,s.z),c.rotation.y=s.rotY;const l=new w(new B(s.width,.35,r),e);l.position.set(0,s.height*.5-.08,0),l.rotation.x=a,l.castShadow=!0,l.receiveShadow=!0,c.add(l);const h=new w(new B(s.width-.2,s.height-.15,s.length*.36),i);h.position.set(0,(s.height-.15)*.5,-s.length*.32),h.castShadow=!0,c.add(h),this.scene.add(c);const d=-Math.sin(s.rotY),f=-Math.cos(s.rotY),u=Math.cos(s.rotY),p=-Math.sin(s.rotY);this.ramps.push({x:s.x,z:s.z,width:s.width,length:s.length,height:s.height,dirX:d,dirZ:f,rightX:u,rightZ:p})}}buildPalmsAndProps(){const t=new U({color:10251075,roughness:.9}),e=new U({color:1483594,roughness:.65}),i=new U({color:2278750,roughness:.6}),n=new U({color:16317180,roughness:.4,metalness:.3}),s=new U({color:16775149,emissive:16638023,emissiveIntensity:1.2}),r=(a,c,l=1)=>{const h=new ct;h.position.set(a,0,c);const d=(5.8+Math.random()*2.4)*l,f=new w(new _t(.18*l,.34*l,d,7),t);f.position.y=d*.5,f.rotation.z=(Math.random()-.5)*.14,f.castShadow=!0,h.add(f);const u=new ct;u.position.set(-Math.sin(f.rotation.z)*d*.5,d,0);for(let p=0;p<6;p++){const v=Math.PI*2*p/6,g=new w(new B(.65*l,.12*l,3.1*l),p%2===0?e:i);g.position.set(Math.sin(v)*1.35*l,-.15*l,Math.cos(v)*1.35*l),g.rotation.y=v,g.rotation.x=.42,g.castShadow=!0,u.add(g)}h.add(u),this.scene.add(h),this.palms.push({crown:u,baseRotX:(Math.random()-.5)*.04,baseRotZ:(Math.random()-.5)*.04,phase:Math.random()*Math.PI*2,speed:1.2+Math.random()*.6})};for(let a=-148;a<=148;a+=24)r(a,-148,1.1),r(a,148,1.1),r(-148,a,1.1),r(148,a,1.1);for(const a of[-31,-17,17,31])for(const c of[-31,-17,17,31])Math.abs(a)===Math.abs(c)&&r(a,c,.85);for(const a of[-104,-60,-28,28,60,104])for(const c of[-1,1]){const l=new w(new _t(.12,.16,6.2,6),n);l.position.set(c*12.2,3.1,a),l.castShadow=!0,this.scene.add(l);const h=new w(new B(1.5,.14,.14),n);h.position.set(c*11.5,6.1,a),this.scene.add(h);const d=new w(new B(.65,.22,.35),s);d.position.set(c*10.9,5.95,a),this.scene.add(d)}}buildCoastalArchways(){const t=[2282478,16020150,16498468,3462041],e=[{x:0,z:-58,rotY:0,c:t[0]},{x:0,z:58,rotY:0,c:t[1]},{x:-58,z:0,rotY:Math.PI/2,c:t[2]},{x:58,z:0,rotY:Math.PI/2,c:t[3]},{x:0,z:-130,rotY:Math.PI/2,c:t[1]},{x:0,z:130,rotY:Math.PI/2,c:t[0]},{x:-130,z:0,rotY:0,c:t[3]},{x:130,z:0,rotY:0,c:t[2]}],i=new U({color:16777215,roughness:.3,metalness:.2});for(const n of e){const s=new ct;s.position.set(n.x,0,n.z),s.rotation.y=n.rotY;const r=new U({color:n.c,emissive:n.c,emissiveIntensity:.9,roughness:.2});this.archMats.push(r);for(const l of[-1,1]){const h=new w(new B(1.2,10.5,1.2),i);h.position.set(l*11.2,5.25,0),h.castShadow=!0,s.add(h);const d=new w(new B(.42,9.6,1.35),r);d.position.set(l*11.2,5.2,0),s.add(d)}const a=new w(new B(24,1.35,1.4),i);a.position.set(0,10.5,0),a.castShadow=!0,s.add(a);const c=new w(new B(21,.45,1.55),r);c.position.set(0,10.5,0),s.add(c),this.scene.add(s)}}buildBlitzRings(){[{x:0,z:-74,rotY:Math.PI/2},{x:74,z:-40,rotY:0},{x:74,z:42,rotY:0},{x:-34,z:74,rotY:Math.PI/2},{x:-74,z:-26,rotY:0}].forEach((e,i)=>{const n=new ct;n.position.set(e.x,0,e.z),n.rotation.y=e.rotY;const s=[];for(const c of[-1,1]){const l=new U({color:10980346,emissive:8141549,emissiveIntensity:.7,roughness:.25});s.push(l);const h=new w(new _t(.42,.65,7,10),l);h.position.set(c*6.4,3.5,0),n.add(h)}const r=new U({color:12891645,emissive:9133302,emissiveIntensity:1.1,roughness:.2}),a=new w(new ae(4.5,.28,10,28),r);a.position.set(0,4.8,0),n.add(a),this.scene.add(n),this.blitzRings.push({index:i,x:e.x,z:e.z,rotY:e.rotY,group:n,ring:a,ringMat:r,pillarMats:s,passed:!1})})}buildWaypointBeam(){this.waypointBeamMat=new ft({color:16638023,transparent:!0,opacity:.28,side:ye,depthWrite:!1});const t=new w(new _t(2.6,4.4,62,16,1,!0),this.waypointBeamMat);t.position.set(0,31,0),this.waypointGroup.add(t),this.waypointRingMat=new U({color:16638023,emissive:16436245,emissiveIntensity:1.35,roughness:.2}),this.waypointRing=new w(new ae(4.8,.34,10,28),this.waypointRingMat),this.waypointRing.rotation.x=Math.PI/2,this.waypointRing.position.set(0,.38,0),this.waypointGroup.add(this.waypointRing),this.scene.add(this.waypointGroup)}getActiveTarget(){if(this.activeMission===1&&!this.completedMissions[0]){const t=this.deliveryStops[this.deliveryIndex];if(t)return{x:t.x,z:t.z,color:16638023}}if(this.activeMission===2&&!this.completedMissions[1]){let t=this.ramps[0],e=1/0;for(const i of this.ramps){const n=Math.hypot(i.x-this.carPos.x,i.z-this.carPos.z);n<e&&(e=n,t=i)}if(t)return{x:t.x,z:t.z,color:2282478}}if(this.activeMission===4&&!this.completedMissions[3]){const t=this.blitzRings.find(e=>!e.passed);if(t)return{x:t.x,z:t.z,color:10980346}}return null}refreshMissionVisuals(){const t=this.getActiveTarget();t?(this.waypointGroup.visible=!0,this.waypointGroup.position.set(t.x,0,t.z),this.waypointBeamMat.color.setHex(t.color),this.waypointRingMat.color.setHex(t.color),this.waypointRingMat.emissive.setHex(t.color)):this.waypointGroup.visible=!1;const e=this.activeMission===4&&!this.completedMissions[3];for(const i of this.blitzRings)i.group.visible=e||this.completedMissions[3],i.passed?(i.ringMat.color.setHex(3462041),i.ringMat.emissive.setHex(1096065),i.ringMat.emissiveIntensity=.5,i.pillarMats.forEach(n=>{n.color.setHex(3462041),n.emissive.setHex(1096065)})):(i.ringMat.color.setHex(e?12891645:6583435),i.ringMat.emissive.setHex(e?9133302:3359061),i.ringMat.emissiveIntensity=e?1.2:.25,i.pillarMats.forEach(n=>{n.color.setHex(e?10980346:6583435),n.emissive.setHex(e?8141549:3359061)}))}buildTraffic(){const t=[3718648,16498468,3462041,16020150,16486972,10980346,16777215,3003583,15680580,6333946,4906624,16436245],e=new U({color:988970,roughness:.12,metalness:.8}),i=new U({color:988970,roughness:.85}),n=new U({color:16777215,emissive:16710083,emissiveIntensity:1.2}),s=new U({color:15680580,emissive:14427686,emissiveIntensity:.9});[{axis:"loopCW",t:.08,speed:15,dir:1,laneOffset:4.5},{axis:"loopCW",t:.34,speed:17,dir:1,laneOffset:4.5},{axis:"loopCW",t:.62,speed:14,dir:1,laneOffset:4.5},{axis:"loopCCW",t:.2,speed:16,dir:-1,laneOffset:-4.5},{axis:"loopCCW",t:.72,speed:15,dir:-1,laneOffset:-4.5},{axis:"loopCW",t:.14,speed:22,dir:1,laneOffset:61.5},{axis:"loopCW",t:.48,speed:24,dir:1,laneOffset:61.5},{axis:"loopCW",t:.82,speed:21,dir:1,laneOffset:61.5},{axis:"loopCCW",t:.3,speed:23,dir:-1,laneOffset:52.5},{axis:"loopCCW",t:.76,speed:20,dir:-1,laneOffset:52.5},{axis:"ns",t:-.4,speed:15,dir:1,laneOffset:4.8},{axis:"ew",t:.35,speed:14,dir:-1,laneOffset:-4.8}].forEach((a,c)=>{const l=new ct,h=new U({color:t[c%t.length],roughness:.3,metalness:.4}),d=new w(new B(1.9,.7,4),h);d.position.y=.62,d.castShadow=!0,l.add(d);const f=new w(new B(1.6,.52,1.8),e);f.position.set(0,1.18,.12),f.castShadow=!0,l.add(f);for(const v of[-1,1]){const g=new w(new B(.4,.16,.1),n);g.position.set(v*.62,.68,-2.02),l.add(g);const m=new w(new B(.44,.16,.1),s);m.position.set(v*.62,.68,2.02),l.add(m)}const u=[];for(const v of[-.96,.96])for(const g of[-1.2,1.2]){const m=new w(new _t(.36,.36,.28,10),i);m.rotation.z=Math.PI/2,m.position.set(v,.36,g),l.add(m),u.push(m)}const p={group:l,x:0,z:0,heading:0,speed:a.speed,axis:a.axis,t:a.t,dir:a.dir,laneOffset:a.laneOffset,wheels:u};this.positionTrafficCar(p,0),this.scene.add(l),this.trafficCars.push(p)})}positionTrafficCar(t,e){if(t.axis==="loopCW"||t.axis==="loopCCW"){t.t=(t.t+t.speed*t.dir*e/592+1)%1;const s=t.t*4,r=74+t.laneOffset;s<1?(t.x=-r+s*2*r,t.z=-r,t.heading=t.dir>0?-Math.PI/2:Math.PI/2):s<2?(t.x=r,t.z=-r+(s-1)*2*r,t.heading=t.dir>0?Math.PI:0):s<3?(t.x=r-(s-2)*2*r,t.z=r,t.heading=t.dir>0?Math.PI/2:-Math.PI/2):(t.x=-r,t.z=r-(s-3)*2*r,t.heading=t.dir>0?0:Math.PI)}else t.axis==="ns"?(t.t+=t.speed*t.dir*e/148,t.t>1&&(t.t=1,t.dir=-1),t.t<-1&&(t.t=-1,t.dir=1),t.x=t.laneOffset*t.dir,t.z=t.t*68,t.heading=t.dir>0?Math.PI:0):(t.t+=t.speed*t.dir*e/148,t.t>1&&(t.t=1,t.dir=-1),t.t<-1&&(t.t=-1,t.dir=1),t.x=t.t*68,t.z=t.laneOffset*t.dir,t.heading=t.dir>0?-Math.PI/2:Math.PI/2);t.group.position.set(t.x,0,t.z),t.group.rotation.y=t.heading;for(const s of t.wheels)s.rotation.x-=t.speed*e*2.1}buildSportsCoupe(){this.scene.add(this.carRoot),this.rebuildCarMesh()}clearGroupResources(t){const e=new Set,i=new Set;for(t.traverse(n=>{n instanceof w&&(e.add(n.geometry),(Array.isArray(n.material)?n.material:[n.material]).forEach(r=>i.add(r)))}),e.forEach(n=>n.dispose()),i.forEach(n=>n.dispose());t.children.length>0;)t.remove(t.children[0])}rebuildCarMesh(){this.clearGroupResources(this.carBodyTilt),this.frontWheelPivots.forEach(O=>{this.clearGroupResources(O),this.carRoot.remove(O)}),this.wheelMeshes.forEach(O=>{O.parent===this.carRoot&&(O.geometry.dispose(),O.material.dispose(),this.carRoot.remove(O))}),this.frontWheelPivots=[],this.wheelMeshes=[],this.carBodyTilt.parent!==this.carRoot&&this.carRoot.add(this.carBodyTilt);const t=ws[this.currentVehicle],e=new Eu({color:t.bodyColor,roughness:t.id==="suv"?.36:.14,metalness:t.id==="suv"?.32:.68,clearcoat:.9,clearcoatRoughness:.12}),i=t.id==="hyper"?16731501:t.id==="suv"?1096065:t.id==="muscle"?9133302:440020,n=new ft({color:i,transparent:!0,opacity:.62,depthWrite:!1}),s=new w(new he(2.35,4.4),n);s.rotation.x=-Math.PI/2,s.position.y=.06,this.carBodyTilt.add(s);const r=new U({color:t.accentColor,emissive:t.id==="hyper"?16096779:t.id==="gtr"?440020:0,emissiveIntensity:t.id==="suv"||t.id==="muscle"?.04:.25,roughness:.2,metalness:.45}),a=new U({color:1120295,roughness:.35,metalness:.5}),c=new U({color:988970,roughness:.06,metalness:.9}),l=new U({color:14870768,roughness:.18,metalness:.92}),h=new U({color:988970,roughness:.88}),d=t.id==="hyper"?16498468:t.id==="muscle"?15680580:t.id==="suv"?3462041:2282478,f=new U({color:d,emissive:d,emissiveIntensity:.5}),u=new U({color:16777215,emissive:16710083,emissiveIntensity:2});this.brakeLightMat=new U({color:15680580,emissive:14427686,emissiveIntensity:.85});const p=document.createElement("canvas");p.width=64,p.height=64;const v=p.getContext("2d"),g=v.createRadialGradient(32,32,4,32,32,30);g.addColorStop(0,"rgba(15,23,42,0.58)"),g.addColorStop(.65,"rgba(15,23,42,0.22)"),g.addColorStop(1,"rgba(15,23,42,0)"),v.fillStyle=g,v.fillRect(0,0,64,64);const m=new Ee(p),M=new w(new he(t.id==="suv"?3.2:3,t.id==="suv"?5.6:5.3),new ft({map:m,transparent:!0,depthWrite:!1}));M.rotation.x=-Math.PI/2,M.position.y=.04,this.carBodyTilt.add(M);const x=t.id==="hyper"?2.24:t.id==="suv"?2.22:t.id==="muscle"?2.16:2.08,y=t.id==="suv"?4.78:t.id==="hyper"?4.68:4.52,T=t.id==="suv"?.48:.34,R=new w(new B(x+.14,.09,.56),a);R.position.set(0,T,-y*.5-.05),this.carBodyTilt.add(R);for(const O of[-1,1]){const G=new w(new B(.14,.12,y*.62),a);G.position.set(O*(x*.5+.03),T,0),this.carBodyTilt.add(G)}const L=new w(new B(x-.08,.22,.42),a);if(L.position.set(0,T+.04,y*.5-.06),this.carBodyTilt.add(L),t.id==="suv"){const O=new w(new B(x,.86,y),e);O.position.y=.86,O.castShadow=!0,this.carBodyTilt.add(O);const G=new w(new B(x-.16,.82,3.05),c);G.position.set(0,1.66,.32),G.castShadow=!0,this.carBodyTilt.add(G);const J=new w(new B(x-.12,.16,3.12),r);J.position.set(0,2.1,.32),this.carBodyTilt.add(J);for(const rt of[-.74,.74]){const Rt=new w(new B(.1,.14,2.6),l);Rt.position.set(rt,2.24,.32),this.carBodyTilt.add(Rt)}const it=new w(new _t(.46,.46,.28,16),h);it.rotation.x=Math.PI/2,it.position.set(0,1.12,y*.5+.14),this.carBodyTilt.add(it);const Q=new w(new B(1.5,.32,.16),l);Q.position.set(0,.72,-y*.5-.1),this.carBodyTilt.add(Q)}else if(t.id==="hyper"){const O=new w(new B(x,.44,y),e);O.position.y=.56,O.castShadow=!0,this.carBodyTilt.add(O);const G=new w(new B(x-.12,.22,1.72),e);G.position.set(0,.73,-1.46),G.rotation.x=.16,this.carBodyTilt.add(G);const J=new w(new B(.44,.04,y-.1),r);J.position.set(0,.8,-.02),this.carBodyTilt.add(J);const it=new w(new B(1.68,.46,1.92),c);it.position.set(0,1,.1),it.castShadow=!0,this.carBodyTilt.add(it);for(const Rt of[-.82,.82]){const K=new w(new B(.08,.52,.14),r);K.position.set(Rt,.98,-.78),K.rotation.x=-.58,this.carBodyTilt.add(K)}const Q=new w(new B(.42,.18,.88),a);Q.position.set(0,1.28,.52),this.carBodyTilt.add(Q);for(const Rt of[-.8,.8]){const K=new w(new B(.12,.36,.26),a);K.position.set(Rt,.96,2.04),this.carBodyTilt.add(K)}const rt=new w(new B(2.26,.09,.54),r);rt.position.set(0,1.18,2.1),rt.rotation.x=-.14,this.carBodyTilt.add(rt)}else if(t.id==="muscle"){const O=new w(new B(x,.64,y),e);O.position.y=.66,O.castShadow=!0,this.carBodyTilt.add(O);for(const rt of[-.36,.36]){const Rt=new w(new B(.24,.04,y-.06),r);Rt.position.set(rt,1,0),this.carBodyTilt.add(Rt)}const G=new w(new B(.74,.26,.96),l);G.position.set(0,1.12,-1.08),this.carBodyTilt.add(G);const J=new w(new B(1.78,.56,1.88),c);J.position.set(0,1.24,.32),J.castShadow=!0,this.carBodyTilt.add(J);const it=new w(new B(1.68,.1,1.48),e);it.position.set(0,1.54,.34),this.carBodyTilt.add(it);const Q=new w(new B(x-.12,.2,.28),e);Q.position.set(0,1.06,y*.5-.14),Q.rotation.x=-.35,this.carBodyTilt.add(Q)}else{const O=new w(new B(x,.56,y),e);O.position.y=.62,O.castShadow=!0,this.carBodyTilt.add(O);const G=new w(new B(1.88,.2,1.56),a);G.position.set(0,.88,-1.25),G.rotation.x=.1,this.carBodyTilt.add(G);const J=new w(new B(1.72,.56,1.95),c);J.position.set(0,1.18,.22),J.castShadow=!0,this.carBodyTilt.add(J);for(const rt of[-.84,.84]){const Rt=new w(new B(.08,.56,.12),e);Rt.position.set(rt,1.18,-.72),Rt.rotation.x=-.45,this.carBodyTilt.add(Rt)}const it=new w(new B(1.56,.1,1.45),e);it.position.set(0,1.48,.26),this.carBodyTilt.add(it);for(const rt of[-.72,.72]){const Rt=new w(new B(.12,.44,.24),a);Rt.position.set(rt,1.12,1.92),this.carBodyTilt.add(Rt)}const Q=new w(new B(2.14,.1,.46),a);Q.position.set(0,1.38,1.96),Q.rotation.x=-.12,this.carBodyTilt.add(Q)}const C=y*.5+.02,S=-y*.5-.02,_=new w(new B(x-.28,.12,.09),u);_.position.set(0,t.id==="suv"?.92:.64,S),this.carBodyTilt.add(_);const E=new w(new B(x-.26,.14,.1),this.brakeLightMat);E.position.set(0,t.id==="suv"?.98:.7,C),this.carBodyTilt.add(E);for(const O of[-.48,.48]){const G=new w(new _t(.1,.1,.34,10),l);G.rotation.x=Math.PI/2,G.position.set(O,T+.06,C+.08),this.carBodyTilt.add(G)}const z=new Qe(.22,1.65,8);z.rotateX(Math.PI/2);const N=new ft({color:2282478,transparent:!0,opacity:.9});this.flameLeft=new w(z,N),this.flameLeft.position.set(-.48,T+.06,C+.72),this.flameLeft.visible=!1,this.carBodyTilt.add(this.flameLeft),this.flameRight=new w(z,N),this.flameRight.position.set(.48,T+.06,C+.72),this.flameRight.visible=!1,this.carBodyTilt.add(this.flameRight);const F=t.id==="suv"?.49:.41,X=x*.5+.02,W=[{x:-X,y:F,z:-1.4,front:!0,wide:!1},{x:X,y:F,z:-1.4,front:!0,wide:!1},{x:-X,y:F,z:1.4,front:!1,wide:t.id==="muscle"},{x:X,y:F,z:1.4,front:!1,wide:t.id==="muscle"}];for(const O of W){const G=O.wide?.44:t.id==="suv"?.4:.34,J=new w(new _t(F,F,G,16),h);J.rotation.z=Math.PI/2,J.castShadow=!0;const it=new w(new _t(F*.62,F*.62,G+.02,10),l);J.add(it);for(let rt=0;rt<3;rt++){const Rt=new w(new B(G+.04,F*1.15,.07),a);Rt.rotation.y=rt*Math.PI/3,J.add(Rt)}const Q=new w(new B(.14,.24,.22),f);if(Q.position.set(O.x<0?-.1:.1,.05,.08),O.front){const rt=new ct;rt.position.set(O.x,O.y,O.z),rt.add(J),rt.add(Q),this.carRoot.add(rt),this.frontWheelPivots.push(rt)}else J.position.set(O.x,O.y,O.z),this.carRoot.add(J);this.wheelMeshes.push(J)}}buildParticlePool(){for(let t=0;t<80;t++){const e=new ft({color:16777215,transparent:!0,opacity:0}),i=new w(this.particleGeo,e);i.visible=!1,this.scene.add(i),this.particles.push({mesh:i,mat:e,vel:new P,life:0,maxLife:1,gravity:0,baseScale:1,grow:0})}}spawnParticle(t,e,i,n,s=1,r=0,a=0){const c=this.particles.find(l=>l.life<=0);c&&(c.mesh.position.copy(t),c.vel.copy(e),c.mat.color.setHex(i),c.mat.opacity=.92,c.mesh.visible=!0,c.life=n,c.maxLife=n,c.gravity=r,c.baseScale=s,c.grow=a,c.mesh.scale.setScalar(s))}emitBurst(t,e,i,n=8,s=12){for(let r=0;r<e;r++){const a=Math.random()*Math.PI*2,c=(.4+Math.random()*.8)*n;this.spawnParticle(t,new P(Math.cos(a)*c,2.2+Math.random()*n*.65,Math.sin(a)*c),i,.45+Math.random()*.45,.85+Math.random()*.75,s,-.4)}}sampleRampHeight(t,e){for(const i of this.ramps){const n=t-i.x,s=e-i.z,r=n*i.dirX+s*i.dirZ,a=n*i.rightX+s*i.rightZ;if(Math.abs(a)<=i.width*.5&&Math.abs(r)<=i.length*.5)return{height:Qt.clamp((r+i.length*.5)/i.length,0,1)*i.height,slopeAngle:Math.atan2(i.height,i.length),ramp:i}}return{height:0,slopeAngle:0,ramp:null}}update(t){if(this.disposed)return;const e=Math.min(t,.05);this.time+=e;const i=this.ctx.getSettings().reducedMotion;this.waterTime+=e,this.oceanMat.map&&(this.oceanMat.map.offset.x=this.waterTime*.04%1,this.oceanMat.map.offset.y=this.waterTime*.025%1);for(const E of this.palms)E.crown.rotation.x=E.baseRotX+Math.sin(this.time*E.speed+E.phase)*.055,E.crown.rotation.z=E.baseRotZ+Math.cos(this.time*E.speed*.8+E.phase)*.055;for(const E of this.clouds)E.group.position.x+=E.speed*e,E.group.position.x>260&&(E.group.position.x=-260);const n=.5+.5*Math.sin(this.time*4.2);if(this.archMats.forEach((E,z)=>{E.emissiveIntensity=.65+.55*(.5+.5*Math.sin(this.time*3+z*1.1))}),this.waypointGroup.visible){this.waypointBeamMat.opacity=.22+n*.14;const E=.94+n*.14;this.waypointRing.scale.set(E,E,1)}for(const E of this.blitzRings)!E.passed&&E.group.visible&&(E.ring.rotation.z+=e*1.25);if(!this.paused)for(const E of this.trafficCars)this.positionTrafficCar(E,e);if(this.paused||!this.running){this.updateCamera(e);return}this.completed||(this.elapsedMs+=e*1e3),this.bumpCooldown>0&&(this.bumpCooldown-=e);const s=(this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0)-(this.keys.has("KeyS")||this.keys.has("ArrowDown")?1:0),r=(this.keys.has("KeyA")||this.keys.has("ArrowLeft")?1:0)-(this.keys.has("KeyD")||this.keys.has("ArrowRight")?1:0),a=this.keys.has("Space")||this.touchDrift,c=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.touchNitro,l=-Math.sin(this.carHeading),h=-Math.cos(this.carHeading),d=Math.cos(this.carHeading),f=-Math.sin(this.carHeading);let u=this.carVel.x*l+this.carVel.z*h,p=this.carVel.x*d+this.carVel.z*f;this.boosting=c&&this.nitro>1,this.boosting&&(this.nitro=Math.max(0,this.nitro-e*32));const v=ws[this.currentVehicle],g=s>=0?v.accel:26,m=this.boosting?v.boostAccel:0,M=this.boosting?v.boostSpeed:v.topSpeed;if(this.grounded){s!==0?u+=s*g*e:u*=Math.exp(-1.55*e),this.boosting&&(u+=m*e),u=Qt.clamp(u,-18,M);const E=Qt.clamp(Math.abs(u)/14,0,1),z=u<-.5?-1:1,N=a?v.steerRate+.65:v.steerRate;this.carHeading+=r*N*E*z*e;const F=-Math.sin(this.carHeading),X=-Math.cos(this.carHeading),W=Math.cos(this.carHeading),O=-Math.sin(this.carHeading),G=a?v.driftGrip:v.grip;p*=Math.exp(-G*e),a&&Math.abs(u)>10&&Math.abs(r)>.1&&(p+=r*-u*v.driftKick*e),this.carVel.x=F*u+W*p,this.carVel.z=X*u+O*p;const J=Math.abs(p);if(this.drifting=(a||J>6.5)&&J>3.2&&Math.abs(u)>8,this.drifting){this.nitro=Math.min(100,this.nitro+e*v.nitroCharge);const it=e*(38+J*4.2);if(this.driftChain+=it,this.driftChainTimer=1.05,this.completedMissions[2]||(this.driftMissionPts+=it,this.activeMission===3&&this.driftMissionPts>=Dr&&this.completeMission(3,"M3 Drift Fever")),!i){if(this.skidTimer-=e,this.skidTimer<=0&&this.carPos.y<.18){this.skidTimer=.032;for(const Q of[-.94,.94]){const rt=this.skidPool[this.skidCursor%this.skidPool.length];this.skidCursor++,rt.position.set(this.carPos.x+W*Q-F*1.4,.045,this.carPos.z+O*Q-X*1.4),rt.rotation.y=this.carHeading,rt.visible=!0}}if(this.smokeTimer-=e,this.smokeTimer<=0){this.smokeTimer=.04;for(const Q of[-.92,.92]){const rt=new P(this.carPos.x+W*Q-F*1.7,this.carPos.y+.2,this.carPos.z+O*Q-X*1.7);this.spawnParticle(rt,new P((Math.random()-.5)*1.8,1.3+Math.random()*1.1,(Math.random()-.5)*1.8),a?16317180:14870768,.52,.72,-.6,2.5)}}}}}else this.carHeading+=r*.7*e,this.carVel.y-=Og*e,this.airTime+=e,this.completedMissions[1]||(this.stuntAirtime+=e,this.activeMission===2&&this.stuntAirtime>=bl&&this.completeMission(2,"M2 Stunt Jump"));if(!this.drifting&&this.driftChain>0&&(this.driftChainTimer-=e,this.driftChainTimer<=0)){const E=Math.round(this.driftChain);E>=10&&(this.totalDriftPts+=E,this.totalScore+=E),this.driftChain=0}this.carPos.x+=this.carVel.x*e,this.carPos.z+=this.carVel.z*e;const x=Math.abs(this.carPos.x)<10.2&&this.carPos.z>=$e,y=Math.abs(this.carPos.z)<10.2&&this.carPos.x>=$e,T=$e+2.2,R=x||this.carPos.z>$e+34?222:T,L=y||this.carPos.x>$e+34?222:T;this.carPos.x<-T?(this.carPos.x=-T,this.carVel.x=Math.abs(this.carVel.x)*.35,this.onWallBump()):this.carPos.x>L&&(this.carPos.x=L,this.carVel.x=-Math.abs(this.carVel.x)*.35,this.onWallBump()),this.carPos.z<-T?(this.carPos.z=-T,this.carVel.z=Math.abs(this.carVel.z)*.35,this.onWallBump()):this.carPos.z>R&&(this.carPos.z=R,this.carVel.z=-Math.abs(this.carVel.z)*.35,this.onWallBump());for(const E of this.colliders){if(this.carPos.y>E.height+.5)continue;const z=Qt.clamp(this.carPos.x,E.minX,E.maxX),N=Qt.clamp(this.carPos.z,E.minZ,E.maxZ),F=this.carPos.x-z,X=this.carPos.z-N,W=F*F+X*X;if(W<xo*xo){const O=Math.sqrt(W)||.001,G=F/O,J=X/O,it=xo-O;this.carPos.x+=G*it,this.carPos.z+=J*it;const Q=this.carVel.x*G+this.carVel.z*J;Q<0&&(this.carVel.x-=1.3*Q*G,this.carVel.z-=1.3*Q*J,this.carVel.x*=.88,this.carVel.z*=.88,-Q>5&&this.onWallBump(new P(z,this.carPos.y+.8,N)))}}if(this.carPos.y<1.8){const E=xo+Fg;for(const z of this.trafficCars){const N=this.carPos.x-z.x,F=this.carPos.z-z.z,X=N*N+F*F;if(X<E*E){const W=Math.sqrt(X)||.001,O=N/W,G=F/W,J=E-W;this.carPos.x+=O*J,this.carPos.z+=G*J;const it=this.carVel.x*O+this.carVel.z*G;it<0&&(this.carVel.x-=1.25*it*O,this.carVel.z-=1.25*it*G),this.carVel.x+=O*(4/v.ramPower),this.carVel.z+=G*(4/v.ramPower),this.onWallBump(new P((this.carPos.x+z.x)*.5,.9,(this.carPos.z+z.z)*.5))}}}const C=this.sampleRampHeight(this.carPos.x,this.carPos.z);if(this.grounded){const E=this.carPos.y;if(C.ramp&&C.height>=E-.5){this.carPos.y=C.height;const z=this.carVel.x*C.ramp.dirX+this.carVel.z*C.ramp.dirZ;C.height>C.ramp.height*.84&&z>11&&this.time-this.lastRampTime>.45&&(this.grounded=!1,this.airTime=0,this.lastRampTime=this.time,this.carVel.y=Math.max(10.5,z*.42),this.totalJumps+=1,this.totalScore+=100,this.ctx.audio.playJump(),this.emitBurst(this.carPos.clone().add(new P(0,.4,0)),10,2282478,9,14),this.ctx.onNotify("Stunt Jump! +100","success"))}else E>.08&&!C.ramp?(this.grounded=!1,this.airTime=0,this.carVel.y=Math.max(this.carVel.y,2)):(this.carPos.y=0,this.carVel.y=0)}else{this.carPos.y+=this.carVel.y*e;const E=C.height;if(this.carPos.y<=E&&this.carVel.y<=0){this.carPos.y=E,this.grounded=!0;const z=Math.abs(this.carVel.y);this.carVel.y=0,this.airTime>.35&&(this.bodySquash=Math.min(.28,z*.018),this.ctx.audio.playLand(),this.emitBurst(this.carPos.clone().add(new P(0,.25,0)),8,16708551,6,8))}}if(this.activeMission===1&&!this.completedMissions[0])if(this.deliveryTimeLeft-=e,this.deliveryTimeLeft<=0)this.deliveryTimeLeft=Mo,this.deliveryIndex=0,this.refreshMissionVisuals(),this.ctx.audio.playInvalid(),this.ctx.onNotify("Delivery timer expired! Resetting stops — press 1 or chase Stop 1.","warn");else{const E=this.deliveryStops[this.deliveryIndex];E&&Math.hypot(this.carPos.x-E.x,this.carPos.z-E.z)<7.5&&(this.deliveryIndex+=1,this.totalScore+=150,this.nitro=Math.min(100,this.nitro+20),this.emitBurst(new P(E.x,2,E.z),14,16638023,11,10),this.deliveryIndex>=this.deliveryStops.length?this.completeMission(1,"M1 Express Delivery"):(this.ctx.audio.playPickup(),this.ctx.onNotify(`Delivery Stop ${this.deliveryIndex}/4! +150 pts`,"success"),this.refreshMissionVisuals()))}if(this.activeMission===4&&!this.completedMissions[3])for(const E of this.blitzRings)!E.passed&&Math.hypot(this.carPos.x-E.x,this.carPos.z-E.z)<8.4&&(E.passed=!0,this.blitzCleared+=1,this.totalScore+=150,this.nitro=Math.min(100,this.nitro+22),this.emitBurst(new P(E.x,3,E.z),16,10980346,12,10),this.blitzCleared>=this.blitzRings.length?this.completeMission(4,"M4 Ring Blitz"):(this.ctx.audio.playPickup(),this.ctx.onNotify(`Ring Blitz ${this.blitzCleared}/${this.blitzRings.length}! +150 pts`,"success"),this.refreshMissionVisuals()));if(this.activeMission===2&&!this.completedMissions[1]){const E=this.getActiveTarget();E&&this.waypointGroup.position.set(E.x,0,E.z)}this.carRoot.position.copy(this.carPos),this.carRoot.rotation.y=this.carHeading,this.steerVisual=Qt.lerp(this.steerVisual,r*.48,Math.min(1,e*12)),this.frontWheelPivots.forEach(E=>{E.rotation.y=this.steerVisual}),this.wheelSpin-=u*e*2.1,this.wheelMeshes.forEach(E=>{E.rotation.x=this.wheelSpin});const S=(this.grounded?C.ramp?C.slopeAngle*.85:s*-.045+(this.boosting?-.055:0):Qt.clamp(this.carVel.y*.018,-.22,.22))*v.pitchScale,_=Qt.clamp(-p*.012-r*.05,-.18,.18)*v.rollScale;if(this.bodyPitch=Qt.lerp(this.bodyPitch,S,Math.min(1,e*10)),this.bodyRoll=Qt.lerp(this.bodyRoll,_,Math.min(1,e*10)),this.bodySquash=Qt.lerp(this.bodySquash,0,Math.min(1,e*12)),this.carBodyTilt.rotation.x=this.bodyPitch,this.carBodyTilt.rotation.z=this.bodyRoll,this.carBodyTilt.position.y=-this.bodySquash*.45,this.carBodyTilt.scale.set(1+this.bodySquash*.25,1-this.bodySquash*.35,1+this.bodySquash*.15),this.brakeLightMat.emissiveIntensity=s<0||a?3.2:.65,this.flameLeft.visible=this.boosting,this.flameRight.visible=this.boosting,this.boosting){const E=.85+Math.random()*.45;this.flameLeft.scale.set(1,1,E),this.flameRight.scale.set(1,1,E)}for(const E of this.particles){if(E.life<=0)continue;if(E.life-=e,E.life<=0){E.mesh.visible=!1;continue}E.vel.y-=E.gravity*e,E.mesh.position.addScaledVector(E.vel,e);const z=1-E.life/E.maxLife;E.mat.opacity=(1-z)*.9,E.mesh.scale.setScalar(Math.max(.05,E.baseScale+E.grow*z))}this.updateCamera(e,Math.abs(u)),this.drawMinimap(),this.hudTimer+=e,this.hudTimer>.08&&(this.hudTimer=0,this.pushHud(Math.abs(u)))}onWallBump(t){this.bumpCooldown>0||(this.bumpCooldown=.25,this.ctx.audio.playInvalid(),t&&this.emitBurst(t,6,16486972,7,14))}updateCamera(t,e=0){!this.dragActive&&e>4&&(this.orbitYawOffset=Qt.lerp(this.orbitYawOffset,0,Math.min(1,t*1.8)),this.orbitPitchOffset=Qt.lerp(this.orbitPitchOffset,0,Math.min(1,t*1.4)));const i=this.carHeading+this.orbitYawOffset,n=10.6+(this.boosting?1.4:0),s=4.6+this.orbitPitchOffset*6,r=new P(this.carPos.x+Math.sin(i)*n,this.carPos.y+s,this.carPos.z+Math.cos(i)*n);this.camera.position.lerp(r,Math.min(1,t*8.5));const a=new P(this.carPos.x-Math.sin(this.carHeading)*3.8,this.carPos.y+1.45,this.carPos.z-Math.cos(this.carHeading)*3.8);this.camera.lookAt(a);const l=!this.ctx.getSettings().reducedMotion&&this.boosting?this.nitroFov:this.baseFov,h=Qt.lerp(this.camera.fov,l,Math.min(1,t*7.5));Math.abs(h-this.camera.fov)>.02&&(this.camera.fov=h,this.camera.updateProjectionMatrix())}finishAllMissions(){if(this.completed=!0,this.driftChain>0){const s=Math.round(this.driftChain);this.totalDriftPts+=s,this.totalScore+=s,this.driftChain=0}const t=this.elapsedMs/1e3,e=Math.round(this.totalScore),i=e>=1500?"gold":e>=1e3?"silver":"bronze",n=[];this.totalDriftPts>=400&&n.push("Drift Fever Master"),this.totalJumps>=2&&n.push("Stunt Flyer (2+ jumps)"),t<95&&n.push("Speed Runner"),this.result={attemptId:`drift-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,gameId:"driftcity",completed:!0,score:e,durationMs:Math.round(this.elapsedMs),medal:i,collectiblesFound:this.getCompletedCount(),collectiblesTotal:Xn,optionalObjectives:n,completedAt:Date.now(),summaryNote:`All 4 Side Missions complete in ${t.toFixed(1)}s • Drift +${this.totalDriftPts} • Jumps: ${this.totalJumps}`},this.ctx.audio.playVictory(),this.ctx.onComplete(this.result),this.ctx.onNotify("All 4 Side Missions cleared! Keep cruising Drift City freely!","success")}getMissionProgressText(){if(this.completed)return"All Done!";switch(this.activeMission){case 1:return this.completedMissions[0]?"Delivery ✓":`Delivery ${this.deliveryIndex}/4 • ${Math.max(0,Math.ceil(this.deliveryTimeLeft))}s`;case 2:return this.completedMissions[1]?"Stunts ✓":`Stunt ${this.stuntAirtime.toFixed(1)}/${bl}s`;case 3:return this.completedMissions[2]?"Drift ✓":`Drift ${Math.min(Dr,Math.round(this.driftMissionPts))}/${Dr}`;case 4:return this.completedMissions[3]?"Blitz ✓":`Blitz ${this.blitzCleared}/${this.blitzRings.length}`}}pushHud(t=0){const e=Math.round(t*3.1),i=Math.round(this.nitro),n=this.getCompletedCount(),s=Math.round(this.totalScore+this.driftChain),r={1:"Follow the golden sky beam — hit 4 Delivery stops before time runs out!",2:"Launch off cyan stunt ramps to accumulate 2.5s of airtime!",3:"Hold Space around corners to slide and rack up 400 Drift pts!",4:"Sprint through the 5 glowing violet Ring Blitz arches!"};this.ctx.onHudUpdate({title:"Drift City",objective:this.completed?"All Side Missions Complete! Keep cruising or press R to reset.":r[this.activeMission],metrics:[{label:"Vehicle",value:ws[this.currentVehicle].name,accent:ws[this.currentVehicle].hudColor},{label:"Speed",value:`${e} km/h`,accent:this.boosting?"#22d3ee":void 0},{label:"Nitro",value:`${i}%`,accent:i>=30?"#22d3ee":"#94a3b8"},{label:"Mission",value:this.getMissionProgressText(),accent:"#fde047"},{label:"Side Missions",value:`${n}/${Xn}`,accent:n===Xn?"#34d399":"#a78bfa"},{label:"Score",value:`${s}`,accent:"#34d399"}],statusHint:"WASD: Drive • V: Switch Car • Space: Drift • Shift: Nitro • 1–4: Missions",touchControls:"driftcity"})}getScene(){return this.scene}getCamera(){return this.camera}getResult(){return this.result}getDiagnostics(){let t=0,e=0,i=0;return this.scene.traverse(n=>{i+=1,n instanceof w&&(t+=1,e+=Array.isArray(n.material)?n.material.length:1)}),{moduleId:this.id,mounted:!0,paused:this.paused,disposed:this.disposed,activeObjects:i,geometries:t,materials:e,notes:`Side Missions ${this.getCompletedCount()}/${Xn}, Active M${this.activeMission}, Traffic ${this.trafficCars.length}, Buildings ${this.colliders.length}, Ramps ${this.ramps.length}`}}resize(t,e){this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix()}dispose(){this.disposed=!0,this.running=!1,this.minimapCanvas&&this.minimapCanvas.parentElement&&this.minimapCanvas.parentElement.removeChild(this.minimapCanvas),this.minimapCanvas=null,this.minimapCtx=null,window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("pointerup",this.onPointerUp),this.ctx.canvas.removeEventListener("pointerdown",this.onPointerDown),this.texturesToDispose.forEach(i=>i.dispose()),this.texturesToDispose=[];const t=new Set,e=new Set;this.scene.traverse(i=>{i instanceof w&&(t.has(i.geometry)||(t.add(i.geometry),i.geometry.dispose()),(Array.isArray(i.material)?i.material:[i.material]).forEach(s=>{e.has(s)||(e.add(s),s.dispose())}))})}}const mn=70,ri=mn/2,oi=ri-2.2,un=.55,Ur=11.4,kg=42,Sl=29,El=.17,Tl=1.35,Al=3.1,Rl=.155,Gg=5,Pl=.8,Cl=48,Hg=.28,Vg=1.5,zr=100,Wg=.78,Xg=20,Ll=.75,Il=18,$g=3.2,_s=27,Dl=[["walker","walker","walker","walker","walker","walker"],["walker","runner","walker","brute","runner","walker","runner","walker","brute"],["walker","runner","brute","runner","walker","runner","brute","runner","walker","runner","walker","brute"]];function Yg(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),i=e.createLinearGradient(0,0,256,256);i.addColorStop(0,"#06b6d4"),i.addColorStop(.5,"#0d9488"),i.addColorStop(1,"#0891b2"),e.fillStyle=i,e.fillRect(0,0,256,256);for(let s=0;s<64;s++){const r=s*59%256,a=s*83%256,c=18+s%5*9,l=4+s%3*2.5;e.fillStyle=s%3===0?"rgba(255, 214, 170, 0.26)":"rgba(103, 232, 249, 0.2)",e.beginPath(),e.ellipse(r,a,c,l,0,0,Math.PI*2),e.fill()}e.fillStyle="rgba(255, 238, 210, 0.36)";for(let s=0;s<36;s++){const r=(s*67+19)%256,a=(s*37+11)%256;e.beginPath(),e.ellipse(r,a,8+s%4*5,1.5,0,0,Math.PI*2),e.fill()}const n=new Ee(t);return n.wrapS=fe,n.wrapT=fe,n.repeat.set(22,22),n.colorSpace=te,n}function qg(o,t){const e=document.createElement("canvas");e.width=512,e.height=128;const i=e.getContext("2d");i.fillStyle="#1e1b4b",i.fillRect(0,0,512,128),i.strokeStyle=t,i.lineWidth=8,i.strokeRect(10,10,492,108),i.font='bold 54px "Segoe UI", system-ui, sans-serif',i.textAlign="center",i.textBaseline="middle",i.shadowColor=t,i.shadowBlur=18,i.fillStyle="#fff7ed",i.fillText(o,256,66);const n=new Ee(e);return n.colorSpace=te,n}function Kg(){const o=document.createElement("canvas");o.width=16,o.height=512;const t=o.getContext("2d"),e=t.createLinearGradient(0,0,0,512);e.addColorStop(0,"#4c1d95"),e.addColorStop(.26,"#9d4edd"),e.addColorStop(.46,"#f472b6"),e.addColorStop(.62,"#ff9f68"),e.addColorStop(.76,"#ffcca8"),e.addColorStop(1,"#ffedd5"),t.fillStyle=e,t.fillRect(0,0,16,512);const i=new Ee(o);return i.colorSpace=te,i}class Zg{id="zombies";ctx;scene;camera;mounted=!1;paused=!1;disposed=!1;finished=!1;result=null;attemptCounter=0;oceanTex=null;palms=[];obstacles=[];healthPads=[];worldTime=0;avatar;blasterGroup;muzzleFlash;muzzleLight;aimReticle;shieldRing;playerX=0;playerZ=6;playerVx=0;playerVz=0;playerYaw=Math.PI;playerShield=zr;invulnTimer=0;dashTimer=0;dashCooldown=0;dashDirX=0;dashDirZ=-1;fireCooldown=0;overdriveTimer=0;overdriveSpawnTimer=11;muzzleTimer=0;blasterRecoil=0;cameraShake=0;bolts=[];zombies=[];medOrbs=[];overdriveOrbs=[];particles=[];nextZombieId=1;particleGeo=new B(.24,.24,.24);hpBgGeo=new he(1.1,.16);hpFillGeo=new he(1.02,.1);hpBgMat=new ft({color:988970,transparent:!0,opacity:.78,side:ye});waveIndex=0;waveBannerTimer=0;spawnQueue=[];spawnClock=0;kills=0;score=0;combo=0;comboTimer=0;bestCombo=0;damageHits=0;elapsedMs=0;hudTimer=0;lastWaveAnnounced=-1;keys=new Set;pointerDown=!1;pointerActive=!1;pointerNdc=new lt(0,0);raycaster=new vh;aimPlane=new Ci(new P(0,1,0),-1);aimHitPoint=new P;onKeyDown=t=>{if(this.paused||this.disposed)return;const e=t.code;(e==="Space"||e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight")&&t.preventDefault(),this.keys.add(e),e==="ShiftLeft"||e==="ShiftRight"?this.tryDash():e==="KeyF"||e==="Space"?this.tryFire():e==="KeyR"&&!t.repeat&&this.restart()};onKeyUp=t=>{this.keys.delete(t.code)};updatePointerNdc(t,e){const i=this.ctx.canvas.getBoundingClientRect();i.width<=0||i.height<=0||(this.pointerNdc.x=(t-i.left)/i.width*2-1,this.pointerNdc.y=-((e-i.top)/i.height)*2+1,this.pointerActive=!0)}onPointerMove=t=>{this.paused||this.disposed||this.updatePointerNdc(t.clientX,t.clientY)};onPointerDown=t=>{this.paused||this.disposed||t.button!==0||(this.updatePointerNdc(t.clientX,t.clientY),this.pointerDown=!0,this.tryFire())};onPointerUp=()=>{this.pointerDown=!1};onWindowBlur=()=>{this.keys.clear(),this.pointerDown=!1};async create(t){this.ctx=t,this.scene=new _n,this.scene.background=new Lt(16752488),this.scene.fog=new Oo(16764072,36,132);const e=this.ctx.canvas.clientWidth||window.innerWidth,i=this.ctx.canvas.clientHeight||window.innerHeight;this.camera=new Ae(56,e/Math.max(1,i),.2,260),this.camera.position.set(0,15.5,22),this.camera.lookAt(0,1,0),this.buildLightingAndSky(),this.buildBoardwalk(),this.buildStorefronts(),this.buildPropsAndPads(),this.buildPlayer(),this.initPools()}buildLightingAndSky(){const t=Kg(),e=new w(new me(180,24,18),new ft({map:t,side:He,fog:!1}));this.scene.add(e);const i=new w(new Ye(22,32),new ft({color:16769690,fog:!1,transparent:!0,opacity:.92}));i.position.set(-28,22,-135),this.scene.add(i);const n=new w(new Ye(38,32),new ft({color:16752747,fog:!1,transparent:!0,opacity:.28}));n.position.set(-28,22,-136),this.scene.add(n);const s=new bn(16768184,3065014,1.1);this.scene.add(s);const r=new Ue(16760184,2.15);r.position.set(-26,36,-24),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.camera.near=2,r.shadow.camera.far=110;const a=42;r.shadow.camera.left=-a,r.shadow.camera.right=a,r.shadow.camera.top=a,r.shadow.camera.bottom=-a,r.shadow.bias=-5e-4,this.scene.add(r);const c=new Ue(6809849,.65);c.position.set(28,20,32),this.scene.add(c)}buildBoardwalk(){this.oceanTex=Yg();const t=new w(new he(360,360),new U({map:this.oceanTex,roughness:.28,metalness:.12}));t.rotation.x=-Math.PI/2,t.position.y=-1.6,this.scene.add(t);const e=Ka();e.wrapS=fe,e.wrapT=fe,e.repeat.set(8,8),e.colorSpace=te;const i=new w(new B(mn,1,mn),new U({map:e,roughness:.72,metalness:.05}));i.position.y=-.5,i.receiveShadow=!0,this.scene.add(i);const n=Th();n.wrapS=fe,n.wrapT=fe,n.repeat.set(16,6),n.colorSpace=te;const s=new w(new B(164,.9,44),new U({map:n,roughness:.88,metalness:.02}));s.position.set(0,-.78,-ri-18),s.receiveShadow=!0,this.scene.add(s);const r=new U({color:16708551,roughness:.6,metalness:.06}),a=new U({color:16776171,roughness:.45,metalness:.1}),c=new U({color:3003583,roughness:.4,metalness:.15}),l=new U({color:7884850,roughness:.9}),h=new _t(.45,.5,3.2,8);for(let p=-30;p<=30;p+=10)[[p,ri+.2],[ri+.2,p],[-ri-.2,p]].forEach(([g,m])=>{const M=new w(h,l);M.position.set(g,-2,m),this.scene.add(M)});[{x:0,z:ri-.45,sx:mn,sz:.9,railH:!0},{x:-ri+.45,z:0,sx:.9,sz:mn,railH:!0},{x:ri-.45,z:0,sx:.9,sz:mn,railH:!0},{x:0,z:-ri+.45,sx:mn,sz:.9,railH:!1}].forEach(p=>{const v=new w(new B(p.sx,.36,p.sz),r);if(v.position.set(p.x,.18,p.z),v.receiveShadow=!0,this.scene.add(v),p.railH){const g=new w(new B(p.sx>p.sz?p.sx:.22,.14,p.sz>p.sx?p.sz:.22),c);g.position.set(p.x,1.05,p.z),this.scene.add(g);const m=new w(new B(p.sx>p.sz?p.sx:.14,.1,p.sz>p.sx?p.sz:.14),a);m.position.set(p.x,.65,p.z),this.scene.add(m)}});const f=new w(new Oe(6.8,7.5,48),new ft({color:3003583,transparent:!0,opacity:.42,side:ye}));f.rotation.x=-Math.PI/2,f.position.y=.025,this.scene.add(f);const u=new w(new Oe(2.6,3,6),new ft({color:16639626,transparent:!0,opacity:.38,side:ye}));u.rotation.x=-Math.PI/2,u.position.y=.028,this.scene.add(u)}buildStorefronts(){const t=[{x:-25,w:12,h:16.5,hex:"#fda4af",color:16622767,neon:2282478,awning:16773618,label:"SURF CLUB"},{x:-12.5,w:11.4,h:20.5,hex:"#a7f3d0",color:11006928,neon:16020150,awning:15531509,label:"GELATO BAY"},{x:0,w:12.8,h:24.5,hex:"#fde68a",color:16639626,neon:3003583,awning:16776171,label:"SUNSET PIER"},{x:12.5,w:11.4,h:19.5,hex:"#a5f3fc",color:10875900,neon:16498468,awning:15531775,label:"ARCADE 88"},{x:25,w:12,h:17.2,hex:"#ddd6fe",color:14538494,neon:16478597,awning:16118783,label:"PALM DINER"}],e=new U({color:16772565,emissive:16498468,emissiveIntensity:.65,roughness:.2,metalness:.35}),i=new U({color:16776695,roughness:.45});t.forEach(n=>{const s=new ct;s.position.set(n.x,0,-ri-4.4);const r=qa(n.hex,"#ffedd5");r.colorSpace=te;const a=new U({map:r,roughness:.36,metalness:.22}),c=new U({color:n.color,roughness:.5}),l=new w(new B(n.w,n.h,8.2),a);l.position.y=n.h/2,l.castShadow=!0,l.receiveShadow=!0,s.add(l);const h=new w(new B(n.w*.72,2.2,8.5),i);h.position.y=n.h+1.1,s.add(h);const d=new w(new B(n.w*.44,1.8,8.7),c);d.position.y=n.h+3,s.add(d);const f=new ft({color:n.neon}),u=new w(new B(n.w*.94,.32,.36),f);u.position.set(0,n.h-.6,4.18),s.add(u);const p=new w(new B(n.w*.96,.18,.28),f);p.position.set(0,8.2,4.16),s.add(p);const v=new w(new B(n.w*.9,.3,2.6),new U({color:n.awning,roughness:.48}));v.position.set(0,4.1,5.1),v.rotation.x=.28,s.add(v);const g=new w(new B(n.w*.92,.14,.16),f);g.position.set(0,3.74,6.32),s.add(g),[-n.w*.27,n.w*.27].forEach(y=>{const T=new w(new B(3,2.8,.22),e);T.position.set(y,2,4.14),s.add(T)});const m=new w(new B(2.2,3.2,.24),new U({color:1013358,roughness:.32}));m.position.set(0,1.6,4.14),s.add(m);const M=qg(n.label,`#${n.neon.toString(16).padStart(6,"0")}`),x=new w(new he(n.w*.7,1.55),new ft({map:M}));x.position.set(0,6.45,4.2),s.add(x),this.scene.add(s)})}buildPalmTree(t,e,i,n=1){const s=new ct;s.position.set(t,0,e),s.scale.setScalar(n);const r=new U({color:9133628,roughness:.88}),a=new U({color:1096065,roughness:.62,side:ye}),c=5;let l=0,h=t>0?-.18:.18;for(let f=0;f<c;f++){const u=i/c,p=new w(new _t(.26-f*.03,.34-f*.03,u+.12,7),r);p.position.set(h*f,l+u/2,f*.08),p.rotation.z=h*.35,p.castShadow=!0,s.add(p),l+=u}const d=new ct;d.position.set(h*(c-1),l+.1,(c-1)*.08);for(let f=0;f<7;f++){const u=f/7*Math.PI*2,p=new ct;p.rotation.y=u;const v=new w(new B(.65,.08,3.1),a);v.position.set(0,.12,1.5),v.rotation.x=.28+f%2*.14,v.castShadow=!0,p.add(v),d.add(p)}s.add(d),this.palms.push({crown:d,phase:Math.random()*Math.PI*2}),this.scene.add(s)}buildStreetlamp(t,e){const i=new ct;i.position.set(t,0,e);const n=new U({color:1013358,roughness:.4,metalness:.45}),s=new U({color:16708551,emissive:16757575,emissiveIntensity:1.55,roughness:.15}),r=new w(new _t(.28,.38,.6,8),n);r.position.y=.3,i.add(r);const a=new w(new _t(.1,.14,5.2,8),n);a.position.y=3.1,a.castShadow=!0,i.add(a);const c=new w(new me(.42,12,10),s);c.position.y=5.9,i.add(c),this.scene.add(i)}addBarricade(t,e,i,n,s=1.25){const r=new U({color:11828042,roughness:.78}),a=new U({color:16478597,roughness:.5}),c=new U({color:7884586,roughness:.85}),l=new ct;l.position.set(t,0,e);const h=new w(new B(i,s,n),r);h.position.y=s/2,h.castShadow=!0,h.receiveShadow=!0,l.add(h);const d=new w(new B(i+.16,.2,n+.16),a);d.position.y=s-.18,l.add(d);const f=new w(new B(i+.14,.24,n+.14),c);f.position.y=.12,l.add(f),this.scene.add(l),this.obstacles.push({minX:t-i/2,maxX:t+i/2,minZ:e-n/2,maxZ:e+n/2,height:s})}buildPatrolCone(t,e){const i=new ct;i.position.set(t,0,e);const n=new w(new B(.62,.08,.62),new U({color:1976635,roughness:.6}));n.position.y=.04;const s=new w(new Qe(.24,.72,10),new U({color:16486972,emissive:16347926,emissiveIntensity:.38,roughness:.4}));s.position.y=.42,s.castShadow=!0;const r=new w(new _t(.11,.16,.14,10),new ft({color:16708551}));r.position.y=.46,i.add(n,s,r),this.scene.add(i)}buildFestoonString(t,e,i,n,s=7.4){const r=new U({color:3359061,roughness:.45,metalness:.5}),a=new ft({color:1976635}),c=[16707722,16757575,6809849,16622767];[[t,e],[i,n]].forEach(([g,m])=>{const M=new w(new _t(.11,.16,s,8),r);M.position.set(g,s/2,m),M.castShadow=!0,this.scene.add(M)});const l=new P(t,s-.15,e),h=new P((t+i)/2,s-1.55,(e+n)/2),d=new P(i,s-.15,n),f=new Va(l,h,d),u=new w(new Xa(f,20,.035,6,!1),a);this.scene.add(u);const p=new me(.16,8,8),v=11;for(let g=1;g<v;g++){const m=f.getPoint(g/v),M=c[g%c.length],x=new w(p,new ft({color:M}));x.position.set(m.x,m.y-.16,m.z),this.scene.add(x)}}buildPropsAndPads(){[[-31,-29,9.5,1.05],[31,-29,9.2,1],[-31,-8,8.8,.96],[31,-8,8.6,.95],[-31,14,8.8,1],[31,14,8.8,.98],[-28,30,8.4,.92],[28,30,8.4,.92]].forEach(([s,r,a,c])=>this.buildPalmTree(s,r,a,c)),[[-29,-20],[29,-20],[-29,4],[29,4],[-29,24],[29,24]].forEach(([s,r])=>this.buildStreetlamp(s,r)),this.addBarricade(-13,-11,4.6,1.25),this.addBarricade(13,-11,4.6,1.25),this.addBarricade(-16,8,1.3,4.8),this.addBarricade(16,8,1.3,4.8),this.addBarricade(0,18,5.2,1.25),[[-16.2,-11],[-9.8,-11],[9.8,-11],[16.2,-11],[-16,4.7],[-16,11.3],[16,4.7],[16,11.3],[-3.5,18],[3.5,18]].forEach(([s,r])=>this.buildPatrolCone(s,r)),this.buildFestoonString(-29,-26,29,-26,8.2),this.buildFestoonString(-29,-2,-29,22,7.2),this.buildFestoonString(29,-2,29,22,7.2),[[-19,-22],[19,-22],[0,-2]].forEach(([s,r],a)=>{const c=new w(new _t(1.4,1.55,.14,24),new U({color:988970,roughness:.35,metalness:.5}));c.position.set(s,.07,r),this.scene.add(c);const l=new w(new ae(1.12,.09,10,28),new ft({color:3462041}));l.rotation.x=Math.PI/2,l.position.set(s,.18,r),this.scene.add(l),this.healthPads.push({x:s,z:r,ringMesh:l,respawnTimer:a===2?4:1.5})})}buildPlayer(){this.avatar=new Za("#22d3ee","visor"),this.avatar.root.position.set(this.playerX,0,this.playerZ),this.scene.add(this.avatar.root),this.blasterGroup=new ct,this.blasterGroup.position.set(.46,1.05,.36);const t=new U({color:1976635,roughness:.32,metalness:.65}),e=new U({color:2282478,emissive:440020,emissiveIntensity:1.6,roughness:.15}),i=new U({color:16317180,roughness:.25,metalness:.3}),n=new w(new B(.16,.2,.62),t);n.castShadow=!0,this.blasterGroup.add(n);const s=new w(new B(.1,.06,.56),i);s.position.set(0,.12,.02),this.blasterGroup.add(s);const r=new w(new _t(.065,.065,.42,10),e);r.rotation.x=Math.PI/2,r.position.set(0,.02,.34),this.blasterGroup.add(r);const a=new w(new ae(.085,.022,8,16),e);a.position.set(0,.02,.56),this.blasterGroup.add(a),this.muzzleFlash=new w(new De(.26,0),new ft({color:10875900,transparent:!0,opacity:.95,blending:Yi})),this.muzzleFlash.position.set(0,.02,.68),this.muzzleFlash.visible=!1,this.blasterGroup.add(this.muzzleFlash),this.muzzleLight=new mh(6809849,0,12,2),this.muzzleLight.position.set(0,.05,.85),this.blasterGroup.add(this.muzzleLight),this.avatar.root.add(this.blasterGroup),this.shieldRing=new w(new ae(.86,.055,8,28),new ft({color:2282478,transparent:!0,opacity:0})),this.shieldRing.rotation.x=Math.PI/2,this.shieldRing.position.y=.25,this.avatar.root.add(this.shieldRing),this.aimReticle=new w(new Oe(.32,.48,18),new ft({color:6809849,transparent:!0,opacity:.72,side:ye})),this.aimReticle.rotation.x=-Math.PI/2,this.aimReticle.position.set(0,.06,0),this.scene.add(this.aimReticle)}initPools(){const t=new zo(.11,.82,6,8);t.rotateX(Math.PI/2);const e=new ft({color:14742270}),i=new zo(.18,.94,6,8);i.rotateX(Math.PI/2);const n=new ft({color:2282478,transparent:!0,opacity:.62,blending:Yi,depthWrite:!1}),s=new he(.16,2.35);s.rotateX(-Math.PI/2);const r=new ft({color:3718648,transparent:!0,opacity:.52,blending:Yi,side:ye,depthWrite:!1});for(let a=0;a<42;a++){const c=new ct,l=new w(s,r);l.position.z=-1.25,c.add(new w(t,e)),c.add(new w(i,n)),c.add(l),c.visible=!1,this.scene.add(c),this.bolts.push({mesh:c,x:0,y:1.07,z:0,vx:0,vz:0,life:0,active:!1})}for(let a=0;a<120;a++){const c=new U({color:3462041,emissive:3462041,emissiveIntensity:.9,roughness:.2}),l=new w(this.particleGeo,c);l.visible=!1,this.scene.add(l),this.particles.push({mesh:l,mat:c,vx:0,vy:0,vz:0,rx:0,ry:0,life:0,maxLife:.5,scale:1,active:!1})}}spawnBurst(t,e,i,n,s,r=7.5,a=1){let c=0;for(const l of this.particles){if(l.active)continue;l.active=!0,l.life=.35+Math.random()*.35,l.maxLife=l.life,l.scale=a*(.65+Math.random()*.7),l.mesh.position.set(t,e,i),l.mesh.scale.setScalar(l.scale),l.mat.color.setHex(n),l.mat.emissive.setHex(n);const h=Math.random()*Math.PI*2,d=r*(.35+Math.random()*.85);if(l.vx=Math.cos(h)*d,l.vy=2.8+Math.random()*5.2,l.vz=Math.sin(h)*d,l.rx=(Math.random()-.5)*10,l.ry=(Math.random()-.5)*10,l.mesh.visible=!0,c++,c>=s)break}}createZombieEntity(t,e,i){const n=new ct;n.position.set(e,0,i);const s=new ct;n.add(s);const r=t==="runner",a=t==="brute",c=a?1.38:r?.92:1.02;s.scale.setScalar(c);const l=4906624,h=a?10980346:r?16478597:366185,d=a?16498468:r?16638023:16757575,f=new U({color:l,emissive:413243,emissiveIntensity:.16,roughness:.55}),u=new U({color:h,emissive:h,emissiveIntensity:a?.35:.22,roughness:.42}),p=new U({color:1976635,roughness:.6}),v=new ft({color:d}),g=new w(new B(.58,.64,.36),u);g.position.set(0,1.06,.05),g.rotation.x=.22,g.castShadow=!0,s.add(g),a&&[-.4,.4].forEach(X=>{const W=new w(new me(.22,10,8),u);W.position.set(X,1.32,.06),s.add(W)});const m=new w(new B(.46,.44,.42),f);if(m.position.set(0,1.62,.14),m.rotation.x=.14,m.castShadow=!0,s.add(m),[-.12,.12].forEach(X=>{const W=new w(new me(.068,8,8),v);W.position.set(X,1.66,.35),s.add(W)}),r){const X=new w(new B(.5,.09,.46),u);X.position.set(0,1.77,.14),s.add(X)}const M=X=>{const W=new ct;W.position.set(X*.38,1.28,.12),W.rotation.x=-1.25;const O=new w(new B(.18,.56,.18),f);return O.position.set(0,-.26,0),O.castShadow=!0,W.add(O),s.add(W),W},x=M(-1),y=M(1),T=X=>{const W=new ct;W.position.set(X*.15,.72,0);const O=new w(new B(.2,.66,.22),p);return O.position.set(0,-.34,0),O.castShadow=!0,W.add(O),s.add(W),W},R=T(-1),L=T(1),C=new ct;C.position.set(0,a?3.05:2.38,0);const S=new w(this.hpBgGeo,this.hpBgMat),_=new ft({color:a?10980346:r?16478597:3462041,side:ye}),E=new w(this.hpFillGeo,_);E.position.z=.01,C.add(S,E),C.visible=!1,n.add(C);const z=new w(new Ye(.55*c,16),new ft({color:988970,transparent:!0,opacity:.28,depthWrite:!1}));z.rotation.x=-Math.PI/2,z.position.y=.03,n.add(z),this.scene.add(n);const N=a?3:r?1:2,F=a?3+Math.random()*.45:r?6.6+Math.random()*.85:3.9+Math.random()*.7;return this.spawnBurst(e,.35,i,h,8,4.2,.85),{id:this.nextZombieId++,kind:t,root:n,bodyPivot:s,leftArm:x,rightArm:y,leftLeg:R,rightLeg:L,bodyMat:f,accentMat:u,hpBarGroup:C,hpFillMesh:E,baseEmissive:413243,x:e,z:i,vx:0,vz:0,yaw:0,radius:a?.82:.56,speed:F,hp:N,maxHp:N,damage:a?26:r?14:16,points:a?200:r?125:100,walkPhase:Math.random()*Math.PI*2,hitFlash:0,spawnTimer:.45,alive:!0}}spawnMedOrb(t,e,i){const n=new ct,s=new w(new De(.42,1),new U({color:3462041,emissive:1096065,emissiveIntensity:1.4,roughness:.15})),r=new w(new ae(.62,.055,8,22),new ft({color:7268279,transparent:!0,opacity:.85}));r.rotation.x=Math.PI/2,n.add(s,r),n.position.set(t,1,e),this.scene.add(n),this.medOrbs.push({mesh:n,x:t,z:e,bobPhase:Math.random()*Math.PI*2,life:i>=0?999:14,padIndex:i,active:!0})}spawnOverdrivePickup(t,e){const i=new ct,n=new w(new De(.46,0),new U({color:2282478,emissive:440020,emissiveIntensity:1.9,roughness:.1,metalness:.3})),s=new w(new ae(.72,.06,8,24),new ft({color:10875900,transparent:!0,opacity:.9,blending:Yi}));s.rotation.x=Math.PI/2;const r=new w(new ae(.54,.04,8,20),new ft({color:16638023,transparent:!0,opacity:.85}));r.rotation.x=Math.PI/3,i.add(n,s,r),i.position.set(t,1.15,e),this.scene.add(i),this.overdriveOrbs.push({mesh:i,x:t,z:e,bobPhase:Math.random()*Math.PI*2,life:16,active:!0})}queueWave(t){const e=Dl[t];if(e&&(this.waveIndex=t,this.spawnQueue=e.map((i,n)=>({kind:i,delay:.35+n*(t===0?1.05:t===1?.82:.68)})),this.spawnClock=0,this.waveBannerTimer=2.4,this.lastWaveAnnounced!==t)){this.lastWaveAnnounced=t;const i=t===0?"Wave 1: Mint Walkers incoming!":t===1?"Wave 2: Runners & Brutes!":"Final Wave: Hold the Boardwalk!";this.ctx.onNotify(i,"info"),this.ctx.audio.playSwitch()}}pickSpawnSpot(){for(let t=0;t<12;t++){const e=Math.floor(Math.random()*3);let i=0,n=0;e===0?(i=-oi+1.2,n=-24+Math.random()*44):e===1?(i=oi-1.2,n=-24+Math.random()*44):(i=-24+Math.random()*48,n=-oi+1.4);const s=i-this.playerX,r=n-this.playerZ;if(s*s+r*r>=225)return{x:i,z:n}}return{x:0,z:-oi+2}}tryDash(){if(this.finished||this.paused||this.dashCooldown>0||this.dashTimer>0)return;let t=0,e=0;if(this.keys.has("KeyW")&&(e-=1),this.keys.has("KeyS")&&(e+=1),this.keys.has("KeyA")&&(t-=1),this.keys.has("KeyD")&&(t+=1),t===0&&e===0)t=Math.sin(this.playerYaw),e=Math.cos(this.playerYaw);else{const i=Math.hypot(t,e);t/=i,e/=i}this.dashDirX=t,this.dashDirZ=e,this.dashTimer=El,this.dashCooldown=Tl,this.invulnTimer=Math.max(this.invulnTimer,El+.14),this.ctx.audio.playDash(),this.spawnBurst(this.playerX,.9,this.playerZ,2282478,10,6.5,.8)}tryFire(){if(this.finished||this.paused||this.fireCooldown>0)return;const t=this.bolts.find(c=>!c.active);if(!t)return;this.fireCooldown=this.overdriveTimer>0?Rl*.5:Rl,this.muzzleTimer=.068,this.blasterRecoil=this.overdriveTimer>0?.12:.16,this.ctx.getSettings().reducedMotion||(this.cameraShake=Math.max(this.cameraShake,this.overdriveTimer>0?.075:.1));const e=Math.sin(this.playerYaw),i=Math.cos(this.playerYaw),n=Math.cos(this.playerYaw),s=-Math.sin(this.playerYaw),r=this.playerX+n*.44+e*.95,a=this.playerZ+s*.44+i*.95;t.active=!0,t.x=r,t.y=1.08,t.z=a,t.vx=e*Cl,t.vz=i*Cl,t.life=Vg,t.mesh.position.set(r,1.08,a),t.mesh.rotation.y=this.playerYaw,t.mesh.visible=!0,this.ctx.audio.playPhase()}resolveCircleObstacles(t,e,i){let n=Math.max(-oi,Math.min(oi,t)),s=Math.max(-oi,Math.min(oi,e));for(const r of this.obstacles){const a=Math.max(r.minX,Math.min(n,r.maxX)),c=Math.max(r.minZ,Math.min(s,r.maxZ)),l=n-a,h=s-c,d=l*l+h*h;if(d<i*i){const f=Math.sqrt(d)||.001,u=i-f;n+=l/f*u,s+=h/f*u}}return{x:n,z:s}}pointHitsObstacle(t,e){for(const i of this.obstacles)if(t>=i.minX-.12&&t<=i.maxX+.12&&e>=i.minZ-.12&&e<=i.maxZ+.12)return!0;return!1}mount(){this.mounted||(this.mounted=!0,window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onWindowBlur),this.ctx.canvas.addEventListener("pointermove",this.onPointerMove),this.ctx.canvas.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointerup",this.onPointerUp))}start(){this.resetState(),this.pushHud()}restart(){this.resetState(),this.ctx.onNotify("Boardwalk reset! Clear all 3 waves.","info"),this.pushHud()}resetState(){this.finished=!1,this.paused=!1,this.result=null,this.attemptCounter++,this.playerX=0,this.playerZ=6,this.playerVx=0,this.playerVz=0,this.playerYaw=Math.PI,this.playerShield=zr,this.invulnTimer=0,this.dashTimer=0,this.dashCooldown=0,this.fireCooldown=0,this.overdriveTimer=0,this.overdriveSpawnTimer=10,this.muzzleTimer=0,this.blasterRecoil=0,this.cameraShake=0,this.muzzleLight.intensity=0,this.kills=0,this.score=0,this.combo=0,this.comboTimer=0,this.bestCombo=0,this.damageHits=0,this.elapsedMs=0,this.lastWaveAnnounced=-1;for(const t of this.bolts)t.active=!1,t.mesh.visible=!1;for(const t of this.zombies)this.scene.remove(t.root);this.zombies=[];for(const t of this.medOrbs)this.scene.remove(t.mesh);this.medOrbs=[];for(const t of this.overdriveOrbs)this.scene.remove(t.mesh);this.overdriveOrbs=[],this.healthPads.forEach((t,e)=>{t.respawnTimer=e===2?4:1.5}),this.avatar.root.position.set(this.playerX,0,this.playerZ),this.avatar.root.rotation.y=this.playerYaw,this.queueWave(0)}pause(){this.paused=!0,this.keys.clear(),this.pointerDown=!1}resume(){this.paused=!1}resize(t,e){this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix()}triggerAction(t){t==="fire"?this.tryFire():t==="dash"&&this.tryDash()}getScene(){return this.scene}getCamera(){return this.camera}getResult(){return this.result}getDiagnostics(){let t=0;const e=new Set,i=new Set;this.scene.traverse(s=>{s.visible&&t++,s instanceof w&&(e.add(s.geometry.uuid),(Array.isArray(s.material)?s.material:[s.material]).forEach(a=>i.add(a.uuid)))});const n=this.zombies.filter(s=>s.alive).length;return{moduleId:this.id,mounted:this.mounted,paused:this.paused,disposed:this.disposed,activeObjects:t,geometries:e.size,materials:i.size,notes:`wave=${this.waveIndex+1}/3 kills=${this.kills}/${_s} alive=${n} shield=${Math.round(this.playerShield)} score=${this.score}`}}completeRun(t){if(this.finished)return;this.finished=!0;let e="none";t&&(this.score>=1600?e="gold":this.score>=1e3?e="silver":e="bronze");const i=[];this.bestCombo>=4&&i.push(`Max Combo x${this.bestCombo}`),t&&this.damageHits===0&&i.push("Untouched Boardwalk"),t&&this.score>=1600&&i.push("High-Score Ace"),t?(this.ctx.audio.playVictory(),this.ctx.onNotify("Boardwalk secured! All 3 waves cleared!","success")):(this.ctx.audio.playInvalid(),this.ctx.onNotify("Shield depleted! Try dashing around Brutes.","warn"));const n={attemptId:`zombies-${Date.now()}-${this.attemptCounter}`,gameId:"zombies",completed:t,score:this.score,durationMs:Math.round(this.elapsedMs),medal:e,collectiblesFound:this.kills,collectiblesTotal:_s,optionalObjectives:i,deathsOrFalls:t?0:1,completedAt:Date.now(),summaryNote:t?`Cleared all 3 waves (${this.kills}/${_s}) • Max combo x${Math.max(1,this.bestCombo)}`:`Reached Wave ${this.waveIndex+1} • Eliminated ${this.kills}/${_s}`};this.result=n,this.pushHud(),this.ctx.onComplete(n)}update(t){if(this.disposed)return;const e=Math.min(t,.05);this.worldTime+=e,this.oceanTex&&(this.oceanTex.offset.x+=e*.025,this.oceanTex.offset.y+=e*.015);for(const i of this.palms)i.crown.rotation.z=Math.sin(this.worldTime*1.15+i.phase)*.065,i.crown.rotation.x=Math.cos(this.worldTime*.85+i.phase)*.04;if(!this.paused){for(const i of this.particles){if(!i.active)continue;if(i.life-=e,i.life<=0){i.active=!1,i.mesh.visible=!1;continue}i.vy-=18*e,i.mesh.position.x+=i.vx*e,i.mesh.position.y=Math.max(.1,i.mesh.position.y+i.vy*e),i.mesh.position.z+=i.vz*e,i.mesh.rotation.x+=i.rx*e,i.mesh.rotation.y+=i.ry*e;const n=Math.max(0,i.life/i.maxLife);i.mesh.scale.setScalar(i.scale*n)}if(this.finished){this.updateCamera(e);return}this.elapsedMs+=e*1e3,this.waveBannerTimer=Math.max(0,this.waveBannerTimer-e),this.invulnTimer=Math.max(0,this.invulnTimer-e),this.dashCooldown=Math.max(0,this.dashCooldown-e),this.fireCooldown=Math.max(0,this.fireCooldown-e),this.overdriveTimer=Math.max(0,this.overdriveTimer-e),this.muzzleTimer=Math.max(0,this.muzzleTimer-e),this.blasterRecoil=Math.max(0,this.blasterRecoil-e*1.8),this.cameraShake=Math.max(0,this.cameraShake-e*2.4),this.comboTimer>0&&(this.comboTimer-=e,this.comboTimer<=0&&(this.combo=0)),this.updatePlayer(e),this.updateWaves(e),this.updateBolts(e),this.updateZombies(e),this.updateHealthPadsAndOrbs(e),this.updateCamera(e),this.hudTimer+=e,this.hudTimer>=.08&&(this.hudTimer=0,this.pushHud())}}updatePlayer(t){let e=0,i=0;if((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(i-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(i+=1),this.keys.has("KeyA")&&(e-=1),this.keys.has("KeyD")&&(e+=1),this.dashTimer>0)this.dashTimer-=t,this.playerVx=this.dashDirX*Sl,this.playerVz=this.dashDirZ*Sl,Math.random()<.65&&this.spawnBurst(this.playerX,.9,this.playerZ,2282478,1,2.5,.55);else{const h=Math.hypot(e,i),d=h>0?e/h*Ur:0,f=h>0?i/h*Ur:0,u=Math.min(1,t*(h>0?kg*.28:14));this.playerVx+=(d-this.playerVx)*u,this.playerVz+=(f-this.playerVz)*u}const n=this.resolveCircleObstacles(this.playerX+this.playerVx*t,this.playerZ+this.playerVz*t,un);this.playerX=n.x,this.playerZ=n.z;let s=!1;if(this.keys.has("ArrowLeft")&&(this.playerYaw+=Al*t,s=!0),this.keys.has("ArrowRight")&&(this.playerYaw-=Al*t,s=!0),!s&&this.pointerActive&&(this.raycaster.setFromCamera(this.pointerNdc,this.camera),this.raycaster.ray.intersectPlane(this.aimPlane,this.aimHitPoint))){const h=this.aimHitPoint.x-this.playerX,d=this.aimHitPoint.z-this.playerZ;h*h+d*d>.16&&(this.playerYaw=Math.atan2(h,d))}(this.pointerDown||this.keys.has("Space")||this.keys.has("KeyF"))&&this.tryFire(),this.avatar.root.position.set(this.playerX,0,this.playerZ),this.avatar.root.rotation.y=this.playerYaw;const r=Math.min(1,Math.hypot(this.playerVx,this.playerVz)/Ur);this.avatar.animate(t,r,!0),this.blasterGroup.position.z=.36-this.blasterRecoil,this.muzzleFlash.visible=this.muzzleTimer>0,this.muzzleFlash.visible?(this.muzzleFlash.rotation.z+=t*28,this.muzzleFlash.scale.setScalar(.85+Math.random()*.45),this.muzzleLight.intensity=6*(this.muzzleTimer/.068)):this.muzzleLight.intensity=0;const a=this.shieldRing.material;this.dashTimer>0?(a.color.setHex(2282478),a.opacity=.85,this.shieldRing.scale.setScalar(1.22)):this.invulnTimer>0?(a.color.setHex(16638023),a.opacity=.35+Math.abs(Math.sin(this.worldTime*22))*.45,this.shieldRing.scale.setScalar(1.05)):this.overdriveTimer>0?(a.color.setHex(3718648),a.opacity=.45+Math.abs(Math.sin(this.worldTime*14))*.35,this.shieldRing.scale.setScalar(1.12)):a.opacity=0;const c=this.playerX+Math.sin(this.playerYaw)*4.8,l=this.playerZ+Math.cos(this.playerYaw)*4.8;this.aimReticle.position.set(Math.max(-oi,Math.min(oi,c)),.06,Math.max(-oi,Math.min(oi,l)))}updateWaves(t){if(this.spawnQueue.length>0)for(this.spawnClock+=t;this.spawnQueue.length>0&&this.spawnClock>=this.spawnQueue[0].delay;){const i=this.spawnQueue.shift(),n=this.pickSpawnSpot();this.zombies.push(this.createZombieEntity(i.kind,n.x,n.z))}const e=this.zombies.filter(i=>i.alive).length;this.spawnQueue.length===0&&e===0&&(this.waveIndex<Dl.length-1?this.queueWave(this.waveIndex+1):this.completeRun(!0))}updateBolts(t){for(const e of this.bolts)if(e.active){if(e.life-=t,e.x+=e.vx*t,e.z+=e.vz*t,e.mesh.position.set(e.x,e.y,e.z),e.life<=0||Math.abs(e.x)>ri||Math.abs(e.z)>ri){e.active=!1,e.mesh.visible=!1;continue}if(this.pointHitsObstacle(e.x,e.z)){e.active=!1,e.mesh.visible=!1,this.spawnBurst(e.x,1.05,e.z,6809849,5,5.5,.55);continue}for(const i of this.zombies){if(!i.alive||i.spawnTimer>.25)continue;const n=e.x-i.x,s=e.z-i.z,r=i.radius+Hg+.12;if(n*n+s*s<=r*r){e.active=!1,e.mesh.visible=!1,this.damageZombie(i,e.vx,e.vz);break}}}}damageZombie(t,e,i){t.hp-=1,t.hitFlash=.1,t.bodyMat.emissive.setHex(16777215),t.bodyMat.emissiveIntensity=1.6;const n=Math.hypot(e,i)||1;if(t.vx+=e/n*(t.kind==="brute"?3.5:6.2),t.vz+=i/n*(t.kind==="brute"?3.5:6.2),this.spawnBurst(t.x,1.25,t.z,10875900,5,5.8,.65),t.hp<=0){t.alive=!1,this.scene.remove(t.root);const s=t.kind==="brute"?10980346:t.kind==="runner"?16478597:3462041;this.spawnBurst(t.x,1.1,t.z,s,14,8.8,t.kind==="brute"?1.2:.95),this.spawnBurst(t.x,1.2,t.z,16638023,6,7.2,.72),this.kills++,this.combo=this.comboTimer>0?Math.min(5,this.combo+1):1,this.comboTimer=$g,this.bestCombo=Math.max(this.bestCombo,this.combo);const r=(this.combo-1)*35;this.score+=t.points+r,this.cameraShake=Math.max(this.cameraShake,t.kind==="brute"?.24:.12),this.ctx.audio.playClear(this.combo);const a=t.kind==="brute"?.42:.16,c=t.kind==="brute"?.28:.1;Math.random()<c&&this.overdriveOrbs.length<2?this.spawnOverdrivePickup(t.x,t.z):Math.random()<a&&this.medOrbs.length<6&&this.spawnMedOrb(t.x,t.z,-1)}else{t.hpBarGroup.visible=!0;const s=Math.max(.02,t.hp/t.maxHp);t.hpFillMesh.scale.x=s,t.hpFillMesh.position.x=-(1-s)*.51,this.ctx.audio.playDrop()}}updateZombies(t){const e=this.zombies.filter(i=>i.alive);for(let i=0;i<e.length;i++){const n=e[i];if(n.spawnTimer>0){n.spawnTimer-=t;const f=1-Math.max(0,n.spawnTimer/.45);n.root.position.y=-.7*(1-f)}else n.root.position.y=0;n.hitFlash>0&&(n.hitFlash-=t,n.hitFlash<=0&&(n.bodyMat.emissive.setHex(n.baseEmissive),n.bodyMat.emissiveIntensity=.16));const s=this.playerX-n.x,r=this.playerZ-n.z,a=Math.hypot(s,r)||.001;let c=s/a*n.speed,l=r/a*n.speed;for(let f=0;f<e.length;f++){if(i===f)continue;const u=e[f],p=n.x-u.x,v=n.z-u.z,g=n.radius+u.radius+.18,m=p*p+v*v;if(m<g*g&&m>1e-4){const M=Math.sqrt(m),x=(g-M)*4.5;c+=p/M*x,l+=v/M*x}}n.vx*=Math.exp(-8*t),n.vz*=Math.exp(-8*t);const h=this.resolveCircleObstacles(n.x+(c+n.vx)*t,n.z+(l+n.vz)*t,n.radius);n.x=h.x,n.z=h.z,n.yaw=Math.atan2(s,r),n.root.position.x=n.x,n.root.position.z=n.z,n.root.rotation.y=n.yaw,n.walkPhase+=t*(n.kind==="runner"?13:n.kind==="brute"?5.8:8.2);const d=Math.sin(n.walkPhase);if(n.leftLeg.rotation.x=d*.58,n.rightLeg.rotation.x=-d*.58,n.leftArm.rotation.x=-1.25+d*.24,n.rightArm.rotation.x=-1.25-d*.24,n.bodyPivot.rotation.z=d*(n.kind==="brute"?.065:.045),n.hpBarGroup.visible&&n.hpBarGroup.lookAt(this.camera.position),this.invulnTimer<=0&&n.spawnTimer<=0){const f=n.radius+un+.12;if(a<f){this.playerShield=Math.max(0,this.playerShield-n.damage),this.damageHits++,this.invulnTimer=Wg,this.combo=0,this.comboTimer=0,this.cameraShake=.34;const u=this.resolveCircleObstacles(this.playerX+s/a*2.2,this.playerZ+r/a*2.2,un);if(this.playerX=u.x,this.playerZ=u.z,this.ctx.audio.playInvalid(),this.spawnBurst(this.playerX,1.1,this.playerZ,16478597,10,7,.85),this.playerShield<=0){this.completeRun(!1);return}}}}this.zombies.length>20&&(this.zombies=this.zombies.filter(i=>i.alive))}updateHealthPadsAndOrbs(t){this.healthPads.forEach((e,i)=>{e.ringMesh.rotation.z+=t*1.4,this.medOrbs.some(s=>s.active&&s.padIndex===i)||(e.respawnTimer-=t,e.respawnTimer<=0&&(this.spawnMedOrb(e.x,e.z,i),e.respawnTimer=Il))});for(const e of this.medOrbs){if(!e.active)continue;if(e.bobPhase+=t*3.1,e.mesh.position.y=1.05+Math.sin(e.bobPhase)*.22,e.mesh.rotation.y+=t*2.2,e.padIndex<0&&(e.life-=t,e.life<=0)){e.active=!1,this.scene.remove(e.mesh);continue}const i=this.playerX-e.x,n=this.playerZ-e.z;if(i*i+n*n<=(un+Ll)*(un+Ll)){e.active=!1,this.scene.remove(e.mesh),e.padIndex>=0&&(this.healthPads[e.padIndex].respawnTimer=Il);const s=this.playerShield;this.playerShield=Math.min(zr,this.playerShield+Xg);const r=Math.round(this.playerShield-s);this.spawnBurst(e.x,1,e.z,3462041,10,6.2,.78),this.ctx.audio.playPickup(),this.ctx.onNotify(r>0?`+${r} Shield restored!`:"Shield full! +50 Bonus","success"),r===0&&(this.score+=50)}}if(this.medOrbs=this.medOrbs.filter(e=>e.active),this.overdriveSpawnTimer-=t,this.overdriveSpawnTimer<=0&&this.overdriveOrbs.length===0){this.overdriveSpawnTimer=18;const e=-10+Math.random()*20,i=-10+Math.random()*14;this.spawnOverdrivePickup(e,i)}for(const e of this.overdriveOrbs){if(!e.active)continue;if(e.bobPhase+=t*3.8,e.mesh.position.y=1.12+Math.sin(e.bobPhase)*.25,e.mesh.rotation.y+=t*3.2,e.life-=t,e.life<=0){e.active=!1,this.scene.remove(e.mesh);continue}const i=this.playerX-e.x,n=this.playerZ-e.z;i*i+n*n<=(un+Pl)*(un+Pl)&&(e.active=!1,this.scene.remove(e.mesh),this.overdriveTimer=Gg,this.score+=75,this.spawnBurst(e.x,1.1,e.z,2282478,16,8.2,.85),this.ctx.audio.playPortal(),this.ctx.onNotify("OVERDRIVE! 2x Rapid-Fire (5s)","success"))}this.overdriveOrbs=this.overdriveOrbs.filter(e=>e.active)}updateCamera(t){const e=this.ctx.getSettings().reducedMotion,i=Math.sin(this.playerYaw)*1.6,n=Math.cos(this.playerYaw)*1.6,s=Qt.clamp(this.playerX+i*.45,-24,24),r=Qt.clamp(this.playerZ+16.5+n*.25,-8,42),a=14.8,c=Math.min(1,t*6.5);this.camera.position.x+=(s-this.camera.position.x)*c,this.camera.position.y+=(a-this.camera.position.y)*c,this.camera.position.z+=(r-this.camera.position.z)*c;const l=e?0:this.cameraShake,h=(Math.random()-.5)*l,d=(Math.random()-.5)*l;this.camera.lookAt(this.playerX+i*.4+h,1.2+d,this.playerZ-1.4+n*.35)}pushHud(){const t=1-Math.max(0,Math.min(1,this.dashCooldown/Tl)),e=this.zombies.filter(n=>n.alive).length,i=[{label:"Wave",value:`${this.waveIndex+1}/3`,accent:"#fbbf24"},{label:"Elims",value:`${this.kills}/${_s}`,accent:"#34d399"},{label:"Shield",value:`${Math.round(this.playerShield)}`,accent:this.playerShield>35?"#22d3ee":"#fb7185"},{label:"Score",value:`${this.score}`,accent:"#f8fafc"}];this.combo>1&&i.push({label:"Combo",value:`x${this.combo}`,accent:"#f472b6"}),this.overdriveTimer>0&&i.push({label:"Overdrive",value:`${this.overdriveTimer.toFixed(1)}s`,accent:"#22d3ee"}),this.ctx.onHudUpdate({title:"Sunset Outbreak",objective:"Clear all 3 waves of boardwalk zombies with your plasma blaster!",metrics:i,statusHint:this.waveBannerTimer>0?`Wave ${this.waveIndex+1} • ${e+this.spawnQueue.length} hostiles`:"WASD Move • Mouse/Arrows Aim • Click/Space/F Fire • Shift Dash",phaseLabel:`Wave ${this.waveIndex+1}`,phaseColor:this.waveIndex===2?"#fb7185":this.waveIndex===1?"#fbbf24":"#34d399",dashCooldownRatio:t})}dispose(){this.disposed||(this.disposed=!0,this.mounted=!1,window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onWindowBlur),this.ctx.canvas.removeEventListener("pointermove",this.onPointerMove),this.ctx.canvas.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("pointerup",this.onPointerUp),this.scene.traverse(t=>{t instanceof w&&(t.geometry.dispose(),(Array.isArray(t.material)?t.material:[t.material]).forEach(i=>{const n=i;n.map&&n.map.dispose(),i.dispose()}))}),this.oceanTex?.dispose(),this.oceanTex=null)}}const Nr=["skybound","loopline","cubestack"],Fr=["driftcity","zombies","skybound","loopline","cubestack","bounce"],Or={completed:!1,bestScore:0,bestTimeMs:null,bestMedal:"none",bestCollectibles:0,attempts:0,lastPlayedAt:null};class Jg{canvas;uiRoot;renderer;profileService=new _g;inputManager=new yg;audio;hub;state="BOOT";activePanel="none";libraryTab="all";librarySearch="";futureDetail=null;confirmReset=!1;pendingTrialId=null;activeModule=null;activeHud=null;lastResult=null;lastReward=null;toasts=[];toastSeq=1;lastFrameTime=performance.now();rafId=0;lastPromptKey="";constructor(){const t=document.getElementById("game-canvas"),e=document.getElementById("ui-root");if(!t||!e)throw new Error("Missing #game-canvas or #ui-root");this.canvas=t,this.uiRoot=e,this.audio=new gg(this.profileService.get().settings),this.renderer=new mg({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=Fl,this.renderer.toneMappingExposure=1.12,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=zl,this.applyGraphicsQuality(this.profileService.get().settings.graphicsQuality),this.renderer.setSize(window.innerWidth,window.innerHeight),this.hub=new Eg(this.canvas,this.audio,()=>this.profileService.get()),window.addEventListener("resize",this.onResize),window.addEventListener("keydown",this.onGlobalKey),document.addEventListener("visibilitychange",this.onVisibility),this.state="TITLE",this.renderUi(),this.loop(performance.now())}applyGraphicsQuality(t){const e=window.devicePixelRatio||1,i=t==="low"?1:t==="medium"?1.5:2;this.renderer.setPixelRatio(Math.min(e,i)),this.renderer.shadowMap.enabled=t!=="low"}onResize=()=>{const t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e),this.hub.resize(t,e),this.activeModule?.resize(t,e)};onVisibility=()=>{document.hidden&&this.state==="TRIAL_PLAYING"&&this.pauseTrial()};onGlobalKey=t=>{if(!(document.activeElement instanceof HTMLInputElement||document.activeElement instanceof HTMLTextAreaElement)){if(t.code==="Escape"){this.state==="TRIAL_PLAYING"?this.pauseTrial():this.state==="PAUSED"?this.resumeTrial():this.state==="HUB"&&this.activePanel!=="none"?(this.activePanel="none",this.confirmReset=!1,this.hub.setActive(!0,!1),this.renderUi()):this.state==="BRIEFING"&&(this.state="HUB",this.hub.setActive(!0,!1),this.renderUi());return}if(t.code==="KeyE"&&!t.repeat&&this.state==="HUB"&&this.activePanel==="none"){if(this.inputManager.shouldSuppressGameplay(t))return;const e=this.hub.getInteractTarget();e&&this.activateHubTarget(e)}}};notify(t,e="info"){const i=this.toastSeq++;this.toasts.push({id:i,message:t,tone:e,expires:performance.now()+3400}),this.renderToasts()}renderToasts(){const t=this.uiRoot.querySelector(".toast-stack");t&&(t.innerHTML=this.toasts.map(e=>`<div class="toast ${e.tone}">${this.esc(e.message)}</div>`).join(""))}esc(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}enterHub(){this.audio.unlock(),this.audio.playPortal(),this.disposeActiveModule(),this.activePanel="none",this.confirmReset=!1,this.state="HUB",this.inputManager.setContext("hub"),this.hub.setActive(!0,!1),this.hub.syncVisualsFromProfile(),this.renderUi()}activateHubTarget(t){this.audio.unlock(),t.kind==="portal"?this.openBriefing(t.trialId):t.kind==="board"?this.openHubPanel("library"):t.kind==="trophy"?this.openHubPanel("profile"):t.kind==="avatar"?this.openHubPanel("avatar"):t.kind==="core"?t.ready?this.triggerFinale():this.openHubPanel("library"):t.kind==="future"&&(this.futureDetail={title:t.title,genre:t.genre,subtitle:t.subtitle},this.openHubPanel("future"))}openHubPanel(t){this.audio.playClick(),this.activePanel=t,this.inputManager.setContext(t==="none"?"hub":"menu"),this.confirmReset=!1,this.hub.setActive(!0,t!=="none"),this.renderUi()}openBriefing(t){this.audio.playClick(),this.pendingTrialId=t,this.activePanel="none",this.state="BRIEFING",this.hub.setActive(!0,!0),this.renderUi()}launchTrial(t){this.audio.unlock(),this.audio.playPortal(),this.disposeActiveModule(),this.profileService.recordPortalEntry(t).length>0&&this.notify("Achievement unlocked: First Portal!","success"),this.state="TRIAL_LOADING",this.inputManager.setContext("menu"),this.activePanel="none",this.hub.setActive(!1,!0);const i={audio:this.audio,getSettings:()=>this.profileService.get().settings,onHudUpdate:s=>{this.activeHud=s,this.updateTrialHudDom()},onComplete:s=>{this.lastResult=s,this.lastReward=this.profileService.submitTrialResult(s),this.profileService.lastSaveOk||this.notify("Warning: local save failed. Progress is kept in memory only.","warn"),this.hub.syncVisualsFromProfile(),this.state="RESULTS",this.inputManager.setContext("menu"),this.activeModule?.pause(),this.renderUi()},onNotify:(s,r)=>this.notify(s,r),onRequestExit:()=>this.enterHub(),canvas:this.canvas,renderer:this.renderer},n=t==="skybound"?new Tg:t==="loopline"?new Ag:t==="cubestack"?new Pg:t==="bounce"?new Ng:t==="zombies"?new Zg:new Bg;this.activeModule=n,this.pendingTrialId=t;try{n.initialize?n.initialize(i):n.create(i),n.mount(),n.resize(window.innerWidth,window.innerHeight),n.start(),this.state="TRIAL_PLAYING",this.inputManager.setContext(t)}catch(s){this.disposeActiveModule(),this.state="ERROR",this.inputManager.setContext("menu");const r=s instanceof Error?s.message:"Unable to launch trial module";this.notify(`Launch error: ${r}`,"warn")}this.renderUi()}pauseTrial(){this.activeModule&&(this.audio.playClick(),this.activeModule.pause(),this.state="PAUSED",this.inputManager.setContext("menu"),this.renderUi())}resumeTrial(){this.activeModule&&(this.audio.playClick(),this.activeModule.resume(),this.state="TRIAL_PLAYING",this.pendingTrialId&&this.inputManager.setContext(this.pendingTrialId),this.renderUi())}restartTrial(){this.activeModule&&(this.audio.playClick(),this.activeModule.restart(),this.state="TRIAL_PLAYING",this.renderUi())}triggerFinale(){this.audio.playRestore();const t=this.profileService.markNexusRestored();this.hub.triggerRestorationPulse(),t.length>0&&this.notify("Achievement unlocked: Nexus Restored!","success"),this.state="FINALE",this.activePanel="none",this.hub.setActive(!0,!0),this.renderUi()}disposeActiveModule(){this.activeModule&&(this.activeModule.dispose(),this.activeModule=null,this.activeHud=null)}loop=t=>{this.rafId=requestAnimationFrame(this.loop);const e=Math.min(.05,Math.max(.001,(t-this.lastFrameTime)/1e3));if(this.lastFrameTime=t,this.toasts.length>0){const i=this.toasts.length;this.toasts=this.toasts.filter(n=>n.expires>t),this.toasts.length!==i&&this.renderToasts()}this.state==="TITLE"||this.state==="INTRO"||this.state==="FINALE"?(this.hub.update(e,!0),this.renderer.render(this.hub.scene,this.hub.camera)):this.state==="HUB"||this.state==="BRIEFING"?(this.hub.update(e,!1),this.renderer.render(this.hub.scene,this.hub.camera),this.state==="HUB"&&this.activePanel==="none"&&this.updateInteractPromptDom()):this.activeModule&&(this.state==="TRIAL_PLAYING"&&this.activeModule.update(e),this.renderer.render(this.activeModule.getScene(),this.activeModule.getCamera()))};updateInteractPromptDom(){const t=this.uiRoot.querySelector("#interact-slot");if(!t)return;const e=this.hub.getInteractTarget(),i=e?`${e.kind}:${e.title}:${e.subtitle}`:"none";if(i===this.lastPromptKey)return;if(this.lastPromptKey=i,!e){t.innerHTML="";return}t.innerHTML=`
      <div class="interact-prompt" id="btn-interact-zone" role="button" tabindex="0">
        <div class="keycap">E</div>
        <div>
          <div class="prompt-title">${this.esc(e.title)}</div>
          <div class="prompt-sub">${this.esc(e.subtitle)}</div>
        </div>
        <button class="btn btn-primary btn-sm" id="btn-interact-go">${this.esc(e.actionLabel)}</button>
      </div>
    `,t.querySelector("#btn-interact-go")?.addEventListener("click",()=>this.activateHubTarget(e))}updateTrialHudDom(){const t=this.uiRoot.querySelector("#trial-hud-metrics"),e=this.uiRoot.querySelector("#trial-hud-obj"),i=this.uiRoot.querySelector("#trial-hud-hint-box"),n=this.uiRoot.querySelector("#trial-hud-room"),s=this.uiRoot.querySelector("#trial-hud-phase"),r=this.activeHud;!r||!t||(e&&(e.textContent=r.objective),n&&(n.textContent=r.roomLabel??r.title),s&&(r.phaseLabel?s.innerHTML=`<span class="phase-chip" style="color:${r.phaseColor??"#22d3ee"}">● ${this.esc(r.phaseLabel)}</span>`:s.innerHTML=""),t.innerHTML=r.metrics.map(a=>`
        <div class="stat-chip">
          <span class="stat-label">${this.esc(a.label)}</span>
          <span class="stat-val" style="${a.accent?`color:${a.accent}`:""}">${this.esc(a.value)}</span>
        </div>`).join(""),i&&(i.innerHTML=r.hintText?`<div class="toast" style="margin-top:8px;max-width:340px">💡 ${this.esc(r.hintText)}</div>`:""))}renderUi(){const t=this.profileService.get(),e=Nr.filter(i=>!!t.fragments[i]).length;if(this.lastPromptKey="",this.state==="TITLE"){const i=Fr.map(n=>{const s=Li[n],r=n==="driftcity"?"MAIN":n==="zombies"?"NEW":s.difficulty.toUpperCase();return`
          <button class="title-world-card" type="button" data-title-world="${s.id}" style="border-bottom:3px solid ${s.accent}">
            <img src="${this.esc(s.coverImage)}" alt="${this.esc(s.title)}" />
            <div class="title-world-card-meta">
              <span class="title-world-card-tag" style="color:${s.accent}">${r}</span>
              <span class="title-world-card-name">${this.esc(s.title)}</span>
            </div>
          </button>`}).join("");this.uiRoot.innerHTML=`
        <div class="title-screen">
          <div class="title-top">
            <div class="badge">● PLAYLAB: NEXUS</div>
            <button class="btn btn-sm" id="btn-title-mute">${t.settings.muted?"🔇 Muted":"🔊 Sound"}</button>
          </div>
          <div class="title-center">
            <div class="brand-eyebrow">Vice-Coast 3D Game Universe</div>
            <h1 class="brand-title">PLAYLAB: <span>NEXUS</span></h1>
            <p class="brand-sub">Drive Drift City, survive Zombie Outbreak, or step into 4 sunlit arcade worlds.</p>
            <div class="btn-row">
              <button class="btn btn-primary" id="btn-title-openworld">Play Drift City</button>
              <button class="btn btn-gold" id="btn-title-zombies">Zombie Outbreak</button>
              <button class="btn" id="btn-play">Explore Hub</button>
            </div>
          </div>
          <div class="title-world-strip" aria-label="Featured Worlds">
            ${i}
          </div>
          <div class="title-footer">
            <span>WASD Move / Drive • Space Jump / Drift • Shift Nitro / Dash • E Interact • Esc Pause</span>
            <span>Local Save • Instant WebGL</span>
          </div>
        </div>
        <div class="toast-stack"></div>
      `,this.uiRoot.querySelector("#btn-play")?.addEventListener("click",()=>{this.audio.unlock(),t.introSeen?this.enterHub():(this.state="INTRO",this.renderUi())}),this.uiRoot.querySelector("#btn-title-openworld")?.addEventListener("click",()=>{this.audio.unlock(),this.launchTrial("driftcity")}),this.uiRoot.querySelector("#btn-title-zombies")?.addEventListener("click",()=>{this.audio.unlock(),this.launchTrial("zombies")}),this.uiRoot.querySelectorAll("[data-title-world]").forEach(n=>{n.addEventListener("click",()=>{this.audio.unlock();const s=n.getAttribute("data-title-world");s&&(this.state="HUB",this.hub.setActive(!0,!0),this.openBriefing(s))})}),this.uiRoot.querySelector("#btn-title-mute")?.addEventListener("click",()=>{this.audio.unlock(),this.profileService.updateSettings({muted:!t.settings.muted}),this.audio.updateSettings(this.profileService.get().settings),this.renderUi()});return}if(this.state==="INTRO"){this.uiRoot.innerHTML=`
        <div class="modal-backdrop">
          <div class="modal-card narrow">
            <div class="badge" style="margin-bottom:12px">Mission Briefing</div>
            <h2 class="modal-title" style="margin-bottom:10px">Restore the Nexus Core</h2>
            <p style="font-size:14px;line-height:1.6;color:#cbd5e1;margin-bottom:16px">
              A dimensional disturbance scattered the Nexus Core's three energy fragments across three portals:
            </p>
            <ul class="list-clean" style="margin-bottom:20px">
              <li><strong style="color:#22d3ee">Skybound Circuit</strong> — 3D platforming with cyan/violet phase bridges</li>
              <li><strong style="color:#a78bfa">Loopline</strong> — time-loop puzzle where your past echoes hold switches</li>
              <li><strong style="color:#fbbf24">Cube Stack</strong> — volumetric 4×4×7 3D block-clearing puzzle</li>
            </ul>
            <div class="btn-row" style="justify-content:flex-end">
              <button class="btn btn-primary" id="btn-intro-go">Enter The Nexus</button>
            </div>
          </div>
        </div>
        <div class="toast-stack"></div>
      `,this.uiRoot.querySelector("#btn-intro-go")?.addEventListener("click",()=>{this.profileService.markIntroSeen(),this.enterHub()});return}if(this.state==="HUB"){const i=t.nexusRestored?"Nexus Core restored! Replay any trial to earn Gold medals & achievements.":e>=3?"All 3 fragments recovered! Walk to the central Nexus Core and press E.":`Recover ${3-e} more Core Fragment${3-e===1?"":"s"}. Enter a glowing portal (E).`;this.uiRoot.innerHTML=`
        <div class="hud-top">
          <div class="glass-pill hub-stats">
            <div class="stat-chip">
              <span class="stat-label">${this.esc(t.displayName)}</span>
              <span class="stat-val">Lv.${t.playerLevel}</span>
            </div>
            <div class="stat-chip">
              <span class="stat-label">Fragments</span>
              <div class="frag-dots" title="${e}/3 Core Fragments">
                <span class="frag-dot ${t.fragments.skybound?"active-sky":""}"></span>
                <span class="frag-dot ${t.fragments.loopline?"active-echo":""}"></span>
                <span class="frag-dot ${t.fragments.cubestack?"active-cube":""}"></span>
              </div>
            </div>
            <div class="stat-chip">
              <span class="stat-label">Tokens</span>
              <span class="stat-val" style="color:var(--gold)">${t.labTokens}</span>
            </div>
          </div>
          <div class="hud-actions interactive">
            ${e>=3&&!t.nexusRestored?'<button class="btn btn-gold btn-sm" id="btn-hud-restore">★ Restore Core</button>':""}
            <button class="btn btn-primary btn-sm" id="btn-hud-openworld">Open World</button>
            <button class="btn btn-sm" id="btn-hud-library">Worlds</button>
            <button class="btn btn-sm" id="btn-hud-avatar">Avatar</button>
            <button class="btn btn-sm" id="btn-hud-profile">Trophies</button>
            <button class="btn btn-sm" id="btn-hud-settings">Settings</button>
          </div>
        </div>

        <div class="objective-banner">
          <div class="objective-title">Objective</div>
          <div class="objective-text">${this.esc(i)}</div>
        </div>

        <div id="interact-slot"></div>

        <div class="controls-strip">WASD Move • Drag Mouse Look • Space Jump • E Interact</div>

        ${this.activePanel!=="none"?this.renderHubPanelHtml():""}
        <div class="toast-stack"></div>
      `,this.uiRoot.querySelector("#btn-hud-openworld")?.addEventListener("click",()=>this.launchTrial("driftcity")),this.uiRoot.querySelector("#btn-hud-library")?.addEventListener("click",()=>this.openHubPanel("library")),this.uiRoot.querySelector("#btn-hud-avatar")?.addEventListener("click",()=>this.openHubPanel("avatar")),this.uiRoot.querySelector("#btn-hud-profile")?.addEventListener("click",()=>this.openHubPanel("profile")),this.uiRoot.querySelector("#btn-hud-settings")?.addEventListener("click",()=>this.openHubPanel("settings")),this.uiRoot.querySelector("#btn-hud-restore")?.addEventListener("click",()=>this.triggerFinale()),this.bindHubPanelEvents(),this.renderToasts();return}if(this.state==="BRIEFING"&&this.pendingTrialId){const i=Li[this.pendingTrialId],n=t.trialRecords[i.id]??Or;this.uiRoot.innerHTML=`
        <div class="modal-backdrop">
          <div class="modal-card briefing-modal">
            <div class="briefing-hero">
              <img src="${this.esc(i.coverImage)}" alt="${this.esc(i.title)}" />
              <div class="briefing-hero-overlay">
                <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:12px;width:100%">
                  <div>
                    <div class="trial-card-genre" style="color:#fff;opacity:0.92;margin-bottom:4px">${this.esc(i.genre)} • ${i.difficulty}</div>
                    <h2 class="modal-title" style="color:#fff;font-size:30px;text-shadow:0 2px 12px rgba(0,0,0,0.45)">${this.esc(i.title)}</h2>
                  </div>
                  <span class="medal-badge medal-${n.bestMedal}">${n.bestMedal==="none"?"Unranked":n.bestMedal}</span>
                </div>
              </div>
            </div>
            <div style="padding:18px 22px 22px">
              <p style="font-size:14px;line-height:1.55;margin-bottom:12px">${this.esc(i.objective)}</p>
              <div style="font-size:12px;color:var(--gold);font-weight:600;margin-bottom:12px">★ ${this.esc(i.optionalGoal)}</div>
              <div class="divider"></div>
              <div class="stat-label" style="margin-bottom:6px">Controls</div>
              <ul class="list-clean" style="margin-bottom:14px">
                ${i.controlsSummary.map(s=>`<li>${this.esc(s)}</li>`).join("")}
              </ul>
              <div style="font-size:11px;color:var(--muted);margin-bottom:18px">${this.esc(i.medalCriteria)}</div>
              <div class="btn-row" style="justify-content:flex-end">
                <button class="btn" id="btn-brief-back">Back to Hub</button>
                <button class="btn btn-primary" id="btn-brief-start">Start ${i.id==="driftcity"?"Driving":i.id==="zombies"?"Outbreak":"Trial"}</button>
              </div>
            </div>
          </div>
        </div>
        <div class="toast-stack"></div>
      `,this.uiRoot.querySelector("#btn-brief-back")?.addEventListener("click",()=>{this.state="HUB",this.hub.setActive(!0,!1),this.renderUi()}),this.uiRoot.querySelector("#btn-brief-start")?.addEventListener("click",()=>{this.pendingTrialId&&this.launchTrial(this.pendingTrialId)});return}if(this.state==="TRIAL_PLAYING"&&this.activeModule){this.uiRoot.innerHTML=`
        <div class="hud-top">
          <div class="glass-pill hub-stats" id="trial-hud-metrics"></div>
          <div class="hud-actions interactive">
            <div id="trial-hud-phase"></div>
            <button class="btn btn-sm" id="btn-trial-restart">Restart</button>
            <button class="btn btn-sm" id="btn-trial-pause">Pause</button>
          </div>
        </div>
        <div class="objective-banner">
          <div class="objective-title" id="trial-hud-room">${this.esc(this.activeHud?.roomLabel??this.activeHud?.title??"")}</div>
          <div class="objective-text" id="trial-hud-obj">${this.esc(this.activeHud?.objective??"")}</div>
          <div id="trial-hud-hint-box"></div>
        </div>
        <div class="controls-strip">${this.esc(this.activeHud?.statusHint??"")}</div>
        ${this.renderTouchControlsHtml()}
        <div class="toast-stack"></div>
      `,this.uiRoot.querySelector("#btn-trial-pause")?.addEventListener("click",()=>this.pauseTrial()),this.uiRoot.querySelector("#btn-trial-restart")?.addEventListener("click",()=>this.restartTrial()),this.uiRoot.querySelectorAll("[data-touch-action]").forEach(i=>{i.addEventListener("click",()=>{const n=i.getAttribute("data-touch-action");n&&this.activeModule?.triggerAction?.(n)})}),this.updateTrialHudDom(),this.renderToasts();return}if(this.state==="PAUSED"){this.uiRoot.innerHTML=`
        <div class="modal-backdrop">
          <div class="modal-card narrow">
            <h2 class="modal-title" style="margin-bottom:14px">Paused</h2>
            <div class="btn-row" style="flex-direction:column;align-items:stretch">
              <button class="btn btn-primary" id="btn-pause-resume">Resume</button>
              <button class="btn" id="btn-pause-restart">Restart Trial</button>
              <button class="btn" id="btn-pause-mute">${t.settings.muted?"🔇 Unmute Audio":"🔊 Mute Audio"}</button>
              <button class="btn btn-danger" id="btn-pause-hub">Return to Nexus Hub</button>
            </div>
          </div>
        </div>
      `,this.uiRoot.querySelector("#btn-pause-resume")?.addEventListener("click",()=>this.resumeTrial()),this.uiRoot.querySelector("#btn-pause-restart")?.addEventListener("click",()=>this.restartTrial()),this.uiRoot.querySelector("#btn-pause-mute")?.addEventListener("click",()=>{this.profileService.updateSettings({muted:!t.settings.muted}),this.audio.updateSettings(this.profileService.get().settings),this.renderUi()}),this.uiRoot.querySelector("#btn-pause-hub")?.addEventListener("click",()=>this.enterHub());return}if(this.state==="RESULTS"&&this.lastResult&&this.lastReward){const i=this.lastResult,n=this.lastReward,s=Li[i.gameId];this.uiRoot.innerHTML=`
        <div class="modal-backdrop">
          <div class="modal-card narrow">
            <div class="modal-header">
              <div>
                <div class="trial-card-genre" style="color:${s.accent}">${this.esc(s.title)}</div>
                <h2 class="modal-title">${i.completed?"Trial Complete!":"Round Ended"}</h2>
              </div>
              <span class="medal-badge medal-${i.medal}">${i.medal==="none"?"No Medal":i.medal}</span>
            </div>
            <p style="font-size:13px;color:#cbd5e1;margin-bottom:14px">${this.esc(i.summaryNote??"")}</p>
            <div class="card-grid" style="grid-template-columns:repeat(3,1fr);margin-bottom:14px">
              <div class="trial-card"><span class="stat-label">Score</span><strong style="font-size:20px">${i.score}</strong></div>
              <div class="trial-card"><span class="stat-label">XP Earned</span><strong style="font-size:20px;color:var(--cyan)">+${n.xpEarned}</strong></div>
              <div class="trial-card"><span class="stat-label">Tokens</span><strong style="font-size:20px;color:var(--gold)">+${n.tokensEarned}</strong></div>
            </div>
            ${n.fragmentGranted?`<div class="toast success" style="margin-bottom:10px">💎 Recovered ${this.esc(n.fragmentName??"Core Fragment")}!</div>`:""}
            ${n.leveledUp?`<div class="toast" style="margin-bottom:10px">⬆ Level Up! You are now Lv.${this.profileService.get().playerLevel}</div>`:""}
            ${n.unlockedAchievements.map(r=>`<div class="toast success" style="margin-bottom:6px">${r.icon} Unlocked: ${this.esc(r.title)}</div>`).join("")}
            ${i.optionalObjectives.length>0?`<div style="font-size:12px;color:#cbd5e1;margin:10px 0">Objectives: ${i.optionalObjectives.map(r=>`✓ ${this.esc(r)}`).join(" • ")}</div>`:""}
            <div class="btn-row" style="justify-content:flex-end;margin-top:18px">
              <button class="btn" id="btn-res-replay">Replay Trial</button>
              <button class="btn btn-primary" id="btn-res-hub">Return to Hub</button>
            </div>
          </div>
        </div>
      `,this.uiRoot.querySelector("#btn-res-replay")?.addEventListener("click",()=>this.launchTrial(i.gameId)),this.uiRoot.querySelector("#btn-res-hub")?.addEventListener("click",()=>this.enterHub());return}if(this.state==="FINALE"){const i=["skybound","loopline","cubestack"].filter(n=>t.trialRecords[n].bestMedal==="gold").length;this.uiRoot.innerHTML=`
        <div class="modal-backdrop">
          <div class="modal-card narrow" style="text-align:center">
            <div class="badge" style="margin-bottom:12px;border-color:var(--gold);color:var(--gold)">★ Mission Complete</div>
            <h2 class="modal-title" style="font-size:32px;margin-bottom:10px">Nexus Core Restored!</h2>
            <p style="font-size:14px;color:#cbd5e1;line-height:1.6;margin-bottom:20px">
              All three dimensional fragments are synchronized. The Nexus burns golden again, and every trial remains open for medal mastery.
            </p>
            <div class="card-grid" style="grid-template-columns:repeat(3,1fr);margin-bottom:20px">
              <div class="trial-card"><span class="stat-label">Level</span><strong style="font-size:22px">${t.playerLevel}</strong></div>
              <div class="trial-card"><span class="stat-label">Gold Medals</span><strong style="font-size:22px;color:var(--gold)">${i}/3</strong></div>
              <div class="trial-card"><span class="stat-label">Trophies</span><strong style="font-size:22px;color:var(--cyan)">${t.achievements.length}/${Jn.length}</strong></div>
            </div>
            <div class="btn-row" style="justify-content:center">
              <button class="btn btn-gold" id="btn-finale-hub">Explore Restored Hub</button>
            </div>
          </div>
        </div>
      `,this.uiRoot.querySelector("#btn-finale-hub")?.addEventListener("click",()=>this.enterHub())}}renderTouchControlsHtml(){const t=this.activeHud?.touchControls;return t==="loopline"?`
        <div class="touch-bar">
          <button class="btn btn-sm" data-touch-action="wait">Wait</button>
          <button class="btn btn-primary btn-sm" data-touch-action="loop">Spawn Echo (E)</button>
          <button class="btn btn-sm" data-touch-action="hint">Hint</button>
          <button class="btn btn-sm" data-touch-action="undo">Reset</button>
        </div>
      `:t==="cubestack"?`
        <div class="touch-bar">
          <button class="btn btn-sm" data-touch-action="rotY">Rot Y</button>
          <button class="btn btn-sm" data-touch-action="rotX">Rot X</button>
          <button class="btn btn-sm" data-touch-action="rotZ">Rot Z</button>
          <button class="btn btn-primary btn-sm" data-touch-action="drop">Drop</button>
        </div>
      `:t==="skybound"?`
        <div class="touch-bar">
          <button class="btn btn-sm" data-touch-action="phase">Phase (E)</button>
          <button class="btn btn-sm" data-touch-action="dash">Dash</button>
          <button class="btn btn-primary btn-sm" data-touch-action="jump">Jump</button>
        </div>
      `:t==="bounce"?`
        <div class="touch-bar">
          <button class="btn btn-sm" data-touch-action="left">Left</button>
          <button class="btn btn-primary btn-sm" data-touch-action="launch">Launch</button>
          <button class="btn btn-sm" data-touch-action="right">Right</button>
        </div>
      `:t==="driftcity"?`
        <div class="touch-bar">
          <div class="touch-group" aria-label="Vehicles">
            <span class="touch-group-label">Car</span>
            <button class="btn btn-sm" data-touch-action="vehicle:gtr">GTR</button>
            <button class="btn btn-sm" data-touch-action="vehicle:hyper">Hyper</button>
            <button class="btn btn-sm" data-touch-action="vehicle:suv">SUV</button>
            <button class="btn btn-sm" data-touch-action="vehicle:muscle">Muscle</button>
          </div>
          <div class="touch-group" aria-label="Missions">
            <span class="touch-group-label">Mission</span>
            <button class="btn btn-sm" data-touch-action="mission:1">Delivery</button>
            <button class="btn btn-sm" data-touch-action="mission:2">Stunts</button>
            <button class="btn btn-sm" data-touch-action="mission:3">Drift</button>
            <button class="btn btn-sm" data-touch-action="mission:4">Blitz</button>
          </div>
          <div class="touch-group" aria-label="Actions">
            <button class="btn btn-gold btn-sm" data-touch-action="nitro">Nitro</button>
            <button class="btn btn-primary btn-sm" data-touch-action="drift">Drift</button>
            <button class="btn btn-sm" data-touch-action="reset">Reset</button>
          </div>
        </div>
      `:t==="zombies"?`
        <div class="touch-bar">
          <button class="btn btn-primary btn-sm" data-touch-action="fire">Fire</button>
          <button class="btn btn-gold btn-sm" data-touch-action="dash">Dash</button>
        </div>
      `:""}renderHubPanelHtml(){const t=this.profileService.get();if(this.activePanel==="library"){const e=this.librarySearch.trim().toLowerCase(),n=Fr.map(a=>({manifest:Li[a],rec:t.trialRecords[a]??Or,isCore:Nr.includes(a)})).filter(({manifest:a,rec:c})=>!(this.libraryTab==="completed"&&!c.completed||this.libraryTab==="locked"||this.libraryTab==="recent"&&!t.recentGames.includes(a.id)||e&&!a.title.toLowerCase().includes(e)&&!a.genre.toLowerCase().includes(e))),r=this.libraryTab==="all"||this.libraryTab==="locked"?bh.filter(a=>!e||a.title.toLowerCase().includes(e)||a.genre.toLowerCase().includes(e)):[];return`
        <div class="modal-backdrop">
          <div class="modal-card">
            <div class="modal-header">
              <h2 class="modal-title">Challenge Board</h2>
              <button class="btn btn-sm" id="btn-panel-close">Close</button>
            </div>
            <div class="tabs">
              ${["all","featured","completed","recent","locked"].map(a=>`<button class="tab-btn ${this.libraryTab===a?"active":""}" data-lib-tab="${a}">${a==="all"?"All Trials":a.charAt(0).toUpperCase()+a.slice(1)}</button>`).join("")}
            </div>
            <input class="search-input" id="lib-search" placeholder="Search by title or genre..." value="${this.esc(this.librarySearch)}" />
            <div class="card-grid">
              ${n.map(({manifest:a,rec:c,isCore:l})=>`
                  <div class="trial-card" style="border-top:3px solid ${a.accent};overflow:hidden">
                    <div class="world-card-cover">
                      <img src="${this.esc(a.coverImage)}" alt="${this.esc(a.title)}" />
                      ${a.id==="driftcity"?'<span class="badge" style="position:absolute;top:8px;right:8px;padding:2px 8px;font-size:10px;border-color:var(--gold);color:var(--gold);background:rgba(15,23,42,0.72)">MAIN GAME</span>':""}
                      ${a.id==="zombies"?'<span class="badge" style="position:absolute;top:8px;right:8px;padding:2px 8px;font-size:10px;border-color:#10b981;color:#10b981;background:rgba(15,23,42,0.72)">NEW</span>':""}
                    </div>
                    <div class="trial-card-genre" style="color:${a.accent}">
                      <span>${a.id==="driftcity"?"Open World":a.id==="zombies"?"Arcade Shooter":l?"Core Story Trial":"Bonus Arcade Trial"} • ${this.esc(a.genre)} • ${a.difficulty}</span>
                    </div>
                    <div class="trial-card-title">${this.esc(a.title)}</div>
                    <div class="trial-card-desc">${this.esc(a.shortDescription)}</div>
                    <div class="trial-card-meta">
                      <span>${c.completed?`Best: ${c.bestScore}`:"Not cleared yet"}</span>
                      <span style="text-transform:uppercase;color:${c.bestMedal==="gold"?"var(--gold)":"inherit"}">${c.bestMedal==="none"?"":c.bestMedal}</span>
                    </div>
                    <button class="btn btn-primary btn-sm" data-launch-trial="${a.id}">${c.completed?"Replay":a.id==="driftcity"?"Play Drift City":a.id==="zombies"?"Play Outbreak":"Play Trial"}</button>
                  </div>`).join("")}
              ${r.map(a=>`
                  <div class="trial-card locked">
                    <div class="trial-card-genre">Expansion Roadmap • Locked</div>
                    <div class="trial-card-title">${this.esc(a.title)}</div>
                    <div class="trial-card-desc">${this.esc(a.summary)}</div>
                    <button class="btn btn-sm" disabled>Future Expansion</button>
                  </div>`).join("")}
            </div>
            ${n.length===0&&r.length===0?'<div style="text-align:center;color:var(--muted);padding:28px">No trials match your search.</div>':""}
          </div>
        </div>
      `}if(this.activePanel==="avatar")return`
        <div class="modal-backdrop">
          <div class="modal-card narrow">
            <div class="modal-header">
              <h2 class="modal-title">Avatar Station</h2>
              <button class="btn btn-sm" id="btn-panel-close">Close</button>
            </div>
            <div class="stat-label">Display Name (local only)</div>
            <input class="search-input" id="avatar-name" maxlength="20" value="${this.esc(t.displayName)}" style="margin-top:6px" />
            <div class="stat-label">Suit Color</div>
            <div class="swatch-row">
              ${Eh.map(e=>`<button class="swatch ${t.cosmetics.color===e.hex?"selected":""}" style="background:${e.hex}" title="${e.label}" data-color="${e.hex}"></button>`).join("")}
            </div>
            <div class="stat-label" style="margin-bottom:8px">Accessories • ${t.labTokens} Lab Tokens</div>
            <div class="btn-row">
              ${Pa.map(e=>{const i=t.cosmetics.unlockedAccessories.includes(e.id),n=t.cosmetics.accessory===e.id;return`<button class="btn btn-sm ${n?"btn-primary":""}" data-acc="${e.id}">
                  ${this.esc(e.label)} ${i?n?"✓":"":`(${e.cost} ◈)`}
                </button>`}).join("")}
            </div>
          </div>
        </div>
      `;if(this.activePanel==="profile")return`
        <div class="modal-backdrop">
          <div class="modal-card">
            <div class="modal-header">
              <div>
                <h2 class="modal-title">Trophy Gallery & Profile</h2>
                <div style="font-size:12px;color:var(--muted)">${this.esc(t.displayName)} • Lv.${t.playerLevel} • ${t.xp}/${this.profileService.getXpForNextLevel()} XP • ${t.labTokens} Tokens</div>
              </div>
              <button class="btn btn-sm" id="btn-panel-close">Close</button>
            </div>
            <div class="card-grid" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr));margin-bottom:14px">
              ${Fr.map(e=>{const i=Li[e],n=t.trialRecords[e]??Or,s=Nr.includes(e),r=s?n.completed?"Core Fragment Recovered ✓":"Core Fragment Missing":n.completed?"Bonus Mode Cleared ✓":e==="driftcity"?"Open World Mode":e==="zombies"?"Arcade Shooter Mode":"Bonus Physics Mode";return`<div class="trial-card">
                    <div class="trial-card-genre" style="color:${i.accent}">${s?"Core":e==="driftcity"?"Open World":e==="zombies"?"Shooter":"Bonus"} • ${this.esc(i.title)}</div>
                    <div style="display:flex;justify-content:space-between;align-items:center">
                      <strong>${n.bestScore} pts</strong>
                      <span class="medal-badge medal-${n.bestMedal}">${n.bestMedal}</span>
                    </div>
                    <div style="font-size:11px;color:var(--muted)">${r}</div>
                  </div>`}).join("")}
            </div>
            <div class="stat-label">Achievements (${t.achievements.length}/${Jn.length})</div>
            <div class="ach-grid">
              ${Jn.map(e=>`<div class="ach-card ${t.achievements.includes(e.id)?"unlocked":"locked"}">
                  <span style="font-size:20px">${e.icon}</span>
                  <div>
                    <div style="font-size:12px;font-weight:700">${this.esc(e.title)}</div>
                    <div style="font-size:11px;color:var(--muted)">${this.esc(e.description)}</div>
                  </div>
                </div>`).join("")}
            </div>
          </div>
        </div>
      `;if(this.activePanel==="settings"){const e=t.settings;return`
        <div class="modal-backdrop">
          <div class="modal-card narrow">
            <div class="modal-header">
              <h2 class="modal-title">Settings</h2>
              <button class="btn btn-sm" id="btn-panel-close">Close</button>
            </div>
            <div class="setting-row">
              <span>Mute Audio</span>
              <button class="btn btn-sm" id="set-mute">${e.muted?"Muted":"Active"}</button>
            </div>
            <div class="setting-row">
              <span>Master Volume</span>
              <input type="range" min="0" max="1" step="0.05" value="${e.masterVolume}" id="set-master" />
            </div>
            <div class="setting-row">
              <span>Graphics Quality</span>
              <select id="set-quality" class="search-input" style="width:auto;margin:0;padding:6px 10px">
                <option value="low" ${e.graphicsQuality==="low"?"selected":""}>Low</option>
                <option value="medium" ${e.graphicsQuality==="medium"?"selected":""}>Medium</option>
                <option value="high" ${e.graphicsQuality==="high"?"selected":""}>High</option>
              </select>
            </div>
            <div class="setting-row">
              <span>Reduced Motion</span>
              <button class="btn btn-sm" id="set-motion">${e.reducedMotion?"On":"Off"}</button>
            </div>
            <div class="setting-row">
              <span>Invert Camera Y</span>
              <button class="btn btn-sm" id="set-invert">${e.invertY?"On":"Off"}</button>
            </div>
            <div class="divider"></div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:12px">
              <span style="font-size:12px;color:var(--muted)">Progress is saved locally in this browser.</span>
              ${this.confirmReset?'<button class="btn btn-danger btn-sm" id="set-reset-confirm">Confirm Wipe</button>':'<button class="btn btn-danger btn-sm" id="set-reset">Reset Progress</button>'}
            </div>
          </div>
        </div>
      `}return this.activePanel==="future"&&this.futureDetail?`
        <div class="modal-backdrop">
          <div class="modal-card narrow">
            <div class="modal-header">
              <div>
                <div class="trial-card-genre">${this.esc(this.futureDetail.genre)} • Roadmap</div>
                <h2 class="modal-title">${this.esc(this.futureDetail.title)}</h2>
              </div>
              <button class="btn btn-sm" id="btn-panel-close">Close</button>
            </div>
            <p style="font-size:14px;color:#cbd5e1;line-height:1.6;margin-bottom:16px">${this.esc(this.futureDetail.subtitle)}</p>
            <div class="toast">Expansion candidate planned after the 3 launch trials.</div>
          </div>
        </div>
      `:""}bindHubPanelEvents(){this.uiRoot.querySelector("#btn-panel-close")?.addEventListener("click",()=>this.openHubPanel("none")),this.uiRoot.querySelectorAll("[data-lib-tab]").forEach(s=>{s.addEventListener("click",()=>{this.libraryTab=s.getAttribute("data-lib-tab"),this.renderUi()})});const t=this.uiRoot.querySelector("#lib-search");t?.addEventListener("input",()=>{this.librarySearch=t.value;const s=t.selectionStart??t.value.length;this.renderUi();const r=this.uiRoot.querySelector("#lib-search");r?.focus(),r?.setSelectionRange(s,s)}),this.uiRoot.querySelectorAll("[data-launch-trial]").forEach(s=>{s.addEventListener("click",()=>{const r=s.getAttribute("data-launch-trial");r&&this.openBriefing(r)})});const e=this.uiRoot.querySelector("#avatar-name");e?.addEventListener("change",()=>{this.profileService.setDisplayName(e.value),this.notify("Display name updated.","success")}),this.uiRoot.querySelectorAll("[data-color]").forEach(s=>{s.addEventListener("click",()=>{const r=s.getAttribute("data-color");r&&(this.profileService.setColor(r),this.hub.syncVisualsFromProfile(),this.audio.playClick(),this.renderUi())})}),this.uiRoot.querySelectorAll("[data-acc]").forEach(s=>{s.addEventListener("click",()=>{const r=s.getAttribute("data-acc");if(!r)return;const a=this.profileService.selectOrUnlockAccessory(r);a.ok?(this.hub.syncVisualsFromProfile(),this.audio.playPickup(),this.renderUi()):(this.audio.playInvalid(),this.notify(a.reason??"Locked","warn"))})}),this.uiRoot.querySelector("#set-mute")?.addEventListener("click",()=>{const s=this.profileService.get().settings.muted;this.profileService.updateSettings({muted:!s}),this.audio.updateSettings(this.profileService.get().settings),this.renderUi()});const i=this.uiRoot.querySelector("#set-master");i?.addEventListener("input",()=>{this.profileService.updateSettings({masterVolume:parseFloat(i.value)}),this.audio.updateSettings(this.profileService.get().settings)});const n=this.uiRoot.querySelector("#set-quality");n?.addEventListener("change",()=>{const s=n.value;this.profileService.updateSettings({graphicsQuality:s}),this.applyGraphicsQuality(s)}),this.uiRoot.querySelector("#set-motion")?.addEventListener("click",()=>{const s=this.profileService.get().settings.reducedMotion;this.profileService.updateSettings({reducedMotion:!s}),this.renderUi()}),this.uiRoot.querySelector("#set-invert")?.addEventListener("click",()=>{const s=this.profileService.get().settings.invertY;this.profileService.updateSettings({invertY:!s}),this.renderUi()}),this.uiRoot.querySelector("#set-reset")?.addEventListener("click",()=>{this.confirmReset=!0,this.renderUi()}),this.uiRoot.querySelector("#set-reset-confirm")?.addEventListener("click",()=>{this.profileService.resetProgress(),this.confirmReset=!1,this.hub.resetToSpawn(),this.notify("Progress reset to fresh profile.","info"),this.renderUi()})}dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.onResize),window.removeEventListener("keydown",this.onGlobalKey),document.removeEventListener("visibilitychange",this.onVisibility),this.disposeActiveModule(),this.hub.dispose()}}new Jg;
