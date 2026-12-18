(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fs="174",jo=0,na=1,Qo=2,ao=1,Zo=2,en=3,bn=0,Se=1,Xe=2,sn=0,Jn=1,ti=2,ia=3,ra=4,Jo=5,Pn=100,tl=101,el=102,nl=103,il=104,rl=200,sl=201,al=202,ol=203,jr=204,Qr=205,ll=206,cl=207,dl=208,hl=209,fl=210,ul=211,pl=212,ml=213,gl=214,Zr=0,Jr=1,ts=2,ii=3,es=4,ns=5,is=6,rs=7,oo=0,_l=1,xl=2,xn=0,bl=1,vl=2,yl=3,lo=4,Ml=5,Sl=6,El=7,co=300,ri=301,si=302,ss=303,as=304,fr=306,os=1e3,Ln=1001,ls=1002,He=1003,Tl=1004,Ci=1005,Ye=1006,_r=1007,Dn=1008,cn=1009,ho=1010,fo=1011,vi=1012,Os=1013,Un=1014,nn=1015,an=1016,zs=1017,ks=1018,ai=1020,uo=35902,po=1021,mo=1022,ze=1023,go=1024,_o=1025,ei=1026,oi=1027,xo=1028,Hs=1029,bo=1030,Vs=1031,Gs=1033,nr=33776,ir=33777,rr=33778,sr=33779,cs=35840,ds=35841,hs=35842,fs=35843,us=36196,ps=37492,ms=37496,gs=37808,_s=37809,xs=37810,bs=37811,vs=37812,ys=37813,Ms=37814,Ss=37815,Es=37816,Ts=37817,$s=37818,As=37819,ws=37820,Rs=37821,ar=36492,Cs=36494,Ps=36495,vo=36283,Is=36284,Ls=36285,Ds=36286,$l=3200,Al=3201,wl=0,Rl=1,_n="",Ie="srgb",li="srgb-linear",lr="linear",te="srgb",Nn=7680,sa=519,Cl=512,Pl=513,Il=514,yo=515,Ll=516,Dl=517,Ul=518,Bl=519,aa=35044,oa="300 es",rn=2e3,cr=2001;class hi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}}const ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xr=Math.PI/180,Us=180/Math.PI;function yi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ge[i&255]+ge[i>>8&255]+ge[i>>16&255]+ge[i>>24&255]+"-"+ge[t&255]+ge[t>>8&255]+"-"+ge[t>>16&15|64]+ge[t>>24&255]+"-"+ge[e&63|128]+ge[e>>8&255]+"-"+ge[e>>16&255]+ge[e>>24&255]+ge[n&255]+ge[n>>8&255]+ge[n>>16&255]+ge[n>>24&255]).toLowerCase()}function Ht(i,t,e){return Math.max(t,Math.min(e,i))}function Nl(i,t){return(i%t+t)%t}function br(i,t,e){return(1-e)*i+e*t}function pi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class zt{constructor(t=0,e=0){zt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ht(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Bt{constructor(t,e,n,r,s,a,o,l,c){Bt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],m=n[5],x=n[8],v=r[0],p=r[3],d=r[6],$=r[1],E=r[4],M=r[7],L=r[2],C=r[5],A=r[8];return s[0]=a*v+o*$+l*L,s[3]=a*p+o*E+l*C,s[6]=a*d+o*M+l*A,s[1]=c*v+h*$+f*L,s[4]=c*p+h*E+f*C,s[7]=c*d+h*M+f*A,s[2]=u*v+m*$+x*L,s[5]=u*p+m*E+x*C,s[8]=u*d+m*M+x*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*s,m=c*s-a*l,x=e*f+n*u+r*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/x;return t[0]=f*v,t[1]=(r*c-h*n)*v,t[2]=(o*n-r*a)*v,t[3]=u*v,t[4]=(h*e-r*l)*v,t[5]=(r*s-o*e)*v,t[6]=m*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(vr.makeScale(t,e)),this}rotate(t){return this.premultiply(vr.makeRotation(-t)),this}translate(t,e){return this.premultiply(vr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const vr=new Bt;function Mo(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fl(){const i=dr("canvas");return i.style.display="block",i}const la={};function wn(i){i in la||(la[i]=!0,console.warn(i))}function Ol(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function zl(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function kl(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ca=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),da=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hl(){const i={enabled:!0,workingColorSpace:li,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===te&&(r.r=on(r.r),r.g=on(r.g),r.b=on(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===te&&(r.r=ni(r.r),r.g=ni(r.g),r.b=ni(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===_n?lr:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[li]:{primaries:t,whitePoint:n,transfer:lr,toXYZ:ca,fromXYZ:da,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:n,transfer:te,toXYZ:ca,fromXYZ:da,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),i}const Kt=Hl();function on(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ni(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Fn;class Vl{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Fn===void 0&&(Fn=dr("canvas")),Fn.width=t.width,Fn.height=t.height;const n=Fn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Fn}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=dr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=on(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(on(e[n]/255)*255):e[n]=on(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Gl=0;class Ws{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gl++}),this.uuid=yi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(yr(r[a].image)):s.push(yr(r[a]))}else s=yr(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function yr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Wl=0;class Ee extends hi{constructor(t=Ee.DEFAULT_IMAGE,e=Ee.DEFAULT_MAPPING,n=Ln,r=Ln,s=Ye,a=Dn,o=ze,l=cn,c=Ee.DEFAULT_ANISOTROPY,h=_n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wl++}),this.uuid=yi(),this.name="",this.source=new Ws(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==co)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case os:t.x=t.x-Math.floor(t.x);break;case Ln:t.x=t.x<0?0:1;break;case ls:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case os:t.y=t.y-Math.floor(t.y);break;case Ln:t.y=t.y<0?0:1;break;case ls:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ee.DEFAULT_IMAGE=null;Ee.DEFAULT_MAPPING=co;Ee.DEFAULT_ANISOTROPY=1;class se{constructor(t=0,e=0,n=0,r=1){se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],m=l[5],x=l[9],v=l[2],p=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(x+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(c+1)/2,M=(m+1)/2,L=(d+1)/2,C=(h+u)/4,A=(f+v)/4,D=(x+p)/4;return E>M&&E>L?E<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(E),r=C/n,s=A/n):M>L?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=C/r,s=D/r):L<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),n=A/s,r=D/s),this.set(n,r,s,e),this}let $=Math.sqrt((p-x)*(p-x)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs($)<.001&&($=1),this.x=(p-x)/$,this.y=(f-v)/$,this.z=(u-h)/$,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this.w=Ht(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this.w=Ht(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ql extends hi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);const r={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ee(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new Ws(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ve extends ql{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class So extends Ee{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=He,this.minFilter=He,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xl extends Ee{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=He,this.minFilter=He,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mi{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],f=n[r+3];const u=s[a+0],m=s[a+1],x=s[a+2],v=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=m,t[e+2]=x,t[e+3]=v;return}if(f!==v||l!==u||c!==m||h!==x){let p=1-o;const d=l*u+c*m+h*x+f*v,$=d>=0?1:-1,E=1-d*d;if(E>Number.EPSILON){const L=Math.sqrt(E),C=Math.atan2(L,d*$);p=Math.sin(p*C)/L,o=Math.sin(o*C)/L}const M=o*$;if(l=l*p+u*M,c=c*p+m*M,h=h*p+x*M,f=f*p+v*M,p===1-o){const L=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=L,c*=L,h*=L,f*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],f=s[a],u=s[a+1],m=s[a+2],x=s[a+3];return t[e]=o*x+h*f+l*m-c*u,t[e+1]=l*x+h*u+c*f-o*m,t[e+2]=c*x+h*m+o*u-l*f,t[e+3]=h*x-o*f-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),f=o(s/2),u=l(n/2),m=l(r/2),x=l(s/2);switch(a){case"XYZ":this._x=u*h*f+c*m*x,this._y=c*m*f-u*h*x,this._z=c*h*x+u*m*f,this._w=c*h*f-u*m*x;break;case"YXZ":this._x=u*h*f+c*m*x,this._y=c*m*f-u*h*x,this._z=c*h*x-u*m*f,this._w=c*h*f+u*m*x;break;case"ZXY":this._x=u*h*f-c*m*x,this._y=c*m*f+u*h*x,this._z=c*h*x+u*m*f,this._w=c*h*f-u*m*x;break;case"ZYX":this._x=u*h*f-c*m*x,this._y=c*m*f+u*h*x,this._z=c*h*x-u*m*f,this._w=c*h*f+u*m*x;break;case"YZX":this._x=u*h*f+c*m*x,this._y=c*m*f+u*h*x,this._z=c*h*x-u*m*f,this._w=c*h*f-u*m*x;break;case"XZY":this._x=u*h*f-c*m*x,this._y=c*m*f-u*h*x,this._z=c*h*x+u*m*f,this._w=c*h*f+u*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(s-c)*m,this._z=(a-r)*m}else if(n>o&&n>f){const m=2*Math.sqrt(1+n-o-f);this._w=(h-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+c)/m}else if(o>f){const m=2*Math.sqrt(1+o-n-f);this._w=(s-c)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+f-n-o);this._w=(a-r)/m,this._x=(s+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ht(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*r+e*this._y,this._z=m*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=r*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(t=0,e=0,n=0){O.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ha.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ha.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),h=2*(o*e-s*r),f=2*(s*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-s*f,this.z=r+l*f+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mr.copy(this).projectOnVector(t),this.sub(Mr)}reflect(t){return this.sub(Mr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ht(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Mr=new O,ha=new Mi;class Si{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Be.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Be.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Be.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Be):Be.fromBufferAttribute(s,a),Be.applyMatrix4(t.matrixWorld),this.expandByPoint(Be);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pi.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pi.copy(n.boundingBox)),Pi.applyMatrix4(t.matrixWorld),this.union(Pi)}const r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Be),Be.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mi),Ii.subVectors(this.max,mi),On.subVectors(t.a,mi),zn.subVectors(t.b,mi),kn.subVectors(t.c,mi),hn.subVectors(zn,On),fn.subVectors(kn,zn),Mn.subVectors(On,kn);let e=[0,-hn.z,hn.y,0,-fn.z,fn.y,0,-Mn.z,Mn.y,hn.z,0,-hn.x,fn.z,0,-fn.x,Mn.z,0,-Mn.x,-hn.y,hn.x,0,-fn.y,fn.x,0,-Mn.y,Mn.x,0];return!Sr(e,On,zn,kn,Ii)||(e=[1,0,0,0,1,0,0,0,1],!Sr(e,On,zn,kn,Ii))?!1:(Li.crossVectors(hn,fn),e=[Li.x,Li.y,Li.z],Sr(e,On,zn,kn,Ii))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Be).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Be).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(je[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),je[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),je[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),je[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),je[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),je[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),je[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),je[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(je),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const je=[new O,new O,new O,new O,new O,new O,new O,new O],Be=new O,Pi=new Si,On=new O,zn=new O,kn=new O,hn=new O,fn=new O,Mn=new O,mi=new O,Ii=new O,Li=new O,Sn=new O;function Sr(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Sn.fromArray(i,s);const o=r.x*Math.abs(Sn.x)+r.y*Math.abs(Sn.y)+r.z*Math.abs(Sn.z),l=t.dot(Sn),c=e.dot(Sn),h=n.dot(Sn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Yl=new Si,gi=new O,Er=new O;class ur{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Yl.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gi.subVectors(t,this.center);const e=gi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(gi,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Er.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gi.copy(t.center).add(Er)),this.expandByPoint(gi.copy(t.center).sub(Er))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Qe=new O,Tr=new O,Di=new O,un=new O,$r=new O,Ui=new O,Ar=new O;class Eo{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qe)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Qe.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qe.copy(this.origin).addScaledVector(this.direction,e),Qe.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Tr.copy(t).add(e).multiplyScalar(.5),Di.copy(e).sub(t).normalize(),un.copy(this.origin).sub(Tr);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Di),o=un.dot(this.direction),l=-un.dot(Di),c=un.lengthSq(),h=Math.abs(1-a*a);let f,u,m,x;if(h>0)if(f=a*l-o,u=a*o-l,x=s*h,f>=0)if(u>=-x)if(u<=x){const v=1/h;f*=v,u*=v,m=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=s,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u<=-x?(f=Math.max(0,-(-a*s+o)),u=f>0?-s:Math.min(Math.max(-s,-l),s),m=-f*f+u*(u+2*l)+c):u<=x?(f=0,u=Math.min(Math.max(-s,-l),s),m=u*(u+2*l)+c):(f=Math.max(0,-(a*s+o)),u=f>0?s:Math.min(Math.max(-s,-l),s),m=-f*f+u*(u+2*l)+c);else u=a>0?-s:s,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Tr).addScaledVector(Di,u),m}intersectSphere(t,e){Qe.subVectors(t.center,this.origin);const n=Qe.dot(this.direction),r=Qe.dot(Qe)-n*n,s=t.radius*t.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,r=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,r=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Qe)!==null}intersectTriangle(t,e,n,r,s){$r.subVectors(e,t),Ui.subVectors(n,t),Ar.crossVectors($r,Ui);let a=this.direction.dot(Ar),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;un.subVectors(this.origin,t);const l=o*this.direction.dot(Ui.crossVectors(un,Ui));if(l<0)return null;const c=o*this.direction.dot($r.cross(un));if(c<0||l+c>a)return null;const h=-o*un.dot(Ar);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ae{constructor(t,e,n,r,s,a,o,l,c,h,f,u,m,x,v,p){ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,h,f,u,m,x,v,p)}set(t,e,n,r,s,a,o,l,c,h,f,u,m,x,v,p){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=m,d[7]=x,d[11]=v,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ae().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/Hn.setFromMatrixColumn(t,0).length(),s=1/Hn.setFromMatrixColumn(t,1).length(),a=1/Hn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){const u=a*h,m=a*f,x=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=m+x*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=x+m*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,m=l*f,x=c*h,v=c*f;e[0]=u+v*o,e[4]=x*o-m,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=m*o-x,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,m=l*f,x=c*h,v=c*f;e[0]=u-v*o,e[4]=-a*f,e[8]=x+m*o,e[1]=m+x*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,m=a*f,x=o*h,v=o*f;e[0]=l*h,e[4]=x*c-m,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=m*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,m=a*c,x=o*l,v=o*c;e[0]=l*h,e[4]=v-u*f,e[8]=x*f+m,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*f+x,e[10]=u-v*f}else if(t.order==="XZY"){const u=a*l,m=a*c,x=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=a*h,e[9]=m*f-x,e[2]=x*f-m,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kl,t,jl)}lookAt(t,e,n){const r=this.elements;return Ae.subVectors(t,e),Ae.lengthSq()===0&&(Ae.z=1),Ae.normalize(),pn.crossVectors(n,Ae),pn.lengthSq()===0&&(Math.abs(n.z)===1?Ae.x+=1e-4:Ae.z+=1e-4,Ae.normalize(),pn.crossVectors(n,Ae)),pn.normalize(),Bi.crossVectors(Ae,pn),r[0]=pn.x,r[4]=Bi.x,r[8]=Ae.x,r[1]=pn.y,r[5]=Bi.y,r[9]=Ae.y,r[2]=pn.z,r[6]=Bi.z,r[10]=Ae.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],m=n[13],x=n[2],v=n[6],p=n[10],d=n[14],$=n[3],E=n[7],M=n[11],L=n[15],C=r[0],A=r[4],D=r[8],y=r[12],b=r[1],w=r[5],W=r[9],H=r[13],Y=r[2],Q=r[6],q=r[10],J=r[14],k=r[3],ot=r[7],N=r[11],tt=r[15];return s[0]=a*C+o*b+l*Y+c*k,s[4]=a*A+o*w+l*Q+c*ot,s[8]=a*D+o*W+l*q+c*N,s[12]=a*y+o*H+l*J+c*tt,s[1]=h*C+f*b+u*Y+m*k,s[5]=h*A+f*w+u*Q+m*ot,s[9]=h*D+f*W+u*q+m*N,s[13]=h*y+f*H+u*J+m*tt,s[2]=x*C+v*b+p*Y+d*k,s[6]=x*A+v*w+p*Q+d*ot,s[10]=x*D+v*W+p*q+d*N,s[14]=x*y+v*H+p*J+d*tt,s[3]=$*C+E*b+M*Y+L*k,s[7]=$*A+E*w+M*Q+L*ot,s[11]=$*D+E*W+M*q+L*N,s[15]=$*y+E*H+M*J+L*tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],m=t[14],x=t[3],v=t[7],p=t[11],d=t[15];return x*(+s*l*f-r*c*f-s*o*u+n*c*u+r*o*m-n*l*m)+v*(+e*l*m-e*c*u+s*a*u-r*a*m+r*c*h-s*l*h)+p*(+e*c*f-e*o*m-s*a*f+n*a*m+s*o*h-n*c*h)+d*(-r*o*h-e*l*f+e*o*u+r*a*f-n*a*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],m=t[11],x=t[12],v=t[13],p=t[14],d=t[15],$=f*p*c-v*u*c+v*l*m-o*p*m-f*l*d+o*u*d,E=x*u*c-h*p*c-x*l*m+a*p*m+h*l*d-a*u*d,M=h*v*c-x*f*c+x*o*m-a*v*m-h*o*d+a*f*d,L=x*f*l-h*v*l-x*o*u+a*v*u+h*o*p-a*f*p,C=e*$+n*E+r*M+s*L;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/C;return t[0]=$*A,t[1]=(v*u*s-f*p*s-v*r*m+n*p*m+f*r*d-n*u*d)*A,t[2]=(o*p*s-v*l*s+v*r*c-n*p*c-o*r*d+n*l*d)*A,t[3]=(f*l*s-o*u*s-f*r*c+n*u*c+o*r*m-n*l*m)*A,t[4]=E*A,t[5]=(h*p*s-x*u*s+x*r*m-e*p*m-h*r*d+e*u*d)*A,t[6]=(x*l*s-a*p*s-x*r*c+e*p*c+a*r*d-e*l*d)*A,t[7]=(a*u*s-h*l*s+h*r*c-e*u*c-a*r*m+e*l*m)*A,t[8]=M*A,t[9]=(x*f*s-h*v*s-x*n*m+e*v*m+h*n*d-e*f*d)*A,t[10]=(a*v*s-x*o*s+x*n*c-e*v*c-a*n*d+e*o*d)*A,t[11]=(h*o*s-a*f*s-h*n*c+e*f*c+a*n*m-e*o*m)*A,t[12]=L*A,t[13]=(h*v*r-x*f*r+x*n*u-e*v*u-h*n*p+e*f*p)*A,t[14]=(x*o*r-a*v*r-x*n*l+e*v*l+a*n*p-e*o*p)*A,t[15]=(a*f*r-h*o*r+h*n*l-e*f*l-a*n*u+e*o*u)*A,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,f=o+o,u=s*c,m=s*h,x=s*f,v=a*h,p=a*f,d=o*f,$=l*c,E=l*h,M=l*f,L=n.x,C=n.y,A=n.z;return r[0]=(1-(v+d))*L,r[1]=(m+M)*L,r[2]=(x-E)*L,r[3]=0,r[4]=(m-M)*C,r[5]=(1-(u+d))*C,r[6]=(p+$)*C,r[7]=0,r[8]=(x+E)*A,r[9]=(p-$)*A,r[10]=(1-(u+v))*A,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=Hn.set(r[0],r[1],r[2]).length();const a=Hn.set(r[4],r[5],r[6]).length(),o=Hn.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Ne.copy(this);const c=1/s,h=1/a,f=1/o;return Ne.elements[0]*=c,Ne.elements[1]*=c,Ne.elements[2]*=c,Ne.elements[4]*=h,Ne.elements[5]*=h,Ne.elements[6]*=h,Ne.elements[8]*=f,Ne.elements[9]*=f,Ne.elements[10]*=f,e.setFromRotationMatrix(Ne),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,r,s,a,o=rn){const l=this.elements,c=2*s/(e-t),h=2*s/(n-r),f=(e+t)/(e-t),u=(n+r)/(n-r);let m,x;if(o===rn)m=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===cr)m=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=rn){const l=this.elements,c=1/(e-t),h=1/(n-r),f=1/(a-s),u=(e+t)*c,m=(n+r)*h;let x,v;if(o===rn)x=(a+s)*f,v=-2*f;else if(o===cr)x=s*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Hn=new O,Ne=new ae,Kl=new O(0,0,0),jl=new O(1,1,1),pn=new O,Bi=new O,Ae=new O,fa=new ae,ua=new Mi;class dn{constructor(t=0,e=0,n=0,r=dn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],f=r[2],u=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fa,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ua.setFromEuler(this),this.setFromQuaternion(ua,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}dn.DEFAULT_ORDER="XYZ";class To{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ql=0;const pa=new O,Vn=new Mi,Ze=new ae,Ni=new O,_i=new O,Zl=new O,Jl=new Mi,ma=new O(1,0,0),ga=new O(0,1,0),_a=new O(0,0,1),xa={type:"added"},tc={type:"removed"},Gn={type:"childadded",child:null},wr={type:"childremoved",child:null};class Te extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ql++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new O,e=new dn,n=new Mi,r=new O(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ae},normalMatrix:{value:new Bt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new To,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vn.setFromAxisAngle(t,e),this.quaternion.multiply(Vn),this}rotateOnWorldAxis(t,e){return Vn.setFromAxisAngle(t,e),this.quaternion.premultiply(Vn),this}rotateX(t){return this.rotateOnAxis(ma,t)}rotateY(t){return this.rotateOnAxis(ga,t)}rotateZ(t){return this.rotateOnAxis(_a,t)}translateOnAxis(t,e){return pa.copy(t).applyQuaternion(this.quaternion),this.position.add(pa.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ma,t)}translateY(t){return this.translateOnAxis(ga,t)}translateZ(t){return this.translateOnAxis(_a,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ze.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ni.copy(t):Ni.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),_i.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ze.lookAt(_i,Ni,this.up):Ze.lookAt(Ni,_i,this.up),this.quaternion.setFromRotationMatrix(Ze),r&&(Ze.extractRotation(r.matrixWorld),Vn.setFromRotationMatrix(Ze),this.quaternion.premultiply(Vn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xa),Gn.child=t,this.dispatchEvent(Gn),Gn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tc),wr.child=t,this.dispatchEvent(wr),wr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ze.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ze.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ze),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xa),Gn.child=t,this.dispatchEvent(Gn),Gn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_i,t,Zl),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_i,Jl,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),m=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=r,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Te.DEFAULT_UP=new O(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fe=new O,Je=new O,Rr=new O,tn=new O,Wn=new O,qn=new O,ba=new O,Cr=new O,Pr=new O,Ir=new O,Lr=new se,Dr=new se,Ur=new se;class Oe{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Fe.subVectors(t,e),r.cross(Fe);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Fe.subVectors(r,e),Je.subVectors(n,e),Rr.subVectors(t,e);const a=Fe.dot(Fe),o=Fe.dot(Je),l=Fe.dot(Rr),c=Je.dot(Je),h=Je.dot(Rr),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;const u=1/f,m=(c*l-o*h)*u,x=(a*h-o*l)*u;return s.set(1-m-x,x,m)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,tn)===null?!1:tn.x>=0&&tn.y>=0&&tn.x+tn.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,tn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,tn.x),l.addScaledVector(a,tn.y),l.addScaledVector(o,tn.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return Lr.setScalar(0),Dr.setScalar(0),Ur.setScalar(0),Lr.fromBufferAttribute(t,e),Dr.fromBufferAttribute(t,n),Ur.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Lr,s.x),a.addScaledVector(Dr,s.y),a.addScaledVector(Ur,s.z),a}static isFrontFacing(t,e,n,r){return Fe.subVectors(n,e),Je.subVectors(t,e),Fe.cross(Je).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fe.subVectors(this.c,this.b),Je.subVectors(this.a,this.b),Fe.cross(Je).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Oe.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Oe.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return Oe.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return Oe.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Oe.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let a,o;Wn.subVectors(r,n),qn.subVectors(s,n),Cr.subVectors(t,n);const l=Wn.dot(Cr),c=qn.dot(Cr);if(l<=0&&c<=0)return e.copy(n);Pr.subVectors(t,r);const h=Wn.dot(Pr),f=qn.dot(Pr);if(h>=0&&f<=h)return e.copy(r);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Wn,a);Ir.subVectors(t,s);const m=Wn.dot(Ir),x=qn.dot(Ir);if(x>=0&&m<=x)return e.copy(s);const v=m*c-l*x;if(v<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(qn,o);const p=h*x-m*f;if(p<=0&&f-h>=0&&m-x>=0)return ba.subVectors(s,r),o=(f-h)/(f-h+(m-x)),e.copy(r).addScaledVector(ba,o);const d=1/(p+v+u);return a=v*d,o=u*d,e.copy(n).addScaledVector(Wn,a).addScaledVector(qn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const $o={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},Fi={h:0,s:0,l:0};function Br(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Gt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=Kt.workingColorSpace){if(t=Nl(t,1),e=Ht(e,0,1),n=Ht(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Br(a,s,t+1/3),this.g=Br(a,s,t),this.b=Br(a,s,t-1/3)}return Kt.toWorkingColorSpace(this,r),this}setStyle(t,e=Ie){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){const n=$o[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=on(t.r),this.g=on(t.g),this.b=on(t.b),this}copyLinearToSRGB(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return Kt.fromWorkingColorSpace(_e.copy(this),t),Math.round(Ht(_e.r*255,0,255))*65536+Math.round(Ht(_e.g*255,0,255))*256+Math.round(Ht(_e.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(_e.copy(this),e);const n=_e.r,r=_e.g,s=_e.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(_e.copy(this),e),t.r=_e.r,t.g=_e.g,t.b=_e.b,t}getStyle(t=Ie){Kt.fromWorkingColorSpace(_e.copy(this),t);const e=_e.r,n=_e.g,r=_e.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(mn),this.setHSL(mn.h+t,mn.s+e,mn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mn),t.getHSL(Fi);const n=br(mn.h,Fi.h,e),r=br(mn.s,Fi.s,e),s=br(mn.l,Fi.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _e=new Gt;Gt.NAMES=$o;let ec=0;class Ei extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ec++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=Jn,this.side=bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jr,this.blendDst=Qr,this.blendEquation=Pn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=ii,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nn,this.stencilZFail=Nn,this.stencilZPass=Nn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Jn&&(n.blending=this.blending),this.side!==bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==jr&&(n.blendSrc=this.blendSrc),this.blendDst!==Qr&&(n.blendDst=this.blendDst),this.blendEquation!==Pn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ii&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Nn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Nn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Nn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class qs extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const le=new O,Oi=new zt;let nc=0;class pe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nc++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=aa,this.updateRanges=[],this.gpuType=nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Oi.fromBufferAttribute(this,e),Oi.applyMatrix3(t),this.setXY(e,Oi.x,Oi.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)le.fromBufferAttribute(this,e),le.applyMatrix3(t),this.setXYZ(e,le.x,le.y,le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)le.fromBufferAttribute(this,e),le.applyMatrix4(t),this.setXYZ(e,le.x,le.y,le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)le.fromBufferAttribute(this,e),le.applyNormalMatrix(t),this.setXYZ(e,le.x,le.y,le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)le.fromBufferAttribute(this,e),le.transformDirection(t),this.setXYZ(e,le.x,le.y,le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=pi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),r=Me(r,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==aa&&(t.usage=this.usage),t}}class Ao extends pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class wo extends pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ln extends pe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let ic=0;const Pe=new ae,Nr=new Te,Xn=new O,we=new Si,xi=new Si,fe=new O;class Ge extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ic++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mo(t)?wo:Ao)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Bt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pe.makeRotationFromQuaternion(t),this.applyMatrix4(Pe),this}rotateX(t){return Pe.makeRotationX(t),this.applyMatrix4(Pe),this}rotateY(t){return Pe.makeRotationY(t),this.applyMatrix4(Pe),this}rotateZ(t){return Pe.makeRotationZ(t),this.applyMatrix4(Pe),this}translate(t,e,n){return Pe.makeTranslation(t,e,n),this.applyMatrix4(Pe),this}scale(t,e,n){return Pe.makeScale(t,e,n),this.applyMatrix4(Pe),this}lookAt(t){return Nr.lookAt(t),Nr.updateMatrix(),this.applyMatrix4(Nr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xn).negate(),this.translate(Xn.x,Xn.y,Xn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ln(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];we.setFromBufferAttribute(s),this.morphTargetsRelative?(fe.addVectors(this.boundingBox.min,we.min),this.boundingBox.expandByPoint(fe),fe.addVectors(this.boundingBox.max,we.max),this.boundingBox.expandByPoint(fe)):(this.boundingBox.expandByPoint(we.min),this.boundingBox.expandByPoint(we.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ur);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const n=this.boundingSphere.center;if(we.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];xi.setFromBufferAttribute(o),this.morphTargetsRelative?(fe.addVectors(we.min,xi.min),we.expandByPoint(fe),fe.addVectors(we.max,xi.max),we.expandByPoint(fe)):(we.expandByPoint(xi.min),we.expandByPoint(xi.max))}we.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)fe.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(fe));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)fe.fromBufferAttribute(o,c),l&&(Xn.fromBufferAttribute(t,c),fe.add(Xn)),r=Math.max(r,n.distanceToSquared(fe))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new O,l[D]=new O;const c=new O,h=new O,f=new O,u=new zt,m=new zt,x=new zt,v=new O,p=new O;function d(D,y,b){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,y),f.fromBufferAttribute(n,b),u.fromBufferAttribute(s,D),m.fromBufferAttribute(s,y),x.fromBufferAttribute(s,b),h.sub(c),f.sub(c),m.sub(u),x.sub(u);const w=1/(m.x*x.y-x.x*m.y);isFinite(w)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(w),p.copy(f).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(w),o[D].add(v),o[y].add(v),o[b].add(v),l[D].add(p),l[y].add(p),l[b].add(p))}let $=this.groups;$.length===0&&($=[{start:0,count:t.count}]);for(let D=0,y=$.length;D<y;++D){const b=$[D],w=b.start,W=b.count;for(let H=w,Y=w+W;H<Y;H+=3)d(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const E=new O,M=new O,L=new O,C=new O;function A(D){L.fromBufferAttribute(r,D),C.copy(L);const y=o[D];E.copy(y),E.sub(L.multiplyScalar(L.dot(y))).normalize(),M.crossVectors(C,y);const w=M.dot(l[D])<0?-1:1;a.setXYZW(D,E.x,E.y,E.z,w)}for(let D=0,y=$.length;D<y;++D){const b=$[D],w=b.start,W=b.count;for(let H=w,Y=w+W;H<Y;H+=3)A(t.getX(H+0)),A(t.getX(H+1)),A(t.getX(H+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);const r=new O,s=new O,a=new O,o=new O,l=new O,c=new O,h=new O,f=new O;if(t)for(let u=0,m=t.count;u<m;u+=3){const x=t.getX(u+0),v=t.getX(u+1),p=t.getX(u+2);r.fromBufferAttribute(e,x),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)r.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)fe.fromBufferAttribute(t,e),fe.normalize(),t.setXYZ(e,fe.x,fe.y,fe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h);let m=0,x=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*h;for(let d=0;d<h;d++)u[x++]=c[m++]}return new pe(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ge,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,f=c.length;h<f;h++){const u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const r=t.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],f=s[c];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const va=new ae,En=new Eo,zi=new ur,ya=new O,ki=new O,Hi=new O,Vi=new O,Fr=new O,Gi=new O,Ma=new O,Wi=new O;class ke extends Te{constructor(t=new Ge,e=new qs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(s&&o){Gi.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],f=s[l];h!==0&&(Fr.fromBufferAttribute(f,t),a?Gi.addScaledVector(Fr,h):Gi.addScaledVector(Fr.sub(e),h))}e.add(Gi)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zi.copy(n.boundingSphere),zi.applyMatrix4(s),En.copy(t.ray).recast(t.near),!(zi.containsPoint(En.origin)===!1&&(En.intersectSphere(zi,ya)===null||En.origin.distanceToSquared(ya)>(t.far-t.near)**2))&&(va.copy(s).invert(),En.copy(t.ray).applyMatrix4(va),!(n.boundingBox!==null&&En.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,En)))}_computeIntersections(t,e,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=u.length;x<v;x++){const p=u[x],d=a[p.materialIndex],$=Math.max(p.start,m.start),E=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let M=$,L=E;M<L;M+=3){const C=o.getX(M),A=o.getX(M+1),D=o.getX(M+2);r=qi(this,d,t,n,c,h,f,C,A,D),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{const x=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let p=x,d=v;p<d;p+=3){const $=o.getX(p),E=o.getX(p+1),M=o.getX(p+2);r=qi(this,a,t,n,c,h,f,$,E,M),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=u.length;x<v;x++){const p=u[x],d=a[p.materialIndex],$=Math.max(p.start,m.start),E=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let M=$,L=E;M<L;M+=3){const C=M,A=M+1,D=M+2;r=qi(this,d,t,n,c,h,f,C,A,D),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{const x=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=x,d=v;p<d;p+=3){const $=p,E=p+1,M=p+2;r=qi(this,a,t,n,c,h,f,$,E,M),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}}}function rc(i,t,e,n,r,s,a,o){let l;if(t.side===Se?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===bn,o),l===null)return null;Wi.copy(o),Wi.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Wi);return c<e.near||c>e.far?null:{distance:c,point:Wi.clone(),object:i}}function qi(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,ki),i.getVertexPosition(l,Hi),i.getVertexPosition(c,Vi);const h=rc(i,t,e,n,ki,Hi,Vi,Ma);if(h){const f=new O;Oe.getBarycoord(Ma,ki,Hi,Vi,f),r&&(h.uv=Oe.getInterpolatedAttribute(r,o,l,c,f,new zt)),s&&(h.uv1=Oe.getInterpolatedAttribute(s,o,l,c,f,new zt)),a&&(h.normal=Oe.getInterpolatedAttribute(a,o,l,c,f,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new O,materialIndex:0};Oe.getNormal(ki,Hi,Vi,u.normal),h.face=u,h.barycoord=f}return h}class Ti extends Ge{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],f=[];let u=0,m=0;x("z","y","x",-1,-1,n,e,t,a,s,0),x("z","y","x",1,-1,n,e,-t,a,s,1),x("x","z","y",1,1,t,n,e,r,a,2),x("x","z","y",1,-1,t,n,-e,r,a,3),x("x","y","z",1,-1,t,e,n,r,s,4),x("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ln(c,3)),this.setAttribute("normal",new ln(h,3)),this.setAttribute("uv",new ln(f,2));function x(v,p,d,$,E,M,L,C,A,D,y){const b=M/A,w=L/D,W=M/2,H=L/2,Y=C/2,Q=A+1,q=D+1;let J=0,k=0;const ot=new O;for(let N=0;N<q;N++){const tt=N*w-H;for(let it=0;it<Q;it++){const at=it*b-W;ot[v]=at*$,ot[p]=tt*E,ot[d]=Y,c.push(ot.x,ot.y,ot.z),ot[v]=0,ot[p]=0,ot[d]=C>0?1:-1,h.push(ot.x,ot.y,ot.z),f.push(it/A),f.push(1-N/D),J+=1}}for(let N=0;N<D;N++)for(let tt=0;tt<A;tt++){const it=u+tt+Q*N,at=u+tt+Q*(N+1),U=u+(tt+1)+Q*(N+1),V=u+(tt+1)+Q*N;l.push(it,at,V),l.push(at,U,V),k+=6}o.addGroup(m,k,y),m+=k,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ti(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ci(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function ve(i){const t={};for(let e=0;e<i.length;e++){const n=ci(i[e]);for(const r in n)t[r]=n[r]}return t}function sc(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ro(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}const hr={clone:ci,merge:ve};var ac=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,oc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xe extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ac,this.fragmentShader=oc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ci(t.uniforms),this.uniformsGroups=sc(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Co extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=rn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const gn=new O,Sa=new zt,Ea=new zt;class Le extends Co{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Us*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gn.x,gn.y).multiplyScalar(-t/gn.z),gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gn.x,gn.y).multiplyScalar(-t/gn.z)}getViewSize(t,e){return this.getViewBounds(t,Sa,Ea),e.subVectors(Ea,Sa)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(xr*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Yn=-90,Kn=1;class lc extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Le(Yn,Kn,t,e);r.layers=this.layers,this.add(r);const s=new Le(Yn,Kn,t,e);s.layers=this.layers,this.add(s);const a=new Le(Yn,Kn,t,e);a.layers=this.layers,this.add(a);const o=new Le(Yn,Kn,t,e);o.layers=this.layers,this.add(o);const l=new Le(Yn,Kn,t,e);l.layers=this.layers,this.add(l);const c=new Le(Yn,Kn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===rn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,a),t.setRenderTarget(n,2,r),t.render(e,o),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,r),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class Po extends Ee{constructor(t,e,n,r,s,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ri,super(t,e,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class cc extends Ve{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Po(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ye}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ti(5,5,5),s=new xe({name:"CubemapFromEquirect",uniforms:ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Se,blending:sn});s.uniforms.tEquirect.value=e;const a=new ke(r,s),o=e.minFilter;return e.minFilter===Dn&&(e.minFilter=Ye),new lc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,r){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}}class Xi extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const dc={type:"move"};class Or{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),d=this._getHandJoint(c,v);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,x=.005;c.inputState.pinching&&u>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dc)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Xi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Xs{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Gt(t),this.density=e}clone(){return new Xs(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class hc extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const zr=new O,fc=new O,uc=new Bt;class Rn{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=zr.subVectors(n,e).cross(fc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(zr),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||uc.getNormalMatrix(t),r=this.coplanarPoint(zr).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Tn=new ur,Yi=new O;class Io{constructor(t=new Rn,e=new Rn,n=new Rn,r=new Rn,s=new Rn,a=new Rn){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=rn){const n=this.planes,r=t.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],f=r[6],u=r[7],m=r[8],x=r[9],v=r[10],p=r[11],d=r[12],$=r[13],E=r[14],M=r[15];if(n[0].setComponents(l-s,u-c,p-m,M-d).normalize(),n[1].setComponents(l+s,u+c,p+m,M+d).normalize(),n[2].setComponents(l+a,u+h,p+x,M+$).normalize(),n[3].setComponents(l-a,u-h,p-x,M-$).normalize(),n[4].setComponents(l-o,u-f,p-v,M-E).normalize(),e===rn)n[5].setComponents(l+o,u+f,p+v,M+E).normalize();else if(e===cr)n[5].setComponents(o,f,v,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Tn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Tn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Tn)}intersectsSprite(t){return Tn.center.set(0,0,0),Tn.radius=.7071067811865476,Tn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Tn)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(Yi.x=r.normal.x>0?t.max.x:t.min.x,Yi.y=r.normal.y>0?t.max.y:t.min.y,Yi.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Yi)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Lo extends Ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ta=new ae,Bs=new Eo,Ki=new ur,ji=new O;class $a extends Te{constructor(t=new Ge,e=new Lo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ki.copy(n.boundingSphere),Ki.applyMatrix4(r),Ki.radius+=s,t.ray.intersectsSphere(Ki)===!1)return;Ta.copy(r).invert(),Bs.copy(t.ray).applyMatrix4(Ta);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let x=u,v=m;x<v;x++){const p=c.getX(x);ji.fromBufferAttribute(f,p),Aa(ji,p,l,r,t,e,this)}}else{const u=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=u,v=m;x<v;x++)ji.fromBufferAttribute(f,x),Aa(ji,x,l,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Aa(i,t,e,n,r,s,a){const o=Bs.distanceSqToPoint(i);if(o<e){const l=new O;Bs.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Do extends Ee{constructor(t,e,n,r,s,a,o,l,c,h=ei){if(h!==ei&&h!==oi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ei&&(n=Un),n===void 0&&h===oi&&(n=ai),super(null,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:He,this.minFilter=l!==void 0?l:He,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ws(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class $i extends Ge{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,f=t/o,u=e/l,m=[],x=[],v=[],p=[];for(let d=0;d<h;d++){const $=d*u-a;for(let E=0;E<c;E++){const M=E*f-s;x.push(M,-$,0),v.push(0,0,1),p.push(E/o),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let $=0;$<o;$++){const E=$+c*d,M=$+c*(d+1),L=$+1+c*(d+1),C=$+1+c*d;m.push(E,M,C),m.push(M,L,C)}this.setIndex(m),this.setAttribute("position",new ln(x,3)),this.setAttribute("normal",new ln(v,3)),this.setAttribute("uv",new ln(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $i(t.width,t.height,t.widthSegments,t.heightSegments)}}class pc extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$l,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class mc extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Uo extends Co{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class gc extends Le{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class Bo{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=wa(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=wa();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function wa(){return performance.now()}function Ra(i,t,e,n){const r=_c(n);switch(e){case po:return i*t;case go:return i*t;case _o:return i*t*2;case xo:return i*t/r.components*r.byteLength;case Hs:return i*t/r.components*r.byteLength;case bo:return i*t*2/r.components*r.byteLength;case Vs:return i*t*2/r.components*r.byteLength;case mo:return i*t*3/r.components*r.byteLength;case ze:return i*t*4/r.components*r.byteLength;case Gs:return i*t*4/r.components*r.byteLength;case nr:case ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rr:case sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ds:case fs:return Math.max(i,16)*Math.max(t,8)/4;case cs:case hs:return Math.max(i,8)*Math.max(t,8)/2;case us:case ps:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ms:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _s:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xs:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case bs:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case vs:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ys:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ms:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ss:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Es:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ts:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case $s:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case As:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ws:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Rs:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ar:case Cs:case Ps:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vo:case Is:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ls:case Ds:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _c(i){switch(i){case cn:case ho:return{byteLength:1,components:1};case vi:case fo:case an:return{byteLength:2,components:1};case zs:case ks:return{byteLength:2,components:4};case Un:case Os:case nn:return{byteLength:4,components:1};case uo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fs}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fs);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function No(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function xc(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((m,x)=>m.start-x.start);let u=0;for(let m=1;m<f.length;m++){const x=f[u],v=f[m];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++u,f[u]=v)}f.length=u+1;for(let m=0,x=f.length;m<x;m++){const v=f[m];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var bc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vc=`#ifdef USE_ALPHAHASH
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
#endif`,yc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ec=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tc=`#ifdef USE_AOMAP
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
#endif`,$c=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ac=`#ifdef USE_BATCHING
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
#endif`,wc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ic=`#ifdef USE_IRIDESCENCE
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
#endif`,Lc=`#ifdef USE_BUMPMAP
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
#endif`,Dc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Uc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Oc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kc=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hc=`#define PI 3.141592653589793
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
} // validated`,Vc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gc=`vec3 transformedNormal = objectNormal;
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
#endif`,Wc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kc="gl_FragColor = linearToOutputTexel( gl_FragColor );",jc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qc=`#ifdef USE_ENVMAP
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
#endif`,Zc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jc=`#ifdef USE_ENVMAP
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
#endif`,td=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ed=`#ifdef USE_ENVMAP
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
#endif`,nd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,id=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ad=`#ifdef USE_GRADIENTMAP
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
}`,od=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ld=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dd=`uniform bool receiveShadow;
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
#endif`,hd=`#ifdef USE_ENVMAP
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
#endif`,fd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,md=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gd=`PhysicalMaterial material;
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
#endif`,_d=`struct PhysicalMaterial {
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
}`,xd=`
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
#endif`,bd=`#if defined( RE_IndirectDiffuse )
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
#endif`,vd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Md=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ed=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Td=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$d=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ad=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wd=`#if defined( USE_POINTS_UV )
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
#endif`,Rd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Id=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ld=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dd=`#ifdef USE_MORPHTARGETS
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
#endif`,Ud=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Od=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kd=`#ifdef USE_NORMALMAP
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
#endif`,Hd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,th=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ih=`float getShadowMask() {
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
}`,rh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sh=`#ifdef USE_SKINNING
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
#endif`,ah=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,oh=`#ifdef USE_SKINNING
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
#endif`,lh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ch=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fh=`#ifdef USE_TRANSMISSION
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
#endif`,uh=`#ifdef USE_TRANSMISSION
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
#endif`,ph=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_h=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bh=`uniform sampler2D t2D;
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
}`,vh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yh=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eh=`#include <common>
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
}`,Th=`#if DEPTH_PACKING == 3200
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
}`,$h=`#define DISTANCE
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
}`,Ah=`#define DISTANCE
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
}`,wh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ch=`uniform float scale;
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
}`,Ph=`uniform vec3 diffuse;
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
}`,Ih=`#include <common>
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
}`,Lh=`uniform vec3 diffuse;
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
}`,Dh=`#define LAMBERT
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
}`,Uh=`#define LAMBERT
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
}`,Bh=`#define MATCAP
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
}`,Nh=`#define MATCAP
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
}`,Fh=`#define NORMAL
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
}`,Oh=`#define NORMAL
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
}`,zh=`#define PHONG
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
}`,kh=`#define PHONG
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
}`,Hh=`#define STANDARD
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
}`,Vh=`#define STANDARD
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
}`,Gh=`#define TOON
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
}`,Wh=`#define TOON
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
}`,qh=`uniform float size;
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
}`,Xh=`uniform vec3 diffuse;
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
}`,Yh=`#include <common>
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
}`,Kh=`uniform vec3 color;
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
}`,jh=`uniform float rotation;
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
}`,Qh=`uniform vec3 diffuse;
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
}`,Ft={alphahash_fragment:bc,alphahash_pars_fragment:vc,alphamap_fragment:yc,alphamap_pars_fragment:Mc,alphatest_fragment:Sc,alphatest_pars_fragment:Ec,aomap_fragment:Tc,aomap_pars_fragment:$c,batching_pars_vertex:Ac,batching_vertex:wc,begin_vertex:Rc,beginnormal_vertex:Cc,bsdfs:Pc,iridescence_fragment:Ic,bumpmap_pars_fragment:Lc,clipping_planes_fragment:Dc,clipping_planes_pars_fragment:Uc,clipping_planes_pars_vertex:Bc,clipping_planes_vertex:Nc,color_fragment:Fc,color_pars_fragment:Oc,color_pars_vertex:zc,color_vertex:kc,common:Hc,cube_uv_reflection_fragment:Vc,defaultnormal_vertex:Gc,displacementmap_pars_vertex:Wc,displacementmap_vertex:qc,emissivemap_fragment:Xc,emissivemap_pars_fragment:Yc,colorspace_fragment:Kc,colorspace_pars_fragment:jc,envmap_fragment:Qc,envmap_common_pars_fragment:Zc,envmap_pars_fragment:Jc,envmap_pars_vertex:td,envmap_physical_pars_fragment:hd,envmap_vertex:ed,fog_vertex:nd,fog_pars_vertex:id,fog_fragment:rd,fog_pars_fragment:sd,gradientmap_pars_fragment:ad,lightmap_pars_fragment:od,lights_lambert_fragment:ld,lights_lambert_pars_fragment:cd,lights_pars_begin:dd,lights_toon_fragment:fd,lights_toon_pars_fragment:ud,lights_phong_fragment:pd,lights_phong_pars_fragment:md,lights_physical_fragment:gd,lights_physical_pars_fragment:_d,lights_fragment_begin:xd,lights_fragment_maps:bd,lights_fragment_end:vd,logdepthbuf_fragment:yd,logdepthbuf_pars_fragment:Md,logdepthbuf_pars_vertex:Sd,logdepthbuf_vertex:Ed,map_fragment:Td,map_pars_fragment:$d,map_particle_fragment:Ad,map_particle_pars_fragment:wd,metalnessmap_fragment:Rd,metalnessmap_pars_fragment:Cd,morphinstance_vertex:Pd,morphcolor_vertex:Id,morphnormal_vertex:Ld,morphtarget_pars_vertex:Dd,morphtarget_vertex:Ud,normal_fragment_begin:Bd,normal_fragment_maps:Nd,normal_pars_fragment:Fd,normal_pars_vertex:Od,normal_vertex:zd,normalmap_pars_fragment:kd,clearcoat_normal_fragment_begin:Hd,clearcoat_normal_fragment_maps:Vd,clearcoat_pars_fragment:Gd,iridescence_pars_fragment:Wd,opaque_fragment:qd,packing:Xd,premultiplied_alpha_fragment:Yd,project_vertex:Kd,dithering_fragment:jd,dithering_pars_fragment:Qd,roughnessmap_fragment:Zd,roughnessmap_pars_fragment:Jd,shadowmap_pars_fragment:th,shadowmap_pars_vertex:eh,shadowmap_vertex:nh,shadowmask_pars_fragment:ih,skinbase_vertex:rh,skinning_pars_vertex:sh,skinning_vertex:ah,skinnormal_vertex:oh,specularmap_fragment:lh,specularmap_pars_fragment:ch,tonemapping_fragment:dh,tonemapping_pars_fragment:hh,transmission_fragment:fh,transmission_pars_fragment:uh,uv_pars_fragment:ph,uv_pars_vertex:mh,uv_vertex:gh,worldpos_vertex:_h,background_vert:xh,background_frag:bh,backgroundCube_vert:vh,backgroundCube_frag:yh,cube_vert:Mh,cube_frag:Sh,depth_vert:Eh,depth_frag:Th,distanceRGBA_vert:$h,distanceRGBA_frag:Ah,equirect_vert:wh,equirect_frag:Rh,linedashed_vert:Ch,linedashed_frag:Ph,meshbasic_vert:Ih,meshbasic_frag:Lh,meshlambert_vert:Dh,meshlambert_frag:Uh,meshmatcap_vert:Bh,meshmatcap_frag:Nh,meshnormal_vert:Fh,meshnormal_frag:Oh,meshphong_vert:zh,meshphong_frag:kh,meshphysical_vert:Hh,meshphysical_frag:Vh,meshtoon_vert:Gh,meshtoon_frag:Wh,points_vert:qh,points_frag:Xh,shadow_vert:Yh,shadow_frag:Kh,sprite_vert:jh,sprite_frag:Qh},lt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},qe={basic:{uniforms:ve([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:ve([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:ve([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:ve([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:ve([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:ve([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:ve([lt.points,lt.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:ve([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:ve([lt.common,lt.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:ve([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:ve([lt.sprite,lt.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distanceRGBA:{uniforms:ve([lt.common,lt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distanceRGBA_vert,fragmentShader:Ft.distanceRGBA_frag},shadow:{uniforms:ve([lt.lights,lt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};qe.physical={uniforms:ve([qe.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};const Qi={r:0,b:0,g:0},$n=new dn,Zh=new ae;function Jh(i,t,e,n,r,s,a){const o=new Gt(0);let l=s===!0?0:1,c,h,f=null,u=0,m=null;function x(E){let M=E.isScene===!0?E.background:null;return M&&M.isTexture&&(M=(E.backgroundBlurriness>0?e:t).get(M)),M}function v(E){let M=!1;const L=x(E);L===null?d(o,l):L&&L.isColor&&(d(L,1),M=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(E,M){const L=x(M);L&&(L.isCubeTexture||L.mapping===fr)?(h===void 0&&(h=new ke(new Ti(1,1,1),new xe({name:"BackgroundCubeMaterial",uniforms:ci(qe.backgroundCube.uniforms),vertexShader:qe.backgroundCube.vertexShader,fragmentShader:qe.backgroundCube.fragmentShader,side:Se,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,A,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),$n.copy(M.backgroundRotation),$n.x*=-1,$n.y*=-1,$n.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&($n.y*=-1,$n.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Zh.makeRotationFromEuler($n)),h.material.toneMapped=Kt.getTransfer(L.colorSpace)!==te,(f!==L||u!==L.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=L,u=L.version,m=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new ke(new $i(2,2),new xe({name:"BackgroundMaterial",uniforms:ci(qe.background.uniforms),vertexShader:qe.background.vertexShader,fragmentShader:qe.background.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(L.colorSpace)!==te,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(f!==L||u!==L.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,f=L,u=L.version,m=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function d(E,M){E.getRGB(Qi,Ro(i)),n.buffers.color.setClear(Qi.r,Qi.g,Qi.b,M,a)}function $(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),l=M,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,d(o,l)},render:v,addToRenderList:p,dispose:$}}function tf(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null);let s=r,a=!1;function o(b,w,W,H,Y){let Q=!1;const q=f(H,W,w);s!==q&&(s=q,c(s.object)),Q=m(b,H,W,Y),Q&&x(b,H,W,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,M(b,w,W,H),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function f(b,w,W){const H=W.wireframe===!0;let Y=n[b.id];Y===void 0&&(Y={},n[b.id]=Y);let Q=Y[w.id];Q===void 0&&(Q={},Y[w.id]=Q);let q=Q[H];return q===void 0&&(q=u(l()),Q[H]=q),q}function u(b){const w=[],W=[],H=[];for(let Y=0;Y<e;Y++)w[Y]=0,W[Y]=0,H[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:W,attributeDivisors:H,object:b,attributes:{},index:null}}function m(b,w,W,H){const Y=s.attributes,Q=w.attributes;let q=0;const J=W.getAttributes();for(const k in J)if(J[k].location>=0){const N=Y[k];let tt=Q[k];if(tt===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(tt=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(tt=b.instanceColor)),N===void 0||N.attribute!==tt||tt&&N.data!==tt.data)return!0;q++}return s.attributesNum!==q||s.index!==H}function x(b,w,W,H){const Y={},Q=w.attributes;let q=0;const J=W.getAttributes();for(const k in J)if(J[k].location>=0){let N=Q[k];N===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(N=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(N=b.instanceColor));const tt={};tt.attribute=N,N&&N.data&&(tt.data=N.data),Y[k]=tt,q++}s.attributes=Y,s.attributesNum=q,s.index=H}function v(){const b=s.newAttributes;for(let w=0,W=b.length;w<W;w++)b[w]=0}function p(b){d(b,0)}function d(b,w){const W=s.newAttributes,H=s.enabledAttributes,Y=s.attributeDivisors;W[b]=1,H[b]===0&&(i.enableVertexAttribArray(b),H[b]=1),Y[b]!==w&&(i.vertexAttribDivisor(b,w),Y[b]=w)}function $(){const b=s.newAttributes,w=s.enabledAttributes;for(let W=0,H=w.length;W<H;W++)w[W]!==b[W]&&(i.disableVertexAttribArray(W),w[W]=0)}function E(b,w,W,H,Y,Q,q){q===!0?i.vertexAttribIPointer(b,w,W,Y,Q):i.vertexAttribPointer(b,w,W,H,Y,Q)}function M(b,w,W,H){v();const Y=H.attributes,Q=W.getAttributes(),q=w.defaultAttributeValues;for(const J in Q){const k=Q[J];if(k.location>=0){let ot=Y[J];if(ot===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(ot=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(ot=b.instanceColor)),ot!==void 0){const N=ot.normalized,tt=ot.itemSize,it=t.get(ot);if(it===void 0)continue;const at=it.buffer,U=it.type,V=it.bytesPerElement,et=U===i.INT||U===i.UNSIGNED_INT||ot.gpuType===Os;if(ot.isInterleavedBufferAttribute){const Z=ot.data,ct=Z.stride,gt=ot.offset;if(Z.isInstancedInterleavedBuffer){for(let mt=0;mt<k.locationSize;mt++)d(k.location+mt,Z.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let mt=0;mt<k.locationSize;mt++)p(k.location+mt);i.bindBuffer(i.ARRAY_BUFFER,at);for(let mt=0;mt<k.locationSize;mt++)E(k.location+mt,tt/k.locationSize,U,N,ct*V,(gt+tt/k.locationSize*mt)*V,et)}else{if(ot.isInstancedBufferAttribute){for(let Z=0;Z<k.locationSize;Z++)d(k.location+Z,ot.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Z=0;Z<k.locationSize;Z++)p(k.location+Z);i.bindBuffer(i.ARRAY_BUFFER,at);for(let Z=0;Z<k.locationSize;Z++)E(k.location+Z,tt/k.locationSize,U,N,tt*V,tt/k.locationSize*Z*V,et)}}else if(q!==void 0){const N=q[J];if(N!==void 0)switch(N.length){case 2:i.vertexAttrib2fv(k.location,N);break;case 3:i.vertexAttrib3fv(k.location,N);break;case 4:i.vertexAttrib4fv(k.location,N);break;default:i.vertexAttrib1fv(k.location,N)}}}}$()}function L(){D();for(const b in n){const w=n[b];for(const W in w){const H=w[W];for(const Y in H)h(H[Y].object),delete H[Y];delete w[W]}delete n[b]}}function C(b){if(n[b.id]===void 0)return;const w=n[b.id];for(const W in w){const H=w[W];for(const Y in H)h(H[Y].object),delete H[Y];delete w[W]}delete n[b.id]}function A(b){for(const w in n){const W=n[w];if(W[b.id]===void 0)continue;const H=W[b.id];for(const Y in H)h(H[Y].object),delete H[Y];delete W[b.id]}}function D(){y(),a=!0,s!==r&&(s=r,c(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:y,dispose:L,releaseStatesOfGeometry:C,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:p,disableUnusedAttributes:$}}function ef(i,t,e){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x];e.update(m,n,1)}function l(c,h,f,u){if(f===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<c.length;x++)a(c[x],h[x],u[x]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let x=0;for(let v=0;v<f;v++)x+=h[v]*u[v];e.update(x,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function nf(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==ze&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const D=A===an&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==cn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==nn&&!D)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),$=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=x>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:m,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:$,maxVaryings:E,maxFragmentUniforms:M,vertexTextures:L,maxSamples:C}}function rf(i){const t=this;let e=null,n=0,r=!1,s=!1;const a=new Rn,o=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const m=f.length!==0||u||n!==0||r;return r=u,n=f.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){const x=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,d=i.get(f);if(!r||x===null||x.length===0||s&&!p)s?h(null):c();else{const $=s?0:n,E=$*4;let M=d.clippingState||null;l.value=M,M=h(x,u,E,m);for(let L=0;L!==E;++L)M[L]=e[L];d.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=$}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,m,x){const v=f!==null?f.length:0;let p=null;if(v!==0){if(p=l.value,x!==!0||p===null){const d=m+v*4,$=u.matrixWorldInverse;o.getNormalMatrix($),(p===null||p.length<d)&&(p=new Float32Array(d));for(let E=0,M=m;E!==v;++E,M+=4)a.copy(f[E]).applyMatrix4($,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function sf(i){let t=new WeakMap;function e(a,o){return o===ss?a.mapping=ri:o===as&&(a.mapping=si),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ss||o===as)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new cc(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",r),e(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Zn=4,Ca=[.125,.215,.35,.446,.526,.582],In=20,kr=new Uo,Pa=new Gt;let Hr=null,Vr=0,Gr=0,Wr=!1;const Cn=(1+Math.sqrt(5))/2,jn=1/Cn,Ia=[new O(-Cn,jn,0),new O(Cn,jn,0),new O(-jn,0,Cn),new O(jn,0,Cn),new O(0,Cn,-jn),new O(0,Cn,jn),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],af=new O;class La{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){const{size:a=256,position:o=af}=s;Hr=this._renderer.getRenderTarget(),Vr=this._renderer.getActiveCubeFace(),Gr=this._renderer.getActiveMipmapLevel(),Wr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ba(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ua(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Hr,Vr,Gr),this._renderer.xr.enabled=Wr,t.scissorTest=!1,Zi(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ri||t.mapping===si?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hr=this._renderer.getRenderTarget(),Vr=this._renderer.getActiveCubeFace(),Gr=this._renderer.getActiveMipmapLevel(),Wr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ye,minFilter:Ye,generateMipmaps:!1,type:an,format:ze,colorSpace:li,depthBuffer:!1},r=Da(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Da(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=of(s)),this._blurMaterial=lf(s,t,e)}return r}_compileMaterial(t){const e=new ke(this._lodPlanes[0],t);this._renderer.compile(e,kr)}_sceneToCubeUV(t,e,n,r,s){const l=new Le(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,m=f.toneMapping;f.getClearColor(Pa),f.toneMapping=xn,f.autoClear=!1;const x=new qs({name:"PMREM.Background",side:Se,depthWrite:!1,depthTest:!1}),v=new ke(new Ti,x);let p=!1;const d=t.background;d?d.isColor&&(x.color.copy(d),t.background=null,p=!0):(x.color.copy(Pa),p=!0);for(let $=0;$<6;$++){const E=$%3;E===0?(l.up.set(0,c[$],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[$],s.y,s.z)):E===1?(l.up.set(0,0,c[$]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[$],s.z)):(l.up.set(0,c[$],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[$]));const M=this._cubeSize;Zi(r,E*M,$>2?M:0,M,M),f.setRenderTarget(r),p&&f.render(v,l),f.render(t,l)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=m,f.autoClear=u,t.background=d}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===ri||t.mapping===si;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ba()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ua());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new ke(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Zi(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,kr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ia[(r-s-1)%Ia.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new ke(this._lodPlanes[r],c),u=c.uniforms,m=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*In-1),v=s/x,p=isFinite(s)?1+Math.floor(h*v):In;p>In&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${In}`);const d=[];let $=0;for(let A=0;A<In;++A){const D=A/v,y=Math.exp(-D*D/2);d.push(y),A===0?$+=y:A<p&&($+=2*y)}for(let A=0;A<d.length;A++)d[A]=d[A]/$;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=d,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:E}=this;u.dTheta.value=x,u.mipInt.value=E-n;const M=this._sizeLods[r],L=3*M*(r>E-Zn?r-E+Zn:0),C=4*(this._cubeSize-M);Zi(e,L,C,3*M,2*M),l.setRenderTarget(e),l.render(f,kr)}}function of(i){const t=[],e=[],n=[];let r=i;const s=i-Zn+1+Ca.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let l=1/o;a>i-Zn?l=Ca[a-i+Zn-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,x=6,v=3,p=2,d=1,$=new Float32Array(v*x*m),E=new Float32Array(p*x*m),M=new Float32Array(d*x*m);for(let C=0;C<m;C++){const A=C%3*2/3-1,D=C>2?0:-1,y=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];$.set(y,v*x*C),E.set(u,p*x*C);const b=[C,C,C,C,C,C];M.set(b,d*x*C)}const L=new Ge;L.setAttribute("position",new pe($,v)),L.setAttribute("uv",new pe(E,p)),L.setAttribute("faceIndex",new pe(M,d)),t.push(L),r>Zn&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Da(i,t,e){const n=new Ve(i,t,e);return n.texture.mapping=fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zi(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function lf(i,t,e){const n=new Float32Array(In),r=new O(0,1,0);return new xe({name:"SphericalGaussianBlur",defines:{n:In,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ys(),fragmentShader:`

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
		`,blending:sn,depthTest:!1,depthWrite:!1})}function Ua(){return new xe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ys(),fragmentShader:`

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
		`,blending:sn,depthTest:!1,depthWrite:!1})}function Ba(){return new xe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ys(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:sn,depthTest:!1,depthWrite:!1})}function Ys(){return`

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
	`}function cf(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ss||l===as,h=l===ri||l===si;if(c||h){let f=t.get(o);const u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new La(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const m=o.image;return c&&m&&m.height>0||h&&m&&r(m)?(e===null&&(e=new La(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function r(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function df(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&wn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function hf(i,t,e,n){const r={},s=new WeakMap;function a(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const x in u.attributes)t.remove(u.attributes[x]);u.removeEventListener("dispose",a),delete r[u.id];const m=s.get(u);m&&(t.remove(m),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,e.memory.geometries++),u}function l(f){const u=f.attributes;for(const m in u)t.update(u[m],i.ARRAY_BUFFER)}function c(f){const u=[],m=f.index,x=f.attributes.position;let v=0;if(m!==null){const $=m.array;v=m.version;for(let E=0,M=$.length;E<M;E+=3){const L=$[E+0],C=$[E+1],A=$[E+2];u.push(L,C,C,A,A,L)}}else if(x!==void 0){const $=x.array;v=x.version;for(let E=0,M=$.length/3-1;E<M;E+=3){const L=E+0,C=E+1,A=E+2;u.push(L,C,C,A,A,L)}}else return;const p=new(Mo(u)?wo:Ao)(u,1);p.version=v;const d=s.get(f);d&&t.remove(d),s.set(f,p)}function h(f){const u=s.get(f);if(u){const m=f.index;m!==null&&u.version<m.version&&c(f)}else c(f);return s.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function ff(i,t,e){let n;function r(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,m){i.drawElements(n,m,s,u*a),e.update(m,n,1)}function c(u,m,x){x!==0&&(i.drawElementsInstanced(n,m,s,u*a,x),e.update(m,n,x))}function h(u,m,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,u,0,x);let p=0;for(let d=0;d<x;d++)p+=m[d];e.update(p,n,1)}function f(u,m,x,v){if(x===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<u.length;d++)c(u[d]/a,m[d],v[d]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,s,u,0,v,0,x);let d=0;for(let $=0;$<x;$++)d+=m[$]*v[$];e.update(d,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function uf(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function pf(i,t,e){const n=new WeakMap,r=new se;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let b=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",b)};var m=b;u!==void 0&&u.texture.dispose();const x=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],$=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let M=0;x===!0&&(M=1),v===!0&&(M=2),p===!0&&(M=3);let L=o.attributes.position.count*M,C=1;L>t.maxTextureSize&&(C=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const A=new Float32Array(L*C*4*f),D=new So(A,L,C,f);D.type=nn,D.needsUpdate=!0;const y=M*4;for(let w=0;w<f;w++){const W=d[w],H=$[w],Y=E[w],Q=L*C*4*w;for(let q=0;q<W.count;q++){const J=q*y;x===!0&&(r.fromBufferAttribute(W,q),A[Q+J+0]=r.x,A[Q+J+1]=r.y,A[Q+J+2]=r.z,A[Q+J+3]=0),v===!0&&(r.fromBufferAttribute(H,q),A[Q+J+4]=r.x,A[Q+J+5]=r.y,A[Q+J+6]=r.z,A[Q+J+7]=0),p===!0&&(r.fromBufferAttribute(Y,q),A[Q+J+8]=r.x,A[Q+J+9]=r.y,A[Q+J+10]=r.z,A[Q+J+11]=Y.itemSize===4?r.w:1)}}u={count:f,texture:D,size:new zt(L,C)},n.set(o,u),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let x=0;for(let p=0;p<c.length;p++)x+=c[p];const v=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function mf(i,t,e,n){let r=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,f=t.get(l,h);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return f}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}const Fo=new Ee,Na=new Do(1,1),Oo=new So,zo=new Xl,ko=new Po,Fa=[],Oa=[],za=new Float32Array(16),ka=new Float32Array(9),Ha=new Float32Array(4);function fi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=Fa[r];if(s===void 0&&(s=new Float32Array(r),Fa[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function de(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function he(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function pr(i,t){let e=Oa[t];e===void 0&&(e=new Int32Array(t),Oa[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function gf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _f(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;i.uniform2fv(this.addr,t),he(e,t)}}function xf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(de(e,t))return;i.uniform3fv(this.addr,t),he(e,t)}}function bf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;i.uniform4fv(this.addr,t),he(e,t)}}function vf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(de(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),he(e,t)}else{if(de(e,n))return;Ha.set(n),i.uniformMatrix2fv(this.addr,!1,Ha),he(e,n)}}function yf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(de(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),he(e,t)}else{if(de(e,n))return;ka.set(n),i.uniformMatrix3fv(this.addr,!1,ka),he(e,n)}}function Mf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(de(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),he(e,t)}else{if(de(e,n))return;za.set(n),i.uniformMatrix4fv(this.addr,!1,za),he(e,n)}}function Sf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ef(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;i.uniform2iv(this.addr,t),he(e,t)}}function Tf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(de(e,t))return;i.uniform3iv(this.addr,t),he(e,t)}}function $f(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;i.uniform4iv(this.addr,t),he(e,t)}}function Af(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function wf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;i.uniform2uiv(this.addr,t),he(e,t)}}function Rf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(de(e,t))return;i.uniform3uiv(this.addr,t),he(e,t)}}function Cf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;i.uniform4uiv(this.addr,t),he(e,t)}}function Pf(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Na.compareFunction=yo,s=Na):s=Fo,e.setTexture2D(t||s,r)}function If(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||zo,r)}function Lf(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||ko,r)}function Df(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Oo,r)}function Uf(i){switch(i){case 5126:return gf;case 35664:return _f;case 35665:return xf;case 35666:return bf;case 35674:return vf;case 35675:return yf;case 35676:return Mf;case 5124:case 35670:return Sf;case 35667:case 35671:return Ef;case 35668:case 35672:return Tf;case 35669:case 35673:return $f;case 5125:return Af;case 36294:return wf;case 36295:return Rf;case 36296:return Cf;case 35678:case 36198:case 36298:case 36306:case 35682:return Pf;case 35679:case 36299:case 36307:return If;case 35680:case 36300:case 36308:case 36293:return Lf;case 36289:case 36303:case 36311:case 36292:return Df}}function Bf(i,t){i.uniform1fv(this.addr,t)}function Nf(i,t){const e=fi(t,this.size,2);i.uniform2fv(this.addr,e)}function Ff(i,t){const e=fi(t,this.size,3);i.uniform3fv(this.addr,e)}function Of(i,t){const e=fi(t,this.size,4);i.uniform4fv(this.addr,e)}function zf(i,t){const e=fi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function kf(i,t){const e=fi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Hf(i,t){const e=fi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Vf(i,t){i.uniform1iv(this.addr,t)}function Gf(i,t){i.uniform2iv(this.addr,t)}function Wf(i,t){i.uniform3iv(this.addr,t)}function qf(i,t){i.uniform4iv(this.addr,t)}function Xf(i,t){i.uniform1uiv(this.addr,t)}function Yf(i,t){i.uniform2uiv(this.addr,t)}function Kf(i,t){i.uniform3uiv(this.addr,t)}function jf(i,t){i.uniform4uiv(this.addr,t)}function Qf(i,t,e){const n=this.cache,r=t.length,s=pr(e,r);de(n,s)||(i.uniform1iv(this.addr,s),he(n,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||Fo,s[a])}function Zf(i,t,e){const n=this.cache,r=t.length,s=pr(e,r);de(n,s)||(i.uniform1iv(this.addr,s),he(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||zo,s[a])}function Jf(i,t,e){const n=this.cache,r=t.length,s=pr(e,r);de(n,s)||(i.uniform1iv(this.addr,s),he(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||ko,s[a])}function tu(i,t,e){const n=this.cache,r=t.length,s=pr(e,r);de(n,s)||(i.uniform1iv(this.addr,s),he(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Oo,s[a])}function eu(i){switch(i){case 5126:return Bf;case 35664:return Nf;case 35665:return Ff;case 35666:return Of;case 35674:return zf;case 35675:return kf;case 35676:return Hf;case 5124:case 35670:return Vf;case 35667:case 35671:return Gf;case 35668:case 35672:return Wf;case 35669:case 35673:return qf;case 5125:return Xf;case 36294:return Yf;case 36295:return Kf;case 36296:return jf;case 35678:case 36198:case 36298:case 36306:case 35682:return Qf;case 35679:case 36299:case 36307:return Zf;case 35680:case 36300:case 36308:case 36293:return Jf;case 36289:case 36303:case 36311:case 36292:return tu}}class nu{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Uf(e.type)}}class iu{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=eu(e.type)}}class ru{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(t,e[o.id],n)}}}const qr=/(\w+)(\])?(\[|\.)?/g;function Va(i,t){i.seq.push(t),i.map[t.id]=t}function su(i,t,e){const n=i.name,r=n.length;for(qr.lastIndex=0;;){const s=qr.exec(n),a=qr.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Va(e,c===void 0?new nu(o,i,t):new iu(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new ru(o),Va(e,f)),e=f}}}class or{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);su(s,a,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const a=t[r];a.id in e&&n.push(a)}return n}}function Ga(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const au=37297;let ou=0;function lu(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Wa=new Bt;function cu(i){Kt._getMatrix(Wa,Kt.workingColorSpace,i);const t=`mat3( ${Wa.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case lr:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qa(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=i.getShaderInfoLog(t).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+lu(i.getShaderSource(t),a)}else return r}function du(i,t){const e=cu(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function hu(i,t){let e;switch(t){case bl:e="Linear";break;case vl:e="Reinhard";break;case yl:e="Cineon";break;case lo:e="ACESFilmic";break;case Sl:e="AgX";break;case El:e="Neutral";break;case Ml:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ji=new O;function fu(){Kt.getLuminanceCoefficients(Ji);const i=Ji.x.toFixed(4),t=Ji.y.toFixed(4),e=Ji.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uu(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bi).join(`
`)}function pu(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mu(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function bi(i){return i!==""}function Xa(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ya(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const gu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ns(i){return i.replace(gu,xu)}const _u=new Map;function xu(i,t){let e=Ft[t];if(e===void 0){const n=_u.get(t);if(n!==void 0)e=Ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ns(e)}const bu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ka(i){return i.replace(bu,vu)}function vu(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ja(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function yu(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ao?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Zo?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===en&&(t="SHADOWMAP_TYPE_VSM"),t}function Mu(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ri:case si:t="ENVMAP_TYPE_CUBE";break;case fr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Su(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case si:t="ENVMAP_MODE_REFRACTION";break}return t}function Eu(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case oo:t="ENVMAP_BLENDING_MULTIPLY";break;case _l:t="ENVMAP_BLENDING_MIX";break;case xl:t="ENVMAP_BLENDING_ADD";break}return t}function Tu(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function $u(i,t,e,n){const r=i.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=yu(e),c=Mu(e),h=Su(e),f=Eu(e),u=Tu(e),m=uu(e),x=pu(s),v=r.createProgram();let p,d,$=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(bi).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(bi).join(`
`),d.length>0&&(d+=`
`)):(p=[ja(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bi).join(`
`),d=[ja(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xn?"#define TONE_MAPPING":"",e.toneMapping!==xn?Ft.tonemapping_pars_fragment:"",e.toneMapping!==xn?hu("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,du("linearToOutputTexel",e.outputColorSpace),fu(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bi).join(`
`)),a=Ns(a),a=Xa(a,e),a=Ya(a,e),o=Ns(o),o=Xa(o,e),o=Ya(o,e),a=Ka(a),o=Ka(o),e.isRawShaderMaterial!==!0&&($=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===oa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const E=$+p+a,M=$+d+o,L=Ga(r,r.VERTEX_SHADER,E),C=Ga(r,r.FRAGMENT_SHADER,M);r.attachShader(v,L),r.attachShader(v,C),e.index0AttributeName!==void 0?r.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function A(w){if(i.debug.checkShaderErrors){const W=r.getProgramInfoLog(v).trim(),H=r.getShaderInfoLog(L).trim(),Y=r.getShaderInfoLog(C).trim();let Q=!0,q=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,L,C);else{const J=qa(r,L,"vertex"),k=qa(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+W+`
`+J+`
`+k)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(H===""||Y==="")&&(q=!1);q&&(w.diagnostics={runnable:Q,programLog:W,vertexShader:{log:H,prefix:p},fragmentShader:{log:Y,prefix:d}})}r.deleteShader(L),r.deleteShader(C),D=new or(r,v),y=mu(r,v)}let D;this.getUniforms=function(){return D===void 0&&A(this),D};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(v,au)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ou++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=C,this}let Au=0;class wu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ru(t),e.set(t,n)),n}}class Ru{constructor(t){this.id=Au++,this.code=t,this.usedTimes=0}}function Cu(i,t,e,n,r,s,a){const o=new To,l=new wu,c=new Set,h=[],f=r.logarithmicDepthBuffer,u=r.vertexTextures;let m=r.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,b,w,W,H){const Y=W.fog,Q=H.geometry,q=y.isMeshStandardMaterial?W.environment:null,J=(y.isMeshStandardMaterial?e:t).get(y.envMap||q),k=J&&J.mapping===fr?J.image.height:null,ot=x[y.type];y.precision!==null&&(m=r.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const N=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,tt=N!==void 0?N.length:0;let it=0;Q.morphAttributes.position!==void 0&&(it=1),Q.morphAttributes.normal!==void 0&&(it=2),Q.morphAttributes.color!==void 0&&(it=3);let at,U,V,et;if(ot){const Zt=qe[ot];at=Zt.vertexShader,U=Zt.fragmentShader}else at=y.vertexShader,U=y.fragmentShader,l.update(y),V=l.getVertexShaderID(y),et=l.getFragmentShaderID(y);const Z=i.getRenderTarget(),ct=i.state.buffers.depth.getReversed(),gt=H.isInstancedMesh===!0,mt=H.isBatchedMesh===!0,Ot=!!y.map,kt=!!y.matcap,At=!!J,T=!!y.aoMap,Jt=!!y.lightMap,Rt=!!y.bumpMap,Dt=!!y.normalMap,Mt=!!y.displacementMap,Xt=!!y.emissiveMap,St=!!y.metalnessMap,S=!!y.roughnessMap,g=y.anisotropy>0,B=y.clearcoat>0,K=y.dispersion>0,nt=y.iridescence>0,X=y.sheen>0,Et=y.transmission>0,ft=g&&!!y.anisotropyMap,xt=B&&!!y.clearcoatMap,Wt=B&&!!y.clearcoatNormalMap,st=B&&!!y.clearcoatRoughnessMap,bt=nt&&!!y.iridescenceMap,wt=nt&&!!y.iridescenceThicknessMap,Ct=X&&!!y.sheenColorMap,vt=X&&!!y.sheenRoughnessMap,Vt=!!y.specularMap,Nt=!!y.specularColorMap,ee=!!y.specularIntensityMap,R=Et&&!!y.transmissionMap,dt=Et&&!!y.thicknessMap,G=!!y.gradientMap,j=!!y.alphaMap,pt=y.alphaTest>0,ut=!!y.alphaHash,Ut=!!y.extensions;let ie=xn;y.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ie=i.toneMapping);const me={shaderID:ot,shaderType:y.type,shaderName:y.name,vertexShader:at,fragmentShader:U,defines:y.defines,customVertexShaderID:V,customFragmentShaderID:et,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:mt,batchingColor:mt&&H._colorsTexture!==null,instancing:gt,instancingColor:gt&&H.instanceColor!==null,instancingMorph:gt&&H.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:li,alphaToCoverage:!!y.alphaToCoverage,map:Ot,matcap:kt,envMap:At,envMapMode:At&&J.mapping,envMapCubeUVHeight:k,aoMap:T,lightMap:Jt,bumpMap:Rt,normalMap:Dt,displacementMap:u&&Mt,emissiveMap:Xt,normalMapObjectSpace:Dt&&y.normalMapType===Rl,normalMapTangentSpace:Dt&&y.normalMapType===wl,metalnessMap:St,roughnessMap:S,anisotropy:g,anisotropyMap:ft,clearcoat:B,clearcoatMap:xt,clearcoatNormalMap:Wt,clearcoatRoughnessMap:st,dispersion:K,iridescence:nt,iridescenceMap:bt,iridescenceThicknessMap:wt,sheen:X,sheenColorMap:Ct,sheenRoughnessMap:vt,specularMap:Vt,specularColorMap:Nt,specularIntensityMap:ee,transmission:Et,transmissionMap:R,thicknessMap:dt,gradientMap:G,opaque:y.transparent===!1&&y.blending===Jn&&y.alphaToCoverage===!1,alphaMap:j,alphaTest:pt,alphaHash:ut,combine:y.combine,mapUv:Ot&&v(y.map.channel),aoMapUv:T&&v(y.aoMap.channel),lightMapUv:Jt&&v(y.lightMap.channel),bumpMapUv:Rt&&v(y.bumpMap.channel),normalMapUv:Dt&&v(y.normalMap.channel),displacementMapUv:Mt&&v(y.displacementMap.channel),emissiveMapUv:Xt&&v(y.emissiveMap.channel),metalnessMapUv:St&&v(y.metalnessMap.channel),roughnessMapUv:S&&v(y.roughnessMap.channel),anisotropyMapUv:ft&&v(y.anisotropyMap.channel),clearcoatMapUv:xt&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:Wt&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:vt&&v(y.sheenRoughnessMap.channel),specularMapUv:Vt&&v(y.specularMap.channel),specularColorMapUv:Nt&&v(y.specularColorMap.channel),specularIntensityMapUv:ee&&v(y.specularIntensityMap.channel),transmissionMapUv:R&&v(y.transmissionMap.channel),thicknessMapUv:dt&&v(y.thicknessMap.channel),alphaMapUv:j&&v(y.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Dt||g),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Q.attributes.uv&&(Ot||j),fog:!!Y,useFog:y.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:ct,skinning:H.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:it,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Ot&&y.map.isVideoTexture===!0&&Kt.getTransfer(y.map.colorSpace)===te,decodeVideoTextureEmissive:Xt&&y.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(y.emissiveMap.colorSpace)===te,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Xe,flipSided:y.side===Se,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ut&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&y.extensions.multiDraw===!0||mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return me.vertexUv1s=c.has(1),me.vertexUv2s=c.has(2),me.vertexUv3s=c.has(3),c.clear(),me}function d(y){const b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(const w in y.defines)b.push(w),b.push(y.defines[w]);return y.isRawShaderMaterial===!1&&($(b,y),E(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function $(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function E(y,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),y.push(o.mask)}function M(y){const b=x[y.type];let w;if(b){const W=qe[b];w=hr.clone(W.uniforms)}else w=y.uniforms;return w}function L(y,b){let w;for(let W=0,H=h.length;W<H;W++){const Y=h[W];if(Y.cacheKey===b){w=Y,++w.usedTimes;break}}return w===void 0&&(w=new $u(i,b,y,s),h.push(w)),w}function C(y){if(--y.usedTimes===0){const b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),y.destroy()}}function A(y){l.remove(y)}function D(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:M,acquireProgram:L,releaseProgram:C,releaseShaderCache:A,programs:h,dispose:D}}function Pu(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function Iu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Qa(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Za(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(f,u,m,x,v,p){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:u,material:m,groupOrder:x,renderOrder:f.renderOrder,z:v,group:p},i[t]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=m,d.groupOrder=x,d.renderOrder=f.renderOrder,d.z=v,d.group=p),t++,d}function o(f,u,m,x,v,p){const d=a(f,u,m,x,v,p);m.transmission>0?n.push(d):m.transparent===!0?r.push(d):e.push(d)}function l(f,u,m,x,v,p){const d=a(f,u,m,x,v,p);m.transmission>0?n.unshift(d):m.transparent===!0?r.unshift(d):e.unshift(d)}function c(f,u){e.length>1&&e.sort(f||Iu),n.length>1&&n.sort(u||Qa),r.length>1&&r.sort(u||Qa)}function h(){for(let f=t,u=i.length;f<u;f++){const m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:h,sort:c}}function Lu(){let i=new WeakMap;function t(n,r){const s=i.get(n);let a;return s===void 0?(a=new Za,i.set(n,[a])):r>=s.length?(a=new Za,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Du(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Gt};break;case"SpotLight":e={position:new O,direction:new O,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Uu(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Bu=0;function Nu(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Fu(i){const t=new Du,e=Uu(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);const r=new O,s=new ae,a=new ae;function o(c){let h=0,f=0,u=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let m=0,x=0,v=0,p=0,d=0,$=0,E=0,M=0,L=0,C=0,A=0;c.sort(Nu);for(let y=0,b=c.length;y<b;y++){const w=c[y],W=w.color,H=w.intensity,Y=w.distance,Q=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=W.r*H,f+=W.g*H,u+=W.b*H;else if(w.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(w.sh.coefficients[q],H);A++}else if(w.isDirectionalLight){const q=t.get(w);if(q.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const J=w.shadow,k=e.get(w);k.shadowIntensity=J.intensity,k.shadowBias=J.bias,k.shadowNormalBias=J.normalBias,k.shadowRadius=J.radius,k.shadowMapSize=J.mapSize,n.directionalShadow[m]=k,n.directionalShadowMap[m]=Q,n.directionalShadowMatrix[m]=w.shadow.matrix,$++}n.directional[m]=q,m++}else if(w.isSpotLight){const q=t.get(w);q.position.setFromMatrixPosition(w.matrixWorld),q.color.copy(W).multiplyScalar(H),q.distance=Y,q.coneCos=Math.cos(w.angle),q.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),q.decay=w.decay,n.spot[v]=q;const J=w.shadow;if(w.map&&(n.spotLightMap[L]=w.map,L++,J.updateMatrices(w),w.castShadow&&C++),n.spotLightMatrix[v]=J.matrix,w.castShadow){const k=e.get(w);k.shadowIntensity=J.intensity,k.shadowBias=J.bias,k.shadowNormalBias=J.normalBias,k.shadowRadius=J.radius,k.shadowMapSize=J.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=Q,M++}v++}else if(w.isRectAreaLight){const q=t.get(w);q.color.copy(W).multiplyScalar(H),q.halfWidth.set(w.width*.5,0,0),q.halfHeight.set(0,w.height*.5,0),n.rectArea[p]=q,p++}else if(w.isPointLight){const q=t.get(w);if(q.color.copy(w.color).multiplyScalar(w.intensity),q.distance=w.distance,q.decay=w.decay,w.castShadow){const J=w.shadow,k=e.get(w);k.shadowIntensity=J.intensity,k.shadowBias=J.bias,k.shadowNormalBias=J.normalBias,k.shadowRadius=J.radius,k.shadowMapSize=J.mapSize,k.shadowCameraNear=J.camera.near,k.shadowCameraFar=J.camera.far,n.pointShadow[x]=k,n.pointShadowMap[x]=Q,n.pointShadowMatrix[x]=w.shadow.matrix,E++}n.point[x]=q,x++}else if(w.isHemisphereLight){const q=t.get(w);q.skyColor.copy(w.color).multiplyScalar(H),q.groundColor.copy(w.groundColor).multiplyScalar(H),n.hemi[d]=q,d++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const D=n.hash;(D.directionalLength!==m||D.pointLength!==x||D.spotLength!==v||D.rectAreaLength!==p||D.hemiLength!==d||D.numDirectionalShadows!==$||D.numPointShadows!==E||D.numSpotShadows!==M||D.numSpotMaps!==L||D.numLightProbes!==A)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=p,n.point.length=x,n.hemi.length=d,n.directionalShadow.length=$,n.directionalShadowMap.length=$,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=$,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=M+L-C,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,D.directionalLength=m,D.pointLength=x,D.spotLength=v,D.rectAreaLength=p,D.hemiLength=d,D.numDirectionalShadows=$,D.numPointShadows=E,D.numSpotShadows=M,D.numSpotMaps=L,D.numLightProbes=A,n.version=Bu++)}function l(c,h){let f=0,u=0,m=0,x=0,v=0;const p=h.matrixWorldInverse;for(let d=0,$=c.length;d<$;d++){const E=c[d];if(E.isDirectionalLight){const M=n.directional[f];M.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),f++}else if(E.isSpotLight){const M=n.spot[m];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),m++}else if(E.isRectAreaLight){const M=n.rectArea[x];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(p),a.identity(),s.copy(E.matrixWorld),s.premultiply(p),a.extractRotation(s),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(E.isPointLight){const M=n.point[u];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(p),u++}else if(E.isHemisphereLight){const M=n.hemi[v];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:n}}function Ja(i){const t=new Fu(i),e=[],n=[];function r(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Ou(i){let t=new WeakMap;function e(r,s=0){const a=t.get(r);let o;return a===void 0?(o=new Ja(i),t.set(r,[o])):s>=a.length?(o=new Ja(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const zu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ku=`uniform sampler2D shadow_pass;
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
}`;function Hu(i,t,e){let n=new Io;const r=new zt,s=new zt,a=new se,o=new pc({depthPacking:Al}),l=new mc,c={},h=e.maxTextureSize,f={[bn]:Se,[Se]:bn,[Xe]:Xe},u=new xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:zu,fragmentShader:ku}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const x=new Ge;x.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ke(x,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ao;let d=this.type;this.render=function(C,A,D){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;const y=i.getRenderTarget(),b=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),W=i.state;W.setBlending(sn),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const H=d!==en&&this.type===en,Y=d===en&&this.type!==en;for(let Q=0,q=C.length;Q<q;Q++){const J=C[Q],k=J.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const ot=k.getFrameExtents();if(r.multiply(ot),s.copy(k.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ot.x),r.x=s.x*ot.x,k.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ot.y),r.y=s.y*ot.y,k.mapSize.y=s.y)),k.map===null||H===!0||Y===!0){const tt=this.type!==en?{minFilter:He,magFilter:He}:{};k.map!==null&&k.map.dispose(),k.map=new Ve(r.x,r.y,tt),k.map.texture.name=J.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const N=k.getViewportCount();for(let tt=0;tt<N;tt++){const it=k.getViewport(tt);a.set(s.x*it.x,s.y*it.y,s.x*it.z,s.y*it.w),W.viewport(a),k.updateMatrices(J,tt),n=k.getFrustum(),M(A,D,k.camera,J,this.type)}k.isPointLightShadow!==!0&&this.type===en&&$(k,D),k.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(y,b,w)};function $(C,A){const D=t.update(v);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,m.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Ve(r.x,r.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(A,null,D,u,v,null),m.uniforms.shadow_pass.value=C.mapPass.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(A,null,D,m,v,null)}function E(C,A,D,y){let b=null;const w=D.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(w!==void 0)b=w;else if(b=D.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const W=b.uuid,H=A.uuid;let Y=c[W];Y===void 0&&(Y={},c[W]=Y);let Q=Y[H];Q===void 0&&(Q=b.clone(),Y[H]=Q,A.addEventListener("dispose",L)),b=Q}if(b.visible=A.visible,b.wireframe=A.wireframe,y===en?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:f[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,D.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const W=i.properties.get(b);W.light=D}return b}function M(C,A,D,y,b){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===en)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,C.matrixWorld);const H=t.update(C),Y=C.material;if(Array.isArray(Y)){const Q=H.groups;for(let q=0,J=Q.length;q<J;q++){const k=Q[q],ot=Y[k.materialIndex];if(ot&&ot.visible){const N=E(C,ot,y,b);C.onBeforeShadow(i,C,A,D,H,N,k),i.renderBufferDirect(D,null,H,N,C,k),C.onAfterShadow(i,C,A,D,H,N,k)}}}else if(Y.visible){const Q=E(C,Y,y,b);C.onBeforeShadow(i,C,A,D,H,Q,null),i.renderBufferDirect(D,null,H,Q,C,null),C.onAfterShadow(i,C,A,D,H,Q,null)}}const W=C.children;for(let H=0,Y=W.length;H<Y;H++)M(W[H],A,D,y,b)}function L(C){C.target.removeEventListener("dispose",L);for(const D in c){const y=c[D],b=C.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}const Vu={[Zr]:Jr,[ts]:is,[es]:rs,[ii]:ns,[Jr]:Zr,[is]:ts,[rs]:es,[ns]:ii};function Gu(i,t){function e(){let R=!1;const dt=new se;let G=null;const j=new se(0,0,0,0);return{setMask:function(pt){G!==pt&&!R&&(i.colorMask(pt,pt,pt,pt),G=pt)},setLocked:function(pt){R=pt},setClear:function(pt,ut,Ut,ie,me){me===!0&&(pt*=ie,ut*=ie,Ut*=ie),dt.set(pt,ut,Ut,ie),j.equals(dt)===!1&&(i.clearColor(pt,ut,Ut,ie),j.copy(dt))},reset:function(){R=!1,G=null,j.set(-1,0,0,0)}}}function n(){let R=!1,dt=!1,G=null,j=null,pt=null;return{setReversed:function(ut){if(dt!==ut){const Ut=t.get("EXT_clip_control");dt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);const ie=pt;pt=null,this.setClear(ie)}dt=ut},getReversed:function(){return dt},setTest:function(ut){ut?Z(i.DEPTH_TEST):ct(i.DEPTH_TEST)},setMask:function(ut){G!==ut&&!R&&(i.depthMask(ut),G=ut)},setFunc:function(ut){if(dt&&(ut=Vu[ut]),j!==ut){switch(ut){case Zr:i.depthFunc(i.NEVER);break;case Jr:i.depthFunc(i.ALWAYS);break;case ts:i.depthFunc(i.LESS);break;case ii:i.depthFunc(i.LEQUAL);break;case es:i.depthFunc(i.EQUAL);break;case ns:i.depthFunc(i.GEQUAL);break;case is:i.depthFunc(i.GREATER);break;case rs:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=ut}},setLocked:function(ut){R=ut},setClear:function(ut){pt!==ut&&(dt&&(ut=1-ut),i.clearDepth(ut),pt=ut)},reset:function(){R=!1,G=null,j=null,pt=null,dt=!1}}}function r(){let R=!1,dt=null,G=null,j=null,pt=null,ut=null,Ut=null,ie=null,me=null;return{setTest:function(Zt){R||(Zt?Z(i.STENCIL_TEST):ct(i.STENCIL_TEST))},setMask:function(Zt){dt!==Zt&&!R&&(i.stencilMask(Zt),dt=Zt)},setFunc:function(Zt,De,Ke){(G!==Zt||j!==De||pt!==Ke)&&(i.stencilFunc(Zt,De,Ke),G=Zt,j=De,pt=Ke)},setOp:function(Zt,De,Ke){(ut!==Zt||Ut!==De||ie!==Ke)&&(i.stencilOp(Zt,De,Ke),ut=Zt,Ut=De,ie=Ke)},setLocked:function(Zt){R=Zt},setClear:function(Zt){me!==Zt&&(i.clearStencil(Zt),me=Zt)},reset:function(){R=!1,dt=null,G=null,j=null,pt=null,ut=null,Ut=null,ie=null,me=null}}}const s=new e,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let h={},f={},u=new WeakMap,m=[],x=null,v=!1,p=null,d=null,$=null,E=null,M=null,L=null,C=null,A=new Gt(0,0,0),D=0,y=!1,b=null,w=null,W=null,H=null,Y=null;const Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,J=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(k)[1]),q=J>=1):k.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),q=J>=2);let ot=null,N={};const tt=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),at=new se().fromArray(tt),U=new se().fromArray(it);function V(R,dt,G,j){const pt=new Uint8Array(4),ut=i.createTexture();i.bindTexture(R,ut),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<G;Ut++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(dt+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return ut}const et={};et[i.TEXTURE_2D]=V(i.TEXTURE_2D,i.TEXTURE_2D,1),et[i.TEXTURE_CUBE_MAP]=V(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[i.TEXTURE_2D_ARRAY]=V(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),et[i.TEXTURE_3D]=V(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),a.setFunc(ii),Rt(!1),Dt(na),Z(i.CULL_FACE),T(sn);function Z(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function ct(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function gt(R,dt){return f[R]!==dt?(i.bindFramebuffer(R,dt),f[R]=dt,R===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=dt),R===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function mt(R,dt){let G=m,j=!1;if(R){G=u.get(dt),G===void 0&&(G=[],u.set(dt,G));const pt=R.textures;if(G.length!==pt.length||G[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,Ut=pt.length;ut<Ut;ut++)G[ut]=i.COLOR_ATTACHMENT0+ut;G.length=pt.length,j=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,j=!0);j&&i.drawBuffers(G)}function Ot(R){return x!==R?(i.useProgram(R),x=R,!0):!1}const kt={[Pn]:i.FUNC_ADD,[tl]:i.FUNC_SUBTRACT,[el]:i.FUNC_REVERSE_SUBTRACT};kt[nl]=i.MIN,kt[il]=i.MAX;const At={[rl]:i.ZERO,[sl]:i.ONE,[al]:i.SRC_COLOR,[jr]:i.SRC_ALPHA,[fl]:i.SRC_ALPHA_SATURATE,[dl]:i.DST_COLOR,[ll]:i.DST_ALPHA,[ol]:i.ONE_MINUS_SRC_COLOR,[Qr]:i.ONE_MINUS_SRC_ALPHA,[hl]:i.ONE_MINUS_DST_COLOR,[cl]:i.ONE_MINUS_DST_ALPHA,[ul]:i.CONSTANT_COLOR,[pl]:i.ONE_MINUS_CONSTANT_COLOR,[ml]:i.CONSTANT_ALPHA,[gl]:i.ONE_MINUS_CONSTANT_ALPHA};function T(R,dt,G,j,pt,ut,Ut,ie,me,Zt){if(R===sn){v===!0&&(ct(i.BLEND),v=!1);return}if(v===!1&&(Z(i.BLEND),v=!0),R!==Jo){if(R!==p||Zt!==y){if((d!==Pn||M!==Pn)&&(i.blendEquation(i.FUNC_ADD),d=Pn,M=Pn),Zt)switch(R){case Jn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ti:i.blendFunc(i.ONE,i.ONE);break;case ia:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ra:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case Jn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ti:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ia:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ra:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}$=null,E=null,L=null,C=null,A.set(0,0,0),D=0,p=R,y=Zt}return}pt=pt||dt,ut=ut||G,Ut=Ut||j,(dt!==d||pt!==M)&&(i.blendEquationSeparate(kt[dt],kt[pt]),d=dt,M=pt),(G!==$||j!==E||ut!==L||Ut!==C)&&(i.blendFuncSeparate(At[G],At[j],At[ut],At[Ut]),$=G,E=j,L=ut,C=Ut),(ie.equals(A)===!1||me!==D)&&(i.blendColor(ie.r,ie.g,ie.b,me),A.copy(ie),D=me),p=R,y=!1}function Jt(R,dt){R.side===Xe?ct(i.CULL_FACE):Z(i.CULL_FACE);let G=R.side===Se;dt&&(G=!G),Rt(G),R.blending===Jn&&R.transparent===!1?T(sn):T(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),s.setMask(R.colorWrite);const j=R.stencilWrite;o.setTest(j),j&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Xt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(R){b!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),b=R)}function Dt(R){R!==jo?(Z(i.CULL_FACE),R!==w&&(R===na?i.cullFace(i.BACK):R===Qo?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ct(i.CULL_FACE),w=R}function Mt(R){R!==W&&(q&&i.lineWidth(R),W=R)}function Xt(R,dt,G){R?(Z(i.POLYGON_OFFSET_FILL),(H!==dt||Y!==G)&&(i.polygonOffset(dt,G),H=dt,Y=G)):ct(i.POLYGON_OFFSET_FILL)}function St(R){R?Z(i.SCISSOR_TEST):ct(i.SCISSOR_TEST)}function S(R){R===void 0&&(R=i.TEXTURE0+Q-1),ot!==R&&(i.activeTexture(R),ot=R)}function g(R,dt,G){G===void 0&&(ot===null?G=i.TEXTURE0+Q-1:G=ot);let j=N[G];j===void 0&&(j={type:void 0,texture:void 0},N[G]=j),(j.type!==R||j.texture!==dt)&&(ot!==G&&(i.activeTexture(G),ot=G),i.bindTexture(R,dt||et[R]),j.type=R,j.texture=dt)}function B(){const R=N[ot];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function K(){try{i.compressedTexImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function nt(){try{i.compressedTexImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function X(){try{i.texSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Et(){try{i.texSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ft(){try{i.compressedTexSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function xt(){try{i.compressedTexSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Wt(){try{i.texStorage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function st(){try{i.texStorage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function bt(){try{i.texImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function wt(){try{i.texImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ct(R){at.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),at.copy(R))}function vt(R){U.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),U.copy(R))}function Vt(R,dt){let G=c.get(dt);G===void 0&&(G=new WeakMap,c.set(dt,G));let j=G.get(R);j===void 0&&(j=i.getUniformBlockIndex(dt,R.name),G.set(R,j))}function Nt(R,dt){const j=c.get(dt).get(R);l.get(dt)!==j&&(i.uniformBlockBinding(dt,j,R.__bindingPointIndex),l.set(dt,j))}function ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ot=null,N={},f={},u=new WeakMap,m=[],x=null,v=!1,p=null,d=null,$=null,E=null,M=null,L=null,C=null,A=new Gt(0,0,0),D=0,y=!1,b=null,w=null,W=null,H=null,Y=null,at.set(0,0,i.canvas.width,i.canvas.height),U.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Z,disable:ct,bindFramebuffer:gt,drawBuffers:mt,useProgram:Ot,setBlending:T,setMaterial:Jt,setFlipSided:Rt,setCullFace:Dt,setLineWidth:Mt,setPolygonOffset:Xt,setScissorTest:St,activeTexture:S,bindTexture:g,unbindTexture:B,compressedTexImage2D:K,compressedTexImage3D:nt,texImage2D:bt,texImage3D:wt,updateUBOMapping:Vt,uniformBlockBinding:Nt,texStorage2D:Wt,texStorage3D:st,texSubImage2D:X,texSubImage3D:Et,compressedTexSubImage2D:ft,compressedTexSubImage3D:xt,scissor:Ct,viewport:vt,reset:ee}}function Wu(i,t,e,n,r,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap;let f;const u=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(S,g){return m?new OffscreenCanvas(S,g):dr("canvas")}function v(S,g,B){let K=1;const nt=St(S);if((nt.width>B||nt.height>B)&&(K=B/Math.max(nt.width,nt.height)),K<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){const X=Math.floor(K*nt.width),Et=Math.floor(K*nt.height);f===void 0&&(f=x(X,Et));const ft=g?x(X,Et):f;return ft.width=X,ft.height=Et,ft.getContext("2d").drawImage(S,0,0,X,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+X+"x"+Et+")."),ft}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),S;return S}function p(S){return S.generateMipmaps}function d(S){i.generateMipmap(S)}function $(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(S,g,B,K,nt=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let X=g;if(g===i.RED&&(B===i.FLOAT&&(X=i.R32F),B===i.HALF_FLOAT&&(X=i.R16F),B===i.UNSIGNED_BYTE&&(X=i.R8)),g===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.R8UI),B===i.UNSIGNED_SHORT&&(X=i.R16UI),B===i.UNSIGNED_INT&&(X=i.R32UI),B===i.BYTE&&(X=i.R8I),B===i.SHORT&&(X=i.R16I),B===i.INT&&(X=i.R32I)),g===i.RG&&(B===i.FLOAT&&(X=i.RG32F),B===i.HALF_FLOAT&&(X=i.RG16F),B===i.UNSIGNED_BYTE&&(X=i.RG8)),g===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.RG8UI),B===i.UNSIGNED_SHORT&&(X=i.RG16UI),B===i.UNSIGNED_INT&&(X=i.RG32UI),B===i.BYTE&&(X=i.RG8I),B===i.SHORT&&(X=i.RG16I),B===i.INT&&(X=i.RG32I)),g===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.RGB8UI),B===i.UNSIGNED_SHORT&&(X=i.RGB16UI),B===i.UNSIGNED_INT&&(X=i.RGB32UI),B===i.BYTE&&(X=i.RGB8I),B===i.SHORT&&(X=i.RGB16I),B===i.INT&&(X=i.RGB32I)),g===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),B===i.UNSIGNED_INT&&(X=i.RGBA32UI),B===i.BYTE&&(X=i.RGBA8I),B===i.SHORT&&(X=i.RGBA16I),B===i.INT&&(X=i.RGBA32I)),g===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),g===i.RGBA){const Et=nt?lr:Kt.getTransfer(K);B===i.FLOAT&&(X=i.RGBA32F),B===i.HALF_FLOAT&&(X=i.RGBA16F),B===i.UNSIGNED_BYTE&&(X=Et===te?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function M(S,g){let B;return S?g===null||g===Un||g===ai?B=i.DEPTH24_STENCIL8:g===nn?B=i.DEPTH32F_STENCIL8:g===vi&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Un||g===ai?B=i.DEPTH_COMPONENT24:g===nn?B=i.DEPTH_COMPONENT32F:g===vi&&(B=i.DEPTH_COMPONENT16),B}function L(S,g){return p(S)===!0||S.isFramebufferTexture&&S.minFilter!==He&&S.minFilter!==Ye?Math.log2(Math.max(g.width,g.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?g.mipmaps.length:1}function C(S){const g=S.target;g.removeEventListener("dispose",C),D(g),g.isVideoTexture&&h.delete(g)}function A(S){const g=S.target;g.removeEventListener("dispose",A),b(g)}function D(S){const g=n.get(S);if(g.__webglInit===void 0)return;const B=S.source,K=u.get(B);if(K){const nt=K[g.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&y(S),Object.keys(K).length===0&&u.delete(B)}n.remove(S)}function y(S){const g=n.get(S);i.deleteTexture(g.__webglTexture);const B=S.source,K=u.get(B);delete K[g.__cacheKey],a.memory.textures--}function b(S){const g=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(g.__webglFramebuffer[K]))for(let nt=0;nt<g.__webglFramebuffer[K].length;nt++)i.deleteFramebuffer(g.__webglFramebuffer[K][nt]);else i.deleteFramebuffer(g.__webglFramebuffer[K]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[K])}else{if(Array.isArray(g.__webglFramebuffer))for(let K=0;K<g.__webglFramebuffer.length;K++)i.deleteFramebuffer(g.__webglFramebuffer[K]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let K=0;K<g.__webglColorRenderbuffer.length;K++)g.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[K]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}const B=S.textures;for(let K=0,nt=B.length;K<nt;K++){const X=n.get(B[K]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(B[K])}n.remove(S)}let w=0;function W(){w=0}function H(){const S=w;return S>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+r.maxTextures),w+=1,S}function Y(S){const g=[];return g.push(S.wrapS),g.push(S.wrapT),g.push(S.wrapR||0),g.push(S.magFilter),g.push(S.minFilter),g.push(S.anisotropy),g.push(S.internalFormat),g.push(S.format),g.push(S.type),g.push(S.generateMipmaps),g.push(S.premultiplyAlpha),g.push(S.flipY),g.push(S.unpackAlignment),g.push(S.colorSpace),g.join()}function Q(S,g){const B=n.get(S);if(S.isVideoTexture&&Mt(S),S.isRenderTargetTexture===!1&&S.version>0&&B.__version!==S.version){const K=S.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(B,S,g);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+g)}function q(S,g){const B=n.get(S);if(S.version>0&&B.__version!==S.version){U(B,S,g);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+g)}function J(S,g){const B=n.get(S);if(S.version>0&&B.__version!==S.version){U(B,S,g);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+g)}function k(S,g){const B=n.get(S);if(S.version>0&&B.__version!==S.version){V(B,S,g);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+g)}const ot={[os]:i.REPEAT,[Ln]:i.CLAMP_TO_EDGE,[ls]:i.MIRRORED_REPEAT},N={[He]:i.NEAREST,[Tl]:i.NEAREST_MIPMAP_NEAREST,[Ci]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[_r]:i.LINEAR_MIPMAP_NEAREST,[Dn]:i.LINEAR_MIPMAP_LINEAR},tt={[Cl]:i.NEVER,[Bl]:i.ALWAYS,[Pl]:i.LESS,[yo]:i.LEQUAL,[Il]:i.EQUAL,[Ul]:i.GEQUAL,[Ll]:i.GREATER,[Dl]:i.NOTEQUAL};function it(S,g){if(g.type===nn&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===Ye||g.magFilter===_r||g.magFilter===Ci||g.magFilter===Dn||g.minFilter===Ye||g.minFilter===_r||g.minFilter===Ci||g.minFilter===Dn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,ot[g.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,ot[g.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,ot[g.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,N[g.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,N[g.minFilter]),g.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,tt[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===He||g.minFilter!==Ci&&g.minFilter!==Dn||g.type===nn&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(S,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,r.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function at(S,g){let B=!1;S.__webglInit===void 0&&(S.__webglInit=!0,g.addEventListener("dispose",C));const K=g.source;let nt=u.get(K);nt===void 0&&(nt={},u.set(K,nt));const X=Y(g);if(X!==S.__cacheKey){nt[X]===void 0&&(nt[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),nt[X].usedTimes++;const Et=nt[S.__cacheKey];Et!==void 0&&(nt[S.__cacheKey].usedTimes--,Et.usedTimes===0&&y(g)),S.__cacheKey=X,S.__webglTexture=nt[X].texture}return B}function U(S,g,B){let K=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(K=i.TEXTURE_3D);const nt=at(S,g),X=g.source;e.bindTexture(K,S.__webglTexture,i.TEXTURE0+B);const Et=n.get(X);if(X.version!==Et.__version||nt===!0){e.activeTexture(i.TEXTURE0+B);const ft=Kt.getPrimaries(Kt.workingColorSpace),xt=g.colorSpace===_n?null:Kt.getPrimaries(g.colorSpace),Wt=g.colorSpace===_n||ft===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let st=v(g.image,!1,r.maxTextureSize);st=Xt(g,st);const bt=s.convert(g.format,g.colorSpace),wt=s.convert(g.type);let Ct=E(g.internalFormat,bt,wt,g.colorSpace,g.isVideoTexture);it(K,g);let vt;const Vt=g.mipmaps,Nt=g.isVideoTexture!==!0,ee=Et.__version===void 0||nt===!0,R=X.dataReady,dt=L(g,st);if(g.isDepthTexture)Ct=M(g.format===oi,g.type),ee&&(Nt?e.texStorage2D(i.TEXTURE_2D,1,Ct,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Ct,st.width,st.height,0,bt,wt,null));else if(g.isDataTexture)if(Vt.length>0){Nt&&ee&&e.texStorage2D(i.TEXTURE_2D,dt,Ct,Vt[0].width,Vt[0].height);for(let G=0,j=Vt.length;G<j;G++)vt=Vt[G],Nt?R&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,vt.width,vt.height,bt,wt,vt.data):e.texImage2D(i.TEXTURE_2D,G,Ct,vt.width,vt.height,0,bt,wt,vt.data);g.generateMipmaps=!1}else Nt?(ee&&e.texStorage2D(i.TEXTURE_2D,dt,Ct,st.width,st.height),R&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st.width,st.height,bt,wt,st.data)):e.texImage2D(i.TEXTURE_2D,0,Ct,st.width,st.height,0,bt,wt,st.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Nt&&ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Ct,Vt[0].width,Vt[0].height,st.depth);for(let G=0,j=Vt.length;G<j;G++)if(vt=Vt[G],g.format!==ze)if(bt!==null)if(Nt){if(R)if(g.layerUpdates.size>0){const pt=Ra(vt.width,vt.height,g.format,g.type);for(const ut of g.layerUpdates){const Ut=vt.data.subarray(ut*pt/vt.data.BYTES_PER_ELEMENT,(ut+1)*pt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,ut,vt.width,vt.height,1,bt,Ut)}g.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,vt.width,vt.height,st.depth,bt,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,G,Ct,vt.width,vt.height,st.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?R&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,vt.width,vt.height,st.depth,bt,wt,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,G,Ct,vt.width,vt.height,st.depth,0,bt,wt,vt.data)}else{Nt&&ee&&e.texStorage2D(i.TEXTURE_2D,dt,Ct,Vt[0].width,Vt[0].height);for(let G=0,j=Vt.length;G<j;G++)vt=Vt[G],g.format!==ze?bt!==null?Nt?R&&e.compressedTexSubImage2D(i.TEXTURE_2D,G,0,0,vt.width,vt.height,bt,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,G,Ct,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?R&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,vt.width,vt.height,bt,wt,vt.data):e.texImage2D(i.TEXTURE_2D,G,Ct,vt.width,vt.height,0,bt,wt,vt.data)}else if(g.isDataArrayTexture)if(Nt){if(ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Ct,st.width,st.height,st.depth),R)if(g.layerUpdates.size>0){const G=Ra(st.width,st.height,g.format,g.type);for(const j of g.layerUpdates){const pt=st.data.subarray(j*G/st.data.BYTES_PER_ELEMENT,(j+1)*G/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,st.width,st.height,1,bt,wt,pt)}g.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,bt,wt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ct,st.width,st.height,st.depth,0,bt,wt,st.data);else if(g.isData3DTexture)Nt?(ee&&e.texStorage3D(i.TEXTURE_3D,dt,Ct,st.width,st.height,st.depth),R&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,bt,wt,st.data)):e.texImage3D(i.TEXTURE_3D,0,Ct,st.width,st.height,st.depth,0,bt,wt,st.data);else if(g.isFramebufferTexture){if(ee)if(Nt)e.texStorage2D(i.TEXTURE_2D,dt,Ct,st.width,st.height);else{let G=st.width,j=st.height;for(let pt=0;pt<dt;pt++)e.texImage2D(i.TEXTURE_2D,pt,Ct,G,j,0,bt,wt,null),G>>=1,j>>=1}}else if(Vt.length>0){if(Nt&&ee){const G=St(Vt[0]);e.texStorage2D(i.TEXTURE_2D,dt,Ct,G.width,G.height)}for(let G=0,j=Vt.length;G<j;G++)vt=Vt[G],Nt?R&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,bt,wt,vt):e.texImage2D(i.TEXTURE_2D,G,Ct,bt,wt,vt);g.generateMipmaps=!1}else if(Nt){if(ee){const G=St(st);e.texStorage2D(i.TEXTURE_2D,dt,Ct,G.width,G.height)}R&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,wt,st)}else e.texImage2D(i.TEXTURE_2D,0,Ct,bt,wt,st);p(g)&&d(K),Et.__version=X.version,g.onUpdate&&g.onUpdate(g)}S.__version=g.version}function V(S,g,B){if(g.image.length!==6)return;const K=at(S,g),nt=g.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+B);const X=n.get(nt);if(nt.version!==X.__version||K===!0){e.activeTexture(i.TEXTURE0+B);const Et=Kt.getPrimaries(Kt.workingColorSpace),ft=g.colorSpace===_n?null:Kt.getPrimaries(g.colorSpace),xt=g.colorSpace===_n||Et===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const Wt=g.isCompressedTexture||g.image[0].isCompressedTexture,st=g.image[0]&&g.image[0].isDataTexture,bt=[];for(let j=0;j<6;j++)!Wt&&!st?bt[j]=v(g.image[j],!0,r.maxCubemapSize):bt[j]=st?g.image[j].image:g.image[j],bt[j]=Xt(g,bt[j]);const wt=bt[0],Ct=s.convert(g.format,g.colorSpace),vt=s.convert(g.type),Vt=E(g.internalFormat,Ct,vt,g.colorSpace),Nt=g.isVideoTexture!==!0,ee=X.__version===void 0||K===!0,R=nt.dataReady;let dt=L(g,wt);it(i.TEXTURE_CUBE_MAP,g);let G;if(Wt){Nt&&ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Vt,wt.width,wt.height);for(let j=0;j<6;j++){G=bt[j].mipmaps;for(let pt=0;pt<G.length;pt++){const ut=G[pt];g.format!==ze?Ct!==null?Nt?R&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,0,0,ut.width,ut.height,Ct,ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,Vt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?R&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,0,0,ut.width,ut.height,Ct,vt,ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,Vt,ut.width,ut.height,0,Ct,vt,ut.data)}}}else{if(G=g.mipmaps,Nt&&ee){G.length>0&&dt++;const j=St(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Vt,j.width,j.height)}for(let j=0;j<6;j++)if(st){Nt?R&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,bt[j].width,bt[j].height,Ct,vt,bt[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Vt,bt[j].width,bt[j].height,0,Ct,vt,bt[j].data);for(let pt=0;pt<G.length;pt++){const Ut=G[pt].image[j].image;Nt?R&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,0,0,Ut.width,Ut.height,Ct,vt,Ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,Vt,Ut.width,Ut.height,0,Ct,vt,Ut.data)}}else{Nt?R&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ct,vt,bt[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Vt,Ct,vt,bt[j]);for(let pt=0;pt<G.length;pt++){const ut=G[pt];Nt?R&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,0,0,Ct,vt,ut.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,Vt,Ct,vt,ut.image[j])}}}p(g)&&d(i.TEXTURE_CUBE_MAP),X.__version=nt.version,g.onUpdate&&g.onUpdate(g)}S.__version=g.version}function et(S,g,B,K,nt,X){const Et=s.convert(B.format,B.colorSpace),ft=s.convert(B.type),xt=E(B.internalFormat,Et,ft,B.colorSpace),Wt=n.get(g),st=n.get(B);if(st.__renderTarget=g,!Wt.__hasExternalTextures){const bt=Math.max(1,g.width>>X),wt=Math.max(1,g.height>>X);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,X,xt,bt,wt,g.depth,0,Et,ft,null):e.texImage2D(nt,X,xt,bt,wt,0,Et,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),Dt(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,nt,st.__webglTexture,0,Rt(g)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,nt,st.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(S,g,B){if(i.bindRenderbuffer(i.RENDERBUFFER,S),g.depthBuffer){const K=g.depthTexture,nt=K&&K.isDepthTexture?K.type:null,X=M(g.stencilBuffer,nt),Et=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=Rt(g);Dt(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,X,g.width,g.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,X,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,X,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,S)}else{const K=g.textures;for(let nt=0;nt<K.length;nt++){const X=K[nt],Et=s.convert(X.format,X.colorSpace),ft=s.convert(X.type),xt=E(X.internalFormat,Et,ft,X.colorSpace),Wt=Rt(g);B&&Dt(g)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,xt,g.width,g.height):Dt(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt,xt,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,xt,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ct(S,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(g.depthTexture);K.__renderTarget=g,(!K.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),Q(g.depthTexture,0);const nt=K.__webglTexture,X=Rt(g);if(g.depthTexture.format===ei)Dt(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(g.depthTexture.format===oi)Dt(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function gt(S){const g=n.get(S),B=S.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==S.depthTexture){const K=S.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),K){const nt=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,K.removeEventListener("dispose",nt)};K.addEventListener("dispose",nt),g.__depthDisposeCallback=nt}g.__boundDepthTexture=K}if(S.depthTexture&&!g.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");ct(g.__webglFramebuffer,S)}else if(B){g.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[K]),g.__webglDepthbuffer[K]===void 0)g.__webglDepthbuffer[K]=i.createRenderbuffer(),Z(g.__webglDepthbuffer[K],S,!1);else{const nt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=g.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,X)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),Z(g.__webglDepthbuffer,S,!1);else{const K=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(S,g,B){const K=n.get(S);g!==void 0&&et(K.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&gt(S)}function Ot(S){const g=S.texture,B=n.get(S),K=n.get(g);S.addEventListener("dispose",A);const nt=S.textures,X=S.isWebGLCubeRenderTarget===!0,Et=nt.length>1;if(Et||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=g.version,a.memory.textures++),X){B.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(g.mipmaps&&g.mipmaps.length>0){B.__webglFramebuffer[ft]=[];for(let xt=0;xt<g.mipmaps.length;xt++)B.__webglFramebuffer[ft][xt]=i.createFramebuffer()}else B.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){B.__webglFramebuffer=[];for(let ft=0;ft<g.mipmaps.length;ft++)B.__webglFramebuffer[ft]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Et)for(let ft=0,xt=nt.length;ft<xt;ft++){const Wt=n.get(nt[ft]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&Dt(S)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ft=0;ft<nt.length;ft++){const xt=nt[ft];B.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[ft]);const Wt=s.convert(xt.format,xt.colorSpace),st=s.convert(xt.type),bt=E(xt.internalFormat,Wt,st,xt.colorSpace,S.isXRRenderTarget===!0),wt=Rt(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,bt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,B.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Z(B.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),it(i.TEXTURE_CUBE_MAP,g);for(let ft=0;ft<6;ft++)if(g.mipmaps&&g.mipmaps.length>0)for(let xt=0;xt<g.mipmaps.length;xt++)et(B.__webglFramebuffer[ft][xt],S,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,xt);else et(B.__webglFramebuffer[ft],S,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);p(g)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let ft=0,xt=nt.length;ft<xt;ft++){const Wt=nt[ft],st=n.get(Wt);e.bindTexture(i.TEXTURE_2D,st.__webglTexture),it(i.TEXTURE_2D,Wt),et(B.__webglFramebuffer,S,Wt,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),p(Wt)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ft=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,K.__webglTexture),it(ft,g),g.mipmaps&&g.mipmaps.length>0)for(let xt=0;xt<g.mipmaps.length;xt++)et(B.__webglFramebuffer[xt],S,g,i.COLOR_ATTACHMENT0,ft,xt);else et(B.__webglFramebuffer,S,g,i.COLOR_ATTACHMENT0,ft,0);p(g)&&d(ft),e.unbindTexture()}S.depthBuffer&&gt(S)}function kt(S){const g=S.textures;for(let B=0,K=g.length;B<K;B++){const nt=g[B];if(p(nt)){const X=$(S),Et=n.get(nt).__webglTexture;e.bindTexture(X,Et),d(X),e.unbindTexture()}}}const At=[],T=[];function Jt(S){if(S.samples>0){if(Dt(S)===!1){const g=S.textures,B=S.width,K=S.height;let nt=i.COLOR_BUFFER_BIT;const X=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(S),ft=g.length>1;if(ft)for(let xt=0;xt<g.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let xt=0;xt<g.length;xt++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[xt]);const Wt=n.get(g[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Wt,0)}i.blitFramebuffer(0,0,B,K,0,0,B,K,nt,i.NEAREST),l===!0&&(At.length=0,T.length=0,At.push(i.COLOR_ATTACHMENT0+xt),S.depthBuffer&&S.resolveDepthBuffer===!1&&(At.push(X),T.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,T)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,At))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let xt=0;xt<g.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[xt]);const Wt=n.get(g[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){const g=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function Rt(S){return Math.min(r.maxSamples,S.samples)}function Dt(S){const g=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Mt(S){const g=a.render.frame;h.get(S)!==g&&(h.set(S,g),S.update())}function Xt(S,g){const B=S.colorSpace,K=S.format,nt=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||B!==li&&B!==_n&&(Kt.getTransfer(B)===te?(K!==ze||nt!==cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),g}function St(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=W,this.setTexture2D=Q,this.setTexture2DArray=q,this.setTexture3D=J,this.setTextureCube=k,this.rebindTextures=mt,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=kt,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=Dt}function qu(i,t){function e(n,r=_n){let s;const a=Kt.getTransfer(r);if(n===cn)return i.UNSIGNED_BYTE;if(n===zs)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ks)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ho)return i.BYTE;if(n===fo)return i.SHORT;if(n===vi)return i.UNSIGNED_SHORT;if(n===Os)return i.INT;if(n===Un)return i.UNSIGNED_INT;if(n===nn)return i.FLOAT;if(n===an)return i.HALF_FLOAT;if(n===po)return i.ALPHA;if(n===mo)return i.RGB;if(n===ze)return i.RGBA;if(n===go)return i.LUMINANCE;if(n===_o)return i.LUMINANCE_ALPHA;if(n===ei)return i.DEPTH_COMPONENT;if(n===oi)return i.DEPTH_STENCIL;if(n===xo)return i.RED;if(n===Hs)return i.RED_INTEGER;if(n===bo)return i.RG;if(n===Vs)return i.RG_INTEGER;if(n===Gs)return i.RGBA_INTEGER;if(n===nr||n===ir||n===rr||n===sr)if(a===te)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===nr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ir)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===rr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===nr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ir)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===rr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cs||n===ds||n===hs||n===fs)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===cs)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ds)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hs)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fs)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===us||n===ps||n===ms)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===us||n===ps)return a===te?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ms)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gs||n===_s||n===xs||n===bs||n===vs||n===ys||n===Ms||n===Ss||n===Es||n===Ts||n===$s||n===As||n===ws||n===Rs)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===gs)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_s)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xs)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bs)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vs)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ys)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ms)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ss)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Es)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ts)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$s)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===As)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ws)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rs)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ar||n===Cs||n===Ps)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===ar)return a===te?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cs)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ps)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vo||n===Is||n===Ls||n===Ds)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===ar)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Is)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ls)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ds)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ai?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Xu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yu=`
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

}`;class Ku{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const r=new Ee,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new xe({vertexShader:Xu,fragmentShader:Yu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ke(new $i(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ju extends hi{constructor(t,e){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,m=null,x=null;const v=new Ku,p=e.getContextAttributes();let d=null,$=null;const E=[],M=[],L=new zt;let C=null;const A=new Le;A.viewport=new se;const D=new Le;D.viewport=new se;const y=[A,D],b=new gc;let w=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let V=E[U];return V===void 0&&(V=new Or,E[U]=V),V.getTargetRaySpace()},this.getControllerGrip=function(U){let V=E[U];return V===void 0&&(V=new Or,E[U]=V),V.getGripSpace()},this.getHand=function(U){let V=E[U];return V===void 0&&(V=new Or,E[U]=V),V.getHandSpace()};function H(U){const V=M.indexOf(U.inputSource);if(V===-1)return;const et=E[V];et!==void 0&&(et.update(U.inputSource,U.frame,c||a),et.dispatchEvent({type:U.type,data:U.inputSource}))}function Y(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",Q);for(let U=0;U<E.length;U++){const V=M[U];V!==null&&(M[U]=null,E[U].disconnect(V))}w=null,W=null,v.reset(),t.setRenderTarget(d),m=null,u=null,f=null,r=null,$=null,at.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){s=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(U){if(r=U,r!==null){if(d=t.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",Q),p.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(L),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let et=null,Z=null,ct=null;p.depth&&(ct=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=p.stencil?oi:ei,Z=p.stencil?ai:Un);const gt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:s};f=new XRWebGLBinding(r,e),u=f.createProjectionLayer(gt),r.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),$=new Ve(u.textureWidth,u.textureHeight,{format:ze,type:cn,depthTexture:new Do(u.textureWidth,u.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const et={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,e,et),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),$=new Ve(m.framebufferWidth,m.framebufferHeight,{format:ze,type:cn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}$.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),at.setContext(r),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Q(U){for(let V=0;V<U.removed.length;V++){const et=U.removed[V],Z=M.indexOf(et);Z>=0&&(M[Z]=null,E[Z].disconnect(et))}for(let V=0;V<U.added.length;V++){const et=U.added[V];let Z=M.indexOf(et);if(Z===-1){for(let gt=0;gt<E.length;gt++)if(gt>=M.length){M.push(et),Z=gt;break}else if(M[gt]===null){M[gt]=et,Z=gt;break}if(Z===-1)break}const ct=E[Z];ct&&ct.connect(et)}}const q=new O,J=new O;function k(U,V,et){q.setFromMatrixPosition(V.matrixWorld),J.setFromMatrixPosition(et.matrixWorld);const Z=q.distanceTo(J),ct=V.projectionMatrix.elements,gt=et.projectionMatrix.elements,mt=ct[14]/(ct[10]-1),Ot=ct[14]/(ct[10]+1),kt=(ct[9]+1)/ct[5],At=(ct[9]-1)/ct[5],T=(ct[8]-1)/ct[0],Jt=(gt[8]+1)/gt[0],Rt=mt*T,Dt=mt*Jt,Mt=Z/(-T+Jt),Xt=Mt*-T;if(V.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Xt),U.translateZ(Mt),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),ct[10]===-1)U.projectionMatrix.copy(V.projectionMatrix),U.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{const St=mt+Mt,S=Ot+Mt,g=Rt-Xt,B=Dt+(Z-Xt),K=kt*Ot/S*St,nt=At*Ot/S*St;U.projectionMatrix.makePerspective(g,B,K,nt,St,S),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function ot(U,V){V===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(V.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(r===null)return;let V=U.near,et=U.far;v.texture!==null&&(v.depthNear>0&&(V=v.depthNear),v.depthFar>0&&(et=v.depthFar)),b.near=D.near=A.near=V,b.far=D.far=A.far=et,(w!==b.near||W!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),w=b.near,W=b.far),A.layers.mask=U.layers.mask|2,D.layers.mask=U.layers.mask|4,b.layers.mask=A.layers.mask|D.layers.mask;const Z=U.parent,ct=b.cameras;ot(b,Z);for(let gt=0;gt<ct.length;gt++)ot(ct[gt],Z);ct.length===2?k(b,A,D):b.projectionMatrix.copy(A.projectionMatrix),N(U,b,Z)};function N(U,V,et){et===null?U.matrix.copy(V.matrixWorld):(U.matrix.copy(et.matrixWorld),U.matrix.invert(),U.matrix.multiply(V.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(V.projectionMatrix),U.projectionMatrixInverse.copy(V.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Us*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(U){l=U,u!==null&&(u.fixedFoveation=U),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=U)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let tt=null;function it(U,V){if(h=V.getViewerPose(c||a),x=V,h!==null){const et=h.views;m!==null&&(t.setRenderTargetFramebuffer($,m.framebuffer),t.setRenderTarget($));let Z=!1;et.length!==b.cameras.length&&(b.cameras.length=0,Z=!0);for(let mt=0;mt<et.length;mt++){const Ot=et[mt];let kt=null;if(m!==null)kt=m.getViewport(Ot);else{const T=f.getViewSubImage(u,Ot);kt=T.viewport,mt===0&&(t.setRenderTargetTextures($,T.colorTexture,u.ignoreDepthValues?void 0:T.depthStencilTexture),t.setRenderTarget($))}let At=y[mt];At===void 0&&(At=new Le,At.layers.enable(mt),At.viewport=new se,y[mt]=At),At.matrix.fromArray(Ot.transform.matrix),At.matrix.decompose(At.position,At.quaternion,At.scale),At.projectionMatrix.fromArray(Ot.projectionMatrix),At.projectionMatrixInverse.copy(At.projectionMatrix).invert(),At.viewport.set(kt.x,kt.y,kt.width,kt.height),mt===0&&(b.matrix.copy(At.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Z===!0&&b.cameras.push(At)}const ct=r.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&f){const mt=f.getDepthInformation(et[0]);mt&&mt.isValid&&mt.texture&&v.init(t,mt,r.renderState)}}for(let et=0;et<E.length;et++){const Z=M[et],ct=E[et];Z!==null&&ct!==void 0&&ct.update(Z,V,c||a)}tt&&tt(U,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),x=null}const at=new No;at.setAnimationLoop(it),this.setAnimationLoop=function(U){tt=U},this.dispose=function(){}}}const An=new dn,Qu=new ae;function Zu(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Ro(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function r(p,d,$,E,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(p,d):d.isMeshToonMaterial?(s(p,d),f(p,d)):d.isMeshPhongMaterial?(s(p,d),h(p,d)):d.isMeshStandardMaterial?(s(p,d),u(p,d),d.isMeshPhysicalMaterial&&m(p,d,M)):d.isMeshMatcapMaterial?(s(p,d),x(p,d)):d.isMeshDepthMaterial?s(p,d):d.isMeshDistanceMaterial?(s(p,d),v(p,d)):d.isMeshNormalMaterial?s(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?l(p,d,$,E):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Se&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Se&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const $=t.get(d),E=$.envMap,M=$.envMapRotation;E&&(p.envMap.value=E,An.copy(M),An.x*=-1,An.y*=-1,An.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(An.y*=-1,An.z*=-1),p.envMapRotation.value.setFromMatrix4(Qu.makeRotationFromEuler(An)),p.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,$,E){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*$,p.scale.value=E*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,$){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Se&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=$.texture,p.transmissionSamplerSize.value.set($.width,$.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,d){d.matcap&&(p.matcap.value=d.matcap)}function v(p,d){const $=t.get(d).light;p.referencePosition.value.setFromMatrixPosition($.matrixWorld),p.nearDistance.value=$.shadow.camera.near,p.farDistance.value=$.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Ju(i,t,e,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l($,E){const M=E.program;n.uniformBlockBinding($,M)}function c($,E){let M=r[$.id];M===void 0&&(x($),M=h($),r[$.id]=M,$.addEventListener("dispose",p));const L=E.program;n.updateUBOMapping($,L);const C=t.render.frame;s[$.id]!==C&&(u($),s[$.id]=C)}function h($){const E=f();$.__bindingPointIndex=E;const M=i.createBuffer(),L=$.__size,C=$.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,L,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,M),M}function f(){for(let $=0;$<o;$++)if(a.indexOf($)===-1)return a.push($),$;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u($){const E=r[$.id],M=$.uniforms,L=$.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let C=0,A=M.length;C<A;C++){const D=Array.isArray(M[C])?M[C]:[M[C]];for(let y=0,b=D.length;y<b;y++){const w=D[y];if(m(w,C,y,L)===!0){const W=w.__offset,H=Array.isArray(w.value)?w.value:[w.value];let Y=0;for(let Q=0;Q<H.length;Q++){const q=H[Q],J=v(q);typeof q=="number"||typeof q=="boolean"?(w.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,W+Y,w.__data)):q.isMatrix3?(w.__data[0]=q.elements[0],w.__data[1]=q.elements[1],w.__data[2]=q.elements[2],w.__data[3]=0,w.__data[4]=q.elements[3],w.__data[5]=q.elements[4],w.__data[6]=q.elements[5],w.__data[7]=0,w.__data[8]=q.elements[6],w.__data[9]=q.elements[7],w.__data[10]=q.elements[8],w.__data[11]=0):(q.toArray(w.__data,Y),Y+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m($,E,M,L){const C=$.value,A=E+"_"+M;if(L[A]===void 0)return typeof C=="number"||typeof C=="boolean"?L[A]=C:L[A]=C.clone(),!0;{const D=L[A];if(typeof C=="number"||typeof C=="boolean"){if(D!==C)return L[A]=C,!0}else if(D.equals(C)===!1)return D.copy(C),!0}return!1}function x($){const E=$.uniforms;let M=0;const L=16;for(let A=0,D=E.length;A<D;A++){const y=Array.isArray(E[A])?E[A]:[E[A]];for(let b=0,w=y.length;b<w;b++){const W=y[b],H=Array.isArray(W.value)?W.value:[W.value];for(let Y=0,Q=H.length;Y<Q;Y++){const q=H[Y],J=v(q),k=M%L,ot=k%J.boundary,N=k+ot;M+=ot,N!==0&&L-N<J.storage&&(M+=L-N),W.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=M,M+=J.storage}}}const C=M%L;return C>0&&(M+=L-C),$.__size=M,$.__cache={},this}function v($){const E={boundary:0,storage:0};return typeof $=="number"||typeof $=="boolean"?(E.boundary=4,E.storage=4):$.isVector2?(E.boundary=8,E.storage=8):$.isVector3||$.isColor?(E.boundary=16,E.storage=12):$.isVector4?(E.boundary=16,E.storage=16):$.isMatrix3?(E.boundary=48,E.storage=48):$.isMatrix4?(E.boundary=64,E.storage=64):$.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",$),E}function p($){const E=$.target;E.removeEventListener("dispose",p);const M=a.indexOf(E.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function d(){for(const $ in r)i.deleteBuffer(r[$]);a=[],r={},s={}}return{bind:l,update:c,dispose:d}}class tp{constructor(t={}){const{canvas:e=Fl(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const x=new Uint32Array(4),v=new Int32Array(4);let p=null,d=null;const $=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ie,this.toneMapping=xn,this.toneMappingExposure=1;const M=this;let L=!1,C=0,A=0,D=null,y=-1,b=null;const w=new se,W=new se;let H=null;const Y=new Gt(0);let Q=0,q=e.width,J=e.height,k=1,ot=null,N=null;const tt=new se(0,0,q,J),it=new se(0,0,q,J);let at=!1;const U=new Io;let V=!1,et=!1;this.transmissionResolutionScale=1;const Z=new ae,ct=new ae,gt=new O,mt=new se,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let kt=!1;function At(){return D===null?k:1}let T=n;function Jt(_,P){return e.getContext(_,P)}try{const _={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Fs}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),T===null){const P="webgl2";if(T=Jt(P,_),T===null)throw Jt(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Rt,Dt,Mt,Xt,St,S,g,B,K,nt,X,Et,ft,xt,Wt,st,bt,wt,Ct,vt,Vt,Nt,ee,R;function dt(){Rt=new df(T),Rt.init(),Nt=new qu(T,Rt),Dt=new nf(T,Rt,t,Nt),Mt=new Gu(T,Rt),Dt.reverseDepthBuffer&&u&&Mt.buffers.depth.setReversed(!0),Xt=new uf(T),St=new Pu,S=new Wu(T,Rt,Mt,St,Dt,Nt,Xt),g=new sf(M),B=new cf(M),K=new xc(T),ee=new tf(T,K),nt=new hf(T,K,Xt,ee),X=new mf(T,nt,K,Xt),Ct=new pf(T,Dt,S),st=new rf(St),Et=new Cu(M,g,B,Rt,Dt,ee,st),ft=new Zu(M,St),xt=new Lu,Wt=new Ou(Rt),wt=new Jh(M,g,B,Mt,X,m,l),bt=new Hu(M,X,Dt),R=new Ju(T,Xt,Dt,Mt),vt=new ef(T,Rt,Xt),Vt=new ff(T,Rt,Xt),Xt.programs=Et.programs,M.capabilities=Dt,M.extensions=Rt,M.properties=St,M.renderLists=xt,M.shadowMap=bt,M.state=Mt,M.info=Xt}dt();const G=new ju(M,T);this.xr=G,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const _=Rt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){const _=Rt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(_){_!==void 0&&(k=_,this.setSize(q,J,!1))},this.getSize=function(_){return _.set(q,J)},this.setSize=function(_,P,F=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=_,J=P,e.width=Math.floor(_*k),e.height=Math.floor(P*k),F===!0&&(e.style.width=_+"px",e.style.height=P+"px"),this.setViewport(0,0,_,P)},this.getDrawingBufferSize=function(_){return _.set(q*k,J*k).floor()},this.setDrawingBufferSize=function(_,P,F){q=_,J=P,k=F,e.width=Math.floor(_*F),e.height=Math.floor(P*F),this.setViewport(0,0,_,P)},this.getCurrentViewport=function(_){return _.copy(w)},this.getViewport=function(_){return _.copy(tt)},this.setViewport=function(_,P,F,z){_.isVector4?tt.set(_.x,_.y,_.z,_.w):tt.set(_,P,F,z),Mt.viewport(w.copy(tt).multiplyScalar(k).round())},this.getScissor=function(_){return _.copy(it)},this.setScissor=function(_,P,F,z){_.isVector4?it.set(_.x,_.y,_.z,_.w):it.set(_,P,F,z),Mt.scissor(W.copy(it).multiplyScalar(k).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(_){Mt.setScissorTest(at=_)},this.setOpaqueSort=function(_){ot=_},this.setTransparentSort=function(_){N=_},this.getClearColor=function(_){return _.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(_=!0,P=!0,F=!0){let z=0;if(_){let I=!1;if(D!==null){const rt=D.texture.format;I=rt===Gs||rt===Vs||rt===Hs}if(I){const rt=D.texture.type,ht=rt===cn||rt===Un||rt===vi||rt===ai||rt===zs||rt===ks,_t=wt.getClearColor(),yt=wt.getClearAlpha(),Pt=_t.r,Lt=_t.g,Tt=_t.b;ht?(x[0]=Pt,x[1]=Lt,x[2]=Tt,x[3]=yt,T.clearBufferuiv(T.COLOR,0,x)):(v[0]=Pt,v[1]=Lt,v[2]=Tt,v[3]=yt,T.clearBufferiv(T.COLOR,0,v))}else z|=T.COLOR_BUFFER_BIT}P&&(z|=T.DEPTH_BUFFER_BIT),F&&(z|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),wt.dispose(),xt.dispose(),Wt.dispose(),St.dispose(),g.dispose(),B.dispose(),X.dispose(),ee.dispose(),R.dispose(),Et.dispose(),G.dispose(),G.removeEventListener("sessionstart",Ks),G.removeEventListener("sessionend",js),vn.stop()};function j(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const _=Xt.autoReset,P=bt.enabled,F=bt.autoUpdate,z=bt.needsUpdate,I=bt.type;dt(),Xt.autoReset=_,bt.enabled=P,bt.autoUpdate=F,bt.needsUpdate=z,bt.type=I}function ut(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Ut(_){const P=_.target;P.removeEventListener("dispose",Ut),ie(P)}function ie(_){me(_),St.remove(_)}function me(_){const P=St.get(_).programs;P!==void 0&&(P.forEach(function(F){Et.releaseProgram(F)}),_.isShaderMaterial&&Et.releaseShaderCache(_))}this.renderBufferDirect=function(_,P,F,z,I,rt){P===null&&(P=Ot);const ht=I.isMesh&&I.matrixWorld.determinant()<0,_t=Go(_,P,F,z,I);Mt.setMaterial(z,ht);let yt=F.index,Pt=1;if(z.wireframe===!0){if(yt=nt.getWireframeAttribute(F),yt===void 0)return;Pt=2}const Lt=F.drawRange,Tt=F.attributes.position;let qt=Lt.start*Pt,jt=(Lt.start+Lt.count)*Pt;rt!==null&&(qt=Math.max(qt,rt.start*Pt),jt=Math.min(jt,(rt.start+rt.count)*Pt)),yt!==null?(qt=Math.max(qt,0),jt=Math.min(jt,yt.count)):Tt!=null&&(qt=Math.max(qt,0),jt=Math.min(jt,Tt.count));const oe=jt-qt;if(oe<0||oe===1/0)return;ee.setup(I,z,_t,F,yt);let re,Yt=vt;if(yt!==null&&(re=K.get(yt),Yt=Vt,Yt.setIndex(re)),I.isMesh)z.wireframe===!0?(Mt.setLineWidth(z.wireframeLinewidth*At()),Yt.setMode(T.LINES)):Yt.setMode(T.TRIANGLES);else if(I.isLine){let $t=z.linewidth;$t===void 0&&($t=1),Mt.setLineWidth($t*At()),I.isLineSegments?Yt.setMode(T.LINES):I.isLineLoop?Yt.setMode(T.LINE_LOOP):Yt.setMode(T.LINE_STRIP)}else I.isPoints?Yt.setMode(T.POINTS):I.isSprite&&Yt.setMode(T.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)wn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Yt.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(Rt.get("WEBGL_multi_draw"))Yt.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{const $t=I._multiDrawStarts,ue=I._multiDrawCounts,Qt=I._multiDrawCount,Ue=yt?K.get(yt).bytesPerElement:1,Bn=St.get(z).currentProgram.getUniforms();for(let $e=0;$e<Qt;$e++)Bn.setValue(T,"_gl_DrawID",$e),Yt.render($t[$e]/Ue,ue[$e])}else if(I.isInstancedMesh)Yt.renderInstances(qt,oe,I.count);else if(F.isInstancedBufferGeometry){const $t=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,ue=Math.min(F.instanceCount,$t);Yt.renderInstances(qt,oe,ue)}else Yt.render(qt,oe)};function Zt(_,P,F){_.transparent===!0&&_.side===Xe&&_.forceSinglePass===!1?(_.side=Se,_.needsUpdate=!0,Ri(_,P,F),_.side=bn,_.needsUpdate=!0,Ri(_,P,F),_.side=Xe):Ri(_,P,F)}this.compile=function(_,P,F=null){F===null&&(F=_),d=Wt.get(F),d.init(P),E.push(d),F.traverseVisible(function(I){I.isLight&&I.layers.test(P.layers)&&(d.pushLight(I),I.castShadow&&d.pushShadow(I))}),_!==F&&_.traverseVisible(function(I){I.isLight&&I.layers.test(P.layers)&&(d.pushLight(I),I.castShadow&&d.pushShadow(I))}),d.setupLights();const z=new Set;return _.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;const rt=I.material;if(rt)if(Array.isArray(rt))for(let ht=0;ht<rt.length;ht++){const _t=rt[ht];Zt(_t,F,I),z.add(_t)}else Zt(rt,F,I),z.add(rt)}),d=E.pop(),z},this.compileAsync=function(_,P,F=null){const z=this.compile(_,P,F);return new Promise(I=>{function rt(){if(z.forEach(function(ht){St.get(ht).currentProgram.isReady()&&z.delete(ht)}),z.size===0){I(_);return}setTimeout(rt,10)}Rt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let De=null;function Ke(_){De&&De(_)}function Ks(){vn.stop()}function js(){vn.start()}const vn=new No;vn.setAnimationLoop(Ke),typeof self<"u"&&vn.setContext(self),this.setAnimationLoop=function(_){De=_,G.setAnimationLoop(_),_===null?vn.stop():vn.start()},G.addEventListener("sessionstart",Ks),G.addEventListener("sessionend",js),this.render=function(_,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(P),P=G.getCamera()),_.isScene===!0&&_.onBeforeRender(M,_,P,D),d=Wt.get(_,E.length),d.init(P),E.push(d),ct.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),U.setFromProjectionMatrix(ct),et=this.localClippingEnabled,V=st.init(this.clippingPlanes,et),p=xt.get(_,$.length),p.init(),$.push(p),G.enabled===!0&&G.isPresenting===!0){const rt=M.xr.getDepthSensingMesh();rt!==null&&mr(rt,P,-1/0,M.sortObjects)}mr(_,P,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(ot,N),kt=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,kt&&wt.addToRenderList(p,_),this.info.render.frame++,V===!0&&st.beginShadows();const F=d.state.shadowsArray;bt.render(F,_,P),V===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=p.opaque,I=p.transmissive;if(d.setupLights(),P.isArrayCamera){const rt=P.cameras;if(I.length>0)for(let ht=0,_t=rt.length;ht<_t;ht++){const yt=rt[ht];Zs(z,I,_,yt)}kt&&wt.render(_);for(let ht=0,_t=rt.length;ht<_t;ht++){const yt=rt[ht];Qs(p,_,yt,yt.viewport)}}else I.length>0&&Zs(z,I,_,P),kt&&wt.render(_),Qs(p,_,P);D!==null&&A===0&&(S.updateMultisampleRenderTarget(D),S.updateRenderTargetMipmap(D)),_.isScene===!0&&_.onAfterRender(M,_,P),ee.resetDefaultState(),y=-1,b=null,E.pop(),E.length>0?(d=E[E.length-1],V===!0&&st.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,$.pop(),$.length>0?p=$[$.length-1]:p=null};function mr(_,P,F,z){if(_.visible===!1)return;if(_.layers.test(P.layers)){if(_.isGroup)F=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(P);else if(_.isLight)d.pushLight(_),_.castShadow&&d.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||U.intersectsSprite(_)){z&&mt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(ct);const ht=X.update(_),_t=_.material;_t.visible&&p.push(_,ht,_t,F,mt.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||U.intersectsObject(_))){const ht=X.update(_),_t=_.material;if(z&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),mt.copy(_.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),mt.copy(ht.boundingSphere.center)),mt.applyMatrix4(_.matrixWorld).applyMatrix4(ct)),Array.isArray(_t)){const yt=ht.groups;for(let Pt=0,Lt=yt.length;Pt<Lt;Pt++){const Tt=yt[Pt],qt=_t[Tt.materialIndex];qt&&qt.visible&&p.push(_,ht,qt,F,mt.z,Tt)}}else _t.visible&&p.push(_,ht,_t,F,mt.z,null)}}const rt=_.children;for(let ht=0,_t=rt.length;ht<_t;ht++)mr(rt[ht],P,F,z)}function Qs(_,P,F,z){const I=_.opaque,rt=_.transmissive,ht=_.transparent;d.setupLightsView(F),V===!0&&st.setGlobalState(M.clippingPlanes,F),z&&Mt.viewport(w.copy(z)),I.length>0&&wi(I,P,F),rt.length>0&&wi(rt,P,F),ht.length>0&&wi(ht,P,F),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Zs(_,P,F,z){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[z.id]===void 0&&(d.state.transmissionRenderTarget[z.id]=new Ve(1,1,{generateMipmaps:!0,type:Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float")?an:cn,minFilter:Dn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));const rt=d.state.transmissionRenderTarget[z.id],ht=z.viewport||w;rt.setSize(ht.z*M.transmissionResolutionScale,ht.w*M.transmissionResolutionScale);const _t=M.getRenderTarget();M.setRenderTarget(rt),M.getClearColor(Y),Q=M.getClearAlpha(),Q<1&&M.setClearColor(16777215,.5),M.clear(),kt&&wt.render(F);const yt=M.toneMapping;M.toneMapping=xn;const Pt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),d.setupLightsView(z),V===!0&&st.setGlobalState(M.clippingPlanes,z),wi(_,F,z),S.updateMultisampleRenderTarget(rt),S.updateRenderTargetMipmap(rt),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let Tt=0,qt=P.length;Tt<qt;Tt++){const jt=P[Tt],oe=jt.object,re=jt.geometry,Yt=jt.material,$t=jt.group;if(Yt.side===Xe&&oe.layers.test(z.layers)){const ue=Yt.side;Yt.side=Se,Yt.needsUpdate=!0,Js(oe,F,z,re,Yt,$t),Yt.side=ue,Yt.needsUpdate=!0,Lt=!0}}Lt===!0&&(S.updateMultisampleRenderTarget(rt),S.updateRenderTargetMipmap(rt))}M.setRenderTarget(_t),M.setClearColor(Y,Q),Pt!==void 0&&(z.viewport=Pt),M.toneMapping=yt}function wi(_,P,F){const z=P.isScene===!0?P.overrideMaterial:null;for(let I=0,rt=_.length;I<rt;I++){const ht=_[I],_t=ht.object,yt=ht.geometry,Pt=z===null?ht.material:z,Lt=ht.group;_t.layers.test(F.layers)&&Js(_t,P,F,yt,Pt,Lt)}}function Js(_,P,F,z,I,rt){_.onBeforeRender(M,P,F,z,I,rt),_.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),I.onBeforeRender(M,P,F,z,_,rt),I.transparent===!0&&I.side===Xe&&I.forceSinglePass===!1?(I.side=Se,I.needsUpdate=!0,M.renderBufferDirect(F,P,z,I,_,rt),I.side=bn,I.needsUpdate=!0,M.renderBufferDirect(F,P,z,I,_,rt),I.side=Xe):M.renderBufferDirect(F,P,z,I,_,rt),_.onAfterRender(M,P,F,z,I,rt)}function Ri(_,P,F){P.isScene!==!0&&(P=Ot);const z=St.get(_),I=d.state.lights,rt=d.state.shadowsArray,ht=I.state.version,_t=Et.getParameters(_,I.state,rt,P,F),yt=Et.getProgramCacheKey(_t);let Pt=z.programs;z.environment=_.isMeshStandardMaterial?P.environment:null,z.fog=P.fog,z.envMap=(_.isMeshStandardMaterial?B:g).get(_.envMap||z.environment),z.envMapRotation=z.environment!==null&&_.envMap===null?P.environmentRotation:_.envMapRotation,Pt===void 0&&(_.addEventListener("dispose",Ut),Pt=new Map,z.programs=Pt);let Lt=Pt.get(yt);if(Lt!==void 0){if(z.currentProgram===Lt&&z.lightsStateVersion===ht)return ea(_,_t),Lt}else _t.uniforms=Et.getUniforms(_),_.onBeforeCompile(_t,M),Lt=Et.acquireProgram(_t,yt),Pt.set(yt,Lt),z.uniforms=_t.uniforms;const Tt=z.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Tt.clippingPlanes=st.uniform),ea(_,_t),z.needsLights=qo(_),z.lightsStateVersion=ht,z.needsLights&&(Tt.ambientLightColor.value=I.state.ambient,Tt.lightProbe.value=I.state.probe,Tt.directionalLights.value=I.state.directional,Tt.directionalLightShadows.value=I.state.directionalShadow,Tt.spotLights.value=I.state.spot,Tt.spotLightShadows.value=I.state.spotShadow,Tt.rectAreaLights.value=I.state.rectArea,Tt.ltc_1.value=I.state.rectAreaLTC1,Tt.ltc_2.value=I.state.rectAreaLTC2,Tt.pointLights.value=I.state.point,Tt.pointLightShadows.value=I.state.pointShadow,Tt.hemisphereLights.value=I.state.hemi,Tt.directionalShadowMap.value=I.state.directionalShadowMap,Tt.directionalShadowMatrix.value=I.state.directionalShadowMatrix,Tt.spotShadowMap.value=I.state.spotShadowMap,Tt.spotLightMatrix.value=I.state.spotLightMatrix,Tt.spotLightMap.value=I.state.spotLightMap,Tt.pointShadowMap.value=I.state.pointShadowMap,Tt.pointShadowMatrix.value=I.state.pointShadowMatrix),z.currentProgram=Lt,z.uniformsList=null,Lt}function ta(_){if(_.uniformsList===null){const P=_.currentProgram.getUniforms();_.uniformsList=or.seqWithValue(P.seq,_.uniforms)}return _.uniformsList}function ea(_,P){const F=St.get(_);F.outputColorSpace=P.outputColorSpace,F.batching=P.batching,F.batchingColor=P.batchingColor,F.instancing=P.instancing,F.instancingColor=P.instancingColor,F.instancingMorph=P.instancingMorph,F.skinning=P.skinning,F.morphTargets=P.morphTargets,F.morphNormals=P.morphNormals,F.morphColors=P.morphColors,F.morphTargetsCount=P.morphTargetsCount,F.numClippingPlanes=P.numClippingPlanes,F.numIntersection=P.numClipIntersection,F.vertexAlphas=P.vertexAlphas,F.vertexTangents=P.vertexTangents,F.toneMapping=P.toneMapping}function Go(_,P,F,z,I){P.isScene!==!0&&(P=Ot),S.resetTextureUnits();const rt=P.fog,ht=z.isMeshStandardMaterial?P.environment:null,_t=D===null?M.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:li,yt=(z.isMeshStandardMaterial?B:g).get(z.envMap||ht),Pt=z.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Lt=!!F.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Tt=!!F.morphAttributes.position,qt=!!F.morphAttributes.normal,jt=!!F.morphAttributes.color;let oe=xn;z.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(oe=M.toneMapping);const re=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Yt=re!==void 0?re.length:0,$t=St.get(z),ue=d.state.lights;if(V===!0&&(et===!0||_!==b)){const be=_===b&&z.id===y;st.setState(z,_,be)}let Qt=!1;z.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==ue.state.version||$t.outputColorSpace!==_t||I.isBatchedMesh&&$t.batching===!1||!I.isBatchedMesh&&$t.batching===!0||I.isBatchedMesh&&$t.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&$t.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&$t.instancing===!1||!I.isInstancedMesh&&$t.instancing===!0||I.isSkinnedMesh&&$t.skinning===!1||!I.isSkinnedMesh&&$t.skinning===!0||I.isInstancedMesh&&$t.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&$t.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&$t.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&$t.instancingMorph===!1&&I.morphTexture!==null||$t.envMap!==yt||z.fog===!0&&$t.fog!==rt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==st.numPlanes||$t.numIntersection!==st.numIntersection)||$t.vertexAlphas!==Pt||$t.vertexTangents!==Lt||$t.morphTargets!==Tt||$t.morphNormals!==qt||$t.morphColors!==jt||$t.toneMapping!==oe||$t.morphTargetsCount!==Yt)&&(Qt=!0):(Qt=!0,$t.__version=z.version);let Ue=$t.currentProgram;Qt===!0&&(Ue=Ri(z,P,I));let Bn=!1,$e=!1,ui=!1;const ne=Ue.getUniforms(),Re=$t.uniforms;if(Mt.useProgram(Ue.program)&&(Bn=!0,$e=!0,ui=!0),z.id!==y&&(y=z.id,$e=!0),Bn||b!==_){Mt.buffers.depth.getReversed()?(Z.copy(_.projectionMatrix),zl(Z),kl(Z),ne.setValue(T,"projectionMatrix",Z)):ne.setValue(T,"projectionMatrix",_.projectionMatrix),ne.setValue(T,"viewMatrix",_.matrixWorldInverse);const ye=ne.map.cameraPosition;ye!==void 0&&ye.setValue(T,gt.setFromMatrixPosition(_.matrixWorld)),Dt.logarithmicDepthBuffer&&ne.setValue(T,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ne.setValue(T,"isOrthographic",_.isOrthographicCamera===!0),b!==_&&(b=_,$e=!0,ui=!0)}if(I.isSkinnedMesh){ne.setOptional(T,I,"bindMatrix"),ne.setOptional(T,I,"bindMatrixInverse");const be=I.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),ne.setValue(T,"boneTexture",be.boneTexture,S))}I.isBatchedMesh&&(ne.setOptional(T,I,"batchingTexture"),ne.setValue(T,"batchingTexture",I._matricesTexture,S),ne.setOptional(T,I,"batchingIdTexture"),ne.setValue(T,"batchingIdTexture",I._indirectTexture,S),ne.setOptional(T,I,"batchingColorTexture"),I._colorsTexture!==null&&ne.setValue(T,"batchingColorTexture",I._colorsTexture,S));const Ce=F.morphAttributes;if((Ce.position!==void 0||Ce.normal!==void 0||Ce.color!==void 0)&&Ct.update(I,F,Ue),($e||$t.receiveShadow!==I.receiveShadow)&&($t.receiveShadow=I.receiveShadow,ne.setValue(T,"receiveShadow",I.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Re.envMap.value=yt,Re.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&P.environment!==null&&(Re.envMapIntensity.value=P.environmentIntensity),$e&&(ne.setValue(T,"toneMappingExposure",M.toneMappingExposure),$t.needsLights&&Wo(Re,ui),rt&&z.fog===!0&&ft.refreshFogUniforms(Re,rt),ft.refreshMaterialUniforms(Re,z,k,J,d.state.transmissionRenderTarget[_.id]),or.upload(T,ta($t),Re,S)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(or.upload(T,ta($t),Re,S),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ne.setValue(T,"center",I.center),ne.setValue(T,"modelViewMatrix",I.modelViewMatrix),ne.setValue(T,"normalMatrix",I.normalMatrix),ne.setValue(T,"modelMatrix",I.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const be=z.uniformsGroups;for(let ye=0,gr=be.length;ye<gr;ye++){const yn=be[ye];R.update(yn,Ue),R.bind(yn,Ue)}}return Ue}function Wo(_,P){_.ambientLightColor.needsUpdate=P,_.lightProbe.needsUpdate=P,_.directionalLights.needsUpdate=P,_.directionalLightShadows.needsUpdate=P,_.pointLights.needsUpdate=P,_.pointLightShadows.needsUpdate=P,_.spotLights.needsUpdate=P,_.spotLightShadows.needsUpdate=P,_.rectAreaLights.needsUpdate=P,_.hemisphereLights.needsUpdate=P}function qo(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(_,P,F){St.get(_.texture).__webglTexture=P,St.get(_.depthTexture).__webglTexture=F;const z=St.get(_);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=F===void 0,z.__autoAllocateDepthBuffer||Rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(_,P){const F=St.get(_);F.__webglFramebuffer=P,F.__useDefaultFramebuffer=P===void 0};const Xo=T.createFramebuffer();this.setRenderTarget=function(_,P=0,F=0){D=_,C=P,A=F;let z=!0,I=null,rt=!1,ht=!1;if(_){const yt=St.get(_);if(yt.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(T.FRAMEBUFFER,null),z=!1;else if(yt.__webglFramebuffer===void 0)S.setupRenderTarget(_);else if(yt.__hasExternalTextures)S.rebindTextures(_,St.get(_.texture).__webglTexture,St.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){const Tt=_.depthTexture;if(yt.__boundDepthTexture!==Tt){if(Tt!==null&&St.has(Tt)&&(_.width!==Tt.image.width||_.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(_)}}const Pt=_.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(ht=!0);const Lt=St.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Lt[P])?I=Lt[P][F]:I=Lt[P],rt=!0):_.samples>0&&S.useMultisampledRTT(_)===!1?I=St.get(_).__webglMultisampledFramebuffer:Array.isArray(Lt)?I=Lt[F]:I=Lt,w.copy(_.viewport),W.copy(_.scissor),H=_.scissorTest}else w.copy(tt).multiplyScalar(k).floor(),W.copy(it).multiplyScalar(k).floor(),H=at;if(F!==0&&(I=Xo),Mt.bindFramebuffer(T.FRAMEBUFFER,I)&&z&&Mt.drawBuffers(_,I),Mt.viewport(w),Mt.scissor(W),Mt.setScissorTest(H),rt){const yt=St.get(_.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+P,yt.__webglTexture,F)}else if(ht){const yt=St.get(_.texture),Pt=P;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,yt.__webglTexture,F,Pt)}else if(_!==null&&F!==0){const yt=St.get(_.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,yt.__webglTexture,F)}y=-1},this.readRenderTargetPixels=function(_,P,F,z,I,rt,ht){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=St.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ht!==void 0&&(_t=_t[ht]),_t){Mt.bindFramebuffer(T.FRAMEBUFFER,_t);try{const yt=_.texture,Pt=yt.format,Lt=yt.type;if(!Dt.textureFormatReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=_.width-z&&F>=0&&F<=_.height-I&&T.readPixels(P,F,z,I,Nt.convert(Pt),Nt.convert(Lt),rt)}finally{const yt=D!==null?St.get(D).__webglFramebuffer:null;Mt.bindFramebuffer(T.FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=async function(_,P,F,z,I,rt,ht){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=St.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ht!==void 0&&(_t=_t[ht]),_t){const yt=_.texture,Pt=yt.format,Lt=yt.type;if(!Dt.textureFormatReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(P>=0&&P<=_.width-z&&F>=0&&F<=_.height-I){Mt.bindFramebuffer(T.FRAMEBUFFER,_t);const Tt=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Tt),T.bufferData(T.PIXEL_PACK_BUFFER,rt.byteLength,T.STREAM_READ),T.readPixels(P,F,z,I,Nt.convert(Pt),Nt.convert(Lt),0);const qt=D!==null?St.get(D).__webglFramebuffer:null;Mt.bindFramebuffer(T.FRAMEBUFFER,qt);const jt=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Ol(T,jt,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Tt),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,rt),T.deleteBuffer(Tt),T.deleteSync(jt),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(_,P=null,F=0){_.isTexture!==!0&&(wn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),P=arguments[0]||null,_=arguments[1]);const z=Math.pow(2,-F),I=Math.floor(_.image.width*z),rt=Math.floor(_.image.height*z),ht=P!==null?P.x:0,_t=P!==null?P.y:0;S.setTexture2D(_,0),T.copyTexSubImage2D(T.TEXTURE_2D,F,0,0,ht,_t,I,rt),Mt.unbindTexture()};const Yo=T.createFramebuffer(),Ko=T.createFramebuffer();this.copyTextureToTexture=function(_,P,F=null,z=null,I=0,rt=null){_.isTexture!==!0&&(wn("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,_=arguments[1],P=arguments[2],rt=arguments[3]||0,F=null),rt===null&&(I!==0?(wn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=I,I=0):rt=0);let ht,_t,yt,Pt,Lt,Tt,qt,jt,oe;const re=_.isCompressedTexture?_.mipmaps[rt]:_.image;if(F!==null)ht=F.max.x-F.min.x,_t=F.max.y-F.min.y,yt=F.isBox3?F.max.z-F.min.z:1,Pt=F.min.x,Lt=F.min.y,Tt=F.isBox3?F.min.z:0;else{const Ce=Math.pow(2,-I);ht=Math.floor(re.width*Ce),_t=Math.floor(re.height*Ce),_.isDataArrayTexture?yt=re.depth:_.isData3DTexture?yt=Math.floor(re.depth*Ce):yt=1,Pt=0,Lt=0,Tt=0}z!==null?(qt=z.x,jt=z.y,oe=z.z):(qt=0,jt=0,oe=0);const Yt=Nt.convert(P.format),$t=Nt.convert(P.type);let ue;P.isData3DTexture?(S.setTexture3D(P,0),ue=T.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(S.setTexture2DArray(P,0),ue=T.TEXTURE_2D_ARRAY):(S.setTexture2D(P,0),ue=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,P.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,P.unpackAlignment);const Qt=T.getParameter(T.UNPACK_ROW_LENGTH),Ue=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Bn=T.getParameter(T.UNPACK_SKIP_PIXELS),$e=T.getParameter(T.UNPACK_SKIP_ROWS),ui=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,re.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,re.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Pt),T.pixelStorei(T.UNPACK_SKIP_ROWS,Lt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Tt);const ne=_.isDataArrayTexture||_.isData3DTexture,Re=P.isDataArrayTexture||P.isData3DTexture;if(_.isDepthTexture){const Ce=St.get(_),be=St.get(P),ye=St.get(Ce.__renderTarget),gr=St.get(be.__renderTarget);Mt.bindFramebuffer(T.READ_FRAMEBUFFER,ye.__webglFramebuffer),Mt.bindFramebuffer(T.DRAW_FRAMEBUFFER,gr.__webglFramebuffer);for(let yn=0;yn<yt;yn++)ne&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,St.get(_).__webglTexture,I,Tt+yn),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,St.get(P).__webglTexture,rt,oe+yn)),T.blitFramebuffer(Pt,Lt,ht,_t,qt,jt,ht,_t,T.DEPTH_BUFFER_BIT,T.NEAREST);Mt.bindFramebuffer(T.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(I!==0||_.isRenderTargetTexture||St.has(_)){const Ce=St.get(_),be=St.get(P);Mt.bindFramebuffer(T.READ_FRAMEBUFFER,Yo),Mt.bindFramebuffer(T.DRAW_FRAMEBUFFER,Ko);for(let ye=0;ye<yt;ye++)ne?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ce.__webglTexture,I,Tt+ye):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ce.__webglTexture,I),Re?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,be.__webglTexture,rt,oe+ye):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,be.__webglTexture,rt),I!==0?T.blitFramebuffer(Pt,Lt,ht,_t,qt,jt,ht,_t,T.COLOR_BUFFER_BIT,T.NEAREST):Re?T.copyTexSubImage3D(ue,rt,qt,jt,oe+ye,Pt,Lt,ht,_t):T.copyTexSubImage2D(ue,rt,qt,jt,Pt,Lt,ht,_t);Mt.bindFramebuffer(T.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Re?_.isDataTexture||_.isData3DTexture?T.texSubImage3D(ue,rt,qt,jt,oe,ht,_t,yt,Yt,$t,re.data):P.isCompressedArrayTexture?T.compressedTexSubImage3D(ue,rt,qt,jt,oe,ht,_t,yt,Yt,re.data):T.texSubImage3D(ue,rt,qt,jt,oe,ht,_t,yt,Yt,$t,re):_.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,rt,qt,jt,ht,_t,Yt,$t,re.data):_.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,rt,qt,jt,re.width,re.height,Yt,re.data):T.texSubImage2D(T.TEXTURE_2D,rt,qt,jt,ht,_t,Yt,$t,re);T.pixelStorei(T.UNPACK_ROW_LENGTH,Qt),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Ue),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Bn),T.pixelStorei(T.UNPACK_SKIP_ROWS,$e),T.pixelStorei(T.UNPACK_SKIP_IMAGES,ui),rt===0&&P.generateMipmaps&&T.generateMipmap(ue),Mt.unbindTexture()},this.copyTextureToTexture3D=function(_,P,F=null,z=null,I=0){return _.isTexture!==!0&&(wn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,z=arguments[1]||null,_=arguments[2],P=arguments[3],I=arguments[4]||0),wn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(_,P,F,z,I)},this.initRenderTarget=function(_){St.get(_).__webglFramebuffer===void 0&&S.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?S.setTextureCube(_,0):_.isData3DTexture?S.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?S.setTexture2DArray(_,0):S.setTexture2D(_,0),Mt.unbindTexture()},this.resetState=function(){C=0,A=0,D=null,Mt.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}}const Ho={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ai{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ep=new Uo(-1,1,1,-1,0,1);class np extends Ge{constructor(){super(),this.setAttribute("position",new ln([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ln([0,2,0,0,2,0],2))}}const ip=new np;class Vo{constructor(t){this._mesh=new ke(ip,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,ep)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class rp extends Ai{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof xe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=hr.clone(t.uniforms),this.material=new xe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Vo(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class to extends Ai{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const r=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class sp extends Ai{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class ap{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new zt);this._width=n.width,this._height=n.height,e=new Ve(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:an}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new rp(Ho),this.copyPass.material.blending=sn,this.clock=new Bo}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}to!==void 0&&(a instanceof to?n=!0:a instanceof sp&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new zt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class op extends Ai{constructor(t,e,n=null,r=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Gt}render(t,e,n){const r=t.autoClear;t.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=r}}const lp={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Gt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class di extends Ai{constructor(t,e,n,r){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=r,this.resolution=t!==void 0?new zt(t.x,t.y):new zt(256,256),this.clearColor=new Gt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ve(s,a,{type:an}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const u=new Ve(s,a,{type:an});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const m=new Ve(s,a,{type:an});m.texture.name="UnrealBloomPass.v"+f,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),s=Math.round(s/2),a=Math.round(a/2)}const o=lp;this.highPassUniforms=hr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xe({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new zt(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Ho;this.copyUniforms=hr.clone(h.uniforms),this.blendMaterial=new xe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ti,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Gt,this.oldClearAlpha=1,this.basic=new qs,this.fsQuad=new Vo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),r=Math.round(e/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new zt(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,e,n,r,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=di.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=di.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new xe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new zt(.5,.5)},direction:{value:new zt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new xe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}di.BlurDirectionX=new zt(1,0);di.BlurDirectionY=new zt(0,1);function It(i,t){return i+Math.random()*(t-i)}function ce(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function Xr(i){return .54*Math.sin(i*Math.PI*1.28-.1)-.44*Math.pow(i,1.55)+.16}function eo(i){const t=Math.pow(ce(0,.22,i),.36),e=Math.pow(ce(0,.24,i),.42),n=Math.pow(1-ce(.24,1,i),1.24),r=1-.56*ce(.66,1,i),s=(.28+2.15*t*n)*r,a=.78+.22*ce(.05,.24,i),o=1+.15*Math.sin(ce(.16,.62,i)*Math.PI),l=.36*ce(.72,1,i)+.14*(1-ce(0,.2,i)),c=(.22+1.54*e*Math.pow(1-ce(.28,1,i),1.16))*a*o+l*.55,h=1+.32*Math.sin(ce(.04,.48,i)*Math.PI),f=(.2+1.72*Math.pow(ce(0,.22,i),.46)*Math.pow(1-ce(.28,.98,i),1.44))*h+l*.45;return{halfWidth:s,topHeight:c,bottomHeight:f}}function cp(i,t,e){const n=Math.hypot(i,t,e)||1;return[i/n,t/n,e/n]}function dp(i=28e3){const t=new Float32Array(i*3),e=new Float32Array(i*3),n=new Float32Array(i*3),r=new Float32Array(i*3),s=new Float32Array(i*3),a=new Float32Array(i*4),o=new Float32Array(i*3),l=Math.floor(i*.72),c=Math.floor(i*.14),h=Math.PI*(3-Math.sqrt(5));for(let N=0;N<i;N++){const tt=N*3;let it,at,U;if(N<l){const V=1-2*(N+.5)/l,et=Math.sqrt(Math.max(0,1-V*V)),Z=h*N,ct=5.3+It(-.11,.11);it=ct*et*Math.cos(Z),at=ct*V,U=ct*et*Math.sin(Z)}else if(N<l+c){const V=N%3,et=Math.random()*Math.PI*2,Z=It(5.65,6.85),ct=It(-.12,.12),gt=Z*Math.cos(et),mt=ct,Ot=Z*Math.sin(et),kt=V===0?.18:V===1?.62:-.54,At=V===0?-.12:V===1?.44:.48,T=Math.cos(kt),Jt=Math.sin(kt),Rt=mt*T-Ot*Jt,Dt=mt*Jt+Ot*T,Mt=Math.cos(At),Xt=Math.sin(At);it=gt*Mt-Rt*Xt,at=gt*Xt+Rt*Mt,U=Dt}else{const V=Math.random()*Math.PI*2,et=Math.acos(2*Math.random()-1),Z=3.7*Math.pow(Math.random(),.72);it=Z*Math.sin(et)*Math.cos(V),at=Z*Math.cos(et),U=Z*Math.sin(et)*Math.sin(V)}o[tt]=it,o[tt+1]=at,o[tt+2]=U}const f=new Uint32Array(i);for(let N=0;N<i;N++)f[N]=N;for(let N=i-1;N>0;N--){const tt=Math.floor(Math.random()*(N+1)),it=f[N];f[N]=f[tt],f[tt]=it}const u=Math.floor(i*.55),m=Math.floor(i*.17),x=Math.floor(i*.135),v=Math.floor(i*.025),p=i-u-m-x-v;let d=0;const $=(N,tt,it,at,U,V,et,Z,ct=1)=>{if(d>=i)return;const gt=d*3,mt=d*4;r[gt]=N,r[gt+1]=tt,r[gt+2]=it;const[Ot,kt,At]=cp(at,U,V);s[gt]=Ot,s[gt+1]=kt,s[gt+2]=At;const T=Math.random()*Math.PI*2,Jt=Math.acos(2*Math.random()-1),Rt=It(16,48);t[gt]=Rt*Math.sin(Jt)*Math.cos(T),t[gt+1]=Rt*Math.cos(Jt)*.72,t[gt+2]=Rt*Math.sin(Jt)*Math.sin(T);const Dt=f[d]*3;e[gt]=o[Dt],e[gt+1]=o[Dt+1],e[gt+2]=o[Dt+2];const Mt=Math.random()*Math.PI*2,Xt=Math.acos(2*Math.random()-1),St=It(10.5,25)*(Z>.8?1.3:1);n[gt]=Math.sin(Xt)*Math.cos(Mt)*St,n[gt+1]=Math.cos(Xt)*St,n[gt+2]=Math.sin(Xt)*Math.sin(Mt)*St,a[mt]=ct*It(.7,1.35),a[mt+1]=Math.random()*Math.PI*2,a[mt+2]=et,a[mt+3]=Z,d++},E=19,M=(N,tt,it)=>{const at=(.5-N)*E,U=Xr(N),{halfWidth:V,topHeight:et,bottomHeight:Z}=eo(N),ct=Math.cos(tt),gt=Math.sin(tt),mt=gt>=0?et:Z;let Ot=U+gt*mt*it;const kt=ct*V*it;N<.14&&gt>0&&(Ot-=(.14-N)*.75*gt);const At=gt/Math.max(mt,.15),T=ct/Math.max(V,.15),Jt=N<.2?(.2-N)*1.6:-(N-.35)*.35;return{x:at,y:Ot,z:kt,nx:Jt,ny:At,nz:T}},L=560,C=80,A=2600,D=2800,y=u-L-C-A-D;for(let N=0;N<L;N++){const tt=It(.008,.245),it=N%2===0?1:-1,at=-.09*Math.sin(ce(.008,.24,tt)*Math.PI*1.3)+.04,U=it>0?at+It(-.016,.016):Math.PI-at+It(-.016,.016),V=M(tt,U,1.005);$(V.x,V.y,V.z,V.nx,V.ny,V.nz,It(1.02,1.32),.5,1.1)}for(let N=0;N<C;N++){const tt=N%2===0?1:-1,it=.22+It(-.014,.014),at=tt>0?.12+It(-.025,.025):Math.PI-.12+It(-.025,.025),U=M(it,at,1.02);$(U.x,U.y,U.z,U.nx,U.ny,U.nz,It(1.15,1.38),.5,1.14)}const b=18;for(let N=0;N<A;N++){const it=N%b/(b-1)*2-1,at=It(.03,.5),U=.9-.22*ce(.32,.5,at),V=-Math.PI*.5+it*U+It(-.008,.008),et=M(at,V,1.004),Z=ce(.03,.08,at)*(1-ce(.42,.5,at)),ct=It(.84,1.15)*(.65+.35*Z);$(et.x,et.y,et.z,et.nx,et.ny,et.nz,ct,.5,.96)}const w=22;for(let N=0;N<D;N++){const tt=N%w,it=Math.pow(Math.random(),.88),U=tt/w*Math.PI*2+It(-.012,.012),V=M(it,U,1.003),et=Math.sin(U)>.7?1.12:.94;$(V.x,V.y,V.z,V.nx,V.ny,V.nz,It(.76,1.06)*et,.5,.92)}for(let N=0;N<y;N++){const tt=Math.pow(Math.random(),.88),it=Math.random()*Math.PI*2,at=Math.random()<.1,U=at?Math.pow(Math.random(),.55)*.9:It(.97,1.01),V=M(tt,it,U),et=Math.sin(it);let Z=at?It(.26,.42):It(.55,.92);!at&&Math.abs(et)>.9&&(Z=Math.max(Z,It(.88,1.14))),$(V.x,V.y,V.z,V.nx,V.ny,V.nz,Z,0,at?.85:1)}const W=Math.floor(m/2),H={1:null,[-1]:null};for(const N of[-1,1]){const tt=(it,at)=>{const et=N*1.48,Z=5.45,ct=1+.42*(1-ce(0,.18,it)),gt=-it*2.85-Math.pow(it,2)*1.55,mt=-it*1.12-Math.sin(it*Math.PI)*.62,Ot=N*(it*Z),kt=(1.22*(1-Math.pow(it,1.35))+.08*(1-Math.pow(it,2.5)))*ct*ce(0,.06,it+.04),At=at>.62?Math.sin(it*Math.PI*9)*.085*(1-it*.5):0,T=3.5+gt+at*kt*.62+At,Jt=et+Ot+N*at*kt*.1,Rt=(1-at*at)*.2*(1-it*.78),Dt=It(-Rt,Rt),Mt=-.82+mt+Dt+at*.08;return{x:T,y:Mt,z:Jt,yOffset:Dt}};H[N]=tt(1,0);for(let it=0;it<W;it++){const at=it<W*.22,U=Math.pow(Math.random(),.85),V=at?Math.random()<.72?It(.8,1):It(-1,-.82):It(-1,1),{x:et,y:Z,z:ct,yOffset:gt}=tt(U,V),mt=gt>=0?1:-1,Ot=at||U>.88?It(1.04,1.32):It(.66,.96);$(et,Z,ct,-.12,mt*.95,N*.25,Ot,.5,at?1.06:.92)}}const Y=(N,tt,it)=>{const U=Xr(.99),V=4.35,et=-8.95-Math.pow(N,1.18)*2.55+Math.sin(N*Math.PI)*.28,Z=(1-ce(0,.16,N))*.66,gt=(2.05*Math.sin(Math.pow(N,.72)*Math.PI)+.14*(1-Math.pow(N,2)))*(1-Z),mt=et-gt,Ot=et+tt*(mt-et),kt=it*(.05+N*V),At=Math.pow(N,1.8)*.42-tt*.14,T=Math.sin(tt*Math.PI)*.16*(1-N*.8),Jt=It(-T,T),Rt=U+At+Jt;return{x:Ot,y:Rt,z:kt,yOffset:Jt}};for(let N=0;N<x;N++){const tt=N%2===0?1:-1,it=N<x*.26,at=Math.pow(Math.random(),.78);let U=Math.random();it&&(Math.random()<.65?U=Math.random()<.55?It(0,.08):It(.92,1):U=(Math.floor(Math.random()*6)+1)/7+It(-.015,.015));const{x:V,y:et,z:Z,yOffset:ct}=Y(at,U,tt),gt=ct>=0?1:-1,mt=U<.1||U>.9||at>.86?It(1.04,1.3):It(.72,1);$(V,et,Z,-.1,gt*.96,tt*.2,mt,.5,it?1.04:.92)}for(let N=0;N<v;N++){const tt=Math.pow(Math.random(),.85),it=Math.random(),at=.67,U=(.5-at)*E,{topHeight:V}=eo(at),et=Xr(at)+V*.9,Z=1.05,ct=Math.pow(tt,1.48)*1.25,gt=1+.55*(1-ce(0,.22,tt)),mt=1.42*(1-tt*.86)*gt,Ot=U-ct-it*mt+.45*(1-tt),kt=et+tt*Z,At=.13*(1-tt*.78)*Math.sin(it*Math.PI),T=It(-At,At),Jt=it<.14||tt>.82?It(1.05,1.28):It(.82,1.08);$(Ot,kt,T,.05,.25,T>=0?1:-1,Jt,.5,.95)}const Q=Math.floor(p*.28),q=p-Q,J=Y(1,.5,1),k=Y(1,.5,-1),ot=[H[1],H[-1],J,k];for(let N=0;N<Q;N++){const tt=ot[N%ot.length],it=Math.random(),at=it*5.2+N%2*Math.PI,U=.06+it*.55,V=tt.x-it*7.2,et=tt.y+Math.sin(at)*U+it*.25,Z=tt.z+Math.cos(at)*U,ct=It(.36,.68)*(1-it*.58);$(V,et,Z,0,1,0,ct,1,It(.55,.9))}for(let N=0;N<q;N++){const tt=It(-20,17),it=It(-10.5,10.5),at=It(-15,15),V=Math.hypot(tt*.42,it,at)<5.2?1.85:1;$(tt,it*V,at*V,0,1,0,It(.28,.72),1,It(.5,1.05))}return{count:d,scatterPos:t,spherePos:e,explodeDir:n,whalePos:r,whaleNormal:s,randomData:a}}const hp=`
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uGather;
  uniform float uSphereSpin;
  uniform float uSwell;
  uniform float uCollapse;
  uniform float uPostExplode;
  uniform float uWhaleMorph;
  uniform float uSwim;
  uniform float uFlash;

  attribute vec3 aSpherePos;
  attribute vec3 aExplodeDir;
  attribute vec3 aWhalePos;
  attribute vec3 aNormal;
  attribute vec4 aRandom; // x: size, y: phase, z: brightness, w: partType

  varying float vAlpha;
  varying float vBrightness;
  varying float vPartType;
  varying float vFlash;
  varying float vFresnel;
  varying float vMorph;

  mat2 rot2D(float a) {
    float s = sin(a);
    float c = cos(a);
    return mat2(c, -s, s, c);
  }

  void main() {
    float sizeFactor = aRandom.x;
    float phase = aRandom.y;
    float brightness = aRandom.z;
    float partType = aRandom.w;

    // --- PHASE 1: Scatter -> Keplerian Vortex Sphere ---
    vec3 scattered = position;
    scattered.x += sin(uTime * 0.55 + phase) * 0.55;
    scattered.y += cos(uTime * 0.48 + phase * 1.3) * 0.55;
    scattered.z += sin(uTime * 0.42 + phase * 0.7) * 0.55;

    float localGather = clamp((uGather * 1.24) - (phase / 6.28318) * 0.24, 0.0, 1.0);
    float gEase = localGather * localGather * (3.0 - 2.0 * localGather);

    vec3 sphereTarget = aSpherePos;
    float rSphere = length(sphereTarget);
    // Keplerian differential swirl: inner particles whip faster than outer halo
    float keplerBoost = (1.0 - gEase) * (2.2 + 2.4 / (0.35 + rSphere * 0.18));
    float spinAngle = uSphereSpin + keplerBoost + uCollapse * 4.2;

    vec3 posPhase1 = mix(scattered, sphereTarget, gEase);
    float swirlWeight = 1.0 - uPostExplode;
    if (swirlWeight > 0.001) {
      vec3 spun = posPhase1;
      spun.xz = rot2D(spinAngle * swirlWeight) * spun.xz;
      spun.xy = rot2D(spinAngle * 0.26 * swirlWeight) * spun.xy;
      posPhase1 = spun;
    }

    // --- PHASE 2: Anticipation Swell + Rapid Singularity Implosion ---
    float collapseScale = mix(1.0 + uSwell * 0.055, 0.015, uCollapse);
    vec3 collapsedPos = posPhase1 * collapseScale;

    // --- PHASE 3: 3D Cubic Bezier Burst Convergence -> Whale ---
    // Head-to-tail stagger so the whale weaves from rostrum to tail fluke
    float headToTail = clamp((9.6 - aWhalePos.x) / 22.0, 0.0, 1.0);
    float morphStagger = headToTail * 0.14 + (phase / 6.28318) * 0.10;
    float localMorph = clamp((uWhaleMorph * 1.24) - morphStagger, 0.0, 1.0);
    float mEase = 1.0 - pow(1.0 - localMorph, 3.0);

    // Animated swimming whale target position & normal
    vec3 whale = aWhalePos;
    vec3 localNormal = aNormal;
    if (uSwim > 0.001) {
      if (partType < 0.85) {
        float bodyT = clamp((9.5 - whale.x) / 21.0, 0.0, 1.0);
        float wavePhase = uTime * 1.45 - bodyT * 3.25;
        float undulation = sin(wavePhase) * pow(bodyT, 1.65) * 1.35;
        whale.y += undulation * uSwim;
        // Gentle breathing heave
        whale.y += sin(uTime * 0.78) * 0.32 * uSwim;
        // Graceful pectoral wingtip banking
        float finTip = smoothstep(2.0, 6.8, abs(whale.z)) * smoothstep(-3.0, 4.0, whale.x);
        whale.y += sin(uTime * 1.45 - 0.75) * finTip * 0.45 * uSwim;
        // Subtle lateral tail sway
        whale.z += cos(uTime * 0.68 - bodyT * 1.3) * 0.20 * bodyT * uSwim;

        // Subtle normal tilt from wave slope
        localNormal.y += cos(wavePhase) * 0.18 * bodyT * uSwim;
        localNormal = normalize(localNormal);
      } else {
        // Wake & abyssal stardust drift smoothly backward
        whale.x = mod(whale.x - uTime * 1.05 + 20.0, 37.0) - 20.0;
        whale.y += sin(uTime * 0.85 + phase) * 0.42 * uSwim;
        whale.z += cos(uTime * 0.72 + phase * 1.2) * 0.42 * uSwim;
      }
    }

    vec3 finalPos = collapsedPos;
    if (uPostExplode > 0.5) {
      // Cubic Bezier trajectory: B(0) = P0 = collapsedPos (C0 continuous!)
      // Initial velocity bursts outward along P1, arcs tangentially through P2 into P3 = whale
      vec3 P0 = collapsedPos;
      vec3 P1 = aExplodeDir * 0.92;
      float eLen = length(aExplodeDir);
      vec3 tangentCurl = normalize(cross(aExplodeDir, vec3(0.15, 1.0, 0.25)) + vec3(0.001, 0.002, 0.001));
      vec3 P2 = whale + tangentCurl * (eLen * 0.34) + aExplodeDir * 0.18;
      vec3 P3 = whale;

      float u = 1.0 - mEase;
      float u2 = u * u;
      float t2 = mEase * mEase;
      finalPos = (u2 * u) * P0 + (3.0 * u2 * mEase) * P1 + (3.0 * u * t2) * P2 + (t2 * mEase) * P3;
    }

    vec4 mvPosition = modelViewMatrix * vec4(finalPos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Fresnel rim calculation in view space
    vec3 viewNormal = normalize(normalMatrix * localNormal);
    vec3 viewDir = normalize(-mvPosition.xyz);
    vFresnel = pow(1.0 - clamp(abs(dot(viewNormal, viewDir)), 0.0, 1.0), 1.55);

    // Perspective point size
    float twinkle = 0.85 + 0.15 * sin(uTime * 2.2 + phase * 3.1);
    float baseSize = mix(22.0, 32.0, brightness) * sizeFactor * twinkle;
    baseSize *= (1.0 + uFlash * 0.58 + uSwell * 0.2);
    if (partType > 0.85) {
      baseSize *= mix(1.0, 0.64, mEase);
    }

    float dist = max(-mvPosition.z, 1.0);
    gl_PointSize = clamp((baseSize * uPixelRatio) / dist, 1.15, 38.0);

    float depthAlpha = smoothstep(80.0, 12.0, dist);
    vAlpha = depthAlpha * (partType > 0.85 ? mix(0.8, 0.44, mEase) : 0.96);
    vBrightness = brightness * twinkle;
    vPartType = partType;
    vFlash = uFlash;
    vMorph = mEase * uPostExplode;
  }
`,fp=`
  varying float vAlpha;
  varying float vBrightness;
  varying float vPartType;
  varying float vFlash;
  varying float vFresnel;
  varying float vMorph;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Crisp diamond-white core + silky bioluminescent halo
    float core = exp(-d * d * 32.0);
    float halo = exp(-d * d * 7.8);
    float intensity = core * 1.18 + halo * 0.48;

    // Fresnel silhouette modulation on body surface so interior never blows out flat
    float isBodySkin = 1.0 - step(0.35, vPartType);
    float fresnelWeight = mix(1.0, 0.48 + 0.85 * vFresnel, vMorph * isBodySkin);

    vec3 pureWhite = vec3(1.0, 1.0, 1.0);
    vec3 celestialTint = vPartType > 0.35
      ? vec3(0.56, 0.82, 1.0)
      : vec3(0.76, 0.90, 1.0);

    vec3 color = mix(celestialTint, pureWhite, clamp(core * 1.25 + vFlash * 0.6, 0.0, 1.0));
    color *= (0.78 + vBrightness * 0.52 + vFlash * 0.85) * fresnelWeight;

    float alpha = intensity * vAlpha * (0.58 + vBrightness * 0.34) * mix(1.0, 0.72 + 0.52 * vFresnel, vMorph * isBodySkin);
    gl_FragColor = vec4(color, clamp(alpha, 0.0, 1.0));
  }
`,up=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,pp=`
  uniform float uProgress; // 0 -> 1
  varying vec2 vUv;

  void main() {
    vec2 p = vUv - vec2(0.5);
    float r = length(p) * 2.0;

    // Primary razor shockwave ring
    float ringRadius = uProgress * 0.94;
    float ringWidth = mix(0.025, 0.07, uProgress);
    float ring1 = exp(-pow((r - ringRadius) / ringWidth, 2.0) * 5.5);

    // Secondary trailing harmonic ring
    float ringRadius2 = max(0.0, uProgress * 0.94 - 0.11);
    float ring2 = exp(-pow((r - ringRadius2) / (ringWidth * 1.35), 2.0) * 5.0) * 0.42;

    // Horizontal anamorphic lens-flare streak + central flash
    float anamorphicStreak = exp(-abs(p.y) * 38.0) * exp(-abs(p.x) * 3.6) * (1.0 - smoothstep(0.0, 0.55, uProgress));
    float centerBurst = exp(-r * r * 18.0) * (1.0 - smoothstep(0.0, 0.32, uProgress));

    float fade = 1.0 - smoothstep(0.22, 1.0, uProgress);
    float alpha = (ring1 * 0.82 + ring2 + anamorphicStreak * 0.85 + centerBurst * 1.15) * fade;
    if (alpha < 0.004) discard;

    vec3 col = mix(vec3(0.62, 0.86, 1.0), vec3(1.0, 1.0, 1.0), clamp(ring1 + centerBurst + anamorphicStreak, 0.0, 1.0));
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
  }
`,We=i=>Math.max(0,Math.min(1,i)),no=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,Yr=i=>1-Math.pow(1-i,3),mp=i=>i===0?0:Math.pow(2,10*i-10);class gp{constructor(t,e={}){this.canvas=t,this.callbacks=e,this.width=window.innerWidth,this.height=window.innerHeight,this.pixelRatio=Math.min(window.devicePixelRatio||1,2),this.clock=new Bo,this.elapsed=0,this.timelineTime=0,this.sphereSpinAccum=0,this.currentPhase="scatter",this.introCompleted=!1,this.pointer={x:0,y:0},this.targetPointer={x:0,y:0},this.isDragging=!1,this.dragStart={x:0,y:0},this.orbitOffset={yaw:0,pitch:0},this.targetOrbitOffset={yaw:0,pitch:0},this.dragVelocity={yaw:0,pitch:0},this.autoOrbitYaw=0,this.scrollProgress=0,this._initRenderer(),this._initScene(),this._initParticles(),this._initBackgroundStars(),this._initShockwave(),this._initPostProcessing(),this._bindEvents(),this.rafId=null,this._animate=this._animate.bind(this),this.start()}_initRenderer(){this.renderer=new tp({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(this.width,this.height),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setClearColor(132366,1),this.renderer.toneMapping=lo,this.renderer.toneMappingExposure=1.02}_initScene(){this.scene=new hc,this.scene.fog=new Xs(132366,.0095),this.camera=new Le(46,this.width/this.height,.1,220),this.camera.position.set(0,.5,29),this.camera.lookAt(0,0,0)}_initParticles(){const t=dp(28e3),e=new Ge;e.setAttribute("position",new pe(t.scatterPos,3)),e.setAttribute("aSpherePos",new pe(t.spherePos,3)),e.setAttribute("aExplodeDir",new pe(t.explodeDir,3)),e.setAttribute("aWhalePos",new pe(t.whalePos,3)),e.setAttribute("aNormal",new pe(t.whaleNormal,3)),e.setAttribute("aRandom",new pe(t.randomData,4)),this.uniforms={uTime:{value:0},uPixelRatio:{value:this.pixelRatio},uGather:{value:0},uSphereSpin:{value:0},uSwell:{value:0},uCollapse:{value:0},uPostExplode:{value:0},uWhaleMorph:{value:0},uSwim:{value:0},uFlash:{value:0}};const n=new xe({uniforms:this.uniforms,vertexShader:hp,fragmentShader:fp,transparent:!0,depthWrite:!1,blending:ti});this.whalePoints=new $a(e,n),this.whalePoints.rotation.set(.05,-.18,.07),this.scene.add(this.whalePoints)}_initBackgroundStars(){this.starLayers=[];const t=[{count:950,minR:48,maxR:120,color:9684477,size:.18,opacity:.28},{count:320,minR:52,maxR:115,color:16317180,size:.3,opacity:.42}];for(const e of t){const n=new Float32Array(e.count*3);for(let o=0;o<e.count;o++){const l=e.minR+Math.random()*(e.maxR-e.minR),c=Math.random()*Math.PI*2,h=Math.acos(2*Math.random()-1);n[o*3]=l*Math.sin(h)*Math.cos(c),n[o*3+1]=l*Math.cos(h),n[o*3+2]=l*Math.sin(h)*Math.sin(c)}const r=new Ge;r.setAttribute("position",new pe(n,3));const s=new Lo({color:e.color,size:e.size,transparent:!0,opacity:e.opacity,blending:ti,depthWrite:!1}),a=new $a(r,s);this.scene.add(a),this.starLayers.push(a)}}_initShockwave(){const t=new $i(38,38);this.shockwaveUniforms={uProgress:{value:1}};const e=new xe({uniforms:this.shockwaveUniforms,vertexShader:up,fragmentShader:pp,transparent:!0,depthWrite:!1,blending:ti,side:Xe});this.shockwaveMesh=new ke(t,e),this.shockwaveMesh.visible=!1,this.scene.add(this.shockwaveMesh)}_initPostProcessing(){this.composer=new ap(this.renderer);const t=new op(this.scene,this.camera);this.composer.addPass(t),this.bloomPass=new di(new zt(this.width,this.height),.54,.62,.26),this.composer.addPass(this.bloomPass)}_bindEvents(){this._onResize=()=>{this.width=window.innerWidth,this.height=window.innerHeight,this.pixelRatio=Math.min(window.devicePixelRatio||1,2),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix(),this.renderer.setSize(this.width,this.height),this.renderer.setPixelRatio(this.pixelRatio),this.composer.setSize(this.width,this.height),this.uniforms.uPixelRatio.value=this.pixelRatio},this._onPointerMove=t=>{if(this.targetPointer.x=t.clientX/this.width*2-1,this.targetPointer.y=-(t.clientY/this.height*2-1),this.isDragging){const e=t.clientX-this.dragStart.x,n=t.clientY-this.dragStart.y;this.dragStart.x=t.clientX,this.dragStart.y=t.clientY;const r=-e*.0052,s=n*.0042;this.targetOrbitOffset.yaw+=r,this.targetOrbitOffset.pitch=Math.max(-.65,Math.min(.65,this.targetOrbitOffset.pitch+s)),this.dragVelocity.yaw=r*24,this.dragVelocity.pitch=s*24}},this._onPointerDown=t=>{t.target.closest("button, a, input, .interactive-ui")||(this.isDragging=!0,this.dragStart.x=t.clientX,this.dragStart.y=t.clientY,this.dragVelocity.yaw=0,this.dragVelocity.pitch=0)},this._onPointerUp=()=>{this.isDragging=!1},this._onScroll=()=>{const t=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);this.scrollProgress=We(window.scrollY/t)},window.addEventListener("resize",this._onResize),window.addEventListener("pointermove",this._onPointerMove),window.addEventListener("pointerdown",this._onPointerDown),window.addEventListener("pointerup",this._onPointerUp),window.addEventListener("scroll",this._onScroll,{passive:!0})}skipToWhale(){var t,e,n,r;this.timelineTime=3.5,this.uniforms.uGather.value=1,this.uniforms.uSwell.value=0,this.uniforms.uCollapse.value=1,this.uniforms.uPostExplode.value=1,this.uniforms.uWhaleMorph.value=1,this.uniforms.uSwim.value=1,this.uniforms.uFlash.value=0,this.shockwaveMesh.visible=!1,this._setPhase("whale"),(e=(t=this.callbacks).onProgress)==null||e.call(t,1),this.introCompleted||(this.introCompleted=!0,(r=(n=this.callbacks).onIntroComplete)==null||r.call(n))}_setPhase(t){var e,n;this.currentPhase!==t&&(this.currentPhase=t,(n=(e=this.callbacks).onPhaseChange)==null||n.call(e,t))}_updateTimeline(t){var W,H,Y,Q,q,J;this.timelineTime+=t;const e=this.timelineTime,n=.04,r=1.12,s=1.2,a=1.5,o=1.5,l=2.85,c=We((e-n)/(r-n)),h=no(c);this.uniforms.uGather.value=h;let f=1+h*3.1;if(e>=s&&e<o){const k=We((e-s)/(a-s));f+=k*9.8}else e>=o&&(f*=Math.max(0,1-(e-o)*3.5));this.sphereSpinAccum+=t*f,this.uniforms.uSphereSpin.value=this.sphereSpinAccum;let u=0;if(e>=r-.12&&e<s+.06){const k=We((e-(r-.12))/.18);u=Math.sin(k*Math.PI)}this.uniforms.uSwell.value=u;const m=We((e-s)/(a-s)),x=mp(m);this.uniforms.uCollapse.value=x;const v=e>=o?1:0;if(this.uniforms.uPostExplode.value=v,e>=o&&e<o+.72){this.shockwaveMesh.visible=!0;const k=We((e-o)/.72);this.shockwaveUniforms.uProgress.value=Yr(k),this.shockwaveMesh.lookAt(this.camera.position)}else this.shockwaveMesh.visible=!1;const p=We((e-o)/(l-o)),d=no(p);this.uniforms.uWhaleMorph.value=d;const $=We((e-(l-.45))/.85);this.uniforms.uSwim.value=Yr($);let E=0;if(e>=s&&e<o+.48)if(e<o)E=Math.pow(m,2.5)*1.15;else{const k=We((e-o)/.48);E=(1-Yr(k))*1.3}if(this.uniforms.uFlash.value=E,this.bloomPass.strength=.54+E*.92,this.introCompleted||(H=(W=this.callbacks).onProgress)==null||H.call(W,We(e/l)),e<n?this._setPhase("scatter"):e<s?this._setPhase("sphere"):e<o?this._setPhase("collapse"):e<l?this._setPhase("explode"):(this._setPhase("whale"),this.introCompleted||(this.introCompleted=!0,(Q=(Y=this.callbacks).onProgress)==null||Q.call(Y,1),(J=(q=this.callbacks).onIntroComplete)==null||J.call(q))),this.pointer.x+=(this.targetPointer.x-this.pointer.x)*.045,this.pointer.y+=(this.targetPointer.y-this.pointer.y)*.045,!this.isDragging){this.targetOrbitOffset.yaw+=this.dragVelocity.yaw*t,this.targetOrbitOffset.pitch=Math.max(-.65,Math.min(.65,this.targetOrbitOffset.pitch+this.dragVelocity.pitch*t));const k=Math.exp(-t*4.5);if(this.dragVelocity.yaw*=k,this.dragVelocity.pitch*=k,d>.01){const ot=Math.min(1,Math.hypot(this.dragVelocity.yaw,this.dragVelocity.pitch));this.autoOrbitYaw+=t*.2*d*(1-ot*.65)}}this.orbitOffset.yaw+=(this.targetOrbitOffset.yaw-this.orbitOffset.yaw)*.08,this.orbitOffset.pitch+=(this.targetOrbitOffset.pitch-this.orbitOffset.pitch)*.08;const M=d,L=29.5-h*4.5-x*2.8+v*(1-M)*2.5+M*4.2+this.scrollProgress*4.5,C=M*.45+this.autoOrbitYaw+this.orbitOffset.yaw+this.pointer.x*.14,A=.04+M*.14+this.orbitOffset.pitch-this.pointer.y*.08-this.scrollProgress*.22,D=Math.sin(C)*Math.cos(A)*L,y=Math.sin(A)*L+this.scrollProgress*2.2,b=Math.cos(C)*Math.cos(A)*L;this.camera.position.set(D,y,b);const w=-M*1.55-this.scrollProgress*1.5;this.camera.lookAt(0,w,0)}_animate(){this.rafId=requestAnimationFrame(this._animate);const t=Math.min(this.clock.getDelta(),.05);this.elapsed+=t,this.uniforms.uTime.value=this.elapsed,this._updateTimeline(t),this.starLayers&&(this.starLayers[0].rotation.y+=t*.012,this.starLayers[1].rotation.y+=t*.018,this.starLayers[1].rotation.x+=t*.005),this.composer.render()}start(){this.rafId||(this.clock.start(),this._animate())}dispose(){this.rafId&&cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this._onResize),window.removeEventListener("pointermove",this._onPointerMove),window.removeEventListener("pointerdown",this._onPointerDown),window.removeEventListener("pointerup",this._onPointerUp),window.removeEventListener("scroll",this._onScroll),this.renderer.dispose()}}const _p={notice:"授業ノート全18ページ・テキスト第9/10/12章・配布演習（#09/#11）に加え、**2025年度・2024年度の期末テスト過去問（生野先生）**を完全統合しました。2年連続の出題構成・0点/減点トラップ対策・全問途中式つき解説・直前12問セルフチェックで満点を狙える構成です。",examFocusTocLabel:"◎ 過去問×ノート 6大必出",examFocusKicker:"EXAM PRIORITY — 2024 & 2025 PAST EXAMS × NOTE ◎",examFocusHeading:"◎ 期末試験 6大必出テーマ（過去問2年分×ノート◎）",essayTocLabel:"◎ 論述・導出ドリル（全4題）",essayKicker:"LOGICAL EXPLANATION & DERIVATION DRILL",essayHeading:"◎ 論述・導出セルフチェック（単極誘導・スイッチ・波動方程式・同軸回路L）",maxwellTocLabel:"◎ マクスウェルの方程式",maxwellKicker:"◎ NOTE P.16 & 2024/2025 Q1 — MAXWELL’S EQUATIONS",maxwellHeading:"◎ マクスウェルの方程式（積分形 ⇔ 微分形）",maxwellMatterNote:"**過去問・採点ルール上の超重要点**：大問1(1)ではガウスの法則の積分形を「**体積積分 $\\dfrac{1}{\\varepsilon_0}\\int_V \\rho\\,dV$**」で書くこと、大問1(3)では電流密度の記号にノート表記の $\\boldsymbol{i}$ ではなく **問題指定の $\\boldsymbol{j}$** を使うことが指定されています。<br/>**テキスト P.180 表12.2（$\\boldsymbol{D},\\boldsymbol{H}$ による表現）**：$\\nabla\\cdot\\boldsymbol{D}=\\rho$（$(1)^\\prime$）、$\\nabla\\cdot\\boldsymbol{B}=0$（$(2)^\\prime$）、$\\nabla\\times\\boldsymbol{E}+\\dfrac{\\partial\\boldsymbol{B}}{\\partial t}=\\boldsymbol{0}$（$(3)^\\prime$）、$\\nabla\\times\\boldsymbol{H}-\\dfrac{\\partial\\boldsymbol{D}}{\\partial t}=\\boldsymbol{j}$（$(4)^\\prime$）。アインシュタインの**特殊相対性理論のもとでも完全に成り立つ**基礎方程式です（テキスト P.182）。",unitsTocLabel:"単元別ノート＆テキスト解説",unitsKicker:"LECTURE NOTES P.1 – P.18 & TEXTBOOK CH.9, 10, 12",unitsHeading:"単元別・授業ノート＆テキスト詳細解説",exercisesTocLabel:"過去問2年分＆演習全解答",exercisesHeading:"過去問（2025・2024）＆ 配布・テキスト演習 完全解答",quizTocLabel:"直前チェック4択（12問）",examHighlights:[{tag:"必出 1（2024・2025 大問1 / ノート P.16）",title:"マクスウェル方程式4式（体積積分・$\\boldsymbol{j}$表記厳守）",targetAnchor:"#maxwell-table",summary:"2年連続で大問1の(1)〜(4)にそのまま出題。ガウス電場は体積積分 $\\frac{1}{\\varepsilon_0}\\int_V \\rho\\,dV$、アンペール・マクスウェルは問題文指定の電流密度 $\\boldsymbol{j}$ を使い、ベクトルと内積・外積を厳密に書き分ける。",keyFormula:"$$\\nabla \\times \\boldsymbol{B} = \\mu_0 \\boldsymbol{j} + \\varepsilon_0 \\mu_0 \\frac{\\partial \\boldsymbol{E}}{\\partial t}, \\quad \\int_S \\boldsymbol{E}\\cdot\\boldsymbol{n}\\,dS = \\frac{1}{\\varepsilon_0}\\int_V \\rho\\,dV$$"},{tag:"必出 2（2024・2025 大問1(5) / ノート P.17 新◎）",title:"真空中の波動方程式（$\\boldsymbol{E},\\boldsymbol{B}$）と光速 $2.998\\times 10^8\\,\\text{m/s}$",targetAnchor:"#drill-em-wave-derivation",summary:"「途中式が重要・波動方程式のみは0点」と明記される最頻出問題。$\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{A})=\\operatorname{grad}(\\operatorname{div}\\boldsymbol{A})-\\nabla^2\\boldsymbol{A}$ から $\\boldsymbol{E},\\,\\boldsymbol{B}$ 両方の波動方程式を導き、有効数字4桁の光速 $v = 2.998\\times 10^8\\,\\text{m/s}$ を求める。",keyFormula:"$$\\nabla^2 \\boldsymbol{E} = \\varepsilon_0 \\mu_0 \\frac{\\partial^2 \\boldsymbol{E}}{\\partial t^2}, \\quad v = \\frac{1}{\\sqrt{\\varepsilon_0 \\mu_0}} = 2.998\\times 10^8\\,\\text{m/s}$$"},{tag:"必出 3（2024・2025 大問3【2年連続】）",title:"同軸往復回路（$a,b,c$）の自己インダクタンス $L$",targetAnchor:"#drill-coaxial-inductance",summary:"差がつく最頻出計算。2024は磁気エネルギー法（4領域、単位長さ）、2025は異種透磁率 $\\mu_1,\\mu_0,\\mu_2$・部分鎖交磁束法（内円柱 $r^2/a^2$、外円筒 $(c^2-r^2)/(c^2-b^2)$）で $\\Phi_1,\\Phi_2,\\Phi_3$ と $L$ を導出。",keyFormula:"$$L = \\frac{\\mu_1 l}{8\\pi} + \\frac{\\mu_0 l}{2\\pi}\\ln\\frac{b}{a} + \\frac{\\mu_2 l}{2\\pi}\\left[\\frac{c^4}{(c^2-b^2)^2}\\ln\\frac{c}{b} - \\frac{3c^2-b^2}{4(c^2-b^2)}\\right]$$"},{tag:"必出 4（2024・2025 大問4 / ノート P.15 ◎）",title:"交流コンデンサの変位電流・磁場 $B(r)$ と太陽光・レーザ計算",targetAnchor:"#past-2025",summary:"$V(t)=V_0\\sin\\omega t$ 印加コンデンサの変位電流と $r \\lt R$ の $B(r)$ は2年連続で同型出題。さらに太陽光放射強度・集光レーザ光（直径 $\\to$ 半径の半減ミスに注意）・銅/石英の変位電流比を SI 単位付きで正確に算出する。",keyFormula:"$$B(r,t) = \\frac{\\mu_0 \\varepsilon_0 \\omega V_0 r}{2d}\\cos\\omega t, \\quad \\overline{S} = \\varepsilon_0 c E_{\\text{rms}}^2 = \\frac{1}{2}\\varepsilon_0 c E_0^2$$"},{tag:"必出 5（2025 大問2(2) / ノート P.3 ◎）",title:"単極誘導（$\\phi_{em}=\\frac{1}{2}B\\omega a^2$）とスイッチ回路論述",targetAnchor:"#essay-drills",summary:"回転する半径 $a$ の導体円板に生じる起電力計算（2025大問2(2)・9.4問4）と、「なぜ $-d\\Phi/dt$ を使えずローレンツ力 $\\boldsymbol{F}=q(\\boldsymbol{E}+\\boldsymbol{v}\\times\\boldsymbol{B})$ で解くか」を論述する問題。",keyFormula:"$$\\phi_{em} = \\int_0^a (\\omega r B)\\,dr = \\frac{1}{2} B \\omega a^2, \\quad \\boldsymbol{F} = q(\\boldsymbol{E} + \\boldsymbol{v}\\times\\boldsymbol{B})$$"},{tag:"必出 6（2024 大問2 / 2025 大問2(1)・3(1)）",title:"ビオ・サバールの法則（軸上・双極子近似）とコイルのトルク",targetAnchor:"#past-2024",summary:"円形コイルが軸上点 P に作る磁場 $B = \\frac{\\mu_0 N_1 I a^2}{2(a^2+r^2)^{3/2}}$（2025大問3(1)）や $xz$ 平面遠方点の成分導出（2024大問2）、正三角形コイルの各辺の力と $y$ 軸まわりモーメント $N = \\frac{\\sqrt{3}}{4}Ia^2 B$（2025大問2(1)）。",keyFormula:"$$B_{\\text{axis}} = \\frac{\\mu_0 N_1 I a^2}{2(a^2+r^2)^{3/2}}, \\quad N_{\\triangle} = \\frac{\\sqrt{3}}{4}Ia^2 B$$"}],examStrategy:{tocLabel:"過去問分析＆減点回避",kicker:"PAST EXAM STRATEGY — 2024 & 2025 SCORING GUARD",heading:"過去問2年分（2025・2024）分析 ＆ 0点・減点回避5大ルール",rules:[{badge:"0点回避 ①",severity:"danger",title:"誤解を招くベクトル表記 → 0点",detail:"2025大問1で赤枠警告「誤解を招くベクトル表記→0点」。$\\boldsymbol{E},\\boldsymbol{B},\\boldsymbol{j},d\\boldsymbol{l},\\boldsymbol{n}$ には必ず上矢印 $\\vec{E}$ や太字を用い、内積 $\\cdot$ と外積 $\\times$ を省略せず明確に区別して書く。"},{badge:"採点仕様 ②",severity:"warn",title:"積分形は「体積積分」＆ 電流密度 $\\boldsymbol{j}$ 指定",detail:"ガウス電場の積分形は必ず **$\\dfrac{1}{\\varepsilon_0}\\int_V \\rho\\,dV$**（$q/\\varepsilon_0$ で止めない）。アンペール・マクスウェルは問題文指定の **$\\boldsymbol{j}$** を使い、積分形も $\\mu_0\\int_S (\\boldsymbol{j} + \\varepsilon_0\\partial\\boldsymbol{E}/\\partial t)\\cdot\\boldsymbol{n}\\,dS$ と書く。"},{badge:"0点回避 ③",severity:"danger",title:"波動方程式のみ記述 → 0点（途中式必須）",detail:"2025大問1(5)で「波動方程式のみ書いている場合は0点」、全大問で「途中式を書くこと（無い場合は減点）」。$\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{A}) = \\operatorname{grad}(\\operatorname{div}\\boldsymbol{A}) - \\nabla^2\\boldsymbol{A}$ と $\\operatorname{div}\\boldsymbol{E}=0,\\operatorname{div}\\boldsymbol{B}=0$ の適用過程を $\\boldsymbol{E},\\boldsymbol{B}$ 両方で書く。"},{badge:"暗記必須 ④",severity:"warn",title:"定数 $\\varepsilon_0, \\mu_0$ と光速 4桁 $2.998\\times 10^8\\,\\text{m/s}$",detail:"2025年度では大問1(5)から $\\varepsilon_0, \\mu_0$ の数値が省略された。**$\\varepsilon_0 = 8.854\\times 10^{-12}\\,\\text{F/m}$**、**$\\mu_0 = 1.257\\times 10^{-6}\\,\\text{H/m}$**、有効数字4桁の **$v = 2.998\\times 10^8\\,\\text{m/s}$** を確実に暗記する。"},{badge:"減点回避 ⑤",severity:"warn",title:"「※単位が無いと減点」＆ 直径/実効値の罠",detail:"数値解には必ず `[V/m]`, `[T]`, `[m/s]`, `[H/m]` 等の単位を明記。特に直径 $200\\,\\mu\\text{m}$ や $10\\,\\mu\\text{m}$ は断面積計算で**半径 $d/2$** に直す点と、太陽光の**実効値/最大振幅**の両関係を意識する。"}],trendTable:{headers:["大問","2024年度（2024/12/23 生野）","2025年度（2025/12/22 生野）","高得点を取るための対策ポイント"],rows:[["**大問 1**","マクスウェル4式（積分・微分、$\\boldsymbol{j}$ 指定、体積積分）＋ 真空の波動方程式（$\\boldsymbol{E},\\boldsymbol{B}$）＋ 光速4桁（$\\varepsilon_0,\\mu_0$ 記載あり）","マクスウェル4式（同左・ベクトル表記厳守注意）＋ 真空の波動方程式（途中式なし0点、**$\\varepsilon_0,\\mu_0$ 省略で4桁暗記必須**）","**2年連続100%同型出題の確実な得点源**。表記・体積積分・$\\boldsymbol{j}$・途中式・$2.998\\times 10^8\\,\\text{m/s}$ を完璧に再現できるようにする"],["**大問 2**","微小円形コイルが $xz$ 平面上の点 P に作る磁場のビオ・サバール導出（$(1)\\sim(6)$ 座標・$d\\boldsymbol{s}\\times\\boldsymbol{R}$・近似展開 $B_x, B_z$）","(1) 一様磁場中の正三角形コイルの各辺の力と $y$ 軸まわり力のモーメント $N$ ／ (2) 回転導体円板（単極誘導）の起電力 $\\phi_{em}$","ビオ・サバールの外積計算と多項近似 $(1+x)^n\\approx 1+nx$、さらに $d\\boldsymbol{F}=Id\\boldsymbol{l}\\times\\boldsymbol{B}$ による力のモーメントと単極誘導 $\\frac{1}{2}B\\omega a^2$ を押さえる"],["**大問 3**","同軸往復回路（$a,b,c$・一様 $\\mu_0$）の磁気エネルギー法：4領域の $B(r), U_m$ と単位長さあたり自己インダクタンス $L$","(1) 円形コイル1の軸上点 P の磁束密度 $B$（ビオ・サバール） ／ (2) 同軸往復回路（$\\mu_1,\\mu_0,\\mu_2$）の部分鎖交磁束 $\\Phi_1,\\Phi_2,\\Phi_3$ と長さ $l$ あたり $L$","**最大の勝負所**。内円柱 $0 \\lt r \\lt a$ の鎖交比 $(r/a)^2 \\to \\mu_1 l/(8\\pi)$ と外円筒 $b \\lt r \\lt c$ の鎖交比 $(c^2-r^2)/(c^2-b^2)$ の両積分を暗算レベルで導出可能にする"],["**大問 4**","(1)(2) 銅・石英の変位電流比（1桁）／ (3) 交流円形コンデンサ ／ (4) 太陽光 $20\\,\\text{kcal/min/m}^2$（2桁）／ (5) $10\\,\\mu\\text{m}$ 光ビーム $E, B$（2桁）","(1) 交流円形コンデンサ ／ (2) 地表太陽光 $1000\\,\\text{W/m}^2$ の $E, B$ ／ (3) 太陽光励起レーザ（面積 $5\\,\\text{m}^2, 18\\%, 200\\,\\mu\\text{m}$）の $E, B$","交流コンデンサの $B(r)$ と $\\overline{S}=\\varepsilon_0 c E_{\\text{rms}}^2=\\frac{1}{2}\\varepsilon_0 c E_0^2$・$B=E/c$ はテキスト 12.7＋応用。直径の半径換算と**SI単位の明記**で満点"]]}},essayDrills:[{id:"switch-circuit",badge:"◎ 論述対策 ②（ノート P.3 右）",title:"② スイッチ付き回路：なぜ誘導電流が発生しないのか？",situation:"左端に電圧計 $V$、下辺に時間変化しない一様静磁場 $\\boldsymbol{B}$（紙面手前向き $\\odot$）の「磁場印加ゾーン」がある。スイッチ $S_1 \\to S_2 \\to S_3 \\to S_4 \\to S_5$ を順に切り替え（$S_1$ 開・$S_2$ 閉 → $S_2$ 開・$S_3$ 閉 → …）ていくと、閉回路の面積と囲む磁束 $\\Phi$ が増えているように見えるが、誘導電流（起電力）は発生しない。",svg:`
        <svg viewBox="0 0 480 230" class="diagram-svg" role="img" aria-label="スイッチ付き回路と磁場印加ゾーンの模式図">
          <defs>
            <pattern id="bpGrid1" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(125,211,252,0.06)" stroke-width="0.7" />
            </pattern>
            <linearGradient id="zoneFill1" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="rgba(229,200,142,0.16)" />
              <stop offset="100%" stop-color="rgba(244,114,182,0.12)" />
            </linearGradient>
          </defs>
          <rect width="480" height="230" rx="10" fill="url(#bpGrid1)" />
          <line x1="66" y1="54" x2="386" y2="54" stroke="#e2e8f0" stroke-width="1.8" />
          <line x1="66" y1="168" x2="386" y2="168" stroke="#e2e8f0" stroke-width="1.8" />
          <line x1="66" y1="54" x2="66" y2="92" stroke="#e2e8f0" stroke-width="1.8" />
          <line x1="66" y1="130" x2="66" y2="168" stroke="#e2e8f0" stroke-width="1.8" />
          <circle cx="66" cy="111" r="19" fill="rgba(125,211,252,0.12)" stroke="#7dd3fc" stroke-width="1.8" />
          <text x="66" y="116" text-anchor="middle" fill="#f8fafc" font-size="14" font-weight="600">V</text>
          <rect x="130" y="144" width="270" height="44" rx="7" fill="url(#zoneFill1)" stroke="#e5c88e" stroke-width="1.3" stroke-dasharray="5 3" />
          <text x="265" y="206" text-anchor="middle" fill="#f5e3bc" font-size="11">磁場印加ゾーン（静磁場 B：∂B/∂t = 0 → rot E = 0）</text>
          <circle cx="422" cy="166" r="8" fill="none" stroke="#e5c88e" stroke-width="1.3" />
          <circle cx="422" cy="166" r="2.2" fill="#e5c88e" />
          <text x="437" y="171" fill="#f5e3bc" font-size="13" font-weight="600">B</text>
          <path d="M 145 24 L 380 24" stroke="#7dd3fc" stroke-width="1.2" stroke-dasharray="3 2" />
          <polygon points="384,24 377,20 377,28" fill="#7dd3fc" />
          <text x="265" y="16" text-anchor="middle" fill="#bae6fd" font-size="10.5">順に切替（導線自体は移動せず v = 0）</text>
          <g stroke="#cbd5e1" stroke-width="1.6" stroke-linecap="round">
            <line x1="154" y1="54" x2="154" y2="74" /><circle cx="154" cy="74" r="2.2" fill="#e5c88e" stroke="none" />
            <line x1="154" y1="74" x2="165" y2="93" stroke="#e5c88e" />
            <circle cx="154" cy="96" r="2" fill="#94a3b8" stroke="none" /><line x1="154" y1="96" x2="154" y2="168" />

            <line x1="212" y1="54" x2="212" y2="74" /><circle cx="212" cy="74" r="2.2" fill="#e5c88e" stroke="none" />
            <line x1="212" y1="74" x2="223" y2="93" stroke="#e5c88e" />
            <circle cx="212" cy="96" r="2" fill="#94a3b8" stroke="none" /><line x1="212" y1="96" x2="212" y2="168" />

            <line x1="270" y1="54" x2="270" y2="74" /><circle cx="270" cy="74" r="2.2" fill="#e5c88e" stroke="none" />
            <line x1="270" y1="74" x2="281" y2="93" stroke="#e5c88e" />
            <circle cx="270" cy="96" r="2" fill="#94a3b8" stroke="none" /><line x1="270" y1="96" x2="270" y2="168" />

            <line x1="328" y1="54" x2="328" y2="74" /><circle cx="328" cy="74" r="2.2" fill="#e5c88e" stroke="none" />
            <line x1="328" y1="74" x2="339" y2="93" stroke="#e5c88e" />
            <circle cx="328" cy="96" r="2" fill="#94a3b8" stroke="none" /><line x1="328" y1="96" x2="328" y2="168" />

            <line x1="386" y1="54" x2="386" y2="74" /><circle cx="386" cy="74" r="2.2" fill="#e5c88e" stroke="none" />
            <line x1="386" y1="74" x2="397" y2="93" stroke="#e5c88e" />
            <circle cx="386" cy="96" r="2" fill="#94a3b8" stroke="none" /><line x1="386" y1="96" x2="386" y2="168" />
          </g>
          <g fill="#bae6fd" font-size="11" text-anchor="middle" font-weight="500">
            <text x="154" y="42">S₁</text>
            <text x="212" y="42">S₂</text>
            <text x="270" y="42">S₃</text>
            <text x="328" y="42">S₄</text>
            <text x="386" y="42">S₅</text>
          </g>
        </svg>
      `,logicSteps:[{step:"論理ステップ 1：起電力が生じる物理的原因を2つ挙げる",detail:"導体中の電荷 $q$ を動かして誘導電流を生じさせる力は、ローレンツ力の式 $\\boldsymbol{F} = q(\\boldsymbol{E} + \\boldsymbol{v} \\times \\boldsymbol{B})$ より、①「磁場の時間変化による誘導電場 $\\boldsymbol{E}$」か、②「磁場中を導体が物理的に運動することによるローレンツ力 $q(\\boldsymbol{v} \\times \\boldsymbol{B})$」のいずれかである。"},{step:"論理ステップ 2：誘導電場 E がゼロであることを示す",detail:"印加されている磁場 $\\boldsymbol{B}$ は時間変化しない静磁場なので $\\dfrac{\\partial \\boldsymbol{B}}{\\partial t} = \\boldsymbol{0}$。ファラデーの法則の微分形 $\\nabla \\times \\boldsymbol{E} = -\\dfrac{\\partial \\boldsymbol{B}}{\\partial t} = \\boldsymbol{0}$ より、回路に沿って電荷を駆動する誘導電場は発生しない。"},{step:"論理ステップ 3：導体の運動によるローレンツ力がゼロであることを示す",detail:"スイッチ $S_1 \\to S_5$ を順に切り替えているだけで、導線（および導線内の自由電子）そのものは磁場中を物理的に移動していない（$\\boldsymbol{v} = \\boldsymbol{0}$）。したがって $q(\\boldsymbol{v} \\times \\boldsymbol{B}) = \\boldsymbol{0}$ となり、ローレンツ力も働かない。"},{step:"論理ステップ 4：なぜ公式 φ_em = -dΦ/dt が適用できないか結論づける",detail:"以上より $\\boldsymbol{F} = \\boldsymbol{0}$ のため誘導電流は発生しない。$\\phi_{em} = -d\\Phi/dt$ は「同一の導体閉回路が連続的に変形・移動する場合」または「磁場が時間変化する場合」に成り立つ式であり、スイッチ切替のように**物理的に別の導線へ乗り換えるだけの場合には見かけの磁束変化に適用できない**。"}],modelAnswer:"電荷を動かす力は $\\boldsymbol{F} = q(\\boldsymbol{E} + \\boldsymbol{v} \\times \\boldsymbol{B})$ である。本回路では、(1) 磁場が時間変化しないため $\\operatorname{rot}\\boldsymbol{E} = -\\partial\\boldsymbol{B}/\\partial t = \\boldsymbol{0}$ で誘導電場が生じず、(2) スイッチ切替のみで導線自体は運動していないため $\\boldsymbol{v} = \\boldsymbol{0}$ でローレンツ力も働かない。よって $\\boldsymbol{F} = \\boldsymbol{0}$ となり誘導電流は発生しない。"},{id:"homopolar-induction",badge:"◎ 論述対策 ①（ノート P.3 左）",title:"① 単極誘導（ファラデーの円盤）：なぜ電流が流れるのか？",situation:"静止した棒磁石（N極が上）の上で、金属円盤が速度 $\\boldsymbol{v}$（角速度 $\\omega$）で回転している。円盤の中心軸と外周縁にブラシ（接点）をあてて検流計 $G$ を接続する。磁場も回路の幾何学的形状も時間変化していない（$d\\Phi/dt = 0$ に見える）が、この装置では**ローレンツ力によって誘導電流が発生する**（一方で、導線と磁場の条件によっては発生しない場合もある）。",svg:`
        <svg viewBox="0 0 480 230" class="diagram-svg" role="img" aria-label="単極誘導（回転する金属円盤と静止した磁石）の模式図">
          <defs>
            <pattern id="bpGrid2" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(125,211,252,0.06)" stroke-width="0.7" />
            </pattern>
            <linearGradient id="diskGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="rgba(186,230,253,0.28)" />
              <stop offset="100%" stop-color="rgba(125,211,252,0.07)" />
            </linearGradient>
            <linearGradient id="magN" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="rgba(229,200,142,0.34)" />
              <stop offset="100%" stop-color="rgba(229,200,142,0.14)" />
            </linearGradient>
            <linearGradient id="magS" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="rgba(125,211,252,0.26)" />
              <stop offset="100%" stop-color="rgba(96,165,250,0.12)" />
            </linearGradient>
          </defs>
          <rect width="480" height="230" rx="10" fill="url(#bpGrid2)" />
          <path d="M 190 98 L 190 36 L 348 36 L 348 106 L 272 106" fill="none" stroke="#e2e8f0" stroke-width="1.8" />
          <circle cx="272" cy="36" r="17" fill="#080e1c" stroke="#7dd3fc" stroke-width="1.8" />
          <text x="272" y="41" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="600">G</text>
          <path d="M 108 102 L 108 115 A 82 24 0 0 0 272 115 L 272 102" fill="rgba(125,211,252,0.08)" stroke="#7dd3fc" stroke-width="1.5" />
          <ellipse cx="190" cy="102" rx="82" ry="24" fill="url(#diskGrad)" stroke="#bae6fd" stroke-width="1.8" />
          <line x1="194" y1="102" x2="262" y2="105" stroke="#e5c88e" stroke-width="1.8" />
          <polygon points="266,105 258,101 258,109" fill="#e5c88e" />
          <text x="228" y="95" text-anchor="middle" fill="#f5e3bc" font-size="10.5" font-weight="600">F = q(v×B)</text>
          <path d="M 142 112 A 50 14 0 0 0 236 112" fill="none" stroke="#7dd3fc" stroke-width="1.6" />
          <polygon points="238,111 230,107 232,116" fill="#7dd3fc" />
          <text x="292" y="124" fill="#bae6fd" font-size="11">金属円盤が v で回転</text>
          <circle cx="190" cy="100" r="3.8" fill="#e5c88e" />
          <circle cx="272" cy="106" r="3.8" fill="#e5c88e" />
          <rect x="166" y="144" width="48" height="30" rx="2" fill="url(#magN)" stroke="#e5c88e" stroke-width="1.4" />
          <text x="190" y="164" text-anchor="middle" fill="#f5e3bc" font-size="13" font-weight="600">N</text>
          <rect x="166" y="174" width="48" height="28" rx="2" fill="url(#magS)" stroke="#7dd3fc" stroke-width="1.4" />
          <text x="190" y="193" text-anchor="middle" fill="#bae6fd" font-size="13" font-weight="600">S</text>
          <line x1="146" y1="142" x2="146" y2="62" stroke="rgba(226,232,240,0.55)" stroke-width="1.3" stroke-dasharray="4 3" />
          <polygon points="146,57 142,65 150,65" fill="#cbd5e1" />
          <text x="130" y="68" fill="#e2e8f0" font-size="12" font-weight="600">B</text>
          <text x="230" y="175" fill="#f5e3bc" font-size="11">← 磁石は静止（∂B/∂t = 0）</text>
        </svg>
      `,logicSteps:[{step:"論理ステップ 1：なぜ φ_em = -dΦ/dt が直接使えないか（ノート：×）",detail:"磁石は静止しているため磁束密度 $\\boldsymbol{B}$ は時間変化しない（$\\partial\\boldsymbol{B}/\\partial t = \\boldsymbol{0}$）。また、円盤と外部導線がつくる幾何学的な領域も一定のため、見かけ上 $\\Phi = \\text{const}$ となり $-d\\Phi/dt = 0$ になってしまう。"},{step:"論理ステップ 2：正しくは「ローレンツ力の問題」として解く",detail:"金属円盤自体が磁場 $\\boldsymbol{B}$ の中を速度 $\\boldsymbol{v}$ で回転しているため、円盤内の自由電子（電荷 $q = -e$）にはローレンツ力 $\\boldsymbol{F} = q(\\boldsymbol{v} \\times \\boldsymbol{B})$ が**半径方向（中心⇔外周）**に働く。これが起電力 $\\phi_{em} = \\int_0^a (\\boldsymbol{v} \\times \\boldsymbol{B}) \\cdot d\\boldsymbol{l} = \\frac{1}{2}\\omega B a^2$ を生み、外部の静止導線・検流計 $G$ を通って電流が流れる。"},{step:"論理ステップ 3：逆に「誘導電流が発生しない条件」を問われたら？",detail:"① **円盤が静止し、軸対称な磁石だけを軸まわりに回転させた場合**：磁石の回転によっても空間の磁場 $\\boldsymbol{B}$ は時間変化せず（$\\partial\\boldsymbol{B}/\\partial t = \\boldsymbol{0}$）、円盤内の電荷も静止（$\\boldsymbol{v}=\\boldsymbol{0}$）なので、$\\boldsymbol{F} = q(\\boldsymbol{E} + \\boldsymbol{v}\\times\\boldsymbol{B}) = \\boldsymbol{0}$ となり**誘導電流は発生しない**。<br/>② **外部の導線・検流計ごと円盤と一体で回転させた場合**：外部導線にも同じ大きさで逆向きのローレンツ力による起電力が生じ、閉回路一周の線積分 $\\oint (\\boldsymbol{v}\\times\\boldsymbol{B})\\cdot d\\boldsymbol{l} = 0$ となって打ち消し合うため**誘導電流は発生しない**。"}],modelAnswer:"単極誘導は $-d\\Phi/dt$ ではなくローレンツ力 $\\boldsymbol{F} = q(\\boldsymbol{E} + \\boldsymbol{v} \\times \\boldsymbol{B})$ で説明する。円盤のみ回転すると円盤内の電荷に $q(\\boldsymbol{v}\\times\\boldsymbol{B})$ が働き電流が流れる。一方、円盤静止・磁石のみ回転時は $\\partial\\boldsymbol{B}/\\partial t = \\boldsymbol{0}$ かつ $\\boldsymbol{v} = \\boldsymbol{0}$ で $\\boldsymbol{F} = \\boldsymbol{0}$ となり、外部回路ごと一体回転時も起電力が打ち消し合うため誘導電流は発生しない。"},{id:"em-wave-derivation",badge:"◎ 導出対策 ③【新規追加】（ノート P.17 / テキスト 12.4・12.6節）",title:"③ 真空中のマクスウェル方程式からの電磁波の波動方程式と光速の導出",situation:"電荷も電流もない真空中（$\\rho = 0,\\; \\boldsymbol{i} = \\boldsymbol{0}$）におけるマクスウェルの方程式4式を出発点として、電場 $\\boldsymbol{E}$ と磁束密度 $\\boldsymbol{B}$ が満たす波動方程式をそれぞれ導出し、一般的な1次元波動方程式との比較から電磁波の伝播速度 $v$ を求める。",svg:`
        <svg viewBox="0 0 480 235" class="diagram-svg" role="img" aria-label="真空中をz方向へ直交しながら伝播する電磁波EとBの模式図">
          <defs>
            <pattern id="bpGridWave" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(125,211,252,0.06)" stroke-width="0.7" />
            </pattern>
          </defs>
          <rect width="480" height="235" rx="10" fill="url(#bpGridWave)" />
          <!-- 3D oblique axes centered at (96, 134): x upward, y down-left, z right -->
          <line x1="96" y1="134" x2="96" y2="28" stroke="#cbd5e1" stroke-width="1.4" />
          <polygon points="96,22 92,30 100,30" fill="#cbd5e1" />
          <text x="105" y="34" fill="#f8fafc" font-size="12" font-weight="600">x (E)</text>

          <line x1="96" y1="134" x2="40" y2="196" stroke="#cbd5e1" stroke-width="1.4" />
          <polygon points="36,200 45,196 39,190" fill="#cbd5e1" />
          <text x="26" y="206" fill="#f8fafc" font-size="12" font-weight="600">y (B)</text>

          <line x1="96" y1="134" x2="438" y2="134" stroke="#cbd5e1" stroke-width="1.6" />
          <polygon points="444,134 436,130 436,138" fill="#cbd5e1" />
          <text x="450" y="138" fill="#f8fafc" font-size="12" font-weight="600">z</text>

          <!-- E-wave envelope (x-z plane, cyan) -->
          <path d="M 96 134 C 132 42, 168 42, 204 134 C 240 226, 276 226, 312 134 C 348 42, 384 42, 420 134" fill="rgba(125,211,252,0.10)" stroke="#7dd3fc" stroke-width="2" />
          <!-- E vertical field vectors -->
          <g stroke="#7dd3fc" stroke-width="1.3">
            <line x1="126" y1="134" x2="126" y2="79" />
            <line x1="150" y1="134" x2="150" y2="65" />
            <line x1="174" y1="134" x2="174" y2="79" />
            <line x1="234" y1="134" x2="234" y2="189" />
            <line x1="258" y1="134" x2="258" y2="203" />
            <line x1="282" y1="134" x2="282" y2="189" />
            <line x1="342" y1="134" x2="342" y2="79" />
            <line x1="366" y1="134" x2="366" y2="65" />
            <line x1="390" y1="134" x2="390" y2="79" />
          </g>
          <text x="150" y="53" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="600">E</text>

          <!-- B-wave envelope (y-z oblique plane, gold) -->
          <path d="M 96 134 C 122 178, 152 178, 204 134 C 230 90, 260 90, 312 134 C 338 178, 368 178, 420 134" fill="rgba(229,200,142,0.12)" stroke="#e5c88e" stroke-width="2" />
          <g stroke="#e5c88e" stroke-width="1.3">
            <line x1="126" y1="134" x2="112" y2="162" />
            <line x1="150" y1="134" x2="132" y2="167" />
            <line x1="174" y1="134" x2="160" y2="162" />
            <line x1="234" y1="134" x2="248" y2="106" />
            <line x1="258" y1="134" x2="276" y2="101" />
            <line x1="282" y1="134" x2="296" y2="106" />
            <line x1="342" y1="134" x2="328" y2="162" />
            <line x1="366" y1="134" x2="348" y2="167" />
          </g>
          <text x="132" y="184" text-anchor="middle" fill="#f5e3bc" font-size="12" font-weight="600">B</text>

          <!-- Coupled curl annotations -->
          <path d="M 204 118 A 14 14 0 1 1 192 126" fill="none" stroke="#99f6e4" stroke-width="1.3" />
          <polygon points="190,122 197,125 191,130" fill="#99f6e4" />
          <text x="355" y="196" text-anchor="middle" fill="#ccfbf1" font-size="10.2">rot E = -∂B/∂t と rot B = ε₀μ₀ ∂E/∂t</text>
          <text x="355" y="213" text-anchor="middle" fill="#f5e3bc" font-size="10.2">が連鎖して速度 v = 1/√(ε₀μ₀) で z 方向へ伝播</text>
        </svg>
      `,logicSteps:[{step:"論理ステップ 1：真空中（ρ = 0, i = 0）のマクスウェル方程式4式を立てる",detail:"電荷密度 $\\rho = 0$、電流密度 $\\boldsymbol{i} = \\boldsymbol{0}$ とおくと、4つの基礎方程式は次のようになる。<br/>① $\\operatorname{div}\\boldsymbol{E} = 0$、② $\\operatorname{div}\\boldsymbol{B} = 0$、③ $\\operatorname{rot}\\boldsymbol{E} = -\\dfrac{\\partial\\boldsymbol{B}}{\\partial t}$、④ $\\operatorname{rot}\\boldsymbol{B} = \\varepsilon_0\\mu_0\\dfrac{\\partial\\boldsymbol{E}}{\\partial t}$。"},{step:"論理ステップ 2：電場 E の波動方程式を導出する（ノート P.17 上段右）",detail:"③式の両辺の $\\operatorname{rot}$ をとり、空間微分と時間微分の順序交換と ④式を代入すると、$\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{E}) = -\\dfrac{\\partial}{\\partial t}(\\operatorname{rot}\\boldsymbol{B}) = -\\varepsilon_0\\mu_0\\dfrac{\\partial^2\\boldsymbol{E}}{\\partial t^2}$。<br/>ここでベクトル解析の恒等式 $\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{E}) = \\operatorname{grad}(\\operatorname{div}\\boldsymbol{E}) - \\nabla^2\\boldsymbol{E}$ に ①式 $\\operatorname{div}\\boldsymbol{E}=0$ を代入すると左辺は $-\\nabla^2\\boldsymbol{E}$ になる。したがって波動方程式 $\\nabla^2\\boldsymbol{E} = \\varepsilon_0\\mu_0\\dfrac{\\partial^2\\boldsymbol{E}}{\\partial t^2}$ が得られる。"},{step:"論理ステップ 3：磁束密度 B の波動方程式を導出する（ノート P.17 中段）",detail:"同様に ④式の両辺の $\\operatorname{rot}$ をとり ③式を代入すると、$\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{B}) = \\varepsilon_0\\mu_0\\dfrac{\\partial}{\\partial t}(\\operatorname{rot}\\boldsymbol{E}) = -\\varepsilon_0\\mu_0\\dfrac{\\partial^2\\boldsymbol{B}}{\\partial t^2}$。<br/>恒等式 $\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{B}) = \\operatorname{grad}(\\operatorname{div}\\boldsymbol{B}) - \\nabla^2\\boldsymbol{B}$ と ②式 $\\operatorname{div}\\boldsymbol{B}=0$ より、同じく $\\nabla^2\\boldsymbol{B} = \\varepsilon_0\\mu_0\\dfrac{\\partial^2\\boldsymbol{B}}{\\partial t^2}$ が得られる。"},{step:"論理ステップ 4：一般波動方程式との比較から電磁波の速度 v（光速）を求める",detail:"$z$ と $t$ のみに依存する平面波成分では $\\dfrac{\\partial^2 E_x}{\\partial z^2} = \\varepsilon_0\\mu_0\\dfrac{\\partial^2 E_x}{\\partial t^2}$。これを一般的な1次元波動方程式 $\\dfrac{\\partial^2 F(z,t)}{\\partial z^2} - \\dfrac{1}{v^2}\\dfrac{\\partial^2 F(z,t)}{\\partial t^2} = 0$（過去問表記：$\\nabla^2 u = \\dfrac{1}{v^2}\\dfrac{\\partial^2 u}{\\partial t^2}$）と比較すると $\\dfrac{1}{v^2} = \\varepsilon_0\\mu_0$ となる。よって $\\varepsilon_0 = 8.854\\times 10^{-12}\\,\\text{F/m}$、$\\mu_0 = 1.257\\times 10^{-6}\\,\\text{H/m}$ を代入して **$v = \\dfrac{1}{\\sqrt{\\varepsilon_0\\mu_0}} = 2.998\\times 10^8\\,\\text{m/s}$**（有効数字4桁）となり光速 $c$ と一致する。"}],modelAnswer:"真空中（$\\rho=0,\\,\\boldsymbol{j}=\\boldsymbol{0}$）では①$\\nabla\\cdot\\boldsymbol{E}=0$、②$\\nabla\\cdot\\boldsymbol{B}=0$、③$\\nabla\\times\\boldsymbol{E}=-\\partial\\boldsymbol{B}/\\partial t$、④$\\nabla\\times\\boldsymbol{B}=\\varepsilon_0\\mu_0\\partial\\boldsymbol{E}/\\partial t$ が成り立つ。③の両辺の $\\operatorname{rot}$ をとり④と①を用いると $\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{E}) = \\operatorname{grad}(\\operatorname{div}\\boldsymbol{E})-\\nabla^2\\boldsymbol{E} = -\\varepsilon_0\\mu_0\\partial^2\\boldsymbol{E}/\\partial t^2 \\implies \\nabla^2\\boldsymbol{E}=\\varepsilon_0\\mu_0\\partial^2\\boldsymbol{E}/\\partial t^2$。同様に④と②・③から $\\nabla^2\\boldsymbol{B}=\\varepsilon_0\\mu_0\\partial^2\\boldsymbol{B}/\\partial t^2$ を得る。一般波動方程式 $\\nabla^2 u = (1/v^2)\\partial^2 u/\\partial t^2$ と比較し $v = 1/\\sqrt{\\varepsilon_0\\mu_0} = 1/\\sqrt{8.854\\times 10^{-12}\\times 1.257\\times 10^{-6}} = 2.998\\times 10^8\\,\\text{m/s}$。"},{id:"coaxial-inductance",badge:"◎ 導出対策 ④【過去問2年連続】（2024・2025 大問3）",title:"④ 同軸往復回路（半径 $a, b, c$）の自己インダクタンス完全導出",situation:"半径 $a$ の内円柱導体と、内半径 $b$・外半径 $c$ の外円筒導体を同軸に配置して電流 $I$ の往復回路をつくる。2024年度（透磁率一様 $\\mu_0$・**磁気エネルギー法**）と2025年度（内 $\\mu_1$・間隙 $\\mu_0$・外 $\\mu_2$・**部分鎖交磁束法**）の2大パターンを完全に攻略する。",svg:`
        <svg viewBox="0 0 480 230" class="diagram-svg" role="img" aria-label="同軸往復回路(半径a,b,c・透磁率μ1,μ0,μ2)と部分鎖交磁束・磁気エネルギー領域図">
          <defs>
            <pattern id="bpGridCoax" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(125,211,252,0.06)" stroke-width="0.7" />
            </pattern>
          </defs>
          <rect width="480" height="230" rx="10" fill="url(#bpGridCoax)" />
          <text x="240" y="22" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">同軸往復回路の断面と3領域（a &lt; b &lt; c）</text>

          <!-- Concentric circles (center at 142, 122) -->
          <circle cx="142" cy="122" r="82" fill="rgba(153,246,228,0.12)" stroke="#99f6e4" stroke-width="1.6" />
          <circle cx="142" cy="122" r="58" fill="#030712" stroke="#7dd3fc" stroke-width="1.5" />
          <circle cx="142" cy="122" r="58" fill="rgba(125,211,252,0.07)" />
          <circle cx="142" cy="122" r="28" fill="rgba(229,200,142,0.22)" stroke="#e5c88e" stroke-width="1.6" />

          <!-- Radii lines -->
          <line x1="142" y1="122" x2="170" y2="122" stroke="#e5c88e" stroke-width="1.4" />
          <text x="156" y="116" text-anchor="middle" fill="#f5e3bc" font-size="10.5" font-weight="600">a</text>
          <line x1="142" y1="122" x2="183" y2="81" stroke="#7dd3fc" stroke-width="1.4" />
          <text x="169" y="96" fill="#bae6fd" font-size="10.5" font-weight="600">b</text>
          <line x1="142" y1="122" x2="142" y2="40" stroke="#99f6e4" stroke-width="1.4" />
          <text x="133" y="57" fill="#ccfbf1" font-size="10.5" font-weight="600">c</text>

          <text x="142" y="140" text-anchor="middle" fill="#f5e3bc" font-size="10">μ₁ (+I)</text>
          <text x="142" y="167" text-anchor="middle" fill="#bae6fd" font-size="10">μ₀</text>
          <text x="142" y="196" text-anchor="middle" fill="#ccfbf1" font-size="10">μ₂ (-I)</text>

          <line x1="242" y1="36" x2="242" y2="210" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

          <!-- Summary formulas right side -->
          <text x="360" y="54" text-anchor="middle" fill="#f5e3bc" font-size="10.8" font-weight="600">① 0 &lt; r &lt; a（内円柱・一様電流）</text>
          <text x="360" y="72" text-anchor="middle" fill="#cbd5e1" font-size="9.8">B₁ = μ₁Ir/(2πa²)、鎖交割合 r²/a²</text>
          <text x="360" y="88" text-anchor="middle" fill="#fde68a" font-size="10">→ Φ₁ = μ₁Il / (8π)</text>

          <text x="360" y="114" text-anchor="middle" fill="#bae6fd" font-size="10.8" font-weight="600">② a &lt; r &lt; b（導体間隙・全電流鎖交）</text>
          <text x="360" y="132" text-anchor="middle" fill="#cbd5e1" font-size="9.8">B₂ = μ₀I/(2πr)、鎖交割合 1</text>
          <text x="360" y="148" text-anchor="middle" fill="#7dd3fc" font-size="10">→ Φ₂ = (μ₀Il / 2π) ln(b/a)</text>

          <text x="360" y="174" text-anchor="middle" fill="#ccfbf1" font-size="10.8" font-weight="600">③ b &lt; r &lt; c（外円筒・逆電流混在）</text>
          <text x="360" y="192" text-anchor="middle" fill="#cbd5e1" font-size="9.6">I_in(r) = I(c²-r²)/(c²-b²)、r &gt; c は B=0</text>
          <text x="360" y="210" text-anchor="middle" fill="#86efac" font-size="9.5">重み (c²-r²)/(c²-b²) を掛けて積分！</text>
        </svg>
      `,logicSteps:[{step:"論理ステップ 1：アンペールの法則で各領域の I(r) と B(r) を求める",detail:"半径 $r$ の同心円内の正味電流 $I(r)$ を求める（一様電流密度）：<br/>① $0 \\lt r \\lt a$：$I(r) = I\\dfrac{r^2}{a^2} \\implies B_1(r) = \\dfrac{\\mu_1 I r}{2\\pi a^2}$<br/>② $a \\lt r \\lt b$：$I(r) = I \\implies B_2(r) = \\dfrac{\\mu_0 I}{2\\pi r}$<br/>③ $b \\lt r \\lt c$：戻りの面積比 $\\dfrac{r^2-b^2}{c^2-b^2}$ を引き $I(r) = I\\left(1 - \\dfrac{r^2-b^2}{c^2-b^2}\\right) = I\\dfrac{c^2-r^2}{c^2-b^2} \\implies B_3(r) = \\dfrac{\\mu_2 I(c^2-r^2)}{2\\pi r(c^2-b^2)}$<br/>④ $r>c$：$+I$ と $-I$ が相殺し **$I(r)=0,\\; B_4(r)=0$**。"},{step:"論理ステップ 2：内円柱内部（0 < r < a）が μ₁Il/(8π) になる理由（超重要）",detail:"・**部分鎖交磁束法（2025型）**：半径 $r$ の磁束 $B_1(r)l\\,dr$ は内側部分の電流 $I\\frac{r^2}{a^2}$ としか鎖交しないため、鎖交数重み **$\\dfrac{r^2}{a^2}$** を掛けて積分：$\\Phi_1 = \\int_0^a \\dfrac{r^2}{a^2} B_1(r) l\\,dr = \\dfrac{\\mu_1 I l}{2\\pi a^4}\\int_0^a r^3 dr = \\dfrac{\\mu_1 I l}{8\\pi}$。<br/>・**磁気エネルギー法（2024型）**：長さ $l$ あたりの $U_1 = \\int_0^a \\dfrac{B_1^2}{2\\mu_1}(2\\pi r l\\,dr) = \\dfrac{\\mu_1 I^2 l}{16\\pi} = \\dfrac{1}{2}L_1 I^2 \\implies L_1 = \\dfrac{\\mu_1 l}{8\\pi}$ で完全一致！"},{step:"論理ステップ 3：外円筒内部（b < r < c）の積分の実行",detail:"半径 $r$ にある磁束 $B_3(r) l\\,dr$ が鎖交する正味電流割合も **$\\dfrac{I(r)}{I} = \\dfrac{c^2-r^2}{c^2-b^2}$** である（磁気エネルギーでも $B_3^2$ に $(c^2-r^2)^2$ が現れ同形）。よって $\\Phi_3 = \\int_b^c \\dfrac{c^2-r^2}{c^2-b^2} B_3(r) l\\,dr = \\dfrac{\\mu_2 I l}{2\\pi(c^2-b^2)^2}\\int_b^c \\dfrac{(c^2-r^2)^2}{r}\\,dr$。<br/>被積分関数を展開 $\\dfrac{c^4}{r} - 2c^2 r + r^3$ して積分すると $\\left[c^4\\ln r - c^2 r^2 + \\dfrac{r^4}{4}\\right]_b^c = c^4\\ln\\dfrac{c}{b} - \\dfrac{(c^2-b^2)(3c^2-b^2)}{4}$ となる。"},{step:"論理ステップ 4：全領域の和から自己インダクタンス L をまとめる",detail:"3領域の鎖交磁束（または磁気エネルギー $U_{\\text{all}} = U_1+U_2+U_3 = \\frac{1}{2}LI^2$）を合計して $I$ で割ると（長さ $l=1$ とすれば単位長さあたり）、$$L = \\frac{\\mu_1 l}{8\\pi} + \\frac{\\mu_0 l}{2\\pi}\\ln\\frac{b}{a} + \\frac{\\mu_2 l}{2\\pi}\\left[\\frac{c^4}{(c^2-b^2)^2}\\ln\\frac{c}{b} - \\frac{3c^2-b^2}{4(c^2-b^2)}\\right]$$"}],modelAnswer:"アンペールの法則より $B_1=\\frac{\\mu_1 I r}{2\\pi a^2}$、$B_2=\\frac{\\mu_0 I}{2\\pi r}$、$B_3=\\frac{\\mu_2 I(c^2-r^2)}{2\\pi r(c^2-b^2)}$、$B_4=0$。部分鎖交磁束重み（$0 \\lt r \\lt a$ で $r^2/a^2$、$b \\lt r \\lt c$ で $(c^2-r^2)/(c^2-b^2)$）またはエネルギー積分 $U=\\int \\frac{B^2}{2\\mu}dV = \\frac{1}{2}LI^2$ より、$\\Phi_1 = \\frac{\\mu_1 I l}{8\\pi}$、$\\Phi_2 = \\frac{\\mu_0 I l}{2\\pi}\\ln\\frac{b}{a}$、$\\Phi_3 = \\frac{\\mu_2 I l}{2\\pi}\\left[\\frac{c^4}{(c^2-b^2)^2}\\ln\\frac{c}{b}-\\frac{3c^2-b^2}{4(c^2-b^2)}\\right]$。よって $L = \\frac{\\Phi_1+\\Phi_2+\\Phi_3}{I}$ となる。"}],maxwellEquations:[{num:"①",name:"ガウスの法則（電場）",integral:"$$\\int_S \\boldsymbol{E} \\cdot \\boldsymbol{n}\\,dS = \\frac{1}{\\varepsilon_0}\\int_V \\rho\\,dV$$",differential:"$$\\nabla \\cdot \\boldsymbol{E} = \\frac{\\rho}{\\varepsilon_0}$$",meaning:"電荷 $\\rho\\,[\\text{C/m}^3]$ が電場の湧き出し口。**過去問では積分形の電荷を必ず体積積分で書く指定あり**。"},{num:"②",name:"ガウスの法則（磁場）",integral:"$$\\int_S \\boldsymbol{B} \\cdot \\boldsymbol{n}\\,dS = 0$$",differential:"$$\\nabla \\cdot \\boldsymbol{B} = 0$$",meaning:"単磁荷（N極だけ・S極だけ）は存在せず、磁力線は必ず閉じる。"},{num:"③",name:"ファラデーの電磁誘導の法則",integral:"$$\\oint_C \\boldsymbol{E} \\cdot d\\boldsymbol{l} = -\\frac{d}{dt}\\int_S \\boldsymbol{B} \\cdot \\boldsymbol{n}\\,dS$$",differential:"$$\\nabla \\times \\boldsymbol{E} = -\\frac{\\partial \\boldsymbol{B}}{\\partial t}$$",meaning:"磁束密度の時間変化が、その変化を妨げる向き（負号）の渦電場をつくる。"},{num:"④",name:"マクスウェル・アンペールの法則",integral:"$$\\oint_C \\boldsymbol{B} \\cdot d\\boldsymbol{l} = \\mu_0 \\int_S \\left(\\boldsymbol{j} + \\varepsilon_0 \\frac{\\partial \\boldsymbol{E}}{\\partial t}\\right) \\cdot \\boldsymbol{n}\\,dS$$",differential:"$$\\nabla \\times \\boldsymbol{B} = \\mu_0 \\boldsymbol{j} + \\varepsilon_0 \\mu_0 \\frac{\\partial \\boldsymbol{E}}{\\partial t}$$",meaning:"伝導電流密度（**過去問では $\\boldsymbol{j}$ を使用**）と変位電流が渦磁場をつくる。"}],units:[{id:"unit-induction",chapter:"CHAPTER 01（ノート P.1〜P.5 / テキスト Lecture 9）",category:"explanation",title:"電磁誘導の法則・レンツの法則・運動回路と回転コイル",summary:"磁束の定義、ファラデーの法則（積分形・微分形）、ストークスの定理、運動する回路の掃過面積からのローレンツ力導出、回転円形コイルの2通りの解法を整理。",blocks:[{heading:"1. 磁束とファラデーの電磁誘導の法則（ノート P.1 / テキスト 9.1節）",body:"回路を縁とする面 $S$ を貫く磁束（Magnetic flux）は $\\Phi(t) = \\int_S \\boldsymbol{B}(\\boldsymbol{r}, t) \\cdot \\boldsymbol{n}(\\boldsymbol{r})\\,dS\\,[\\text{Wb}]$（$1\\,\\text{Wb} = 1\\,\\text{T}\\cdot\\text{m}^2$）で定義される。磁束が時間変化すると誘導起電力 $\\phi_{em} = -\\dfrac{d\\Phi}{dt}$ が生じる。負号は**レンツの法則**（磁場の変化を妨げる向きに誘導電流・起電力が生じる）を表す。<br/>※ノート P.3 の注意点：演習問題などで磁界の強さ $H$ が与えられた場合も、真空中では **$B = \\mu_0 H$** に変換して扱えるようにしておくこと。",formula:"$$\\phi_{em} = -\\frac{d\\Phi}{dt} = \\oint_C \\boldsymbol{E} \\cdot d\\boldsymbol{l}$$"},{heading:"2. ストークスの定理による微分形と静磁場の対比（ノート P.2 / テキスト P.145–146）",body:"左辺の線積分にストークスの定理 $\\oint_C \\boldsymbol{E}\\cdot d\\boldsymbol{l} = \\int_S (\\operatorname{rot}\\boldsymbol{E})\\cdot \\boldsymbol{n}\\,dS$ を適用し、右辺とまとめると $\\int_S \\left(\\operatorname{rot}\\boldsymbol{E} + \\dfrac{\\partial \\boldsymbol{B}}{\\partial t}\\right)\\cdot \\boldsymbol{n}\\,dS = 0$。これが任意の面 $S$ で成り立つため、微分形が得られる。<br/>一方、磁場が時間変化しない**静磁場**（$\\partial\\boldsymbol{B}/\\partial t = \\boldsymbol{0}$）では $\\nabla\\times\\boldsymbol{E} = \\boldsymbol{0}$（**渦なしの電場**）に戻る（テキスト P.146）。",formula:"$$\\nabla \\times \\boldsymbol{E} = \\operatorname{rot}\\boldsymbol{E} = -\\frac{\\partial \\boldsymbol{B}(\\boldsymbol{r}, t)}{\\partial t}$$"},{heading:"3. 運動する回路とローレンツ力、回転円形コイルの2通りの導出（P.141–144 / ノート P.4〜5）",body:"時間変化しない静磁場中を回路が速度 $\\boldsymbol{v}$ で動くとき、微小時間 $\\Delta t$ に線素 $d\\boldsymbol{l}$ が掃く面積素は $d\\boldsymbol{S}_3 = (\\boldsymbol{v}\\Delta t)\\times d\\boldsymbol{l}$ となる。ガウスの法則 $\\nabla\\cdot\\boldsymbol{B}=0$ より閉面の全磁束がゼロであることから $\\Delta\\Phi = -\\Delta t \\oint_C (\\boldsymbol{v}\\times\\boldsymbol{B})\\cdot d\\boldsymbol{l}$ となり、運動による起電力 $\\phi_{em} = \\oint_C (\\boldsymbol{v}\\times\\boldsymbol{B})\\cdot d\\boldsymbol{l}$ が得られる（テキスト P.141–142）。<br/>**例題（P.143 回転円形コイル）**：一様磁場 $\\boldsymbol{B}=(0,0,B)$ 中で半径 $a$ の円形コイルを $x$ 軸まわりに角速度 $\\omega$（$\\theta = \\omega t$）で回転させる。<br/>・**方法1（ファラデーの法則）**：$\\Phi(t) = \\pi a^2 B \\cos\\omega t \\implies \\phi_{em} = -\\dfrac{d\\Phi}{dt} = \\pi a^2 B \\omega \\sin\\omega t$。<br/>・**方法2（ローレンツ力）**：角度 $\\varphi$ の微小部分の速度 $\\boldsymbol{v} = (0, -v\\sin\\omega t, v\\cos\\omega t)$（$v = a\\omega\\sin\\varphi$）より $\\boldsymbol{v}\\times\\boldsymbol{B} = (-vB\\sin\\omega t, 0, 0)$。線素 $d\\boldsymbol{l}=(-dl\\sin\\varphi, \\dots)$ との内積を一周積分すると $\\phi_{em} = \\int_0^{2\\pi} a\\omega B \\sin^2\\varphi \\sin\\omega t \\cdot a\\,d\\varphi = \\pi a^2 B \\omega \\sin\\omega t$ となり完全に一致！"}]},{id:"unit-inductance",chapter:"CHAPTER 02（ノート P.6〜P.8 / テキスト Lecture 10）",category:"explanation",title:"自己・相互インダクタンス、RL過渡現象、静磁場エネルギー",summary:"ソレノイドの自己インダクタンス、RL回路の時定数、相互インダクタンスの相反定理と代表例題（同軸ソレノイド・同心円形コイル）、結合不等式、磁気エネルギー密度を整理。",blocks:[{heading:"1. 自己インダクタンスとソレノイド（ノート P.7 / テキスト 10.1節）",body:"巻数 $N$、電流 $I$、磁束 $\\Phi$ のとき自己インダクタンスは $L = \\dfrac{N\\Phi}{I}\\,[\\text{H}]$（$1\\,\\text{H}=1\\,\\text{T}\\cdot\\text{m}^2/\\text{A}=1\\,\\text{V}\\cdot\\text{s}/\\text{A}$）。長さ $l$、断面積 $S$、単位長さあたりの巻数 $n$ のソレノイドでは内部磁束密度 $B = \\mu_0 n I$（$\\mu_0 = 4\\pi\\times 10^{-7} \\approx 1.257\\times 10^{-6}\\,\\text{H/m}$）より、全巻数 $N=nl$ を掛けて $L = \\mu_0 n^2 S l$。すなわちコイルの長さと断面積に比例し、**単位長さあたりの巻数の2乗に比例**する。",formula:"$$\\phi_{em} = -N\\frac{d\\Phi}{dt} = -L\\frac{dI(t)}{dt}, \\qquad L = \\mu_0 n^2 S l$$"},{heading:"2. RL回路の過渡現象と時定数（ノート P.7〜8 / テキスト P.151–153）",body:"起電力 $\\phi$ の電源・抵抗 $R$・コイル $L$ の直列回路。<br/>・**SW OFF→ON**（$I(0)=0$）：$RI + L\\dfrac{dI}{dt} = \\phi$ を解くと $I(t) = \\dfrac{\\phi}{R}\\left(1 - e^{-\\frac{R}{L}t}\\right)$。時定数（緩和時間）$\\tau = \\dfrac{L}{R}$ で定常値 $\\phi/R$ の $1 - 1/e \\approx 63.2\\%$ に達する。<br/>・**SW ON→OFF**（十分時間後 $I(0)=\\phi/R$）：$\\dfrac{dI}{dt} + \\dfrac{R}{L}I = 0$ より $I(t) = \\dfrac{\\phi}{R} e^{-\\frac{R}{L}t}$。"},{heading:"3. 相互インダクタンス・重要例題（同軸ソレノイド・同心円形コイル）と磁気エネルギー（ノート P.6, 8 / P.154–162）",body:"コイル1の電流 $I_1$ がコイル2（巻数 $N_2$）に鎖交磁束 $\\Phi_{21}$ をつくるとき $M_{21} = \\dfrac{N_2 \\Phi_{21}}{I_1}$。常に相反定理 **$M_{12} = M_{21} \\equiv M$** が成り立ち、結合の条件 **$L_1 L_2 \\ge M^2$**（漏れ磁束がゼロのとき等号）を満たす。<br/>・**例題1（ノート P.6 / P.154）：同軸二重ソレノイド**（内側半径 $R_1$・巻数 $N_1$、外側巻数 $N_2$・長さ $l_2$）：外側ソレノイド内部の磁場 $B_2 = \\mu_0 I_2 n_2$ より $N_1\\Phi_{12} = N_1\\pi R_1^2 \\mu_0 I_2 n_2 \\implies M = \\dfrac{\\mu_0 N_1 N_2 \\pi R_1^2}{l_2}$。<br/>・**例題2・3（ノート P.6 / P.155–156）：同一平面上の大小円形コイル（$R_1 \\gg R_2$）**：大コイル中心の磁場 $B_1 = \\dfrac{\\mu_0 I_1 N_1}{2R_1}$ が小コイル面（面積 $\\pi R_2^2$）を一様に貫くので $M = \\dfrac{\\mu_0}{2}\\pi N_1 N_2 \\dfrac{R_2^2}{R_1}$。<br/>・**静磁場エネルギー密度（ノート P.6, 8 / P.159–160）**：コンデンサの静電エネルギー密度 $u_e = \\dfrac{1}{2}\\varepsilon_0 E^2$ に対応し、コイルの磁気エネルギー $U_m = \\dfrac{1}{2}LI^2 = \\dfrac{1}{2\\mu_0}B^2 V$ より単位体積あたりのエネルギー密度が求まる。",formula:"$$U_m = \\frac{1}{2}LI^2 = \\frac{1}{2\\mu_0}B^2 V \\implies u_m = \\frac{1}{2\\mu_0}B^2 \\qquad \\left(L_1 L_2 \\ge M^2\\right)$$"}]},{id:"unit-oscillation",chapter:"CHAPTER 03（ノート P.9〜P.13）",category:"explanation",title:"変圧器・うず電流・LC電磁振動・RLC減衰振動",summary:"変圧器の巻数比（例題4含む）、うず電流と表皮効果、LC振動のエネルギー保存とRLC減衰振動の減衰項を整理。",blocks:[{heading:"1. 変圧器の原理とうず電流・表皮効果（ノート P.9〜10 / テキスト P.160 例題4）",body:"変圧器の3つの役割は「①電圧変換・②インピーダンス変換・③直流絶縁」。鉄心中の共通磁束が時間変化し、1次起電力 $\\phi_1 = L_1 \\dfrac{dI_1}{dt}$・2次起電力 $\\phi_2 = -M \\dfrac{dI_1}{dt}$ より $\\phi_2 = -\\dfrac{M}{L_1}\\phi_1 = -\\dfrac{n_2}{n_1}\\phi_1$、巻数比として $\\dfrac{e_1}{e_2} = \\dfrac{v_1}{v_2} = \\dfrac{N_1}{N_2}$ が成り立つ（理想変圧器では $I_1/I_2 = N_2/N_1$）。<br/>また導体板に変化磁場を加えると**うず電流**が生じ、ジュール熱による損失（うず電流損）の原因となる一方、電磁ブレーキ（電車のブレーキ等）や誘導電動機に応用される。高周波電流が導線表面付近に集中する現象を**表皮効果**（内部でうず電流が元の電流と打ち消し合う）という。"},{heading:"2. LC回路の電磁振動（ノート P.11〜12）",body:"抵抗のない理想LC回路では静電エネルギー $U_E = \\dfrac{q^2}{2C}$ と磁気エネルギー $U_B = \\dfrac{1}{2}Li^2$ の総和 $U = U_E + U_B$ が一定（$\\dfrac{dU}{dt}=0$）。微分方程式 $L\\dfrac{d^2 q}{dt^2} + \\dfrac{q}{C} = 0$ より、角振動数 $\\omega = \\dfrac{1}{\\sqrt{LC}}$ で永久に単振動する。",formula:"$$q(t) = Q\\cos(\\omega t + \\phi), \\qquad \\omega = \\frac{1}{\\sqrt{LC}}$$"},{heading:"3. RLC回路の減衰振動（ノート P.13）",body:"抵抗 $R$ によるジュール熱消費 $\\dfrac{dU}{dt} = -i^2 R$ を加えると $L\\dfrac{d^2 q}{dt^2} + R\\dfrac{dq}{dt} + \\dfrac{1}{C}q = 0$。振幅が指数関数 $\\exp\\!\\left(-\\dfrac{R}{2L}t\\right)$ で減衰しながら振動する（※演習問題#11 問7に直結！）。",formula:"$$q(t) = Q \\exp\\!\\left(-\\frac{R}{2L}t\\right)\\cos(\\omega' t + \\phi), \\quad \\omega' = \\sqrt{\\omega^2 - \\left(\\frac{R}{2L}\\right)^2}$$"}]},{id:"unit-displacement",chapter:"CHAPTER 04（ノート P.13〜P.16 / テキスト 12.1〜12.3節 / ◎ 試験必出）",category:"supplement",defaultOpen:!0,title:"◎ 変位電流とアンペール・マクスウェルの法則（P.179 例題1）",summary:"コンデンサ極板間でアンペールの法則が破綻する理由、変位電流の導入、導体内の変位電流と伝導電流の比、そして◎印の円形コンデンサ極板内外の磁場導出。",blocks:[{heading:"1. なぜ「変位電流」が必要なのか？（ノート P.13〜14 / テキスト 12.2節）",body:"コンデンサを充電中の回路で、導線を囲む閉曲線 $C$ を張る2つの曲面 $S_1$（導線を貫く）と $S_2$（極板間を通る）を考える。$S_1$ では $\\int_{S_1}\\boldsymbol{i}\\cdot d\\boldsymbol{S} = I \\neq 0$ だが、$S_2$ には伝導電流が流れていないため $0$ となり、従来のアンペールの法則 $\\oint_C \\boldsymbol{B}\\cdot d\\boldsymbol{l} = \\mu_0 I$ が矛盾する（数学的にも $\\nabla\\cdot(\\nabla\\times\\boldsymbol{B}) = 0$ なのに $\\mu_0 \\nabla\\cdot\\boldsymbol{i} \\neq 0$ となる）。<br/>極板間の電場 $E = \\dfrac{Q}{\\varepsilon_0 S}$ より電束 $\\Phi_E = \\varepsilon_0 E S = Q$ の時間微分 $\\dfrac{d\\Phi_E}{dt} = \\varepsilon_0 S \\dfrac{dE}{dt} = I(t) = I_d$（**変位電流**、変位電流密度 $\\boldsymbol{i}_d = \\varepsilon_0 \\dfrac{\\partial\\boldsymbol{E}}{\\partial t}$）を導入することで、全電流 $\\boldsymbol{i}+\\varepsilon_0\\partial\\boldsymbol{E}/\\partial t$ の発散がゼロとなり矛盾が解消された。",formula:"$$\\oint_C \\boldsymbol{B}\\cdot d\\boldsymbol{l} = \\mu_0 (I + I_d) = \\mu_0 \\int_S \\left(\\boldsymbol{i} + \\varepsilon_0 \\frac{\\partial \\boldsymbol{E}}{\\partial t}\\right)\\cdot \\boldsymbol{n}\\,dS$$"},{heading:"2. ◎ 試験必出：円形コンデンサ極板内外の磁場（ノート P.15 / P.179 例題1）",body:"半径 $R$ の円形極板コンデンサに電流 $I(t)$ が流れるとき、極板間の変位電流密度は一様で $i_d = \\dfrac{I_d}{S} = \\varepsilon_0 \\dfrac{dE}{dt} = \\dfrac{I(t)}{\\pi R^2}$。<br/>中心軸から距離 $r$ の円周 $C$ にアンペール・マクスウェルの法則を適用する：<br/>・**極板内部（$r \\lt R$）**：円内を通る変位電流は $i_d \\cdot \\pi r^2 = \\dfrac{I(t)}{\\pi R^2} \\pi r^2$。よって $2\\pi r B = \\mu_0 \\dfrac{I(t)}{\\pi R^2}\\pi r^2 \\implies B(r,t) = \\dfrac{\\mu_0 r}{2\\pi R^2}I(t)$。<br/>・**極板外部（$r \\ge R$）**：円内に極板全体（面積 $\\pi R^2$）が含まれるため $2\\pi r B = \\mu_0 I(t) \\implies B(r,t) = \\dfrac{\\mu_0 I(t)}{2\\pi r}$。",formula:"$$B(r,t) = \\begin{cases} \\dfrac{\\mu_0 r}{2\\pi R^2}I(t) & (r \\lt R\\text{：}r\\text{に比例}) \\\\[8pt] \\dfrac{\\mu_0 I(t)}{2\\pi r} & (r \\ge R\\text{：}1/r\\text{に反比例}) \\end{cases}$$",svg:`
            <svg viewBox="0 0 640 220" class="diagram-svg" role="img" aria-label="円形コンデンサ極板内外のアンペール周回路と磁束密度B(r)のグラフ">
              <defs>
                <pattern id="bpGrid3" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(125,211,252,0.06)" stroke-width="0.7" />
                </pattern>
              </defs>
              <rect width="640" height="220" rx="10" fill="url(#bpGrid3)" />
              <text x="150" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">極板間の変位電流と周回路 C</text>
              <circle cx="150" cy="116" r="54" fill="rgba(125,211,252,0.12)" stroke="#7dd3fc" stroke-width="1.8" />
              <circle cx="150" cy="116" r="30" fill="none" stroke="#e5c88e" stroke-width="1.6" stroke-dasharray="4 3" />
              <circle cx="150" cy="116" r="78" fill="none" stroke="#93c5fd" stroke-width="1.4" stroke-dasharray="4 3" />
              <line x1="150" y1="116" x2="204" y2="116" stroke="#7dd3fc" stroke-width="1.2" />
              <text x="176" y="110" fill="#bae6fd" font-size="11">R</text>
              <line x1="150" y1="116" x2="128" y2="96" stroke="#e5c88e" stroke-width="1.2" />
              <text x="122" y="92" fill="#f5e3bc" font-size="10.5">r&lt;R</text>
              <text x="150" y="206" text-anchor="middle" fill="#94a3b8" font-size="10.5">r≧R の閉曲線は全変位電流 I_d = I(t) を囲む</text>

              <line x1="305" y1="22" x2="305" y2="200" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

              <text x="475" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">距離 r と磁束密度 B(r) の変化</text>
              <line x1="350" y1="176" x2="600" y2="176" stroke="#cbd5e1" stroke-width="1.5" />
              <polygon points="604,176 597,172 597,180" fill="#cbd5e1" />
              <line x1="350" y1="176" x2="350" y2="48" stroke="#cbd5e1" stroke-width="1.5" />
              <polygon points="350,44 346,51 354,51" fill="#cbd5e1" />
              <text x="610" y="180" fill="#e2e8f0" font-size="11.5">r</text>
              <text x="332" y="54" fill="#e2e8f0" font-size="11.5">B(r)</text>
              <line x1="435" y1="68" x2="435" y2="176" stroke="rgba(229,200,142,0.45)" stroke-width="1.2" stroke-dasharray="4 3" />
              <text x="435" y="192" text-anchor="middle" fill="#f5e3bc" font-size="11" font-weight="600">R</text>
              <line x1="350" y1="176" x2="435" y2="68" stroke="#e5c88e" stroke-width="2.4" />
              <path d="M 435 68 Q 470 116 588 150" fill="none" stroke="#7dd3fc" stroke-width="2.4" />
              <circle cx="435" cy="68" r="4" fill="#f5e3bc" />
              <text x="444" y="64" fill="#f5e3bc" font-size="10.5">最大値 μ₀I / (2πR)</text>
              <text x="372" y="114" fill="#f5e3bc" font-size="10.5">∝ r</text>
              <text x="518" y="116" fill="#bae6fd" font-size="10.5">∝ 1/r</text>
            </svg>
          `},{heading:"3. 導体内の変位電流と伝導電流の比（テキスト P.180）",body:"電気抵抗率 $\\rho$（電気伝導度 $\\sigma = 1/\\rho$）の導体内部に振動電場 $\\boldsymbol{E}(t) = \\boldsymbol{E}_0\\sin\\omega t$ がかかると、伝導電流密度は $\\boldsymbol{i}(t) = \\dfrac{\\boldsymbol{E}}{\\rho} = \\sigma\\boldsymbol{E}$、変位電流密度は $\\boldsymbol{i}_d = \\varepsilon_0\\dfrac{d\\boldsymbol{E}}{dt} = \\varepsilon_0\\omega\\boldsymbol{E}_0\\cos\\omega t$ となる。振幅の比は $\\left|\\dfrac{\\boldsymbol{i}_d}{\\boldsymbol{i}}\\right| = \\varepsilon_0\\omega\\rho = \\dfrac{\\varepsilon_0\\omega}{\\sigma}$ で与えられ、一般の導体（$\\rho \\sim 10^{-8}\\,\\Omega\\cdot\\text{m}$、$\\varepsilon_0 \\sim 10^{-11}\\,\\text{F/m}$）では $|\\boldsymbol{i}_d/\\boldsymbol{i}| \\sim 10^{-19}\\omega$ となって通常の交流（$\\omega \\sim 10^2\\,\\text{s}^{-1}$）では極めて小さいが、絶縁体（ガラス等）や電磁波の伝播には不可欠な項である（※12.7節 問1に直結）。",formula:"$$\\left|\\frac{\\boldsymbol{i}_d}{\\boldsymbol{i}}\\right| = \\varepsilon_0\\omega\\rho = \\frac{\\varepsilon_0\\omega}{\\sigma}$$"}]},{id:"unit-em-waves",chapter:"CHAPTER 05【新規】（ノート P.17〜P.18 / テキスト 12.4〜12.6節 / ◎ 試験必出）",category:"supplement",defaultOpen:!0,title:"◎ 電磁波の波動方程式・ポインティングベクトル・偏光",summary:"新規◎の真空中における波動方程式と光速導出、進行波・後退波、正弦平面波の振幅比 E₀ = cB₀、横波性と電磁波スペクトル、偏光板、そしてノート P.18 の電磁場エネルギーとポインティング・ベクトル・連続の方程式を完全整理。",blocks:[{heading:"1. ◎ 真空中の電磁波の波動方程式と進行波・後退波（ノート P.17 / テキスト 12.4節）",body:"電荷も電流もない真空中（$\\rho=0,\\,\\boldsymbol{i}=\\boldsymbol{0}$）のマクスウェル方程式から導かれる波動方程式 $\\nabla^2\\boldsymbol{E} = \\varepsilon_0\\mu_0\\dfrac{\\partial^2\\boldsymbol{E}}{\\partial t^2}$、$\\nabla^2\\boldsymbol{B} = \\varepsilon_0\\mu_0\\dfrac{\\partial^2\\boldsymbol{B}}{\\partial t^2}$ は、1次元（$z, t$ のみ依存）では $\\dfrac{\\partial^2 F}{\\partial z^2} - \\dfrac{1}{v^2}\\dfrac{\\partial^2 F}{\\partial t^2} = 0$（$v = \\dfrac{1}{\\sqrt{\\varepsilon_0\\mu_0}} \\approx 2.9979\\times 10^8\\,\\text{m/s} = c$）と書ける。<br/>・**一般解（ダランベールの解）**：$F(z,t) = f(z - vt) + g(z + vt)$（**$f(z-vt)$ が $+z$ 方向の進行波**、**$g(z+vt)$ が $-z$ 方向の後退波**）。<br/>・**電場と磁束密度の関係**：$E_x(z,t) = f(z-vt) + g(z+vt)$ に対し、$\\dfrac{\\partial E_x}{\\partial z} + \\dfrac{\\partial B_y}{\\partial t} = 0$ 等から **$B_y(z,t) = \\dfrac{1}{v}f(z-vt) - \\dfrac{1}{v}g(z+vt)$** となる（進行波と同位相だが、逆向き後退波では $\\boldsymbol{B}$ の符号が反転する！）。<br/>・**正弦平面波と基本パラメータ**：$E_x(z,t) = E_0\\sin(kz - \\omega t)$、$B_y(z,t) = \\dfrac{E_0}{v}\\sin(kz - \\omega t)$（**$E_0 = v B_0 = c B_0$**）。ここで $\\omega = kv$（角振動数）、$\\nu = \\dfrac{\\omega}{2\\pi}$（振動数）、$\\lambda = \\dfrac{v}{\\nu}$（波長）、$k = \\dfrac{\\omega}{v} = \\dfrac{2\\pi}{\\lambda}$（角波数）、そして **$c = \\lambda\\nu$** が成り立つ。",formula:"$$E_x(z,t) = E_0\\sin(kz - \\omega t), \\quad B_y(z,t) = \\frac{E_0}{c}\\sin(kz - \\omega t), \\quad c = \\frac{1}{\\sqrt{\\varepsilon_0\\mu_0}} = \\lambda\\nu$$"},{heading:"2. 電磁波の横波性・電磁波スペクトル・偏光板と恒等式（テキスト P.187, P.191〜193）",body:"3次元平面波 $\\boldsymbol{E}(\\boldsymbol{r},t) = \\boldsymbol{E}_0\\sin(\\omega t - \\boldsymbol{k}\\cdot\\boldsymbol{r})$（波数ベクトル $\\boldsymbol{k}=(k_x,k_y,k_z)$、$\\omega = ck$）を真空のガウスの法則 $\\nabla\\cdot\\boldsymbol{E}=0$ に代入すると $-\\boldsymbol{k}\\cdot\\boldsymbol{E}_0\\cos(\\omega t - \\boldsymbol{k}\\cdot\\boldsymbol{r})=0 \\implies \\boldsymbol{k}\\cdot\\boldsymbol{E}_0 = 0$。同様に $\\boldsymbol{k}\\cdot\\boldsymbol{B}_0 = 0$ かつ $\\boldsymbol{E}\\perp\\boldsymbol{B}$ となるため、**電磁波は進行方向 $\\boldsymbol{k}$（$\\boldsymbol{E}\\times\\boldsymbol{B}$ の向き）に垂直な面内にのみ成分をもつ「横波」**である（点光源からの球面波でも局所的に直交する）。<br/>・**偏光と偏光板（テキスト P.191–192）**：$y$ 軸方向のみ通す偏光板に $y$ 軸となす角 $\\theta$ の偏光が入射すると、通過振幅は $\\cos\\theta$ 倍となり透過エネルギーは **$U_e = U_0\\cos^2\\theta$** となる。偏りのない自然光を $0\\sim\\pi$ で平均すると $\\overline{U_e} = \\dfrac{U_0}{\\pi}\\int_0^\\pi \\frac{1+\\cos 2\\theta}{2}\\,d\\theta = \\dfrac{U_0}{2}$（**強度はちょうど半分**になる）。<br/>・**ベクトル恒等式（テキスト P.192 例題3）**：$\\nabla\\times(\\nabla\\times\\boldsymbol{A}) = \\nabla(\\nabla\\cdot\\boldsymbol{A}) - \\Delta\\boldsymbol{A}$ は $x$ 成分を $\\partial_y(\\partial_x A_y - \\partial_y A_x) - \\partial_z(\\partial_z A_x - \\partial_x A_z) = \\partial_x(\\partial_x A_x + \\partial_y A_y + \\partial_z A_z) - (\\partial_x^2+\\partial_y^2+\\partial_z^2)A_x$ と整理すれば即座に証明できる。",table:{headers:["電磁波の分類（図12.5）","おおよその波長 λ [m]","おおよその周波数 ν [Hz]","主な特徴・備考"],rows:[["ラジオ波（AM・FM・TV）","約 $3\\times 10^4 \\sim 3\\text{ m}$ 前後","$10^4 \\sim 10^8\\text{ Hz}$","放送電波。水平偏波ではアンテナも水平方向に配置"],["マイクロ波（レーダー等）","約 $3\\text{ m} \\sim 3\\times 10^{-4}\\text{ m}$","$10^8 \\sim 10^{12}\\text{ Hz}$","レーダーや通信に利用"],["赤外線","約 $3\\times 10^{-4} \\sim 7\\times 10^{-7}\\text{ m}$","$10^{12} \\sim 4\\times 10^{14}\\text{ Hz}$","可視光線（赤）より長波長側"],["**可視光線**","**約 4000 Å 〜 7000 Å**（$1\\text{ Å}=10^{-10}\\text{ m}$）","約 $4.3\\times 10^{14} \\sim 7.5\\times 10^{14}\\text{ Hz}$","赤(7000 Å)・橙・黄・緑・青・藍・紫(4000 Å)"],["紫外線・X線・$\\gamma$線","紫外線 $\\sim 10^{-8}\\text{ m}$ ／ X線・$\\gamma$線 $\\sim 10^{-12}\\text{ m}$ 以下","$10^{15} \\sim 10^{20}\\text{ Hz}$ 以上","可視光線より短波長で高周波・高エネルギー"]]}},{heading:"3. 電磁場のエネルギーとポインティング・ベクトル、連続の方程式（ノート P.18 / テキスト 12.5節）",body:"真空中の電磁場がもつ全エネルギーは $U_{em} = \\int_V \\left[\\dfrac{1}{2}\\varepsilon_0\\boldsymbol{E}^2 + \\dfrac{1}{2\\mu_0}\\boldsymbol{B}^2\\right]dV$（エネルギー密度 $u_{em} = \\dfrac{1}{2}\\varepsilon_0\\boldsymbol{E}^2 + \\dfrac{1}{2\\mu_0}\\boldsymbol{B}^2$）。<br/>また、**ポインティング・ベクトル** $\\boldsymbol{S}(\\boldsymbol{r},t) = \\dfrac{1}{\\mu_0}\\boldsymbol{E}(\\boldsymbol{r},t)\\times\\boldsymbol{B}(\\boldsymbol{r},t)\\,[\\text{W/m}^2]$ は**単位時間・単位面積あたりの流出エネルギー**を表す。<br/>・**導出手順（テキスト P.188）**：$(4)\\cdot\\boldsymbol{E} - (3)\\cdot\\boldsymbol{B}$ をつくり、ベクトル公式 $\\nabla\\cdot(\\boldsymbol{E}\\times\\boldsymbol{B}) = \\boldsymbol{B}\\cdot(\\nabla\\times\\boldsymbol{E}) - \\boldsymbol{E}\\cdot(\\nabla\\times\\boldsymbol{B})$ とガウスの発散定理を用いると、一般のエネルギー保存則 $-\\dfrac{dU_{em}}{dt} = \\int_V \\boldsymbol{E}\\cdot\\boldsymbol{i}\\,dV + \\int_S \\boldsymbol{S}\\cdot\\boldsymbol{n}\\,dS$（内部ジュール熱発生量＋表面からの流出エネルギー）が得られる。<br/>・**ジュール熱が発生しない場合（ノート P.18）**：$\\boldsymbol{E}\\cdot\\boldsymbol{i} = 0$ より積分形 **$\\dfrac{d}{dt}U_{em} + \\int_S \\boldsymbol{S}\\cdot\\boldsymbol{n}\\,dS = 0$**（微分形 **$\\dfrac{\\partial u_{em}}{\\partial t} + \\nabla\\cdot\\boldsymbol{S} = 0$**：電磁場エネルギーの連続の方程式）が成り立つ。<br/>・**平面波での関係（テキスト P.189 例題2）**：$B_y = E_x/v$ と $v^2 = 1/(\\varepsilon_0\\mu_0)$ より電気エネルギー密度と磁気エネルギー密度が等しくなり、$u_{em} = \\varepsilon_0|\\boldsymbol{E}|^2$、**$S_z = \\varepsilon_0 v |\\boldsymbol{E}|^2 = v u_{em}$** となる（時間平均では $\\overline{S} = \\varepsilon_0 c E_{\\text{rms}}^2 = \\frac{1}{2}\\varepsilon_0 c E_0^2$）。",formula:"$$U_{em} = \\int_V \\left(\\frac{1}{2}\\varepsilon_0\\boldsymbol{E}^2 + \\frac{1}{2\\mu_0}\\boldsymbol{B}^2\\right)dV, \\quad \\boldsymbol{S} = \\frac{1}{\\mu_0}\\boldsymbol{E}\\times\\boldsymbol{B}, \\quad \\frac{d}{dt}U_{em} + \\int_S \\boldsymbol{S}\\cdot\\boldsymbol{n}\\,dS = 0$$",svg:`
            <svg viewBox="0 0 640 215" class="diagram-svg" role="img" aria-label="空間領域Vからのポインティング・ベクトルSの流出と円柱導線へのエネルギー流入図">
              <defs>
                <pattern id="bpGridPoynting" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(125,211,252,0.06)" stroke-width="0.7" />
                </pattern>
              </defs>
              <rect width="640" height="215" rx="10" fill="url(#bpGridPoynting)" />

              <!-- Left: Energy Conservation in Volume V -->
              <text x="155" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">電磁場のエネルギー保存則（ノート P.18）</text>
              <path d="M 88 92 C 88 54, 198 48, 218 96 C 234 134, 198 168, 146 168 C 96 168, 72 134, 88 92 Z" fill="rgba(125,211,252,0.12)" stroke="#7dd3fc" stroke-width="1.6" />
              <text x="150" y="106" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="600">領域 V (エネルギー U_em)</text>
              <text x="150" y="124" text-anchor="middle" fill="#94a3b8" font-size="9.8">表面 S（外向き法線 n）</text>
              <!-- Outgoing Poynting vector S -->
              <line x1="210" y1="88" x2="258" y2="70" stroke="#e5c88e" stroke-width="2" />
              <polygon points="262,68 253,67 256,75" fill="#e5c88e" />
              <text x="272" y="66" fill="#f5e3bc" font-size="11" font-weight="600">S = (E×B)/μ₀</text>
              <line x1="205" y1="142" x2="246" y2="158" stroke="#e5c88e" stroke-width="1.5" stroke-dasharray="3 2" />
              <polygon points="250,160 244,153 241,160" fill="#e5c88e" />
              <text x="155" y="196" text-anchor="middle" fill="#f5e3bc" font-size="10">ジュール熱なし：dU_em/dt + ∫ S·n dS = 0</text>

              <line x1="316" y1="20" x2="316" y2="198" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

              <!-- Right: Cylindrical Wire Energy Inflow (12.7 Q6) -->
              <text x="478" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">導線へのエネルギー流入（テキスト 12.7 問6）</text>
              <rect x="372" y="64" width="206" height="84" rx="4" fill="rgba(125,211,252,0.08)" stroke="#7dd3fc" stroke-width="1.4" />
              <ellipse cx="372" cy="106" rx="14" ry="42" fill="rgba(125,211,252,0.16)" stroke="#7dd3fc" stroke-width="1.4" />
              <ellipse cx="578" cy="106" rx="14" ry="42" fill="rgba(125,211,252,0.12)" stroke="#7dd3fc" stroke-width="1.4" />
              <!-- E and i rightwards -->
              <line x1="398" y1="100" x2="462" y2="100" stroke="#99f6e4" stroke-width="1.8" />
              <polygon points="467,100 459,96 459,104" fill="#99f6e4" />
              <text x="430" y="92" text-anchor="middle" fill="#ccfbf1" font-size="10.5" font-weight="600">E, i</text>
              <!-- Azimuthal B loop around axis -->
              <ellipse cx="508" cy="106" rx="8" ry="26" fill="none" stroke="#bae6fd" stroke-width="1.3" stroke-dasharray="3 2" />
              <text x="524" y="138" fill="#bae6fd" font-size="10">B(r)=μ₀ir/2</text>
              <!-- Inward Poynting vectors S from cylinder side -->
              <line x1="478" y1="42" x2="478" y2="74" stroke="#e5c88e" stroke-width="1.8" />
              <polygon points="478,78 474,70 482,70" fill="#e5c88e" />
              <line x1="478" y1="170" x2="478" y2="138" stroke="#e5c88e" stroke-width="1.8" />
              <polygon points="478,134 474,142 482,142" fill="#e5c88e" />
              <text x="530" y="53" fill="#f5e3bc" font-size="10.5" font-weight="600">S (半径内向き)</text>
              <text x="478" y="196" text-anchor="middle" fill="#cbd5e1" font-size="10">側面から S = Eir/2 が流入 → 内部でジュール熱に変換</text>
            </svg>
          `}]}],exercises:[{id:"past-2025",set:"★ 2025年度 期末テスト 過去問（2025/12/22 1限 担当：生野・全4大問）",items:[{no:"2025 大問1",badge:"0点注意：誤解を招くベクトル表記不可／途中式必須",question:"(1) ガウスの法則（電場）を $\\boldsymbol{E},\\varepsilon_0,\\rho$ を用いて積分形（**電荷は体積積分**）と微分形で記述せよ。<br/>(2) ガウスの法則（磁場）を $\\boldsymbol{B}$ を用いて積分形と微分形で記述せよ。<br/>(3) マクスウェル・アンペールの法則を $\\boldsymbol{E},\\boldsymbol{B},\\varepsilon_0,\\mu_0$ と**電流密度 $\\boldsymbol{j}$** を用いて積分形（面積積分）と微分形で記述せよ。<br/>(4) ファラデーの法則を $\\boldsymbol{E},\\boldsymbol{B}$ を用いて積分形と微分形で記述せよ。<br/>(5) 電荷と電流が無い真空中において $\\boldsymbol{E},\\boldsymbol{B}$ が波動方程式を満たすことを示し、波動の速度を有効数字4桁で求めよ（一般波動方程式 $\\nabla^2 u = \\frac{1}{v^2}\\frac{\\partial^2 u}{\\partial t^2}$、$\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{A}) = \\operatorname{grad}(\\operatorname{div}\\boldsymbol{A}) - \\nabla^2\\boldsymbol{A}$ 使用可。**途中式なしは0点**）。",hint:"2024と異なり(5)に $\\varepsilon_0, \\mu_0$ が書かれていない。$\\varepsilon_0 = 8.854\\times 10^{-12}\\,\\text{F/m}$、$\\mu_0 = 1.257\\times 10^{-6}\\,\\text{H/m}$、そして $v = 2.998\\times 10^8\\,\\text{m/s}$ を暗記して途中式付きで書くこと。",solution:"(1) 積分形：$\\displaystyle\\int_S \\boldsymbol{E}\\cdot\\boldsymbol{n}\\,dS = \\frac{1}{\\varepsilon_0}\\int_V \\rho\\,dV$、微分形：$\\nabla\\cdot\\boldsymbol{E} = \\dfrac{\\rho}{\\varepsilon_0}$<br/>(2) 積分形：$\\displaystyle\\int_S \\boldsymbol{B}\\cdot\\boldsymbol{n}\\,dS = 0$、微分形：$\\nabla\\cdot\\boldsymbol{B} = 0$<br/>(3) 積分形：$\\displaystyle\\oint_C \\boldsymbol{B}\\cdot d\\boldsymbol{l} = \\mu_0\\int_S \\left(\\boldsymbol{j} + \\varepsilon_0\\frac{\\partial\\boldsymbol{E}}{\\partial t}\\right)\\cdot\\boldsymbol{n}\\,dS$、微分形：$\\nabla\\times\\boldsymbol{B} = \\mu_0\\boldsymbol{j} + \\varepsilon_0\\mu_0\\dfrac{\\partial\\boldsymbol{E}}{\\partial t}$<br/>(4) 積分形：$\\displaystyle\\oint_C \\boldsymbol{E}\\cdot d\\boldsymbol{l} = -\\dfrac{d}{dt}\\int_S \\boldsymbol{B}\\cdot\\boldsymbol{n}\\,dS$、微分形：$\\nabla\\times\\boldsymbol{E} = -\\dfrac{\\partial\\boldsymbol{B}}{\\partial t}$<br/>(5) 真空中では $\\rho=0,\\,\\boldsymbol{j}=\\boldsymbol{0}$ より $\\nabla\\cdot\\boldsymbol{E}=0$、$\\nabla\\cdot\\boldsymbol{B}=0$、$\\nabla\\times\\boldsymbol{E}=-\\partial_t\\boldsymbol{B}$、$\\nabla\\times\\boldsymbol{B}=\\varepsilon_0\\mu_0\\partial_t\\boldsymbol{E}$。$\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{E}) = \\operatorname{grad}(\\operatorname{div}\\boldsymbol{E}) - \\nabla^2\\boldsymbol{E} = -\\partial_t(\\operatorname{rot}\\boldsymbol{B}) = -\\varepsilon_0\\mu_0\\partial_t^2\\boldsymbol{E}$ と $\\operatorname{div}\\boldsymbol{E}=0$ より $\\nabla^2\\boldsymbol{E} = \\varepsilon_0\\mu_0\\dfrac{\\partial^2\\boldsymbol{E}}{\\partial t^2}$。同様に $\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{B}) = \\operatorname{grad}(\\operatorname{div}\\boldsymbol{B}) - \\nabla^2\\boldsymbol{B} = \\varepsilon_0\\mu_0\\partial_t(\\operatorname{rot}\\boldsymbol{E}) = -\\varepsilon_0\\mu_0\\partial_t^2\\boldsymbol{B}$ と $\\operatorname{div}\\boldsymbol{B}=0$ より $\\nabla^2\\boldsymbol{B} = \\varepsilon_0\\mu_0\\dfrac{\\partial^2\\boldsymbol{B}}{\\partial t^2}$。一般式 $\\nabla^2 u = \\frac{1}{v^2}\\frac{\\partial^2 u}{\\partial t^2}$ と比較して $v = \\dfrac{1}{\\sqrt{\\varepsilon_0\\mu_0}} = \\dfrac{1}{\\sqrt{8.854\\times 10^{-12}\\times 1.257\\times 10^{-6}}} = \\mathbf{2.998\\times 10^8\\,\\text{m/s}}$。"},{no:"2025 大問2",badge:"※途中式必須・正三角形コイルのトルク＆単極誘導",question:"(1) 図1のような一辺 $a$ の正三角形コイル ABC（$BC$ が $x$ 軸上にあり中点 $O$ が原点・電流 $I$ は $B\\to C\\to A\\to B$ 向き）に一様な磁場 $\\boldsymbol{B}=(B,0,0)$ を加えるとき、各辺にかかる力と、$y$ 軸のまわりの力のモーメント $N$ を求めよ。<br/>(2) 一様な磁場 $B$ に平行な中心軸の周りに角速度 $\\omega$ で回転する導体円板（半径 $a$）がある。中心軸と円周との間に発生する起電力 $\\phi_{em}$ を求めよ。",svg:`
            <svg viewBox="0 0 460 190" class="diagram-svg" role="img" aria-label="2025大問2(1) x軸底辺の正三角形コイルABCとx軸方向の一様磁場B">
              <defs>
                <pattern id="bpPast25Fig1" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(125,211,252,0.06)" stroke-width="0.7" />
                </pattern>
              </defs>
              <rect width="460" height="190" rx="10" fill="url(#bpPast25Fig1)" />
              <line x1="60" y1="150" x2="310" y2="150" stroke="#94a3b8" stroke-width="1.2" />
              <polygon points="315,150 308,146 308,154" fill="#94a3b8" />
              <text x="322" y="154" fill="#cbd5e1" font-size="11">x</text>
              <line x1="185" y1="175" x2="185" y2="20" stroke="#94a3b8" stroke-width="1.2" />
              <polygon points="185,15 181,22 189,22" fill="#94a3b8" />
              <text x="193" y="25" fill="#cbd5e1" font-size="11">y</text>

              <polygon points="185,46 125,150 245,150" fill="rgba(125,211,252,0.12)" stroke="#7dd3fc" stroke-width="2" />
              <text x="174" y="42" fill="#f8fafc" font-size="11.5" font-weight="600">A</text>
              <text x="114" y="166" fill="#f8fafc" font-size="11.5" font-weight="600">B</text>
              <text x="249" y="166" fill="#f8fafc" font-size="11.5" font-weight="600">C</text>
              <text x="173" y="166" fill="#94a3b8" font-size="11">O</text>

              <!-- Current arrow BC rightwards, CA up-left, AB down-left -->
              <polygon points="196,150 189,146 189,154" fill="#99f6e4" />
              <polygon points="212,93 219,96 213,102" fill="#99f6e4" />
              <polygon points="154,100 154,92 161,96" fill="#99f6e4" />
              <text x="185" y="114" text-anchor="middle" fill="#ccfbf1" font-size="10.5">電流 I (一辺 a)</text>

              <!-- Uniform B arrow -->
              <line x1="275" y1="86" x2="365" y2="86" stroke="#e5c88e" stroke-width="2" />
              <polygon points="370,86 362,82 362,90" fill="#e5c88e" />
              <text x="320" y="76" text-anchor="middle" fill="#f5e3bc" font-size="12" font-weight="600">B = (B, 0, 0)</text>
              <text x="366" y="116" text-anchor="middle" fill="#cbd5e1" font-size="10">F_CA: 奥向き(-z)</text>
              <text x="366" y="132" text-anchor="middle" fill="#cbd5e1" font-size="10">F_AB: 手前向き(+z)</text>
            </svg>
          `,hint:"(1) 磁場と電流が直交するのは $y$ 軸方向成分のみ（各辺 $\\boldsymbol{F}=I\\boldsymbol{l}\\times\\boldsymbol{B}$）。辺 CA・AB 上で力の中心（中点）の腕の長さ $|x|$ は $a/4$ になる（または積分 $\\int r\\times d\\boldsymbol{F}$ で直接導出）。(2) 導体円板の半径 $r$ 位置の線速度は $v=\\omega r$。",solution:"(1) 各辺の変位ベクトルと $\\boldsymbol{F}=I\\boldsymbol{l}\\times\\boldsymbol{B}$（$\\boldsymbol{B}=(B,0,0)$）を計算する：<br/>・辺 $BC$：$\\boldsymbol{l}_{BC}=(a,0,0) \\implies \\boldsymbol{F}_{BC} = I(a,0,0)\\times(B,0,0) = \\mathbf{0}$。<br/>・辺 $CA$：$\\boldsymbol{l}_{CA}=(-\\frac{a}{2},\\frac{\\sqrt{3}}{2}a,0) \\implies \\boldsymbol{F}_{CA} = I\\boldsymbol{l}_{CA}\\times\\boldsymbol{B} = \\mathbf{\\left(0,\\,0,\\,-\\frac{\\sqrt{3}}{2}IaB\\right)}$（大きさ $\\frac{\\sqrt{3}}{2}IaB$、$-z$ 向き）。<br/>・辺 $AB$：$\\boldsymbol{l}_{AB}=(-\\frac{a}{2},-\\frac{\\sqrt{3}}{2}a,0) \\implies \\boldsymbol{F}_{AB} = I\\boldsymbol{l}_{AB}\\times\\boldsymbol{B} = \\mathbf{\\left(0,\\,0,\\,+\\frac{\\sqrt{3}}{2}IaB\\right)}$（大きさ $\\frac{\\sqrt{3}}{2}IaB$、$+z$ 向き）。<br/>・**$y$ 軸まわりの力のモーメント**：各辺とも一様な力なので、作用点は各辺の中点（$x_{CA}=+a/4,\\; x_{AB}=-a/4$）とみなせる。よって $\\boldsymbol{N} = \\boldsymbol{r}_{CA}\\times\\boldsymbol{F}_{CA} + \\boldsymbol{r}_{AB}\\times\\boldsymbol{F}_{AB}$ の $y$ 成分は $$N = (-x_{CA} F_{CA,z}) + (-x_{AB} F_{AB,z}) = \\frac{a}{4}\\left(\\frac{\\sqrt{3}}{2}IaB\\right) + \\frac{a}{4}\\left(\\frac{\\sqrt{3}}{2}IaB\\right) = \\mathbf{\\frac{\\sqrt{3}}{4} I a^2 B}\\;(+y\\text{ 方向})$$（※公式 $N = I S B$ に三角形面積 $S = \\frac{\\sqrt{3}}{4}a^2$ を入れた結果とも一致！）<br/>(2) 中心から距離 $r$ の自由電子に働くローレンツ力より電位差を $0$ から $a$ まで積分して $$\\phi_{em} = \\int_0^a (v B)\\,dr = \\int_0^a (\\omega r B)\\,dr = \\mathbf{\\frac{1}{2} B \\omega a^2}$$"},{no:"2025 大問3",badge:"※途中式必須・軸上磁場＆異種透磁率の同軸自己インダクタンス",question:"(1) 図2のように電流 $I$ が流れる円形コイル1（半径 $a$、巻数 $N_1$）と円形コイル2（半径 $b\\ll a$、巻数 $N_2$）がある。ビオ・サバールの法則を用い、コイル1が中心軸（$z$ 軸）上の距離 $r$ の点 P に作る磁束密度 $B$（スカラー）を求めよ。<br/>(2) 図3のように半径 $a$ の内円柱状導体（透磁率 $\\mu_1$）を、内半径 $b$・外半径 $c$ の外円筒状導体（透磁率 $\\mu_2$、間隙透磁率 $\\mu_0$）の内部に同軸に入れ、電流 $I$ を流す往復回路とした。①内円柱内部の鎖交磁束 $\\Phi_1$、②内円柱と外部導体の間の鎖交磁束 $\\Phi_2$、③外部導体内部の鎖交磁束 $\\Phi_3$、④長さ $l$ あたりの自己インダクタンス $L$ を求めよ。",svg:`
            <svg viewBox="0 0 600 185" class="diagram-svg" role="img" aria-label="2025大問3 図2の同軸2コイルと図3の異種透磁率同軸往復回路">
              <defs>
                <pattern id="bpPast25Fig2" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(125,211,252,0.06)" stroke-width="0.7" />
                </pattern>
              </defs>
              <rect width="600" height="185" rx="10" fill="url(#bpPast25Fig2)" />
              <text x="145" y="20" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="600">図2：円形コイル1の軸上点Pの磁束密度</text>
              <line x1="145" y1="158" x2="145" y2="30" stroke="#94a3b8" stroke-width="1.2" />
              <polygon points="145,25 141,32 149,32" fill="#94a3b8" />
              <text x="155" y="34" fill="#cbd5e1" font-size="10.5">z</text>
              <ellipse cx="145" cy="140" rx="68" ry="18" fill="rgba(125,211,252,0.12)" stroke="#7dd3fc" stroke-width="1.8" />
              <line x1="145" y1="140" x2="213" y2="140" stroke="#7dd3fc" stroke-width="1.2" />
              <text x="180" y="135" fill="#bae6fd" font-size="10">a (N₁, I)</text>
              <line x1="213" y1="140" x2="145" y2="68" stroke="#e5c88e" stroke-width="1.2" stroke-dasharray="4 3" />
              <circle cx="145" cy="68" r="3.5" fill="#e5c88e" />
              <text x="154" y="68" fill="#f5e3bc" font-size="10.5" font-weight="600">P (軸上距離 r)</text>
              <ellipse cx="145" cy="68" rx="18" ry="7" transform="rotate(-22 145 68)" fill="none" stroke="#99f6e4" stroke-width="1.3" />
              <text x="86" y="70" fill="#ccfbf1" font-size="9.5">コイル2(b,N₂)</text>

              <line x1="295" y1="18" x2="295" y2="168" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

              <text x="448" y="20" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="600">図3：異種透磁率の同軸往復回路 (長さ l)</text>
              <circle cx="400" cy="102" r="58" fill="rgba(153,246,228,0.12)" stroke="#99f6e4" stroke-width="1.5" />
              <circle cx="400" cy="102" r="40" fill="#030712" stroke="#7dd3fc" stroke-width="1.4" />
              <circle cx="400" cy="102" r="19" fill="rgba(229,200,142,0.22)" stroke="#e5c88e" stroke-width="1.5" />
              <text x="400" y="106" text-anchor="middle" fill="#f5e3bc" font-size="9.5">μ₁ (a)</text>
              <text x="429" y="106" text-anchor="middle" fill="#bae6fd" font-size="9.5">μ₀ (b)</text>
              <text x="449" y="106" text-anchor="middle" fill="#ccfbf1" font-size="9.5">μ₂ (c)</text>
              <text x="466" y="74" fill="#fde68a" font-size="9.8">部分鎖交割合：</text>
              <text x="466" y="90" fill="#cbd5e1" font-size="9.4">0&lt;r&lt;a → r²/a²</text>
              <text x="466" y="106" fill="#cbd5e1" font-size="9.4">b&lt;r&lt;c → (c²-r²)/(c²-b²)</text>
              <text x="466" y="128" fill="#86efac" font-size="9.5">L = (Φ₁+Φ₂+Φ₃)/I</text>
            </svg>
          `,hint:"(1) コイル上の微小線素 $d\\boldsymbol{s}$ から点 P までの距離は $\\sqrt{a^2+r^2}$。$z$ 軸方向成分 $\\sin\\alpha = \\frac{a}{\\sqrt{a^2+r^2}}$ だけが生き残り他は対称性で消える。(2) ①と③は「電流の一部しか鎖交しない」ため、必ず半径 $r$ 内の正味電流割合を掛けて積分すること！",solution:"(1) ビオ・サバールの法則 $d\\boldsymbol{B} = \\dfrac{\\mu_0 I}{4\\pi}\\dfrac{d\\boldsymbol{s}\\times\\boldsymbol{R}}{R^3}$（$R=\\sqrt{a^2+r^2}$、$d\\boldsymbol{s}\\perp\\boldsymbol{R}$）より $z$ 成分は $dB_z = \\dfrac{\\mu_0 I}{4\\pi(a^2+r^2)}\\dfrac{a}{\\sqrt{a^2+r^2}}ds$。全周積分（$2\\pi a$）と巻数 $N_1$ 倍より $$B = \\mathbf{\\frac{\\mu_0 N_1 I a^2}{2(a^2+r^2)^{3/2}}}$$（※参考：コイル2との相互インダクタンスを求める問題が出たら $M = \\frac{N_2 B \\pi b^2 \\cos\\theta}{I}$ となる）。<br/>(2) 長さ $l$ について各領域の磁場と部分鎖交磁束を求める：<br/>・① **$0 \\lt r \\lt a$**：$B_1=\\dfrac{\\mu_1 I r}{2\\pi a^2}$、鎖交割合 $\\dfrac{r^2}{a^2}$ より $$\\Phi_1 = \\int_0^a \\frac{r^2}{a^2}\\cdot\\frac{\\mu_1 I r}{2\\pi a^2} l\\,dr = \\mathbf{\\frac{\\mu_1 I l}{8\\pi}}$$<br/>・② **$a \\lt r \\lt b$**：$B_2=\\dfrac{\\mu_0 I}{2\\pi r}$、全電流 $I$ と鎖交するので $$\\Phi_2 = \\int_a^b \\frac{\\mu_0 I}{2\\pi r} l\\,dr = \\mathbf{\\frac{\\mu_0 I l}{2\\pi}\\ln\\frac{b}{a}}$$<br/>・③ **$b \\lt r \\lt c$**：円内の正味電流割合 $\\dfrac{I(r)}{I}=\\dfrac{c^2-r^2}{c^2-b^2}$、$B_3 = \\dfrac{\\mu_2 I(c^2-r^2)}{2\\pi r(c^2-b^2)}$ より鎖交割合も $\\dfrac{c^2-r^2}{c^2-b^2}$ を掛けて $$\\Phi_3 = \\int_b^c \\frac{c^2-r^2}{c^2-b^2} B_3 l\\,dr = \\frac{\\mu_2 I l}{2\\pi(c^2-b^2)^2}\\int_b^c \\left(\\frac{c^4}{r}-2c^2 r + r^3\\right)dr = \\mathbf{\\frac{\\mu_2 I l}{2\\pi}\\left[\\frac{c^4}{(c^2-b^2)^2}\\ln\\frac{c}{b} - \\frac{3c^2-b^2}{4(c^2-b^2)}\\right]}$$<br/>・④ 長さ $l$ あたりの自己インダクタンス $L = \\dfrac{\\Phi_1+\\Phi_2+\\Phi_3}{I}$ より $$L = \\mathbf{\\frac{\\mu_1 l}{8\\pi} + \\frac{\\mu_0 l}{2\\pi}\\ln\\frac{b}{a} + \\frac{\\mu_2 l}{2\\pi}\\left[\\frac{c^4}{(c^2-b^2)^2}\\ln\\frac{c}{b} - \\frac{3c^2-b^2}{4(c^2-b^2)}\\right]}$$"},{no:"2025 大問4",badge:"※途中式＆単位必須・交流コンデンサ＆太陽光励起レーザ",question:"(1) 半径 $R$ の円形導体板2枚を間隔 $d$ で向かい合わせた平行平板コンデンサに交流電圧 $V(t) = V_0\\sin\\omega t$ をかけた。極板間の変位電流 $I$ の大きさと、中心から $r\\,(\\lt R)$ の距離における磁束密度の大きさ $B(r)$ を求めよ。<br/>(2) 地表における太陽光放射強度は $1000\\,\\text{W/m}^2$ である。地表での太陽光の電場・磁場の大きさを求めよ（$\\varepsilon_0 = 8.854\\times 10^{-12}\\,\\text{F/m},\\; c = 3.000\\times 10^8\\,\\text{m/s}$）。<br/>(3) 上記太陽光を地表付近で面積 $5\\,\\text{m}^2$ のレンズで集光し、入射光の $18\\%$ が単一波長レーザ光になった。このレーザ光を直径 $200\\,\\mu\\text{m}$ の平行ビームにしたとき、ビームの電場・磁場の大きさを求めよ。",hint:"(2)(3) は $\\overline{S} = \\varepsilon_0 c E_{\\text{rms}}^2 = \\frac{1}{2}\\varepsilon_0 c E_0^2$ と $B = E/c$ を使う（採点基準により実効値・最大振幅の両方を明記すると盤石）。(3) は直径 $200\\,\\mu\\text{m} \\implies$ 半径 $r_b = 100\\,\\mu\\text{m} = 1.0\\times 10^{-4}\\,\\text{m}$ の半減ミスに要注意！",solution:"(1) $E(t)=\\dfrac{V_0}{d}\\sin\\omega t$ より $i_d = \\varepsilon_0\\dfrac{dE}{dt} = \\dfrac{\\varepsilon_0\\omega V_0}{d}\\cos\\omega t$。<br/>・変位電流：$I_d(t) = \\pi R^2 i_d = \\mathbf{\\dfrac{\\varepsilon_0 \\pi R^2 \\omega V_0}{d}\\cos\\omega t\\,[\\text{A}]}$（大きさ $|I_d|$）。<br/>・磁束密度（$r \\lt R$）：$2\\pi r B = \\mu_0 (\\pi r^2 i_d) \\implies B(r,t) = \\mathbf{\\dfrac{\\mu_0 \\varepsilon_0 \\omega V_0 r}{2d}\\cos\\omega t\\,[\\text{T}]}$（大きさ）。<br/>(2) $\\overline{S}=1000\\,\\text{W/m}^2$、$\\varepsilon_0 c = 8.854\\times 10^{-12}\\times 3.000\\times 10^8 = 2.656\\times 10^{-3}\\,\\text{S}$。<br/>・**実効値**：$E_{\\text{rms}} = \\sqrt{\\dfrac{1000}{2.656\\times 10^{-3}}} \\approx \\mathbf{613.6\\,\\text{V/m}}$（$6.14\\times 10^2\\,\\text{V/m}$）、$B_{\\text{rms}} = \\dfrac{E_{\\text{rms}}}{c} \\approx \\mathbf{2.05\\times 10^{-6}\\,\\text{T}}$（$H_{\\text{rms}} = B_{\\text{rms}}/\\mu_0 \\approx 1.63\\,\\text{A/m}$）。<br/>・**最大振幅**（参考併記）：$E_0 = \\sqrt{2}\\,E_{\\text{rms}} \\approx \\mathbf{868\\,\\text{V/m}}$、$B_0 = \\dfrac{E_0}{c} \\approx \\mathbf{2.89\\times 10^{-6}\\,\\text{T}}$。<br/>(3) レーザ全パワー $P = 1000\\,\\text{W/m}^2 \\times 5\\,\\text{m}^2 \\times 0.18 = 900\\,\\text{W}$。ビーム半径 $r_b = 100\\,\\mu\\text{m} = 1.0\\times 10^{-4}\\,\\text{m}$ より断面積 $A = \\pi (1.0\\times 10^{-4})^2 = \\pi\\times 10^{-8}\\,\\text{m}^2$、よって強度 $\\overline{S}_{\\text{laser}} = \\dfrac{900}{\\pi\\times 10^{-8}} \\approx 2.865\\times 10^{10}\\,\\text{W/m}^2$。<br/>・**実効値**：$E_{\\text{rms}} = \\sqrt{\\dfrac{2.865\\times 10^{10}}{2.656\\times 10^{-3}}} \\approx \\mathbf{3.28\\times 10^6\\,\\text{V/m}}$、$B_{\\text{rms}} = \\dfrac{E_{\\text{rms}}}{c} \\approx \\mathbf{1.09\\times 10^{-2}\\,\\text{T}}$（$H_{\\text{rms}} \\approx 8.70\\times 10^3\\,\\text{A/m}$）。<br/>・**最大振幅**：$E_0 = \\sqrt{2}\\,E_{\\text{rms}} \\approx \\mathbf{4.64\\times 10^6\\,\\text{V/m}}$、$B_0 \\approx \\mathbf{1.55\\times 10^{-2}\\,\\text{T}}$。"}]},{id:"past-2024",set:"★ 2024年度 期末テスト 過去問（2024/12/23 1限 担当：生野・全4大問）",items:[{no:"2024 大問1",badge:"2025と完全同型・有効数字4桁 2.998×10⁸ m/s",question:"マクスウェル方程式4式（ガウス電場・磁場、マクスウェル・アンペール［$\\boldsymbol{j}$ 使用］、ファラデー）を積分形・微分形で記述し、(5) 真空中の波動方程式を導いて波動の速度を有効数字4桁で求めよ（$\\varepsilon_0 = 8.854\\times 10^{-12}\\,\\text{F/m},\\; \\mu_0 = 1.257\\times 10^{-6}\\,\\text{H/m}$、一般波動方程式 $\\nabla^2 u = \\frac{1}{v^2}\\frac{\\partial^2 u}{\\partial t^2}$、$\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{A})=\\operatorname{grad}(\\operatorname{div}\\boldsymbol{A})-\\nabla^2\\boldsymbol{A}$）。",hint:"2025年度 大問1と問題構成は同一。ベクトル表記・体積積分・$\\boldsymbol{j}$・途中式・有効数字4桁をそのまま完成させる。",solution:"導出過程・4式は 2025年度 大問1 および上掲「導出対策 ③」と同一。$$v = \\frac{1}{\\sqrt{8.854\\times 10^{-12} \\times 1.257\\times 10^{-6}}} = \\frac{1}{\\sqrt{1.11295\\times 10^{-17}}} \\approx \\mathbf{2.998\\times 10^8\\,\\text{m/s}}$$"},{no:"2024 大問2",badge:"ビオ・サバールの法則：微小円形コイルの磁気双極子磁場",question:"半径 $a$ の微小円形コイル（$xy$ 平面・中心 $O$・電流 $I$）から $xz$ 平面上の点 $P(x,0,z)$（原点距離 $r=\\sqrt{x^2+z^2}$）に生ずる磁場 $\\boldsymbol{B}$ を求める。<br/>(1) 点 $Q$ の座標を $a,\\theta$ で表せ。<br/>(2) 線素 $d\\boldsymbol{s}$ を $a,\\theta$（と $d\\theta$）を用いてベクトル表記せよ。<br/>(3) 点 $Q$ から点 $P$ へのベクトルを $\\boldsymbol{R}$ とし、$|\\boldsymbol{R}|$ を $a,x,z,\\theta$ で表せ。<br/>(4) 外積 $d\\boldsymbol{s}\\times\\boldsymbol{R}$ を $a,x,z,\\theta$ を用いて記述せよ。<br/>(5) $B_x = \\dfrac{\\mu_0 I a^2}{4r^3}\\times\\square$ の $\\square$ を求めよ（$a^2/r^2\\approx 0,\\; (1+u)^n\\approx 1+nu$）。<br/>(6) $B_z = \\dfrac{\\mu_0 I a^2}{4r^3}\\times\\square$ の $\\square$ を求めよ。",svg:`
            <svg viewBox="0 0 480 185" class="diagram-svg" role="img" aria-label="2024大問2 微小円形コイル上の電流素片Ids(点Q)とxz平面上の点Pの座標図">
              <defs>
                <pattern id="bpPast24Fig2" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(125,211,252,0.06)" stroke-width="0.7" />
                </pattern>
              </defs>
              <rect width="480" height="185" rx="10" fill="url(#bpPast24Fig2)" />
              <text x="125" y="20" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="600">xz 平面断面 (y = 0)</text>
              <line x1="36" y1="148" x2="215" y2="148" stroke="#94a3b8" stroke-width="1.2" />
              <text x="220" y="152" fill="#cbd5e1" font-size="10.5">x</text>
              <line x1="90" y1="168" x2="90" y2="28" stroke="#94a3b8" stroke-width="1.2" />
              <text x="97" y="34" fill="#cbd5e1" font-size="10.5">z</text>
              <line x1="60" y1="148" x2="120" y2="148" stroke="#7dd3fc" stroke-width="3" />
              <text x="106" y="162" fill="#bae6fd" font-size="9.5">a</text>
              <line x1="90" y1="148" x2="180" y2="54" stroke="#e5c88e" stroke-width="1.6" />
              <circle cx="180" cy="54" r="3.5" fill="#e5c88e" />
              <text x="188" y="54" fill="#f5e3bc" font-size="10.5" font-weight="600">P(x, 0, z)</text>
              <line x1="180" y1="54" x2="180" y2="148" stroke="rgba(226,232,240,0.4)" stroke-dasharray="3 3" />
              <text x="180" y="162" text-anchor="middle" fill="#94a3b8" font-size="9.5">x</text>
              <text x="130" y="96" fill="#f5e3bc" font-size="10">r</text>

              <line x1="248" y1="18" x2="248" y2="168" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

              <text x="364" y="20" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="600">xy 平面（コイル上面図）</text>
              <line x1="274" y1="106" x2="454" y2="106" stroke="#94a3b8" stroke-width="1.1" />
              <text x="458" y="110" fill="#cbd5e1" font-size="10">x</text>
              <line x1="364" y1="168" x2="364" y2="34" stroke="#94a3b8" stroke-width="1.1" />
              <text x="372" y="42" fill="#cbd5e1" font-size="10">y</text>
              <circle cx="364" cy="106" r="46" fill="rgba(125,211,252,0.1)" stroke="#7dd3fc" stroke-width="1.8" />
              <circle cx="397" cy="74" r="3.5" fill="#e5c88e" />
              <line x1="364" y1="106" x2="397" y2="74" stroke="#e5c88e" stroke-width="1.2" stroke-dasharray="3 2" />
              <line x1="397" y1="74" x2="375" y2="52" stroke="#99f6e4" stroke-width="1.8" />
              <polygon points="372,49 380,51 374,57" fill="#99f6e4" />
              <text x="406" y="72" fill="#f5e3bc" font-size="10">Q</text>
              <text x="387" y="48" fill="#ccfbf1" font-size="9.5">Ids</text>
              <text x="386" y="100" fill="#f5e3bc" font-size="9.5">θ</text>
            </svg>
          `,hint:"$|\\boldsymbol{R}|^{-3} = (r^2 + a^2 - 2ax\\cos\\theta)^{-3/2} \\approx r^{-3}\\left(1 - \\dfrac{2ax\\cos\\theta}{r^2}\\right)^{-3/2} \\approx \\dfrac{1}{r^3}\\left(1 + \\dfrac{3ax}{r^2}\\cos\\theta\\right)$ に展開し、$\\int_0^{2\\pi}\\cos\\theta\\,d\\theta = 0$、$\\int_0^{2\\pi}\\cos^2\\theta\\,d\\theta = \\pi$ を使う。",solution:"(1) $Q = \\mathbf{(a\\cos\\theta,\\; a\\sin\\theta,\\; 0)}$<br/>(2) $Q$ を $\\theta$ で微分して $d\\boldsymbol{s} = \\mathbf{(-a\\sin\\theta,\\; a\\cos\\theta,\\; 0)\\,d\\theta}$<br/>(3) $\\boldsymbol{R} = P - Q = (x-a\\cos\\theta,\\; -a\\sin\\theta,\\; z)$ より $|\\boldsymbol{R}| = \\sqrt{(x-a\\cos\\theta)^2 + a^2\\sin^2\\theta + z^2} = \\mathbf{\\sqrt{x^2 + z^2 + a^2 - 2ax\\cos\\theta}}$<br/>(4) 外積を計算すると $d\\boldsymbol{s}\\times\\boldsymbol{R} = \\mathbf{(a z\\cos\\theta,\\; a z\\sin\\theta,\\; a^2 - a x\\cos\\theta)\\,d\\theta}$<br/>(5) $r^2=x^2+z^2$ とおくと $\\dfrac{1}{|\\boldsymbol{R}|^3} \\approx \\dfrac{1}{r^3}\\left(1 + \\dfrac{3ax}{r^2}\\cos\\theta\\right)$。ビオ・サバール式へ代入すると $$B_x = \\frac{\\mu_0 I}{4\\pi r^3}\\int_0^{2\\pi} a z\\cos\\theta\\left(1+\\frac{3ax}{r^2}\\cos\\theta\\right)d\\theta = \\frac{\\mu_0 I}{4\\pi r^3}\\cdot\\frac{3a^2 x z}{r^2}\\pi = \\frac{\\mu_0 I a^2}{4r^3}\\times\\mathbf{\\frac{3xz}{r^2}}$$ よって $\\square = \\mathbf{\\dfrac{3xz}{r^2}}$。<br/>(6) 同様に $z$ 成分を積分すると $$B_z = \\frac{\\mu_0 I}{4\\pi r^3}\\int_0^{2\\pi} (a^2 - ax\\cos\\theta)\\left(1+\\frac{3ax}{r^2}\\cos\\theta\\right)d\\theta = \\frac{\\mu_0 I a^2}{4\\pi r^3}\\left(2\\pi - \\frac{3\\pi x^2}{r^2}\\right) = \\frac{\\mu_0 I a^2}{4r^3}\\times\\mathbf{\\left(2 - \\frac{3x^2}{r^2}\\right)}$$ よって $\\square = \\mathbf{2 - \\dfrac{3x^2}{r^2}}$（$=\\dfrac{3z^2}{r^2}-1 = \\dfrac{2z^2-x^2}{r^2}$ も同値で正解）。"},{no:"2024 大問3",badge:"磁気エネルギー法：同軸往復回路（一様透磁率 μ₀）",question:"半径 $a$ の円柱状導体を内径 $b$・外径 $c$ の円筒状導体の内部に同軸挿入し、電流 $I$ の往復回路とした（導体透磁率 $\\mu_0$）。単位長さあたりの自己インダクタンス $L$ を磁気エネルギー $U = \\iiint_V \\frac{1}{2\\mu_0}B^2 dV$ から求めるため、(1) $a>r>0$、(2) $b>r>a$、(3) $c>r>b$ の各領域の $B(r)$ と単位長さあたりの磁気エネルギー $U_m$、(4) $r>c$ の $B(r), I(r)$、(5) 自己インダクタンス $L$ を求めよ。",hint:"円環体積素 $dV = 2\\pi r \\cdot 1 \\cdot dr$ を各領域で積分し、全エネルギー $U_{\\text{all}} = U_1 + U_2 + U_3 = \\frac{1}{2}LI^2$ から $L$ を出す。",solution:"(1) **$0 \\lt r \\lt a$**：$B(r)=\\dfrac{\\mu_0 I r}{2\\pi a^2}$、$$U_1 = \\int_0^a \\frac{1}{2\\mu_0}\\left(\\frac{\\mu_0 I r}{2\\pi a^2}\\right)^2 2\\pi r\\,dr = \\mathbf{\\frac{\\mu_0 I^2}{16\\pi}\\,[\\text{J/m}]}$$<br/>(2) **$a \\lt r \\lt b$**：$B(r)=\\dfrac{\\mu_0 I}{2\\pi r}$、$$U_2 = \\int_a^b \\frac{1}{2\\mu_0}\\left(\\frac{\\mu_0 I}{2\\pi r}\\right)^2 2\\pi r\\,dr = \\mathbf{\\frac{\\mu_0 I^2}{4\\pi}\\ln\\frac{b}{a}\\,[\\text{J/m}]}$$<br/>(3) **$b \\lt r \\lt c$**：$B(r)=\\dfrac{\\mu_0 I(c^2-r^2)}{2\\pi r(c^2-b^2)}$、$$U_3 = \\int_b^c \\frac{\\mu_0 I^2(c^2-r^2)^2}{4\\pi r(c^2-b^2)^2}\\,dr = \\mathbf{\\frac{\\mu_0 I^2}{4\\pi}\\left[\\frac{c^4}{(c^2-b^2)^2}\\ln\\frac{c}{b} - \\frac{3c^2-b^2}{4(c^2-b^2)}\\right]\\,[\\text{J/m}]}$$<br/>(4) **$r>c$**：往路 $+I$ と復路 $-I$ が打ち消し合うため **$I(r) = 0\\,[\\text{A}],\\; B(r) = 0\\,[\\text{T}]$**。<br/>(5) $U_{\\text{all}} = U_1+U_2+U_3 = \\dfrac{1}{2}LI^2$ より、単位長さあたりの自己インダクタンスは $$L = \\frac{2U_{\\text{all}}}{I^2} = \\mathbf{\\frac{\\mu_0}{2\\pi}\\left[\\frac{1}{4} + \\ln\\frac{b}{a} + \\frac{c^4}{(c^2-b^2)^2}\\ln\\frac{c}{b} - \\frac{3c^2-b^2}{4(c^2-b^2)}\\right]\\,[\\text{H/m}]}$$"},{no:"2024 大問4",badge:"※単位が無いと減点・変位電流比/コンデンサ/太陽光/光ビーム",question:"(1)(2) 銅（$\\sigma_{\\text{Cu}}=6\\times 10^7\\,\\text{S/m}$）および石英（$\\sigma_{\\text{SiO}_2}=10^{-15}\\,\\text{S/m}$）に振動数 $50\\,\\text{Hz}$ の振動電場を印加したときの変位電流と伝導電流の比を有効数字1桁で求めよ。<br/>(3) 半径 $R$・間隔 $d$ の円形平行平板コンデンサに交流電圧 $V(t)=V_0\\sin\\omega t$ をかけたときの変位電流 $I$ と $r \\lt R$ の $B(r)$。<br/>(4) 地表太陽光毎分 $20\\,\\text{kcal/m}^2$ の電場（有効数字2桁）。<br/>(5) 毎秒 $1.0\\,\\text{J}$・直径 $10\\,\\mu\\text{m}$ 光ビームの電場・磁場（有効数字2桁）。",hint:"(1)(2) $\\omega = 2\\pi\\times 50 = 100\\pi\\,\\text{s}^{-1}$、$\\varepsilon_0\\omega / \\sigma$ を有効数字1桁へ四捨五入。(4)(5) テキスト 12.7 問4・問5と同数値！**単位の書き忘れ厳禁**。",solution:"(1) 銅：$\\dfrac{\\varepsilon_0\\omega}{\\sigma_{\\text{Cu}}} = \\dfrac{8.854\\times 10^{-12}\\times 100\\pi}{6\\times 10^7} \\approx 4.64\\times 10^{-17} \\to \\mathbf{5\\times 10^{-17}}$（無次元・比）。<br/>(2) 石英：$\\dfrac{\\varepsilon_0\\omega}{\\sigma_{\\text{SiO}_2}} = \\dfrac{2.78\\times 10^{-9}}{10^{-15}} \\approx 2.78\\times 10^6 \\to \\mathbf{3\\times 10^6}$（無次元・比）。<br/>(3) $I(t) = \\mathbf{\\dfrac{\\varepsilon_0\\pi R^2\\omega V_0}{d}\\cos\\omega t\\,[\\text{A}]}$、$B(r,t) = \\mathbf{\\dfrac{\\mu_0\\varepsilon_0\\omega V_0 r}{2d}\\cos\\omega t\\,[\\text{T}]}$。<br/>(4) $\\overline{S} = \\dfrac{20\\times 10^3\\times 4.184}{60} \\approx 1.395\\times 10^3\\,\\text{W/m}^2$、$\\varepsilon_0 c = 8.854\\times 10^{-12}\\times 2.998\\times 10^8 \\approx 2.654\\times 10^{-3}\\,\\text{S}$ より実効値 $E_{\\text{rms}} \\approx \\mathbf{7.2\\times 10^2\\,\\text{V/m}}$（$\\varepsilon_0=8.8\\times 10^{-12}$ 使用なら $7.3\\times 10^2\\,\\text{V/m}$）、最大振幅 $E_0 \\approx \\mathbf{1.0\\times 10^3\\,\\text{V/m}}$。<br/>(5) 半径 $5.0\\,\\mu\\text{m} = 5.0\\times 10^{-6}\\,\\text{m}$ より $A=\\pi(5.0\\times 10^{-6})^2 \\approx 7.854\\times 10^{-11}\\,\\text{m}^2$、$\\overline{S} \\approx 1.273\\times 10^{10}\\,\\text{W/m}^2$。実効値 $E_{\\text{rms}} \\approx \\mathbf{2.2\\times 10^6\\,\\text{V/m}},\\; B_{\\text{rms}} \\approx \\mathbf{7.3\\times 10^{-3}\\,\\text{T}}$（最大振幅 $E_0 \\approx \\mathbf{3.1\\times 10^6\\,\\text{V/m}},\\; B_0 \\approx \\mathbf{1.0\\times 10^{-2}\\,\\text{T}}$）。"}]},{set:"#09 演習問題（電磁誘導：配布プリント 全6問）",items:[{no:"問1",question:"巻数 $N$ のコイルに $\\Phi = \\Phi_0 \\sin \\omega t$ の変化磁束が鎖交するとき、コイル内に生ずる起電力を求めよ。",hint:"ファラデーの電磁誘導の法則 $\\phi_{em} = -N \\dfrac{d\\Phi}{dt}$ をそのまま時間微分する。",solution:"$$\\phi_{em} = -N\\frac{d\\Phi}{dt} = -N\\frac{d}{dt}(\\Phi_0 \\sin\\omega t) = -N\\Phi_0 \\omega \\cos\\omega t$$"},{no:"問2",question:"一辺の長さ $l$、巻数 $N$ の正方形コイルがあり、その相隣る2辺を $x, y$ 軸とする。磁束密度 $B = a\\sin\\pi x \\cdot \\sin\\pi y \\cdot \\sin(2\\pi f t)$ の変化磁界が面に垂直な方向にあるとき、コイルに生ずる起電力を求めよ。",hint:"まず正方形領域 $0 \\le x \\le l, 0 \\le y \\le l$ で二重積分して磁束 $\\Phi(t)$ を求め、その後 $-N\\dfrac{d\\Phi}{dt}$ を計算する（ノート P.2 参照）。",solution:"$$\\Phi(t) = \\int_0^l \\int_0^l a\\sin(\\pi x)\\sin(\\pi y)\\sin(2\\pi ft)\\,dx\\,dy = a\\left[\\frac{1-\\cos(\\pi l)}{\\pi}\\right]^2 \\sin(2\\pi ft)$$ $$\\phi_{em} = -N\\frac{d\\Phi}{dt} = -\\frac{2Naf}{\\pi}(1 - \\cos\\pi l)^2 \\cos(2\\pi ft)$$"},{no:"問3",question:"2辺 $a, b$、巻数 $N$ の長方形コイルを、一様磁界 $H$（磁束密度 $B = \\mu_0 H$）の中で、磁界に垂直な軸のまわりに角速度 $\\omega$ で回転させるとき、コイルに発生する起電力を求めよ。",hint:"時刻 $t$ でコイル法線と磁界のなす角を $\\theta = \\omega t$ とする。ノート P.3 の指示どおり $B$ で表すことも確認。",solution:"面積 $S = ab$ より鎖交磁束は $\\Phi(t) = B ab \\cos\\omega t = \\mu_0 H ab \\cos\\omega t$。$$\\phi_{em} = -N\\frac{d\\Phi}{dt} = N B a b \\omega \\sin\\omega t = N\\mu_0 H a b \\omega \\sin\\omega t$$"},{no:"問4",question:"半径 $a$、長さ $l$、巻数 $N_1$ のソレノイドに電流 $I$ を流し、その中心で半径 $b$、巻数 $N_2$ の小コイルを角速度 $\\omega$ で回転させるとき、小コイルに発生する起電力を求めよ。",hint:"ソレノイド内部の磁束密度は $B = \\mu_0 \\dfrac{N_1}{l} I$。小コイルの面積は $\\pi b^2$。",solution:"小コイルを貫く磁束は $\\Phi(t) = B(\\pi b^2)\\cos\\omega t = \\dfrac{\\mu_0 \\pi b^2 N_1 I}{l}\\cos\\omega t$。$$\\phi_{em} = -N_2\\frac{d\\Phi}{dt} = \\frac{\\mu_0 \\pi b^2 N_1 N_2 I \\omega}{l}\\sin\\omega t$$"},{no:"問5",question:"面積 $S$、巻数 $N$、抵抗 $R$ の長方形コイルを、磁束密度 $B$ の一様な磁界中で磁界に垂直な軸のまわりに角速度 $\\omega$ で回転させる。(1) 磁界に垂直な位置から半回転する間に移動する電気量、(2) その間の電流の平均値、(3) 起電力の最大値を生ずる角度と最大値を求めよ。",hint:"移動電気量は $Q = \\int i\\,dt = \\dfrac{N|\\Delta\\Phi|}{R}$。半回転で磁束は $+BS \\to -BS$ と $2BS$ 変化する。",solution:"(1) $\\Phi$ が $BS$ から $-BS$ へ変化するので $Q = \\dfrac{N(BS - (-BS))}{R} = \\dfrac{2NBS}{R}$。<br/>(2) 半回転の時間は $t = \\dfrac{\\pi}{\\omega}$ なので、平均電流 $\\bar{I} = \\dfrac{Q}{\\pi/\\omega} = \\dfrac{2NBS\\omega}{\\pi R}$。<br/>(3) $\\phi_{em} = NBS\\omega\\sin\\theta$ より、最大値を生ずる角度は $\\theta = \\dfrac{\\pi}{2}$ (90°)（または $\\dfrac{3\\pi}{2}$：コイル面が磁界と平行のとき）、最大値は $\\phi_{em,\\max} = NBS\\omega$。"},{no:"問6",question:"長さ $l$、断面積 $S$、総巻数 $N$ のソレノイドに流れていた電流 $I_0$ を断つと、そのあとどれだけの電気量が移動するか。ただし回路の全抵抗を $R$ とする。",hint:"初期磁束 $\\Phi_0 = \\mu_0 \\dfrac{N}{l}I_0 S$ が $0$ になるまでの磁束変化を使う（$Q = \\dfrac{LI_0}{R}$ と同じ）。",solution:"$$Q = \\int_0^\\infty \\frac{N}{R}\\left(-\\frac{d\\Phi}{dt}\\right)dt = \\frac{N\\Phi_0}{R} = \\frac{\\mu_0 N^2 S I_0}{R l}$$"}]},{set:"#11 演習問題（インダクタンス・磁気エネルギー・減衰振動：配布プリント 全7問）",items:[{no:"問1",question:"巻数 100 のコイルに電流 200 mA 流したとき、$5 \\times 10^{-3}\\,\\text{Wb}$ の磁束が生じた。自己インダクタンスを求めよ。",hint:"$L = \\dfrac{N\\Phi}{I}$ に単位を SI（A, Wb）に揃えて代入。",solution:"$$L = \\frac{100 \\times 5 \\times 10^{-3}}{0.2} = 2.5\\,\\text{H}$$"},{no:"問2",question:"あるコイルに 1 ms の間に一様な割合で 500 mA 変化する電流を流したところ、50 V の誘導起電力が発生した。コイルの自己インダクタンスを求めよ。",hint:"$|V| = L\\left|\\dfrac{\\Delta I}{\\Delta t}\\right|$ を $L$ について解く。",solution:"$$L = \\frac{50}{0.5 / (1 \\times 10^{-3})} = \\frac{50}{500} = 0.1\\,\\text{H}\\;(100\\,\\text{mH})$$"},{no:"問3",question:"2つのコイル A, B がある。コイル A に 5 A の電流を流したとき、巻数 150 のコイル B と鎖交する磁束が $8 \\times 10^{-3}\\,\\text{Wb}$ だった。相互インダクタンスを求めよ。",hint:"$M = \\dfrac{N_B \\Phi_{BA}}{I_A}$ を計算する。",solution:"$$M = \\frac{150 \\times 8 \\times 10^{-3}}{5} = 0.24\\,\\text{H}\\;(240\\,\\text{mH})$$"},{no:"問4",question:"2本の半径 $a\\,(\\text{m})$ の無限長直線状導線を間隔 $d\\,(\\text{m})$ で平行に配置したときの相互インダクタンスを求めよ。平行導線には往復電流が流れ、$a \\ll d$ とする。",hint:"片方の無限長導線が距離 $r$ につくる磁束密度 $B = \\dfrac{\\mu_0 I}{2\\pi r}$ を $r = a$ から $d$ まで積分し、単位長さあたりの鎖交磁束を求める。",solution:"導線1の電流 $I$ により2導線間（単位長さあたり）を貫く磁束は $\\Phi = \\int_a^d \\dfrac{\\mu_0 I}{2\\pi r}\\,dr = \\dfrac{\\mu_0 I}{2\\pi}\\ln\\dfrac{d}{a}$。よって単位長さあたりの相互インダクタンスは $$M' = \\frac{\\Phi}{I} = \\frac{\\mu_0}{2\\pi}\\ln\\frac{d}{a}\\,[\\text{H/m}]$$（※往復2本の外部自己インダクタンス合計を考える場合はその2倍の $\\dfrac{\\mu_0}{\\pi}\\ln\\dfrac{d}{a}$ となる点も区別しておこう。）"},{no:"問5",question:"自己インダクタンス 1 H に 10 A の電流が流れているとき、インダクタンスに蓄えられるエネルギーはいくらか。",hint:"$U_m = \\dfrac{1}{2}LI^2$ に代入。",solution:"$$U_m = \\frac{1}{2} \\times 1 \\times 10^2 = 50\\,\\text{J}$$"},{no:"問6",question:"長さ 20 cm、断面積 $3\\,\\text{cm}^2$、比透磁率 3000 の環状フェライトコアに 1200 回のコイルを巻き、500 mA の電流を流したとき、フェライトコアに蓄えられるエネルギーを求めよ。",hint:"透磁率 $\\mu = \\mu_0 \\mu_r$ を使って $L = \\dfrac{\\mu N^2 S}{l}$ を求め、$U_m = \\dfrac{1}{2}LI^2$ を計算する。単位換算（$\\text{cm}^2 \\to 10^{-4}\\,\\text{m}^2$）に注意！",solution:"$l=0.2\\,\\text{m}$、$S=3\\times 10^{-4}\\,\\text{m}^2$、$\\mu = 4\\pi\\times 10^{-7}\\times 3000 \\approx 3.77\\times 10^{-3}\\,\\text{H/m}$。$$L = \\frac{\\mu N^2 S}{l} = \\frac{3.77\\times 10^{-3} \\times 1200^2 \\times 3\\times 10^{-4}}{0.2} \\approx 8.14\\,\\text{H}$$ $$U_m = \\frac{1}{2} L I^2 = \\frac{1}{2} \\times 8.14 \\times 0.5^2 \\approx 1.02\\,\\text{J}$$"},{no:"問7",question:"LCR直列回路がある。$L = 12\\,\\text{mH}$、$C = 1.6\\,\\mu\\text{F}$、$R = 1.5\\,\\Omega$ であり、初期状態でコンデンサに電荷 $Q$ が溜まっている。回路の電荷振動の振幅が初期値の 50% になるまでの時間を示しなさい。",hint:"ノート P.13 の減衰振動の式 $q = Q\\exp\\!\\left(-\\dfrac{R}{2L}t\\right)\\cos(\\omega' t + \\phi)$ の振幅部分に着目する（$C$ の値は減衰時間には現れない）。",solution:"振幅の減衰項が $0.5$ になる条件より $$\\exp\\!\\left(-\\frac{R}{2L}t\\right) = \\frac{1}{2} \\implies \\frac{R}{2L}t = \\ln 2$$ $$t = \\frac{2L}{R}\\ln 2 = \\frac{2 \\times 12\\times 10^{-3}}{1.5} \\times 0.6931 \\approx 1.11 \\times 10^{-2}\\,\\text{s}\\;(11.1\\,\\text{ms})$$"}]},{set:"テキスト第9章・第10章 章末演習問題（9.4節・10.4節 代表問題）",items:[{no:"9.4 問1",question:"検流計（上から侵入する磁束が増えると $+$ に振れるとする）につないだコイルの上から、永久磁石棒の N 極を下向きにして次の(1)〜(4)のように動かすとき、検流計はどのように振れるか。(1) 途中まで差し込んで止める、(2) 上から落下させてコイルを通過させる、(3) 途中で止めて左右に動かす、(4) N極とS極を逆にして(2)のように落下させる。",hint:"レンツの法則「コイルを貫く磁束の変化を妨げる向きに電流が流れる」と、速度（時間変化率 $|d\\Phi/dt|$）の大小に着目する。",solution:"(1) N極を差し込むと下向き磁束が増加し、妨げる向きに起電力が生じてまず $+$ に振れ、**静止すると $\\Delta\\Phi/\\Delta t = 0$ より $0$ に戻る**。<br/>(2) 落下進入時は $+$ に振れ、中心通過時に一瞬 $0$、抜ける際は下向き磁束が減少するため逆向き（$-$）に振れる。重力加速で通過時の方が速く、面積 $\\int i\\,dt = \\Delta\\Phi/R$ は等しいため、**後半の $-$ の方がピークが高く短い時間幅で振れる**。<br/>(3) 途中で止めて左右に揺らすと、軸対称からずれてコイルを貫く磁束がわずかに減・増するため、微小に振れる（完全に一様な軸方向のみ動く場合は振れない）。<br/>(4) 磁極を反転させると磁束変化の符号がすべて逆転するため、(2) とは逆に **最初に $-$、抜ける際に高く短い $+$** に振れる。"},{no:"9.4 問3",question:"一辺の長さ $l$ の正方形コイルを磁束密度 $B$ の一様磁場中で、磁場に垂直な軸のまわりに角速度 $\\omega$ で回転させる（法線 $\\boldsymbol{n}$ と $\\boldsymbol{B}$ の角 $\\theta=\\omega t$）。(1) 磁束 $\\Phi$、(2) 起電力 $\\phi_{em}$、(3) 抵抗 $R$ をつないだときの電流 $I$ と単位時間あたりジュール熱 $J$、(4) 力のモーメント $N$、(5) $0\\to\\theta$ まで回転させる仕事 $W$、(6) 仕事率 $dW/dt$ が $J$ に等しいことを確かめよ。",hint:"トルク $N = I S B \\sin\\theta$ とし、外力が逆らってなす仕事は $W = \\int_0^\\theta N\\,d\\theta'$。時間微分の連鎖律 $\\frac{dW}{dt} = N\\frac{d\\theta}{dt} = N\\omega$ を使う。",solution:"(1) $\\Phi = B l^2 \\cos\\theta = B l^2 \\cos\\omega t$。<br/>(2) $\\phi_{em} = -\\dfrac{d\\Phi}{dt} = B l^2 \\omega \\sin\\omega t$。<br/>(3) $I = \\dfrac{B l^2 \\omega}{R}\\sin\\omega t$、単位時間あたりジュール熱（消費電力）$J = I^2 R = \\dfrac{B^2 l^4 \\omega^2}{R}\\sin^2\\omega t$。<br/>(4) $N = I (l^2) B \\sin\\theta = \\dfrac{B^2 l^4 \\omega}{R}\\sin^2\\theta$。<br/>(5) 等角速度 $\\omega$ で回転させるとき $W = \\int_0^\\theta \\dfrac{B^2 l^4 \\omega}{R}\\sin^2\\theta'\\,d\\theta' = \\dfrac{B^2 l^4 \\omega}{R}\\left(\\dfrac{\\theta}{2} - \\dfrac{\\sin 2\\theta}{4}\\right)$。<br/>(6) 仕事率 $\\dfrac{dW}{dt} = N\\dfrac{d\\theta}{dt} = \\dfrac{B^2 l^4 \\omega}{R}\\sin^2(\\omega t)\\cdot\\omega = \\dfrac{B^2 l^4 \\omega^2}{R}\\sin^2\\omega t = J$ となり完全に一致！"},{no:"9.4 問4",question:"一様な磁場 $B$ に平行な中心軸のまわりに角速度 $\\omega$ で回転する導体円板（半径 $a$）がある。中心軸と円周との間に発生する起電力 $\\phi_{em}$ を求めよ。",hint:"単極誘導の計算問題。中心から半径 $r$ の位置の微小線素 $dr$ の速度は $v = \\omega r$。",solution:"半径方向に沿って自由電子にローレンツ力が働くため、中心から外周まで線積分すると $$\\phi_{em} = \\int_0^a (\\boldsymbol{v}\\times\\boldsymbol{B})\\cdot d\\boldsymbol{r} = \\int_0^a (\\omega r B)\\,dr = \\frac{1}{2} B \\omega a^2$$"},{no:"9.4 問5",question:"磁束密度 $B$ の水平方向磁場中で長さ $l$ の導線の先におもりをつけ、$B$ に垂直な平面内で単振動させる。(1) 角速度 $d\\theta/dt$ のとき支点から距離 $r$ の微小部分 $dr$ に生じる起電力の大きさ $d\\phi_{em}$、(2) 導線全体の起電力 $\\phi_{em}$、(3) 抵抗 $R$ を直列接続し振れ角が $0$ から $\\alpha$ まで振れる間に流れる電荷量 $Q$ を求めよ。",hint:"半径 $r$ の位置の速さは $v = r\\left|\\dfrac{d\\theta}{dt}\\right|$。$Q = \\int \\dfrac{\\phi_{em}}{R}dt = \\dfrac{1}{R}\\int_0^\\alpha \\dfrac{1}{2}B l^2 d\\theta$ として角度積分に帰着できる。",solution:"(1) $v = r\\left|\\dfrac{d\\theta}{dt}\\right|$ と $\\boldsymbol{v}\\perp\\boldsymbol{B}$ より $d\\phi_{em} = B v\\,dr = B r \\left|\\dfrac{d\\theta}{dt}\\right| dr$。<br/>(2) $0$ から $l$ まで積分して $\\phi_{em} = \\int_0^l B r \\left|\\dfrac{d\\theta}{dt}\\right| dr = \\dfrac{1}{2} B l^2 \\left|\\dfrac{d\\theta}{dt}\\right|$。<br/>(3) $Q = \\int_0^t \\dfrac{\\phi_{em}}{R}dt = \\dfrac{B l^2}{2R}\\int_0^\\alpha d\\theta = \\dfrac{B l^2 \\alpha}{2R}$（または掃過扇形面積 $\\Delta S = \\frac{1}{2}l^2\\alpha$ より $Q = \\dfrac{B\\Delta S}{R}$）。"},{no:"9.4 問6",question:"半径 $a$、抵抗 $R$ の円形コイルの中心軸上で、中心 $O$ から距離 $x$ の点 $P$ に仮想的な点磁荷 $q_m$ があり、距離 $r$ の場所に生じる磁束密度が $\\boldsymbol{B}(\\boldsymbol{r}) = \\dfrac{q_m\\boldsymbol{r}}{4\\pi r^3}$ であるとする。(1) コイルを貫く磁束 $\\Phi$、(2) 点磁荷が点 $P$ から点 $O$ まで移動するときコイルに流れる全電荷量 $Q$ を求めよ。",hint:"コイル面上の中心からの動径を $s$（$0 \\le s \\le a$）とし、$B_x = \\dfrac{q_m x}{4\\pi(x^2+s^2)^{3/2}}$ を円環素 $2\\pi s\\,ds$ で積分する。",solution:"(1) $r = \\sqrt{x^2+s^2}$、$\\cos\\theta = \\dfrac{x}{\\sqrt{x^2+s^2}}$ より $$\\Phi(x) = \\int_0^a \\frac{q_m x}{4\\pi (x^2+s^2)^{3/2}} \\cdot 2\\pi s\\,ds = \\frac{q_m x}{2}\\left[-\\frac{1}{\\sqrt{x^2+s^2}}\\right]_0^a = \\frac{q_m}{2}\\left(1 - \\frac{x}{\\sqrt{x^2+a^2}}\\right)$$<br/>(2) $x \\to 0^+$ で $\\Phi(0^+) = \\dfrac{q_m}{2}$ となるため、変化量 $\\Delta\\Phi = \\Phi(0^+) - \\Phi(x) = \\dfrac{q_m x}{2\\sqrt{x^2+a^2}}$。よって全電荷量は $$Q = \\frac{\\Delta\\Phi}{R} = \\frac{q_m x}{2R\\sqrt{x^2+a^2}}$$"},{no:"10.4 問2",question:"電流 $I$ が流れる無限長直線針金と一辺 $a$（抵抗値 $R$）の正方形回路が同じ平面上に最短距離 $d$ だけ離れて並んでいる。(1) 針金から $x$ 離れた点の磁場 $B(x)$、(2) 正方形回路を貫く磁束 $\\Phi$、(3) 相互インダクタンス $M$、(4) 直線電流が時間変化するとき正方形回路に流れる電流を求めよ。",hint:"アンペールの法則より $B(x) = \\dfrac{\\mu_0 I}{2\\pi x}$。これを $x = d$ から $d+a$ まで面積素 $a\\,dx$ で積分する。",solution:"(1) $B(x) = \\dfrac{\\mu_0 I}{2\\pi x}$。<br/>(2) $\\Phi = \\int_d^{d+a} \\dfrac{\\mu_0 I}{2\\pi x}\\,a\\,dx = \\dfrac{\\mu_0 a I}{2\\pi}\\ln\\left(\\dfrac{d+a}{d}\\right) = \\dfrac{\\mu_0 a I}{2\\pi}\\ln\\left(1 + \\dfrac{a}{d}\\right)$。<br/>(3) $M = \\dfrac{\\Phi}{I} = \\dfrac{\\mu_0 a}{2\\pi}\\ln\\left(1 + \\dfrac{a}{d}\\right)$。<br/>(4) 起電力 $\\phi_{em} = -M\\dfrac{dI}{dt}$ より、誘導電流の大きさは $|i| = \\dfrac{M}{R}\\left|\\dfrac{dI}{dt}\\right| = \\dfrac{\\mu_0 a}{2\\pi R}\\ln\\left(1 + \\dfrac{a}{d}\\right)\\left|\\dfrac{dI}{dt}\\right|$。"},{no:"10.4 問3 & 問5",question:"[問3] 半径 $a$ と $b$（$a \\lt b$）の同軸円筒導体に互いに逆向きの電流 $I$ を流すとき、長さ $l$ あたりの自己インダクタンス $L$ を求めよ。<br/>[問5] 2つのコイルの自己インダクタンス $L_1, L_2$ と相互インダクタンス $M$ の間に $L_1 L_2 \\ge M^2$ が成り立つことを示し、等号が成り立つ条件を述べよ。",hint:"問3は $a \\le r \\le b$ の間の磁束を積分する。問5は2つのコイルの全磁気エネルギー $U_m = \\frac{1}{2}L_1 I_1^2 + M I_1 I_2 + \\frac{1}{2}L_2 I_2^2 \\ge 0$ の平方完成（または判別式）を用いる。",solution:"[問3] 同軸間（$a \\le r \\le b$）の磁束密度はアンペールの法則より $B(r) = \\dfrac{\\mu_0 I}{2\\pi r}$（外側 $r>b$ では往復電流が打ち消し合い $B=0$）。よって長さ $l$ の断面を通る磁束は $\\Phi = \\int_a^b \\dfrac{\\mu_0 I}{2\\pi r} l\\,dr = \\dfrac{\\mu_0 l I}{2\\pi}\\ln\\dfrac{b}{a} \\implies L = \\dfrac{\\mu_0 l}{2\\pi}\\ln\\dfrac{b}{a}$。<br/>[問5] 任意の電流 $I_1, I_2$ に対して磁気エネルギーは負になり得ないため $U_m = \\dfrac{1}{2}L_1\\left(I_1 + \\dfrac{M}{L_1}I_2\\right)^2 + \\dfrac{1}{2}\\left(L_2 - \\dfrac{M^2}{L_1}\\right)I_2^2 \\ge 0$。これが常に成り立つ条件から $L_2 - \\dfrac{M^2}{L_1} \\ge 0 \\implies L_1 L_2 \\ge M^2$ が示される。**等号は「漏れ磁束がまったくなく、一方の磁束がすべて他方と鎖交する（完全結合・結合係数 $k=1$）とき」に成り立つ**。"}]},{set:"テキスト第12章 章末演習問題（12.7節 全6問：変位電流・電磁波・ポインティング）",items:[{no:"12.7 問1",question:"銅の電気伝導度を $\\sigma = 6\\times 10^7\\,\\Omega^{-1}\\text{m}^{-1}$、ガラスの電気伝導度を $\\sigma = 10^{-15}\\,\\Omega^{-1}\\text{m}^{-1}$ とする。振動数 $\\nu = 50\\,\\text{s}^{-1}$ の振動電場をかけたとき、変位電流と伝導電流の比を銅・ガラスそれぞれについて求めよ。",hint:"テキスト P.180 (12.16)式 $\\left|\\dfrac{i_d}{i}\\right| = \\varepsilon_0\\omega\\rho = \\dfrac{\\varepsilon_0\\omega}{\\sigma}$ を用いる（$\\omega = 2\\pi\\nu$、$\\varepsilon_0 \\approx 8.854\\times 10^{-12}\\,\\text{F/m}$）。",solution:"角振動数 $\\omega = 2\\pi\\nu = 2\\pi\\times 50 \\approx 314.2\\,\\text{s}^{-1}$、$\\varepsilon_0\\omega \\approx (8.854\\times 10^{-12})\\times 314.2 \\approx 2.78\\times 10^{-9}\\,\\text{S/m}$。<br/>・**銅**：$\\left|\\dfrac{i_d}{i}\\right| = \\dfrac{2.78\\times 10^{-9}}{6\\times 10^7} \\approx 4.6\\times 10^{-17}$（伝導電流が圧倒的）。<br/>・**ガラス**：$\\left|\\dfrac{i_d}{i}\\right| = \\dfrac{2.78\\times 10^{-9}}{10^{-15}} \\approx 2.8\\times 10^6$（絶縁体では変位電流が圧倒的）。"},{no:"12.7 問2",question:"半径 $R$ の円形導体板を間隔 $d$ で向かい合わせたコンデンサに交流電圧 $V(t) = V_0\\sin\\omega t$ をかけた。コンデンサ極板間の変位電流 $I_d$ と中心から $r\\,(\\lt R)$ の距離での磁場の強さ $B(r)$（および $H(r)$）を求めよ。",hint:"極板間の一様電場は $E(t) = \\dfrac{V(t)}{d}$。変位電流密度 $i_d = \\varepsilon_0 \\dfrac{dE}{dt}$ から全変位電流 $I_d = \\pi R^2 i_d$ と $r \\lt R$ のアンペール・マクスウェルの法則を適用。",solution:"電場 $E(t) = \\dfrac{V_0}{d}\\sin\\omega t$ より変位電流密度は $i_d(t) = \\varepsilon_0\\dfrac{dE}{dt} = \\dfrac{\\varepsilon_0\\omega V_0}{d}\\cos\\omega t$。よって極板間の全変位電流は $$I_d(t) = \\pi R^2 i_d(t) = \\frac{\\varepsilon_0\\pi R^2\\omega V_0}{d}\\cos\\omega t$$ 半径 $r \\lt R$ の円周では $2\\pi r B(r,t) = \\mu_0 (\\pi r^2 i_d)$ より $$B(r,t) = \\frac{\\mu_0 \\varepsilon_0 \\omega V_0 r}{2d}\\cos\\omega t \\qquad \\left(H(r,t) = \\frac{B}{\\mu_0} = \\frac{\\varepsilon_0\\omega V_0 r}{2d}\\cos\\omega t\\right)$$"},{no:"12.7 問3",question:"右に進む電磁波の図に対し、電場 $\\boldsymbol{E}$ の向きが同じで「左に進む電磁波」の磁場 $\\boldsymbol{B}$ の向きはどのようになるか。その理由とともに述べよ。",hint:"電磁波の進行方向はポインティング・ベクトル $\\boldsymbol{S} = \\dfrac{1}{\\mu_0}\\boldsymbol{E}\\times\\boldsymbol{B}$ の向きに一致する（またはテキスト P.185 (12.57)式 $B_y = \\frac{1}{v}f(z-vt) - \\frac{1}{v}g(z+vt)$ における後退波の負号）。",solution:"**右に進む電磁波とはすべて逆向き**（$\\boldsymbol{E}$ が上向きの領域では紙面奥側ではなく**紙面手前向き**、$\\boldsymbol{E}$ が下向きの領域では**紙面奥向き**）になる。<br/>**理由**：電磁波のエネルギー進行方向はポインティング・ベクトル $\\boldsymbol{S} = \\dfrac{1}{\\mu_0}\\boldsymbol{E}\\times\\boldsymbol{B}$ の向き（$\\boldsymbol{E}$ から $\\boldsymbol{B}$ へ右ねじを回して進む向き）に一致するため、$\\boldsymbol{E}$ の向きを変えずに進行方向 $\\boldsymbol{S}$ を左向きへ反転させるには $\\boldsymbol{B}$ の向きを反転させる必要がある（波動方程式の解 $(12.57)$ 式の後退波 $g(z+vt)$ の負号にも対応）。"},{no:"12.7 問4",question:"地球は太陽から $1\\,\\text{m}^2$ 当たり毎分 $20\\,\\text{kcal}$ の放射熱を受けている。このとき地上での太陽光の電場の強さを求めよ。ただし光速 $c = 3.0\\times 10^8\\,\\text{m/s}$、真空中の誘電率 $\\varepsilon_0 = 8.8\\times 10^{-12}\\,\\text{F/m}$ とする（$1\\,\\text{cal} \\approx 4.18\\,\\text{J}$）。",hint:"毎分 $20\\,\\text{kcal/m}^2$ を SI単位 $[\\text{W/m}^2] = [\\text{J}/(\\text{s}\\cdot\\text{m}^2)]$ に換算し、平面波のポインティング・ベクトル平均 $\\overline{S} = \\varepsilon_0 c E_{\\text{rms}}^2 = \\frac{1}{2}\\varepsilon_0 c E_0^2$ を用いる。",solution:"エネルギー流束密度（時間平均ポインティング・ベクトル）は $$\\overline{S} = \\frac{20 \\times 10^3 \\times 4.184}{60} \\approx 1.395\\times 10^3\\,\\text{W/m}^2$$ テキスト (12.81)式 $S = \\varepsilon_0 c E^2$ より $\\varepsilon_0 c = 8.8\\times 10^{-12}\\times 3.0\\times 10^8 = 2.64\\times 10^{-3}\\,\\text{S}$。よって<br/>・**実効値** $E_{\\text{rms}} = \\sqrt{\\dfrac{\\overline{S}}{\\varepsilon_0 c}} = \\sqrt{\\dfrac{1.395\\times 10^3}{2.64\\times 10^{-3}}} \\approx 7.3\\times 10^2\\,\\text{V/m}$<br/>・**最大振幅** $E_0 = \\sqrt{2}\\,E_{\\text{rms}} \\approx 1.0\\times 10^3\\,\\text{V/m}$"},{no:"12.7 問5",question:"毎秒 $1.0$ ジュールのエネルギーを出す光源から直径 $0.010\\,\\text{mm}$ の細い光のビームが出ている。この光の電場・磁場の強さ $E, B$ を有効数字2桁で求めよ（$c = 3.0\\times 10^8\\,\\text{m/s},\\; \\varepsilon_0 = 8.8\\times 10^{-12}\\,\\text{F/m}$）。",hint:"半径 $r = 5.0\\times 10^{-6}\\,\\text{m}$ の断面積 $A = \\pi r^2$ で $1.0\\,\\text{W}$ を割って $\\overline{S}$ を求め、$E$ と $B = E/c$ を計算する。",solution:"断面積 $A = \\pi (5.0\\times 10^{-6})^2 \\approx 7.854\\times 10^{-11}\\,\\text{m}^2$ より $\\overline{S} = \\dfrac{1.0}{7.854\\times 10^{-11}} \\approx 1.273\\times 10^{10}\\,\\text{W/m}^2$。$\\varepsilon_0 c = 2.64\\times 10^{-3}$ を用いて：<br/>・**実効値**：$E_{\\text{rms}} = \\sqrt{\\dfrac{\\overline{S}}{\\varepsilon_0 c}} \\approx 2.2\\times 10^6\\,\\text{V/m}$、$B_{\\text{rms}} = \\dfrac{E_{\\text{rms}}}{c} \\approx 7.3\\times 10^{-3}\\,\\text{T}$<br/>・**最大振幅**：$E_0 = \\sqrt{2}\\,E_{\\text{rms}} \\approx 3.1\\times 10^6\\,\\text{V/m}$、$B_0 = \\dfrac{E_0}{c} \\approx 1.0\\times 10^{-2}\\,\\text{T}$"},{no:"12.7 問6",question:"一様な電場 $E$ と一様な電流密度 $i$ が流れている半径 $R$ の導線内のエネルギーの流れを考える。(1) 中心から $r\\,(\\lt R)$ の場所での磁場 $B(r)$、(2) その点でのポインティング・ベクトルの向きと大きさ、(3) 半径 $r$・単位長さの円筒表面から単位時間に入り込むエネルギーの総量 $W(r)$、(4) (3)の結果を $r$ で微分し、それが薄肉円筒表面で消費されるジュール熱であることを確かめよ。",hint:"導線の軸方向に $\\boldsymbol{E},\\,\\boldsymbol{i}$ をとると、右ねじの法則で周方向に $\\boldsymbol{B}$ が生じ、$\\boldsymbol{S} = (\\boldsymbol{E}\\times\\boldsymbol{B})/\\mu_0$ は円筒外側から中心軸へ向かう。",solution:"(1) 半径 $r$ 内を流れる電流は $\\pi r^2 i$ なので、アンペールの法則 $2\\pi r B(r) = \\mu_0 \\pi r^2 i \\implies B(r) = \\dfrac{1}{2}\\mu_0 i r$。<br/>(2) $\\boldsymbol{E}$ は軸方向、$\\boldsymbol{B}$ は周方向で直交するため、$\\boldsymbol{S} = \\dfrac{1}{\\mu_0}\\boldsymbol{E}\\times\\boldsymbol{B}$ の**向きは導線の側面から中心軸へ向かう半径方向内向き**、大きさは $S(r) = \\dfrac{E B(r)}{\\mu_0} = \\dfrac{1}{2} E i r$。<br/>(3) 半径 $r$・単位長さの円筒側面面積は $2\\pi r \\cdot 1$ であり $\\boldsymbol{S}$ は面に垂直に流入するので、流入エネルギー総量は $W(r) = 2\\pi r S(r) = \\pi r^2 E i$。<br/>(4) $W(r)$ を $r$ で微分すると $\\dfrac{dW}{dr} = 2\\pi r E i$。半径 $r$〜$r+dr$・単位長さの薄い円筒殻の体積は $dV = 2\\pi r\\,dr$ であり、そこで単位時間あたりに消費されるジュール熱 $(\\boldsymbol{E}\\cdot\\boldsymbol{i})dV = 2\\pi r E i\\,dr$ の単位半径幅あたりと完全に一致する。"}]}],quiz:{kicker:"PRE-EXAM 4-CHOICE CHECK — AVOID ZERO & DEDUCTION TRAPS",heading:"本番直前・失点防止 4択セルフチェック（過去問×ノート 全12問）",lead:"2024・2025年度過去問で「0点」や「減点」に直結した引っかかりポイントと、頻出計算の公式チェック12問です。試験直前の最終確認として全問正解を目指しましょう。",items:[{id:"em-q01",no:"Q01",category:"maxwell-wave",categoryLabel:"マクスウェル・波動方程式",lecture:"2024/2025 大問1",tag:"採点仕様",question:"生野先生の過去問大問1(1)〜(4)でマクスウェル方程式4式を解答する際の条件として**正しいもの**はどれか。",options:["ガウスの法則（電場）の積分形は「電荷 $q$ の体積積分 $\\frac{1}{\\varepsilon_0}\\int_V \\rho\\,dV$」、マクスウェル・アンペールの法則の電流密度は「$\\boldsymbol{j}$」を用いて記述する。","ガウスの法則（電場）の積分形は $\\frac{q}{\\varepsilon_0}$ のみで簡潔に書き、電流密度には「$\\boldsymbol{i}$」を用いるよう指定されている。","内積（$\\cdot$）と外積（$\\times$）を書き分ける必要はなく、スカラーとベクトルの記号を統一して矢印なしで書けばよい。","ファラデーの法則の微分形は静磁場と同じ $\\nabla\\times\\boldsymbol{E} = \\dfrac{\\partial\\boldsymbol{B}}{\\partial t}$（正符号）として記述する。"],answer:0,explanation:"2024・2025年とも大問1(1)で「積分形の電荷は体積積分を用いて記述すること」、(3)で「電流密度 $\\boldsymbol{j}$」が指定され、さらに2025年では「**誤解を招くベクトル表記 → 0点**」と明記されています。ファラデーの法則は負号 $-\\partial\\boldsymbol{B}/\\partial t$ が不可欠です。"},{id:"em-q02",no:"Q02",category:"maxwell-wave",categoryLabel:"マクスウェル・波動方程式",lecture:"ノート P.17 ◎",tag:"0点回避",question:"2025年度 大問1(5)（ノート P.17 新規◎）の真空中波動方程式の導出について、**正しい記述**はどれか。",options:["最終結果 $\\nabla^2\\boldsymbol{E} = \\varepsilon_0\\mu_0\\frac{\\partial^2\\boldsymbol{E}}{\\partial t^2}$ と $\\nabla^2\\boldsymbol{B} = \\varepsilon_0\\mu_0\\frac{\\partial^2\\boldsymbol{B}}{\\partial t^2}$ を暗記して書いておけば途中式なしでも満点となる。","$\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{E}) = \\operatorname{grad}(\\operatorname{div}\\boldsymbol{E}) - \\nabla^2\\boldsymbol{E}$ に真空中の $\\operatorname{div}\\boldsymbol{E}=0$ と $\\operatorname{rot}\\boldsymbol{B} = \\varepsilon_0\\mu_0\\partial_t\\boldsymbol{E}$ を代入して途中式を示す必要があり、波動方程式のみでは 0点となる。","真空中でも電荷密度 $\\rho \\neq 0$ の項を残したまま $\\nabla(\\rho/\\varepsilon_0)$ を含む形で波動方程式を導くのが正解である。","電場 $\\boldsymbol{E}$ の波動方程式だけを導出しておけば、磁場 $\\boldsymbol{B}$ については導出も式記述も不要である。"],answer:1,explanation:"2025年度大問1(5)には「【注意】**途中式が重要．波動方程式のみ書いている場合は0点**」と明記されています。真空中（$\\rho=0,\\,\\boldsymbol{j}=\\boldsymbol{0}$）の4式からベクトル恒等式を使って $\\boldsymbol{E},\\,\\boldsymbol{B}$ 両方の波動方程式を丁寧に導く必要があります。"},{id:"em-q03",no:"Q03",category:"maxwell-wave",categoryLabel:"マクスウェル・波動方程式",lecture:"2024/2025 大問1(5)",tag:"定数暗記",question:"真空中の誘電率 $\\varepsilon_0 = 8.854\\times 10^{-12}\\,\\text{F/m}$、透磁率 $\\mu_0 = 1.257\\times 10^{-6}\\,\\text{H/m}$ から求まる波動速度 $v = \\dfrac{1}{\\sqrt{\\varepsilon_0\\mu_0}}$（有効数字4桁）として**正しいもの**はどれか。",options:["$2.990 \\times 10^8\\,\\text{m/s}$","$3.000 \\times 10^8\\,\\text{m/s}$","$2.998 \\times 10^8\\,\\text{m/s}$","$2.996 \\times 10^8\\,\\text{m/s}$"],answer:2,explanation:"$8.854\\times 10^{-12}\\times 1.257\\times 10^{-6} \\approx 1.1129478\\times 10^{-17}$ の平方根の逆数は $2.9975\\dots \\times 10^8$ となり、有効数字4桁に丸めると **$2.998 \\times 10^8\\,\\text{m/s}$** です（精密値 $2.9979\\times 10^8$ を4桁に丸めても同じ $2.998\\times 10^8\\,\\text{m/s}$）。2025年度では定数が与えられなかったため定数ごと暗記しておきましょう。"},{id:"em-q04",no:"Q04",category:"maxwell-wave",categoryLabel:"マクスウェル・波動方程式",lecture:"テキスト 12.3–12.6",tag:"概念区別",question:"マクスウェル方程式（$(\\boldsymbol{D},\\boldsymbol{H})$ 表現含む）と真空中の電磁波の性質に関する記述として**誤っているもの**はどれか。",options:["$\\boldsymbol{D}=\\varepsilon_0\\boldsymbol{E},\\; \\boldsymbol{H}=\\boldsymbol{B}/\\mu_0$ を用いると $(4)^\\prime$ 式は $\\nabla\\times\\boldsymbol{H} - \\dfrac{\\partial\\boldsymbol{D}}{\\partial t} = \\boldsymbol{j}$ と表せる。","真空中の平面電磁波では $\\nabla\\cdot\\boldsymbol{E}=0$ より $\\boldsymbol{k}\\cdot\\boldsymbol{E}_0 = 0$ が従い、電場・磁場・進行方向が互いに直交する横波となる。","正弦平面波 $E_x = E_0\\sin(kz-\\omega t),\\; B_y = \\frac{E_0}{c}\\sin(kz-\\omega t)$ では $E_0 = c B_0$ が成り立つ。","マクスウェル方程式はニュートンの運動方程式と同じく非相対論的近似式であり、特殊相対性理論のもとでは成り立たない。"],answer:3,explanation:"テキスト P.182 に明記されている通り、ニュートン力学が低速近似であったのに対し、**マクスウェル方程式は特殊相対性理論のもとでも完全に正しい基礎方程式**です（アインシュタインはマクスウェル方程式を洞察して特殊相対性理論を導いた）。"},{id:"em-q05",no:"Q05",category:"coaxial-induction",categoryLabel:"同軸回路・電磁誘導",lecture:"2024/2025 大問3",tag:"超頻出計算",question:"半径 $a$・透磁率 $\\mu_1$・長さ $l$ の一様電流 $I$ が流れる円柱状内部導体（$0 \\lt r \\lt a$）において、電流の鎖交割合 $r^2/a^2$ を考慮した**内部鎖交磁束 $\\Phi_1$** として**正しいもの**はどれか。",options:["$\\Phi_1 = \\dfrac{\\mu_1 I l}{8\\pi}$","$\\Phi_1 = \\dfrac{\\mu_1 I l}{4\\pi}$","$\\Phi_1 = \\dfrac{\\mu_1 I l}{2\\pi}$","$\\Phi_1 = \\dfrac{\\mu_1 I l}{16\\pi}$"],answer:0,explanation:"内部磁束密度 $B_1(r) = \\frac{\\mu_1 I r}{2\\pi a^2}$ に、鎖交する内側電流の割合 $r^2/a^2$ を掛けて積分すると $\\Phi_1 = \\int_0^a \\frac{r^2}{a^2} \\frac{\\mu_1 I r}{2\\pi a^2} l\\,dr = \\frac{\\mu_1 I l}{8\\pi}$ です（割合を掛け忘れると $\\frac{\\mu_1 I l}{4\\pi}$ になってしまいます。なお $\\frac{\\mu_1 I^2 l}{16\\pi}$ は磁気エネルギー $U_1$ で $U_1=\\frac{1}{2}L_1 I^2$ から同じく $L_1=\\frac{\\mu_1 l}{8\\pi}$ となります）。"},{id:"em-q06",no:"Q06",category:"coaxial-induction",categoryLabel:"同軸回路・電磁誘導",lecture:"2024/2025 大問3",tag:"同軸回路",question:"同軸往復回路（内半径 $a$ に $+I$、外円筒 $b \\lt r \\lt c$ に均一な戻り電流 $-I$）において、外円筒導体内部（$b \\lt r \\lt c$）の半径 $r$ の円周が囲む正味電流 $I(r)$、および最外部（$r > c$）の磁束密度 $B(r)$ の組み合わせとして**正しいもの**はどれか。",options:["$b \\lt r \\lt c$: $I(r) = I\\dfrac{r^2-b^2}{c^2-b^2}$、$r>c$: $B(r) = \\dfrac{\\mu_0 I}{2\\pi r}$","$b \\lt r \\lt c$: $I(r) = I\\dfrac{c^2-r^2}{c^2-b^2}$、$r>c$: $B(r) = 0$","$b \\lt r \\lt c$: $I(r) = I\\dfrac{c^2-r^2}{c^2-b^2}$、$r>c$: $B(r) = \\dfrac{\\mu_0 I}{2\\pi r}$","$b \\lt r \\lt c$: $I(r) = I$、$r>c$: $B(r) = 0$"],answer:1,explanation:"$b \\lt r \\lt c$ では中心の $+I$ から外円筒の内側部分 $-I\\frac{r^2-b^2}{c^2-b^2}$ を差し引くため正味電流は $I(r) = I\\frac{c^2-r^2}{c^2-b^2}$ となります（$r=b$ で $I$、$r=c$ で $0$ になる検算が有効）。$r>c$ では往路と復路が完全相殺し $B(r)=0$ です。"},{id:"em-q07",no:"Q07",category:"coaxial-induction",categoryLabel:"同軸回路・電磁誘導",lecture:"2025 大問2(1)",tag:"トルク計算",question:"2025年度 大問2(1) のように、一辺 $a$ の正三角形コイル（底辺が $x$ 軸、反時計回り電流 $I$）に一様磁場 $\\boldsymbol{B}=(B,0,0)$ を加えたとき、各辺の力の状況と $y$ 軸まわりの力のモーメント $N$ の組み合わせとして**正しいもの**はどれか。",options:["3辺すべてに大きさ $IaB$ の力が働き、$N = \\dfrac{\\sqrt{3}}{2} I a^2 B$","底辺 BC の力は最大値 $IaB$ となり、他の2辺の力はゼロで $N = \\dfrac{1}{2} I a^2 B$","底辺 BC の力は $\\mathbf{0}$、辺 CA と AB には大きさ $\\dfrac{\\sqrt{3}}{2}IaB$ の逆向き（$\\mp z$ 向き）の力が働き、$N = \\dfrac{\\sqrt{3}}{4} I a^2 B$","底辺 BC の力は $\\mathbf{0}$、辺 CA と AB の力は同じ向き（$+z$ 向き）に揃うため $N = 0$"],answer:2,explanation:"電流と磁場 $\\boldsymbol{B}=(B,0,0)$ が平行な底辺 BC は $\\boldsymbol{F}_{BC}=\\boldsymbol{0}$。斜辺 CA・AB は高さ成分 $\\pm\\frac{\\sqrt{3}}{2}a$ が寄与して $\\boldsymbol{F}_{CA}=(0,0,-\\frac{\\sqrt{3}}{2}IaB)$、$\\boldsymbol{F}_{AB}=(0,0,+\\frac{\\sqrt{3}}{2}IaB)$ となり、作用点 $|x|=a/4$ との積の和で $N = \\frac{\\sqrt{3}}{4}Ia^2 B$（$=I S B$）になります。"},{id:"em-q08",no:"Q08",category:"coaxial-induction",categoryLabel:"同軸回路・電磁誘導",lecture:"2025 大問2(2) / P.3 ◎",tag:"単極誘導・論述",question:"単極誘導（一様磁場 $B$ に平行な中心軸まわりに角速度 $\\omega$ で回転する半径 $a$ の導体円板）およびスイッチ付き回路に関する記述として**正しいもの**はどれか。",options:["導体円板の半径 $a$ と外周間に発生する起電力は $\\phi_{em} = B\\omega a^2$ である。","スイッチ付き回路では閉回路の見かけの面積が増えるため、$-d\\Phi/dt \\neq 0$ により必ず誘導電流が発生する。","単極誘導円板の中心と外周を導線で結んで**回路ごと一体で回転**させると、外部導線のローレンツ力と相殺せず起電力は2倍になる。","単極誘導は $\\phi_{em}=\\int_0^a \\omega r B\\,dr = \\dfrac{1}{2}B\\omega a^2$ とローレンツ力で求められ、スイッチ付き回路は $\\partial\\boldsymbol{B}/\\partial t = \\boldsymbol{0}$ かつ導線速度 $\\boldsymbol{v}=\\boldsymbol{0}$ のため誘導電流は流れない。"],answer:3,explanation:"回転導体円板の起電力は $\\int_0^a \\omega r B\\,dr = \\frac{1}{2}B\\omega a^2$（2025大問2(2)）。外部回路ごと一体回転させると一周線積分が $0$ で打ち消し合います。またスイッチ付き回路は $\\partial_t\\boldsymbol{B}=\\boldsymbol{0}$ かつ導線自体が静止（$\\boldsymbol{v}=\\boldsymbol{0}$）のため $\\boldsymbol{F}=\\boldsymbol{0}$ で誘導電流は発生しません。"},{id:"em-q09",no:"Q09",category:"wave-poynting",categoryLabel:"変位電流・ポインティング",lecture:"2024/2025 大問4",tag:"コンデンサ磁場",question:"半径 $R$・間隔 $d$ の円形平行平板コンデンサに交流電圧 $V(t) = V_0\\sin\\omega t$ をかけたとき、極板間の全変位電流 $I_d(t)$ と中心軸から距離 $r\\,(\\lt R)$ の磁束密度 $B(r,t)$ として**正しいもの**はどれか。",options:["$I_d(t) = \\dfrac{\\varepsilon_0\\pi R^2\\omega V_0}{d}\\cos\\omega t$、$B(r,t) = \\dfrac{\\mu_0\\varepsilon_0\\omega V_0 r}{2d}\\cos\\omega t$","$I_d(t) = \\dfrac{\\varepsilon_0\\pi R^2 V_0}{d}\\sin\\omega t$、$B(r,t) = \\dfrac{\\mu_0\\varepsilon_0\\omega V_0 R^2}{2 d r}\\cos\\omega t$","$I_d(t) = \\dfrac{\\varepsilon_0\\pi R^2\\omega V_0}{d}\\cos\\omega t$、$B(r,t) = \\dfrac{\\mu_0\\varepsilon_0\\omega V_0 r}{2\\pi d}\\cos\\omega t$","$I_d(t) = \\dfrac{\\varepsilon_0\\omega V_0}{d}\\cos\\omega t$、$B(r,t) = \\dfrac{\\mu_0\\varepsilon_0\\omega V_0 r^2}{2d}\\sin\\omega t$"],answer:0,explanation:"$E=\\frac{V_0}{d}\\sin\\omega t$ より $i_d = \\varepsilon_0\\frac{dE}{dt} = \\frac{\\varepsilon_0\\omega V_0}{d}\\cos\\omega t$。全面積 $\\pi R^2$ を掛けて $I_d = \\frac{\\varepsilon_0\\pi R^2\\omega V_0}{d}\\cos\\omega t$。また $r \\lt R$ では $2\\pi r B = \\mu_0(\\pi r^2 i_d)$ より $\\pi$ が約分されて $B(r,t) = \\frac{\\mu_0\\varepsilon_0\\omega V_0 r}{2d}\\cos\\omega t$ となります（2024・2025 大問4 で2年連続出題）。"},{id:"em-q10",no:"Q10",category:"wave-poynting",categoryLabel:"変位電流・ポインティング",lecture:"2024 大問4(1)(2)",tag:"単位・オーダー",question:"周波数 $50\\,\\text{Hz}$ の交流電場を加えたとき、銅（$\\sigma = 6\\times 10^7\\,\\text{S/m}$）と石英ガラス（$\\sigma = 10^{-15}\\,\\text{S/m}$）における「変位電流と伝導電流の比 $|i_d / i|$」（有効数字1桁）の組み合わせとして**正しいもの**はどれか。",options:["銅：$5\\times 10^{-17}$、石英：$3\\times 10^{-6}$","銅：$5\\times 10^{-17}$、石英：$3\\times 10^6$","銅：$5\\times 10^{16}$、石英：$3\\times 10^{-6}$","銅：$2\\times 10^7$、石英：$3\\times 10^{-15}$"],answer:1,explanation:"$\\left|\\frac{i_d}{i}\\right| = \\frac{\\varepsilon_0\\omega}{\\sigma}$ に $\\omega = 2\\pi\\times 50 \\approx 314.2\\,\\text{s}^{-1}$、$\\varepsilon_0\\omega \\approx 2.78\\times 10^{-9}\\,\\text{S/m}$ を代入すると、銅では $\\frac{2.78\\times 10^{-9}}{6\\times 10^7} \\approx 5\\times 10^{-17}$、絶縁体の石英では $\\frac{2.78\\times 10^{-9}}{10^{-15}} \\approx 3\\times 10^6$ となります。"},{id:"em-q11",no:"Q11",category:"wave-poynting",categoryLabel:"変位電流・ポインティング",lecture:"2025 大問4(2)(3)",tag:"レーザ集光計算",question:"面積 $5\\,\\text{m}^2$ で太陽光（$1000\\,\\text{W/m}^2$）を集光し、変換効率 $18\\%$ の単一波長レーザ光（直径 $200\\,\\mu\\text{m}$ の平行ビーム）を得たとき（2025 大問4(3)）、このビームの放射強度 $\\overline{S}$ と電場・磁場の強さ（実効値）の計算手順として**正しいもの**はどれか。",options:["$\\overline{S} = 1000\\times 0.18 = 180\\,\\text{W/m}^2$ だけを用いて $E_{\\text{rms}} = \\sqrt{\\overline{S}/(\\varepsilon_0 c)}$ を計算する。","レーザ全仕事率 $P = 900\\,\\text{W}$、ビーム**半径**としてそのまま $200\\times 10^{-6}\\,\\text{m}$ を代入し $A = 4\\pi\\times 10^{-8}\\,\\text{m}^2$ とする。","レーザ全仕事率 $P = 900\\,\\text{W}$、ビーム**半径** $r_b = 1.0\\times 10^{-4}\\,\\text{m}$ より断面積 $A = \\pi\\times 10^{-8}\\,\\text{m}^2$ として $\\overline{S} = P/A \\approx 2.865\\times 10^{10}\\,\\text{W/m}^2$ から $E_{\\text{rms}} = \\sqrt{\\overline{S}/(\\varepsilon_0 c)} \\approx 3.28\\times 10^6\\,\\text{V/m}$、$B_{\\text{rms}} = E_{\\text{rms}}/c \\approx 1.09\\times 10^{-2}\\,\\text{T}$ を得る。","磁束密度は $B = c E$（光速を掛ける）で求め、単位は書かなくても減点されない。"],answer:2,explanation:"よくある致命的ミスは「直径 $200\\,\\mu\\text{m}$ をそのまま半径 $r$ にして断面積が4倍になる」「$B = c E$ と掛けてしまう（正しくは $B = E/c$）」「単位を書き忘れる（過去問に『単位が無いと減点します』と明記）」の3つです。正しくは $P=900\\,\\text{W}$、$r_b=1.0\\times 10^{-4}\\,\\text{m}$ です。"},{id:"em-q12",no:"Q12",category:"wave-poynting",categoryLabel:"変位電流・ポインティング",lecture:"テキスト 12.5–12.7",tag:"電磁波・偏光",question:"テキスト第12章（ポインティングベクトル・偏光板・球面波/平面波）に関する記述として**誤っているもの**はどれか。",options:["ジュール熱が発生しない空間領域では、エネルギー保存則 $\\dfrac{d}{dt}U_{em} + \\int_S \\boldsymbol{S}\\cdot\\boldsymbol{n}\\,dS = 0$（連続の方程式 $\\dfrac{\\partial u_{em}}{\\partial t} + \\nabla\\cdot\\boldsymbol{S} = 0$）が成り立つ。","右に進む電磁波と同じ向きに電場 $\\boldsymbol{E}$ を保ったまま「左に進む電磁波」を作るには、$\\boldsymbol{S}=\\frac{1}{\\mu_0}\\boldsymbol{E}\\times\\boldsymbol{B}$ の向きが逆になるよう磁場 $\\boldsymbol{B}$ の向きをすべて反転させる必要がある。","直線偏光の透過強度 $U_e = U_0\\cos^2\\theta$ より、偏りのない自然光を偏光板に通すと、エネルギー（光の強度）は $U_0 / 2$ と半分になる。","電流 $I$ が流れる円柱導線の内部では、ポインティング・ベクトル $\\boldsymbol{S}$ は導線の中心軸から外側へ向かって放射状に**流出**している。"],answer:3,explanation:"テキスト 12.7 問6 の通り、一様電場 $\\boldsymbol{E}$ が軸方向・磁場 $\\boldsymbol{B}$ が周方向である円柱導線では、$\\boldsymbol{S} = \\frac{1}{\\mu_0}\\boldsymbol{E}\\times\\boldsymbol{B}$ は導線の側面から中心軸へ向かって**半径方向内向き（流入）**になり、内部でジュール熱として消費されます（ノート P.18 と対比して整理しておきましょう）。"}]}},xp={notice:"更新された「コンピュータシステム1授業資料.pdf」（第1回〜第14回・全444スライド）をもとに構成しています。期末試験に向け、講義固有の定義・計算式・比較表と、全単元から作成したインタラクティブ4択問題（全32問）で理解度を確認できます（例題集は後日追加予定）。",examFocusTocLabel:"◎ 試験重点 6大テーマ",examFocusKicker:"EXAM PRIORITY — COMPLETE 14 LECTURES",examFocusHeading:"◎ 期末試験 最頻出6大ポイント",unitsTocLabel:"単元別・講義解説（全14回）",unitsKicker:"LECTURE SLIDES #01 – #14 (444 PAGES)",unitsHeading:"単元別・授業資料 詳細解説",quizTocLabel:"4択問題演習（全32問）",examHighlights:[{tag:"重点 1（第1〜3回）",title:"2の補数・IEEE 754浮動小数点・6つの数値誤差",targetAnchor:"#unit-data-rep",summary:"8bit 2の補数表現の範囲（$-128 \\sim +127$）と同符号オーバーフロー則、IEEE 754 単精度/倍精度（非正規化数 $2^{-126}$・$\\pm\\infty$・NaN）、情報落ちと桁落ちの厳密な区別を整理。",keyFormula:"$$(-1)^s \\times 2^{\\text{exp}-127} \\times (1.0 + \\text{frac}), \\quad B = 2^n - A$$"},{tag:"重点 2（第4〜5回）",title:"ExOR加減算回路・FFとSRAM/DRAM・3ポートレジスタ",targetAnchor:"#unit-logic-memory",summary:"半加算器2個＋ORによる全加算器、$S/\\overline{A}$ 信号とExORによる加減算器、エッジトリガJK/D-FF、ROM分類、SRAM/DRAMと3ポートレジスタファイルの違いを押さえる。",keyFormula:"$$X - Y = X + \\overline{Y} + 1 \\quad (S/\\overline{A} = 1,\\; C_{\\text{in}} = 1)$$"},{tag:"重点 3（第6〜8回）",title:"R/I/A型フォーマット・エンディアン・本講義のスタック",targetAnchor:"#unit-isa",summary:"R型・I型・本講義のA型フォーマットのビット幅計算、算術/論理右シフト（`sra`/`srl`）、ビッグ/リトルエンディアン、本講義固有のスタック操作（Pushで`+4`、Popで`-4`）、RISC/CISC比較。",keyFormula:"$$\\text{op}=\\log_2(\\text{命令数}), \\quad \\text{reg}=\\log_2(\\text{レジスタ数})$$"},{tag:"重点 4（第9回）",title:"4段パイプライン（F・D・E・W）とハザード・2bit分岐予測",targetAnchor:"#unit-pipeline",summary:"本講義特有の4ステージ構成とスループット向上（$N$倍）、連続データ依存（16クロック）とフォワーディングのDステージ例外（`add → lw`）、2ビット飽和カウンタBHT（`01`→T1回で即`10`）を完全理解。",keyFormula:"$$\\text{Throughput}=\\frac{1}{T}, \\quad T_{\\text{total}}=(N+K-1)T$$"},{tag:"重点 5（第10〜11回）",title:"キャッシュ連想度（$L=S\\times A$）・性能式と仮想記憶・TLB",targetAnchor:"#unit-cache-vm",summary:"ライトスルー vs ライトバック、ダイレクトマップ／セットアソシアティブ／フルアソシアティブのビット分割と実行時間式 $T_p$、ページフォールト、TLB並列参照とエイリアス問題・表8.1を網羅。",keyFormula:"$$T_p = N\\frac{1 + r_{ls}\\cdot r_{miss}\\cdot t_{mstall}}{C}, \\quad L = S \\times A$$"},{tag:"重点 6（第12〜14回）",title:"VLIW/スーパスカラ・OoO（ROB）とHDD計算・DMA・例外",targetAnchor:"#unit-ilp-ooo",summary:"並列度 $P$ の資源要件（$3P$ポート・$P^2$配線）、トレーススケジューリング、WAR/WAWを解消するレジスタリネーミング（ROB）、HDDアクセス時間計算、アービタ/デイジーチェイン、DMA・マスクレジスタを整理。",keyFormula:"$$T_{\\text{HDD}} = T_{\\text{seek}} + \\frac{0.5}{R/60} + T_{\\text{transfer}}, \\quad \\text{Perf} = \\text{IPC}\\times f$$"}],units:[{id:"unit-intro-structure",chapter:"CHAPTER 01 · 第1回〜第2回（P.1–77）",category:"explanation",defaultOpen:!0,title:"半導体・AIの潮流とノイマン型コンピュータの構造",summary:"ISAとマイクロアーキテクチャの違い、ムーアの法則・SoC・水平分業・富岳（A64FX）・GPGPU、初期電子計算機の比較、5大装置とCPU 6要素、ハーバードアーキテクチャを整理。",blocks:[{heading:"1. ISAとマイクロアーキテクチャ、ムーアの法則とSoC（第1回）",body:"本講義の4本柱は「①コンピュータの構造」「②**命令セットアーキテクチャ（ISA）**＝プロセッサの働き（ソフトウェアから見た仕様）」「③**マイクロアーキテクチャ**＝具体的な中身のハードウェア構造」「④高速化手法」。<br/>**ムーアの法則**（1965年）は「**半導体の性能と集積は2年毎に2倍になる**」という経験則である。近年は汎用CPUの限界・AI等専用処理（アクセラレータ）の増加・垂直統合の強みから、CPU/GPU/メモリ等を1チップに統合する **SoC（System-on-a-Chip）** 独自設計（Apple Mシリーズ、Google Tensor、AWS Graviton）が主流となった。"},{heading:"2. 半導体産業の水平分業と日本の先端企業・スーパーコンピュータ「富岳」（第1回）",body:"・**ファブレス**：工場を持たず設計に特化（Apple, NVIDIA, Qualcomm, AMD, **ソシオネクスト**）。<br/>・**IP/EDAベンダー**：基本設計図（IP）や設計ツール提供（**Arm**, Synopsys, Cadence）。<br/>・**ファウンドリ**：受託製造専門（**TSMC**, Samsung, **Rapidus**＝IBM等と連携し北海道千歳市で2nm GAA量産を2027年度目標）。<br/>・**キオクシア**：NAND型フラッシュメモリ（ストレージ）製造。**富士通**：「富岳」（ARMベース **A64FX**、約41.6京回/秒、TOP500・HPCG・HPL-AI・Graph500の**4冠**）に続き、2027年投入予定の2nm省電力CPU **FUJITSU-MONAKA**（日程上TSMC製造予定、1.4nmのMONAKA-XでRapidus検討）を開発。"},{heading:"3. GPGPU・ディープラーニング・シンギュラリティ（第1回）",body:"**GPGPU** とは GPU を画像処理以外の汎用計算（深層学習など）に最適化したもので、NVIDIA社が牽引している。ディープラーニングは入力層・中間層・出力層からなるニューラルネットワークのうち**中間層（隠れ層）を多層にしたもの**であり、活性化関数として滑らかな単調増加関数である**シグモイド関数**などが用いられる。未来科学者 **レイ・カーツワイル** は2029年にAIが人間の知能を超え、**2045年にシンギュラリティ（技術的特異点）**が到来すると予測した。",formula:"$$f(x) = \\frac{1}{1 + e^{-x}} \\quad \\text{（シグモイド関数：} f(0)=0.5\\text{）}$$"},{heading:"4. 計算機の歴史と初期電子式コンピュータの比較（第2回）",body:"・**ジョン・ネイピア**：乗算補助具「ネイピアの骨」、対数、小数点を発案。**バベッジ**：階差機関。<br/>・**ABC**：2進法採用・コンデンサメモリ（DRAM原型）分離の最初期電子計算機だが、連立一次方程式専用（**汎用でもプログラム内蔵式でもない**）。<br/>・**ENIAC（1946）**：**世界初の電子式汎用コンピュータ**（真空管17,468本、10進方式）。ただし**プログラム内蔵式ではなく**手動で配線を繋ぎ変えていた。<br/>・**EDVAC**：ノイマンが関与した**プログラム内蔵式**コンピュータ。**FUJIC（1956）**：岡崎文次らによる**日本初の電子式コンピュータ**（レンズ設計計算用）。<br/>・**素子世代**：第1世代（真空管）→ 第2世代（トランジスタ）→ 第3世代（IC/LSI）→ 第4世代（VLSI：世界初商用マイクロプロセッサ `Intel 4004`）。"},{heading:"5. ノイマン型・5大装置・CPU 6要素とハーバードアーキテクチャ（第2回）",body:"**ノイマン型の3大特徴**：①プログラム可変内蔵方式、②逐次処理方式、③単一メモリ方式（命令とデータが同一メモリに共存）。<br/>**5大装置**：演算装置・制御装置（合わせて **CPU / プロセッサ**）・記憶装置（主記憶＋補助記憶）・入力・出力装置。入出力や補助記憶のデータは**主記憶装置を経由**して演算装置とやり取りされる。<br/>**CPU 6要素**：演算側の **ALU・汎用レジスタ（GR）・フラグレジスタ（FR）** と、制御側の **プログラムカウンタ（PC：次に実行する命令アドレス）**・**命令レジスタ（IR：取り出した命令 `OP + opr`）**・**デコーダ（DEC：$n$ビットを$2^n$出力に変換する組み合わせ回路）**。<br/>単一メモリ・単一バスで命令フェッチとデータアクセスが競合する問題を**フォン・ノイマンのボトルネック**といい、命令メモリとデータメモリ（およびバス）を分離する**ハーバードアーキテクチャ**で解消できる（**広義にはノイマン型に分類**）。現代のCPUはメインメモリを単一にしつつ**CPU内部のキャッシュを命令用とデータ用に分離**する構成をとる。"}]},{id:"unit-data-rep",chapter:"CHAPTER 02 · 第3回（P.78–111）",category:"explanation",title:"データの表現・2の補数・IEEE 754浮動小数点と6つの誤差",summary:"基数変換アルゴリズム、絶対値／1の補数／2の補数の表現範囲とオーバーフロー判定、IEEE 754（単精度・倍精度・非正規化数）、そして数値計算における6種類の誤差を解説。",blocks:[{heading:"1. 基数変換と負の数の表現（絶対値・1の補数・2の補数）",body:"10進→2進変換は、**整数部**を2で繰り返し割り**余りを下から上へ**並べ、**小数部**は2を繰り返し掛け**整数部を上から順**に並べる。<br/>$n$ bit の負数表現（MSBが `1` で負）：<br/>・**絶対値表現 / 1の補数表現**：範囲は共に $-(2^{n-1}-1) \\sim +(2^{n-1}-1)$（8bitで **$-127 \\sim +127$**）。ゼロが **`+0` と `-0` の2通り**存在する（総数 $2^n - 1$ 個）。1の補数は $C=(2^n-1)-A$（全ビット反転）。<br/>・**2の補数表現**：$B = 2^n - A = C + 1$（**全ビット反転＋1**）。範囲は **$-2^{n-1} \\sim +(2^{n-1}-1)$**（8bitで **$-128 \\sim +127$**、`10000000` が **$-128$**、`11111111` が **$-1$**）。ゼロは**1通り**のみで $2^n$ 個を表せる。<br/>・**オーバーフロー判定**：MSBからの桁上がりは無視し、**同じ符号同士を加算して結果の符号ビット（MSB）が反転したとき**にオーバーフローが発生する（異符号加算では起きない）。",formula:"$$\\text{C言語整数：}\\texttt{short}\\,(16\\text{bit})=\\text{10進5桁}, \\quad \\texttt{int}\\,(32\\text{bit})=\\text{10進10桁}$$"},{heading:"2. IEEE 754 浮動小数点表示（単精度32bit・倍精度64bit）",body:"固定小数点は高速・小回路だがダイナミックレンジが狭い。浮動小数点（IEEE 754）は広いダイナミックレンジを持つ。<br/>・**単精度（32bit / `float`）**：符号 **1** bit ｜ 指数部 **8** bit（バイアス **127**）｜ 仮数部 **23** bit。10進有効桁数 **7桁**。<br/>・**倍精度（64bit / `double`）**：符号 **1** bit ｜ 指数部 **11** bit（バイアス **1023**）｜ 仮数部 **52** bit。10進有効桁数 **15桁**。<br/>・**特殊値の規約（単精度の例）**：<br/>　- $\\text{exp} = 0$（**非正規化数・ゼロ**）：指数は $-127$ ではなく **$2^{-126}$**、隠れビットが `0.0` になる（`frac = 0` で $\\pm 0$）。<br/>　- $\\text{exp} = 255,\\, \\text{frac} = 0$：**無限大（$\\pm\\infty$）**。<br/>　- $\\text{exp} = 255,\\, \\text{frac} \\neq 0$：**非数（NaN）**。",formula:"$$(-1)^{\\text{sign}} \\times 2^{\\text{exp}-127} \\times (1.0 + \\text{frac}) \\quad (1 \\le \\text{exp} \\le 254)$$",svg:`
            <svg viewBox="0 0 640 235" class="diagram-svg" role="img" aria-label="IEEE 754 単精度32bitフォーマットとオーバーフロー・アンダーフローの数直線">
              <defs>
                <pattern id="csGrid1" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(125,211,252,0.06)" stroke-width="0.7" />
                </pattern>
              </defs>
              <rect width="640" height="235" rx="10" fill="url(#csGrid1)" />
              <text x="320" y="24" text-anchor="middle" fill="#bae6fd" font-size="12" font-weight="600">IEEE 754 単精度浮動小数点（32 bit）構造</text>

              <rect x="44" y="42" width="48" height="40" rx="5" fill="rgba(229,200,142,0.18)" stroke="#e5c88e" stroke-width="1.5" />
              <text x="68" y="61" text-anchor="middle" fill="#f5e3bc" font-size="11.5" font-weight="600">S (1)</text>
              <text x="68" y="75" text-anchor="middle" fill="#cbd5e1" font-size="9.5">bit 31</text>

              <rect x="98" y="42" width="168" height="40" rx="5" fill="rgba(125,211,252,0.16)" stroke="#7dd3fc" stroke-width="1.5" />
              <text x="182" y="61" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">Exponent 指数部 (8 bit)</text>
              <text x="182" y="75" text-anchor="middle" fill="#cbd5e1" font-size="9.5">バイアス 127（bit 30〜23）</text>

              <rect x="272" y="42" width="324" height="40" rx="5" fill="rgba(147,197,253,0.12)" stroke="#93c5fd" stroke-width="1.5" />
              <text x="434" y="61" text-anchor="middle" fill="#e0f2fe" font-size="11.5" font-weight="600">Fraction 仮数部 (23 bit)</text>
              <text x="434" y="75" text-anchor="middle" fill="#cbd5e1" font-size="9.5">正規化数は先頭 1.0 を省略（bit 22〜0）</text>

              <text x="320" y="106" text-anchor="middle" fill="#94a3b8" font-size="10.5">exp=0 → 非正規化数: 2^(-126)×(0.0+frac) ／ exp=255, frac=0 → ±∞ ／ exp=255, frac≠0 → NaN</text>

              <line x1="40" y1="130" x2="600" y2="130" stroke="rgba(255,255,255,0.08)" stroke-width="1" />
              <text x="320" y="150" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">オーバーフローとアンダーフローの領域（数直線イメージ）</text>

              <line x1="50" y1="184" x2="590" y2="184" stroke="#cbd5e1" stroke-width="1.6" />
              <polygon points="595,184 588,180 588,188" fill="#cbd5e1" />
              <rect x="52" y="176" width="66" height="16" rx="3" fill="rgba(248,113,113,0.22)" stroke="#f87171" stroke-width="1" />
              <text x="85" y="210" text-anchor="middle" fill="#fca5a5" font-size="10">負のオーバーフロー</text>
              <rect x="518" y="176" width="66" height="16" rx="3" fill="rgba(248,113,113,0.22)" stroke="#f87171" stroke-width="1" />
              <text x="551" y="210" text-anchor="middle" fill="#fca5a5" font-size="10">正のオーバーフロー</text>
              <rect x="296" y="175" width="48" height="18" rx="3" fill="rgba(229,200,142,0.26)" stroke="#e5c88e" stroke-width="1.2" />
              <circle cx="320" cy="184" r="2.8" fill="#ffffff" />
              <text x="320" y="168" text-anchor="middle" fill="#f5e3bc" font-size="10" font-weight="600">0</text>
              <text x="320" y="210" text-anchor="middle" fill="#f5e3bc" font-size="10">アンダーフロー（0付近の微小絶対値）</text>
            </svg>
          `},{heading:"3. 数値計算における6つの誤差・異常",body:"・**丸め誤差**：有限桁への切り捨て・四捨五入等で生じる誤差（$0.1_{(10)} = 0.000110011\\dots_{(2)}$ は無限循環小数となり正確には表せない）。<br/>・**情報落ち**：**絶対値の差が極めて大きい2数の加減算**で、小さい数の有効桁がはみ出して失われる誤差。<br/>・**桁落ち**：**値がほぼ等しい2数の減算**で上位の有効数字が打ち消し合い、有効桁数が激減する誤差。<br/>・**打ち切り誤差**：無限級数や無理数計算を有限回・有限桁で打ち切る誤差。<br/>・**オーバーフロー**：絶対値が大きすぎて表現範囲を超える現象。<br/>・**アンダーフロー**：絶対値が0に近すぎて（小さすぎて）0以外の最小表現可能絶対値を下回る現象。"}]},{id:"unit-logic-memory",chapter:"CHAPTER 03 · 第4回〜第5回（P.112–162）",category:"explanation",title:"論理回路・ALU・順序回路とメモリアーキテクチャ",summary:"組み合わせ回路と順序回路、半加算器・全加算器・ExOR加減算器、ALU 74181とFF、デコーダを含むメモリ構造、ROM分類、SRAM/DRAM比較および3ポートレジスタファイルを整理。",blocks:[{heading:"1. 加算器・加減算器とALU（第4回）",body:"現在の入力のみで出力が決まるのが**組み合わせ回路**（基本ゲート、加算器、デコーダ、ALU）、過去の内部状態も使う記憶付き回路が**順序回路**（フリップフロップ、カウンタ、レジスタ）。<br/>・**半加算器（HA）**：桁上げ $C = X \\cdot Y$（AND）、和 $S = X \\oplus Y$（ExOR）。<br/>・**全加算器（FA）**：下位からの桁上げ $C_n$ を含めた3入力加算。**半加算器2個 ＋ ORゲート1個**で構成する。<br/>・**$n$ビット加減算器**：$Y$ の各入力に **ExORゲート** を置き、制御信号 $S/\\overline{A}$ を全ExORと最下位 $C_{\\text{in}}$ へ同時入力（`0`＝加算 $X+Y$、`1`＝全ビット反転＋1で減算 $X+\\overline{Y}+1$）。<br/>・**浮動小数点加算**：①指数部を**大きい方**に合わせて仮数の小数点を揃え（右シフト）、②仮数を加算し正規化、③シフト分だけ指数を補正。<br/>・**ALU（74181等）**：4bit選択信号 $S_0\\text{--}S_3$ で16種の演算を選択し、**$M=1$ で論理演算、$M=0$ で算術演算**。なお**一般的なALUでは浮動小数点演算は出来ない**（専用FPUが担当）。"},{heading:"2. エッジトリガ型フリップフロップとレジスタ（第4回）",body:"クロックがHighの期間ずっと動作すると $J=K=1$ で発振するため、立ち上がりエッジ `↑`（$0 \\to 1$）の瞬間のみ取り込む。<br/>・**JK-FF（`↑`時）**：`(J,K) = (0,0)` 保持 $Q_n$ ／ `(0,1)` リセット `0` ／ `(1,0)` セット `1` ／ `(1,1)` 反転 $\\overline{Q_n}$。<br/>・**D-FF**：`↑` の瞬間の $D$ をそのまま保持。JK-FFの **$J=D,\\, K=\\overline{D}$**（NOTで反転）と接続して構成できる。D-FFを $n$ 個並列に並べると $n$ bit レジスタになる。"},{heading:"3. メモリ構成・ROM/RAMの分類・SRAM vs DRAM（第5回）",body:"メモリは $n$ 本のアドレス線を **$n\\text{-}2^n$ デコーダ** で展開し、$2^n$ 語 $\\times$ $p$ ビットのセル群から1語を選択して「チップ選択信号」と「読出し／書込み選択信号」で入出力する。<br/>・**ROM（不揮発性）**：**マスクROM**（製造時固定・書換不可）、**ヒューズROM**（1回のみ書込可）、**UVEPROM**（紫外線で消去）、**EEPROM**（電気的消去）、**フラッシュメモリ**（電気的に**ブロック単位**で高速消去・書込）。<br/>・**RAM（揮発性）**：<br/>　- **SRAM**：**4〜6トランジスタ**（フリップフロップ）。リフレッシュ不要・高速・高価 → **レジスタ、キャッシュ**。<br/>　- **DRAM**：**1トランジスタ＋1コンデンサ**。自然放電するため**リフレッシュ必要**・高集積・大容量・安価 → **主記憶装置**。<br/>・**レジスタファイルと主記憶の2大相違点**：①構成素子（SRAM vs DRAM）、②同時アクセス性能（**レジスタファイルは読出し2ポート＋書込み1ポートの計3ポート**を持つのに対し、主記憶は原則1回に1語）。"}]},{id:"unit-isa",chapter:"CHAPTER 04 · 第6回〜第8回（P.163–251）",category:"explanation",title:"命令セット（R/I/A型）・アドレシング・エンディアン・スタック・RISC/CISC",summary:"命令実行の4段階とシーケンサ、R/I/A型フォーマットのビット計算と機械語フィールド順、シフト命令（sra/srl）、7種のアドレシング、エンディアン、本講義固有のスタック操作、RISC/CISC比較を詳説。",blocks:[{heading:"1. 命令実行の4段階とシーケンサ（第6回）",body:"命令実行の基本4ステージは「**①命令フェッチ → ②命令デコード → ③演算実行 → ④結果の格納**」。算術演算命令とメモリ操作命令では④でレジスタファイルに結果を書き込むが、**条件分岐命令では③で直前の命令の演算結果フラグを参照して分岐判定し、④でレジスタファイルではなくPCに新しいアドレスをセットする**。<br/>次に実行する命令アドレスを生成する回路（PC ＋ `+1`加算器 ＋ 選択回路MUX）を**シーケンサ**と呼び、プログラム格納形（ノイマン型）コンピュータの核となる。"},{heading:"2. 命令フォーマット（R型・I型・A型）とシフト・分岐命令（第7回）",body:"アセンブリ命令の1命令は機械語（32bit固定長）の1命令と **1対1対応** する。本講義では3形式（特にジャンプ形式を **A型** と呼ぶ）を扱う：<br/>・**R型**：`op | rs | rt | rd | aux`（標準 `6 | 5 | 5 | 5 | 11` bit）。注意：`add r1, r2, r3`（`r1 ← r2 + r3`）の機械語フィールドは **`rs(r2), rt(r3), rd(r1)` の順**に並ぶ！<br/>・**I型**：`op | rs | rt | imm/dpl`（標準 `6 | 5 | 5 | 16` bit）。`addi`, ロード/ストア（64b `ld/sd`, 32b `lw/sw`, 16b `lh/sh`, 8b `lb/sb`）, 条件分岐（`beq/bne/blt/ble`）。<br/>・**A型**：`op | addr`（標準 `6 | 26` bit）。`j addr`, `jal addr`（**`R31 <- (pc) + 4; pc <- addr`**）。※ただし `jr rs` は **R型**！<br/>・**ビット幅公式**：`#op = log2(命令数)`、`#reg = log2(レジスタ数)`、残余フィールド `= 命令長 - 他の和`。<br/>・**シフト命令**：`sla`/`sll` は右端に `0` 挿入。**`sra`（算術右シフト）は左端に符号ビット（MSB）を複製挿入**、**`srl`（論理右シフト）は左端に常に `0` を挿入**。<br/>・**条件分岐先アドレス**：条件成立時は **`pc <- (pc) + 4 + dpl`**（`dpl` のまま加算）。"},{heading:"3. 7つのアドレシング方式・エンディアン・ゼロレジスタ（第8回）",body:"最終的に参照されるアドレスを**有効アドレス**という。直接（`opr`）、即値（定数そのまま＝メモリ参照不要で高速）、ベース相対（`(rs) + dpl`）、レジスタ（`(rs)`）、PC相対（`(pc) + 4 + dpl`）、間接（2段階メモリ参照：命令変更なしで対象変更可）、指標（`指標レジスタ + opr`：連続領域処理向き）の7種がある。<br/>・**エンディアン**：バイトアドレシングで32bit値 `1A 3B 44 C1` を $A_{00}\\sim A_{03}$ に置くとき、**ビッグエンディアン**は上位バイトから `1A, 3B, 44, C1`、**リトルエンディアン**は下位バイトから `C1, 44, 3B, 1A`。<br/>・**ゼロレジスタ `r0`（常に0）の応用**：レジスタ間移動は `addi r1, r2, 0`、32bit定数生成は `addi`（上位16）→ `sla 16` → `ori`（下位16）、**ビット反転**は `0` との同値演算 **`eq r1, r0, r1`** で行う。",svg:`
            <svg viewBox="0 0 640 230" class="diagram-svg" role="img" aria-label="R/I/A型命令フォーマットとビッグ・リトルエンディアン配置図">
              <defs>
                <pattern id="csGrid2" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(125,211,252,0.06)" stroke-width="0.7" />
                </pattern>
              </defs>
              <rect width="640" height="230" rx="10" fill="url(#csGrid2)" />

              <text x="178" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">32bit 命令フォーマット（標準: 命令64種・レジスタ32個）</text>

              <text x="24" y="59" fill="#f5e3bc" font-size="11" font-weight="600">R型</text>
              <rect x="52" y="42" width="54" height="26" rx="4" fill="rgba(229,200,142,0.18)" stroke="#e5c88e" stroke-width="1.2" />
              <text x="79" y="59" text-anchor="middle" fill="#f5e3bc" font-size="10">op (6)</text>
              <rect x="110" y="42" width="46" height="26" rx="4" fill="rgba(125,211,252,0.14)" stroke="#7dd3fc" stroke-width="1.2" />
              <text x="133" y="59" text-anchor="middle" fill="#bae6fd" font-size="10">rs (5)</text>
              <rect x="160" y="42" width="46" height="26" rx="4" fill="rgba(125,211,252,0.14)" stroke="#7dd3fc" stroke-width="1.2" />
              <text x="183" y="59" text-anchor="middle" fill="#bae6fd" font-size="10">rt (5)</text>
              <rect x="210" y="42" width="46" height="26" rx="4" fill="rgba(125,211,252,0.22)" stroke="#bae6fd" stroke-width="1.2" />
              <text x="233" y="59" text-anchor="middle" fill="#ffffff" font-size="10">rd (5)</text>
              <rect x="260" y="42" width="76" height="26" rx="4" fill="rgba(148,163,184,0.12)" stroke="#94a3b8" stroke-width="1.2" />
              <text x="298" y="59" text-anchor="middle" fill="#cbd5e1" font-size="10">aux (11)</text>

              <text x="24" y="103" fill="#f5e3bc" font-size="11" font-weight="600">I型</text>
              <rect x="52" y="86" width="54" height="26" rx="4" fill="rgba(229,200,142,0.18)" stroke="#e5c88e" stroke-width="1.2" />
              <text x="79" y="103" text-anchor="middle" fill="#f5e3bc" font-size="10">op (6)</text>
              <rect x="110" y="86" width="46" height="26" rx="4" fill="rgba(125,211,252,0.14)" stroke="#7dd3fc" stroke-width="1.2" />
              <text x="133" y="103" text-anchor="middle" fill="#bae6fd" font-size="10">rs (5)</text>
              <rect x="160" y="86" width="46" height="26" rx="4" fill="rgba(125,211,252,0.14)" stroke="#7dd3fc" stroke-width="1.2" />
              <text x="183" y="103" text-anchor="middle" fill="#bae6fd" font-size="10">rt (5)</text>
              <rect x="210" y="86" width="126" height="26" rx="4" fill="rgba(147,197,253,0.16)" stroke="#93c5fd" stroke-width="1.2" />
              <text x="273" y="103" text-anchor="middle" fill="#e0f2fe" font-size="10">imm / dpl (16)</text>

              <text x="24" y="147" fill="#f5e3bc" font-size="11" font-weight="600">A型</text>
              <rect x="52" y="130" width="54" height="26" rx="4" fill="rgba(229,200,142,0.18)" stroke="#e5c88e" stroke-width="1.2" />
              <text x="79" y="147" text-anchor="middle" fill="#f5e3bc" font-size="10">op (6)</text>
              <rect x="110" y="130" width="226" height="26" rx="4" fill="rgba(153,246,228,0.14)" stroke="#99f6e4" stroke-width="1.2" />
              <text x="223" y="147" text-anchor="middle" fill="#ccfbf1" font-size="10">addr (26)</text>

              <text x="194" y="182" text-anchor="middle" fill="#94a3b8" font-size="10">注意：add r1, r2, r3 は機械語では rs(r2) | rt(r3) | rd(r1) の順</text>
              <text x="194" y="198" text-anchor="middle" fill="#f5e3bc" font-size="10">j, jal は A型（jalはR31にpc+4保存）／ jr rs は R型</text>

              <line x1="354" y1="20" x2="354" y2="210" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

              <text x="498" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">エンディアン（データ 1A 3B 44 C1）</text>
              <text x="498" y="46" text-anchor="middle" fill="#94a3b8" font-size="10">MSB = 1A　／　LSB = C1（A₀₀が最小番地）</text>

              <g fill="#94a3b8" font-size="10" text-anchor="middle">
                <text x="422" y="72">A₀₀</text>
                <text x="472" y="72">A₀₁</text>
                <text x="522" y="72">A₀₂</text>
                <text x="572" y="72">A₀₃</text>
              </g>

              <text x="366" y="100" fill="#bae6fd" font-size="10.5" font-weight="600">Big</text>
              <g font-size="11.5" font-weight="600" text-anchor="middle">
                <rect x="400" y="82" width="44" height="28" rx="4" fill="rgba(125,211,252,0.18)" stroke="#7dd3fc" /><text x="422" y="100" fill="#ffffff">1A</text>
                <rect x="450" y="82" width="44" height="28" rx="4" fill="rgba(125,211,252,0.14)" stroke="#7dd3fc" /><text x="472" y="100" fill="#e2e8f0">3B</text>
                <rect x="500" y="82" width="44" height="28" rx="4" fill="rgba(125,211,252,0.10)" stroke="#7dd3fc" /><text x="522" y="100" fill="#e2e8f0">44</text>
                <rect x="550" y="82" width="44" height="28" rx="4" fill="rgba(229,200,142,0.16)" stroke="#e5c88e" /><text x="572" y="100" fill="#f5e3bc">C1</text>
              </g>

              <text x="364" y="144" fill="#f5e3bc" font-size="10.5" font-weight="600">Little</text>
              <g font-size="11.5" font-weight="600" text-anchor="middle">
                <rect x="400" y="126" width="44" height="28" rx="4" fill="rgba(229,200,142,0.18)" stroke="#e5c88e" /><text x="422" y="144" fill="#ffffff">C1</text>
                <rect x="450" y="126" width="44" height="28" rx="4" fill="rgba(125,211,252,0.10)" stroke="#7dd3fc" /><text x="472" y="144" fill="#e2e8f0">44</text>
                <rect x="500" y="126" width="44" height="28" rx="4" fill="rgba(125,211,252,0.14)" stroke="#7dd3fc" /><text x="522" y="144" fill="#e2e8f0">3B</text>
                <rect x="550" y="126" width="44" height="28" rx="4" fill="rgba(125,211,252,0.18)" stroke="#7dd3fc" /><text x="572" y="144" fill="#bae6fd">1A</text>
              </g>

              <text x="498" y="182" text-anchor="middle" fill="#cbd5e1" font-size="10">Big：上位バイト(MSB)から若い番地へ格納</text>
              <text x="498" y="198" text-anchor="middle" fill="#f5e3bc" font-size="10">Little：下位バイト(LSB)から若い番地へ格納</text>
            </svg>
          `},{heading:"4. サブルーチンとスタック（本講義のSP増減に超注意）および RISC vs CISC（第8回）",body:"サブルーチン待避は、呼出し側が退避する**コーラセーブ方式**と、呼ばれた側が退避する**コーリセーブ方式**がある。データ待避に使う**スタック**は **LIFO**（Last In First Out）方式で、**本講義のスライドでは赤字で以下の通り上位番地へ積む定義**となっている：<br/>・**プッシュ（Push）**：`sw r1, 0(sp)` → **`addi sp, sp, 4`**（書込み後に `+4`）<br/>・**ポップ（Pop）**：**`subi sp, sp, 4`** → `lw r1, 0(sp)`（読出し前に `-4`）<br/>・**RISC vs CISC**：<br/>　- **RISC**（ARM, MIPS, RISC-V, PowerPC）：**ワイヤードロジック制御**・固定長命令・演算対象はレジスタのみ・メモリアクセスは **LOAD/STORE命令のみ**・パイプライン化が容易。<br/>　- **CISC**（Intel x86, AMD）：**マイクロプログラム制御**・可変長命令・メモリ直接演算可・ハード複雑・パイプライン化が難しい。"}]},{id:"unit-pipeline",chapter:"CHAPTER 05 · 第9回（P.252–289）",category:"explanation",title:"4段パイプライン処理（F・D・E・W）とハザード解消・分岐予測",summary:"本講義独自の4ステージ構成（F・D・E・W）と性能式、3種類のハザードと計算例（16/10クロック）、フォワーディングの適用範囲とDステージ例外、2ビット/2レベル分岐予測を徹底解説。",blocks:[{heading:"1. パイプラインの基本公式と4ステージ構成（F・D・E・W）",body:"$N$ 段・1ステージ時間 $T$ のパイプラインでも、**1命令単体の実行時間は $N \\times T$ のままで短くならない**。向上するのは単位時間あたり完了数である**スループット（$1/T$＝$N$ 倍）**であり、ハザードなしで $K$ 命令を実行する総時間は $(N + K - 1)T$ となる。もっとも遅いステージ時間 $T_{\\max}$ とパイプラインレジスタ（FF）遅延がボトルネックとなる。<br/>**本講義の4ステージモデル**（5段モデルと混同注意！）：<br/>・**F（命令フェッチ）**：命令メモリから命令読込み → **FDレジスタ**（IR含む）<br/>・**D（命令デコード）**：制御信号生成＋レジスタ読出し＋**`+4`加算＆データメモリアドレス加算（ベース＋変位）** → **DEレジスタ**（MAR含む）<br/>・**E（演算実行）**：ALU演算 **または データメモリの読書き** → **EWレジスタ**（フラグ含む）<br/>・**W（結果の格納）**：レジスタ書込み **および PC値の更新確定**"},{heading:"2. 3種類のハザードと解決策（フォワーディング・遅延分岐・命令スケジューリング）",body:"命令を毎クロック進められない状態を**ハザード**、止まる状態を**ストール**という。<br/>① **構造ハザード**：同一ハード資源の競合（例：`ld` のEステージと後続命令のFステージが単一メモリで衝突）→ **資源の多重化（命令メモリとデータメモリの分離）**で解決。<br/>② **データハザード（RAW依存）**：フォワーディング無しで5命令すべてが直前命令に依存すると各2クロックストールで計 **16クロック**（1つおき依存なら計 **10クロック**）。**フォワーディング**はEステージ結果を**直後と2つ後の命令のEステージへ直接転送**（データ/アドレスバッファ＋アドレス比較器）して解消する。ただし **`add r1, ...` の直後に `lw r4, dpl(r1)` が来る場合、アドレス加算がDステージにあるため間に合わず2クロックストール**する → コンパイラによるソフトウェア的手法である**命令スケジューリング**（依存命令どうしを離して配置。**構造ハザード解消への効果も大きい**）で解消する。<br/>③ **制御ハザード**：分岐命令でPC確定がWステージだと **3クロックストール**（無条件分岐 `j` をDステージ確定に早めると **1クロック** に削減）。**遅延分岐**（分岐有無によらず実行する共通命令を遅延スロットに充填）、ループ本体拡大による分岐生起間隔の拡大、**投機実行＋予測ミス時の `F, D, E` フラッシュ**で対処する。"},{heading:"3. 動的分岐予測（2ビット予測器 & 2レベル適応形予測器）",body:"静的予測には「命令アドレスが小さくなる方（後方分岐＝ループ）を分岐と予測」などがある。動的予測では **分岐履歴テーブル（BHT）** を用いる：<br/>・**2ビット飽和カウンタ（BHT）**：`00`/`01`＝予測「分岐せず(NT)」、`10`/`11`＝予測「分岐(T)」。講義スライドの遷移規則では **`01` の状態で1回分岐(T)すると直ちに `10` へ遷移し、`10` で1回非分岐(NT)すると直ちに `01` へ遷移する**（`00` や `11` にいるときだけ予測が裏返るのに2回かかる）。<br/>・**2レベル適応形予測器**：「分岐命令ごとの履歴」と「全分岐の過去2回分の大域分岐レジスタ（2bit：`00,01,10,11` で4つのBHTを選択）」の両方を使い、**平均90%を超える成功率**を達成する。",svg:`
            <svg viewBox="0 0 640 230" class="diagram-svg" role="img" aria-label="4段パイプライン(F-D-E-W)と2ビット飽和カウンタBHT状態遷移図">
              <defs>
                <pattern id="csGrid3" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(125,211,252,0.06)" stroke-width="0.7" />
                </pattern>
              </defs>
              <rect width="640" height="230" rx="10" fill="url(#csGrid3)" />

              <text x="154" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">4段パイプライン（F・D・E・W）と実行時間</text>
              <g font-size="10" fill="#94a3b8" text-anchor="middle">
                <text x="86" y="46">t1</text><text x="118" y="46">t2</text><text x="150" y="46">t3</text>
                <text x="182" y="46">t4</text><text x="214" y="46">t5</text><text x="246" y="46">t6</text><text x="278" y="46">t7</text>
              </g>
              <g font-size="10.5" font-weight="600" text-anchor="middle">
                <text x="38" y="72" fill="#cbd5e1">命令1</text>
                <rect x="72" y="56" width="28" height="22" rx="4" fill="rgba(125,211,252,0.18)" stroke="#7dd3fc" /><text x="86" y="71" fill="#ffffff">F</text>
                <rect x="104" y="56" width="28" height="22" rx="4" fill="rgba(147,197,253,0.18)" stroke="#93c5fd" /><text x="118" y="71" fill="#ffffff">D</text>
                <rect x="136" y="56" width="28" height="22" rx="4" fill="rgba(229,200,142,0.22)" stroke="#e5c88e" /><text x="150" y="71" fill="#f5e3bc">E</text>
                <rect x="168" y="56" width="28" height="22" rx="4" fill="rgba(134,239,172,0.18)" stroke="#86efac" /><text x="182" y="71" fill="#dcfce7">W</text>

                <text x="38" y="104" fill="#cbd5e1">命令2</text>
                <rect x="104" y="88" width="28" height="22" rx="4" fill="rgba(125,211,252,0.18)" stroke="#7dd3fc" /><text x="118" y="103" fill="#ffffff">F</text>
                <rect x="136" y="88" width="28" height="22" rx="4" fill="rgba(147,197,253,0.18)" stroke="#93c5fd" /><text x="150" y="103" fill="#ffffff">D</text>
                <rect x="168" y="88" width="28" height="22" rx="4" fill="rgba(229,200,142,0.22)" stroke="#e5c88e" /><text x="182" y="103" fill="#f5e3bc">E</text>
                <rect x="200" y="88" width="28" height="22" rx="4" fill="rgba(134,239,172,0.18)" stroke="#86efac" /><text x="214" y="103" fill="#dcfce7">W</text>

                <text x="38" y="136" fill="#cbd5e1">命令3</text>
                <rect x="136" y="120" width="28" height="22" rx="4" fill="rgba(125,211,252,0.18)" stroke="#7dd3fc" /><text x="150" y="135" fill="#ffffff">F</text>
                <rect x="168" y="120" width="28" height="22" rx="4" fill="rgba(147,197,253,0.18)" stroke="#93c5fd" /><text x="182" y="135" fill="#ffffff">D</text>
                <rect x="200" y="120" width="28" height="22" rx="4" fill="rgba(229,200,142,0.22)" stroke="#e5c88e" /><text x="214" y="135" fill="#f5e3bc">E</text>
                <rect x="232" y="120" width="28" height="22" rx="4" fill="rgba(134,239,172,0.18)" stroke="#86efac" /><text x="246" y="135" fill="#dcfce7">W</text>

                <text x="38" y="168" fill="#cbd5e1">命令4</text>
                <rect x="168" y="152" width="28" height="22" rx="4" fill="rgba(125,211,252,0.18)" stroke="#7dd3fc" /><text x="182" y="167" fill="#ffffff">F</text>
                <rect x="200" y="152" width="28" height="22" rx="4" fill="rgba(147,197,253,0.18)" stroke="#93c5fd" /><text x="214" y="167" fill="#ffffff">D</text>
                <rect x="232" y="152" width="28" height="22" rx="4" fill="rgba(229,200,142,0.22)" stroke="#e5c88e" /><text x="246" y="167" fill="#f5e3bc">E</text>
                <rect x="264" y="152" width="28" height="22" rx="4" fill="rgba(134,239,172,0.18)" stroke="#86efac" /><text x="278" y="167" fill="#dcfce7">W</text>
              </g>
              <text x="154" y="196" text-anchor="middle" fill="#94a3b8" font-size="10">D：レジスタ読出 &amp; メモリアドレス加算 ／ E：ALU or データメモリ</text>
              <text x="154" y="212" text-anchor="middle" fill="#f5e3bc" font-size="10">W：レジスタ書込 &amp; PC更新（総時間 = (N+K-1)T）</text>

              <line x1="312" y1="20" x2="312" y2="212" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

              <text x="476" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">2ビット予測器（BHT）状態遷移</text>

              <g font-size="12" font-weight="600" text-anchor="middle">
                <circle cx="362" cy="116" r="22" fill="rgba(125,211,252,0.14)" stroke="#7dd3fc" stroke-width="1.5" />
                <text x="362" y="120" fill="#bae6fd">00</text>
                <circle cx="438" cy="116" r="22" fill="rgba(125,211,252,0.14)" stroke="#7dd3fc" stroke-width="1.5" />
                <text x="438" y="120" fill="#bae6fd">01</text>

                <circle cx="514" cy="116" r="22" fill="rgba(229,200,142,0.18)" stroke="#e5c88e" stroke-width="1.5" />
                <text x="514" y="120" fill="#f5e3bc">10</text>
                <circle cx="590" cy="116" r="22" fill="rgba(229,200,142,0.18)" stroke="#e5c88e" stroke-width="1.5" />
                <text x="590" y="120" fill="#f5e3bc">11</text>
              </g>

              <text x="400" y="160" text-anchor="middle" fill="#7dd3fc" font-size="10.5">予測：分岐せず (NT)</text>
              <text x="552" y="160" text-anchor="middle" fill="#f5e3bc" font-size="10.5">予測：分岐する (T)</text>

              <g stroke="#e5c88e" stroke-width="1.3" fill="none">
                <path d="M 380 100 Q 400 84 420 100" />
                <polygon points="422,102 415,100 419,95" fill="#e5c88e" stroke="none" />
                <path d="M 456 100 Q 476 84 496 100" />
                <polygon points="498,102 491,100 495,95" fill="#e5c88e" stroke="none" />
                <path d="M 532 100 Q 552 84 572 100" />
                <polygon points="574,102 567,100 571,95" fill="#e5c88e" stroke="none" />
              </g>
              <text x="476" y="76" text-anchor="middle" fill="#f5e3bc" font-size="10">T (分岐した)</text>

              <g stroke="#7dd3fc" stroke-width="1.3" fill="none">
                <path d="M 572 132 Q 552 146 532 132" />
                <polygon points="530,130 537,132 533,137" fill="#7dd3fc" stroke="none" />
                <path d="M 496 132 Q 476 146 456 132" />
                <polygon points="454,130 461,132 457,137" fill="#7dd3fc" stroke="none" />
                <path d="M 420 132 Q 400 146 380 132" />
                <polygon points="378,130 385,132 381,137" fill="#7dd3fc" stroke="none" />
              </g>
              <text x="476" y="188" text-anchor="middle" fill="#bae6fd" font-size="10">NT (分岐せず)：01→T1回で即10へ遷移する点に注意</text>
              <text x="476" y="208" text-anchor="middle" fill="#94a3b8" font-size="9.5">2レベル適応形：大域履歴(過去2回)で4つのBHTを選択 → 成功率90%超</text>
            </svg>
          `}]},{id:"unit-cache-vm",chapter:"CHAPTER 06 · 第10回〜第11回（P.290–351）",category:"explanation",defaultOpen:!0,title:"キャッシュメモリと仮想記憶・TLB・メモリアクセス機構",summary:"空間的/時間的局所性と透過性、ライトスルー vs ライトバック、3種のマッピング（L = S × A）と性能式、ページング仮想記憶・ページフォールト・TLB、3種のキャッシュ参照方式と表8.1比較を詳説。",blocks:[{heading:"1. 記憶階層と2つの局所性・透過性、ライトスルー vs ライトバック（第10回）",body:"LSI外部の主記憶は1クロック動作が困難なため、LSI内部に高速小容量の**キャッシュ**を置く記憶階層を構成する。これが機能する根拠はプログラムの2つの局所性にある：<br/>・**① 空間的局所性**：参照されたメモリ語の**近くの語**が引き続き参照される性質（→ **キャッシュライン／ブロック**単位でまとめてコピー）。<br/>・**② 時間的局所性**：参照されたメモリ語が**時間をおかずに再び**参照される性質。<br/>・**透過性**：プログラマが記憶階層を区別せず「1つのメモリだけがある」として記述でき、ハードウェアが自動で階層を制御する性質。<br/>・**命令キャッシュ**は書き換えが起きないため**書き戻し機構が不要**である一方、**データキャッシュ**のストア動作には以下の2方式がある：",table:{headers:["比較項目","ライトスルー方式","ライトバック方式"],rows:[["主記憶への書き込み","ストア命令の実行時（キャッシュと両方へ書込）","キャッシュライン追い出しの時のみ（ライン全体を書戻し）"],["ストア命令の実行速度","**ライトバッファ**（別途実装する高速メモリ）の速度","**キャッシュの速度**（高速だが追出し頻発でボトルネック）"],["ライン追出し時の書戻し","不要","必要（変更されたキャッシュラインを主記憶へ書戻す）"],["ハードウェア実装","単純","複雑"]]}},{heading:"2. キャッシュの3方式（L = S × A）・キャッシュミス3分類・性能式（第10回）",body:"キャッシュ内の総ライン数を $L$、セット数を $S$、連想度（1セット内のライン数）を $A$ とすると **$L = S \\times A$** が成り立つ。<br/>**講義スライドの設計例**（32bitアドレス、容量 **32KB** $= 2^{15}\\text{ B}$、ラインサイズ **4語＝16B**［スライド表記の16bitは16B相当：オフセット **4bit** `bit 3..0`、うち語選択2bit］、総ライン数 $L = 2048 = 2^{11}$）：<br/>・**ダイレクトマップ形**（$A=1,\\, S=L$）：オフセット **4bit** ｜ インデックス **11bit**（`bit 14..4`）｜ タグ **17bit**（`bit 31..15`）。ハード規模・ゲート遅延は **◎** だが、同じインデックスへの**競合性ミスが多い（×）**。<br/>・**フルアソシアティブ形**（$A=L,\\, S=1$）：オフセット **4bit** ｜ インデックス **なし（0bit）** ｜ タグ **28bit**（`bit 31..4`）。任意の空きラインへ格納でき**競合性ミスがない（◎）**が、全タグ比較で回路大・遅延大（×）のため小規模キャッシュ向き。<br/>・**$A$ウェイ・セットアソシアティブ形**（2ウェイ $A=2,\\, S=1024$ の例）：オフセット **4bit** ｜ インデックス **10bit**（`bit 13..4`）｜ タグ **18bit**（`bit 31..14`）。ハード規模・遅延・ミス率のバランスが良く **2ウェイ・4ウェイ**が多用される。追出し選択にはランダムまたは **LRU（Least Recently Used：最も長く使われていないライン）**を用いる。<br/>・**キャッシュミス3分類**：①**初期参照ミス**（最初のアクセス）、②**競合性ミス**（同一インデックスへの衝突）、③**容量性ミス**（対象ライン数が容量超過）。ミス時は**パイプライン全体を停止**してライン交換後に再開する。<br/>・**キャッシュの性能式**（クロック速度 $C\\,[\\text{Hz}]$、総命令数 $N$、ロード/ストア命令割合 $r_{ls}$、キャッシュミス率 $r_{miss}$、ミスペナルティ $t_{mstall}$ クロック、理想スループット $1\\text{ 命令/クロック}$）：",formula:"$$T_p = T_{cpu} + T_{mstall} = N \\frac{1 + r_{ls} \\cdot r_{miss} \\cdot t_{mstall}}{C}$$"},{heading:"3. 仮想記憶（ページング方式）・ページフォールト・TLB（第11回）",body:"**仮想記憶（仮想メモリ）**は主記憶と二次記憶（HDD等）に透過性を持たせ、①**主記憶より大きなメモリ空間**があるものとしてプログラムを書け、②**複数プログラムが1つの物理記憶を安全に共有**（各プロセスが独立した仮想アドレス空間を保持）できるようにする技術である。<br/>・**ページとページテーブル**：空間を固定長の**ページ**（4KB〜16MB、表8.1では512〜8192B程度）に分割。二次記憶が低速なため**フルアソシアティブ形・ライトバック方式**を採る。**ページテーブルレジスタ**（プロセスごとに決定）が主記憶上のページテーブル先頭物理アドレスを指し、仮想ページアドレスをインデックスとして引く（**OSが管理しユーザプログラムからの書換え不可**）。<br/>・**ページフォールト**：エントリの**有効ビットが `0`**（主記憶にページ不在）のとき発生。CPU処理を中断し、非常に時間がかかるため**例外処理（OSの特権命令＝ソフトウェア介入）**によって二次記憶から空き物理ページへコピー（満杯ならページアウト後にページイン）し、有効ビットを `1` にする。<br/>・**TLB（Translation Lookaside Buffer）**：毎回主記憶上のページテーブルを引くと遅すぎてパイプラインが動かないため設ける**ページテーブル専用のフルアソシアティブ形キャッシュ**（タグの大きさ ＝ **仮想ページアドレスの大きさ**）。"},{heading:"4. キャッシュ＋TLBの3つのアクセス機構・エイリアス問題と表8.1比較（第11回）",body:"仮想アドレスからキャッシュデータを取得する構成には以下の3方式がある：<br/>・**〔1〕直列形物理アドレスキャッシュ**：先にTLBで物理アドレスを得てからキャッシュを引く。容量制限なし・エイリアスなしだが**遅い**。<br/>・**〔2〕並列形物理アドレスキャッシュ**：TLB参照と並行して、変換で変化しない**ページ内オフセットをキャッシュのインデックスとして同時アクセス**し、後でTLB物理ページアドレスとタグを照合する。**高速かつエイリアスなし**だが、インデックスがページ内オフセットに縛られるため**キャッシュサイズが限定される**（容量に問題なければ標準採用）。<br/>・**〔3〕仮想アドレスキャッシュ**：TLB変換前に仮想アドレスで直接キャッシュを引く。高速・容量制限なしだが、異なる仮想アドレスが同一物理アドレスを指す**エイリアス（別名）問題**（古いコピー読出し・データ不整合）が発生する。",table:{headers:["比較項目（表8.1）","仮想メモリ","キャッシュメモリ"],rows:[["目的","**主記憶領域の増大化（空間的）**","**アクセスの高速化（時間的）**"],["ブロックサイズ","大きい：512 〜 8192 B 程度（**ページ**）","小さい：4 〜 128 B 程度（**キャッシュライン**）"],["主記憶との転送速度","対象が補助記憶装置であるため **低速**","対象がキャッシュメモリであるため **高速**"],["制御方法","**OS主体**（高速性をさほど重視しない）","**ハードウェア主体**（高速性を重視）"]]},svg:`
            <svg viewBox="0 0 640 225" class="diagram-svg" role="img" aria-label="32KBキャッシュのアドレス分割比較と並列形物理アドレスキャッシュ(TLB並列参照)の構成図">
              <defs>
                <pattern id="csGrid4" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(125,211,252,0.06)" stroke-width="0.7" />
                </pattern>
              </defs>
              <rect width="640" height="225" rx="10" fill="url(#csGrid4)" />

              <!-- Left: 32-bit Cache Address Split (32KB, 16B line) -->
              <text x="166" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">32KB・16Bラインの32bitアドレス分割 (L=2048)</text>

              <text x="18" y="58" fill="#cbd5e1" font-size="10">Direct</text>
              <rect x="64" y="42" width="122" height="24" rx="4" fill="rgba(229,200,142,0.18)" stroke="#e5c88e" />
              <text x="125" y="58" text-anchor="middle" fill="#f5e3bc" font-size="9.8">タグ (17b)</text>
              <rect x="190" y="42" width="76" height="24" rx="4" fill="rgba(125,211,252,0.16)" stroke="#7dd3fc" />
              <text x="228" y="58" text-anchor="middle" fill="#bae6fd" font-size="9.8">Index (11b)</text>
              <rect x="270" y="42" width="46" height="24" rx="4" fill="rgba(153,246,228,0.16)" stroke="#99f6e4" />
              <text x="293" y="58" text-anchor="middle" fill="#ccfbf1" font-size="9.5">Off(4)</text>

              <text x="18" y="96" fill="#cbd5e1" font-size="10">2-Way</text>
              <rect x="64" y="80" width="130" height="24" rx="4" fill="rgba(229,200,142,0.18)" stroke="#e5c88e" />
              <text x="129" y="96" text-anchor="middle" fill="#f5e3bc" font-size="9.8">タグ (18b)</text>
              <rect x="198" y="80" width="68" height="24" rx="4" fill="rgba(125,211,252,0.16)" stroke="#7dd3fc" />
              <text x="232" y="96" text-anchor="middle" fill="#bae6fd" font-size="9.8">Index (10b)</text>
              <rect x="270" y="80" width="46" height="24" rx="4" fill="rgba(153,246,228,0.16)" stroke="#99f6e4" />
              <text x="293" y="96" text-anchor="middle" fill="#ccfbf1" font-size="9.5">Off(4)</text>

              <text x="18" y="134" fill="#cbd5e1" font-size="10">Full</text>
              <rect x="64" y="118" width="202" height="24" rx="4" fill="rgba(229,200,142,0.18)" stroke="#e5c88e" />
              <text x="165" y="134" text-anchor="middle" fill="#f5e3bc" font-size="9.8">タグ (28b) ※Indexなし</text>
              <rect x="270" y="118" width="46" height="24" rx="4" fill="rgba(153,246,228,0.16)" stroke="#99f6e4" />
              <text x="293" y="134" text-anchor="middle" fill="#ccfbf1" font-size="9.5">Off(4)</text>

              <text x="166" y="170" text-anchor="middle" fill="#f5e3bc" font-size="10">L = S × A（A=1: Direct ／ A=L, S=1: Full）</text>
              <text x="166" y="190" text-anchor="middle" fill="#94a3b8" font-size="9.5">置換：ランダム または LRU（最も長く未使用のライン）</text>

              <line x1="332" y1="20" x2="332" y2="206" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

              <!-- Right: Parallel Physically-Tagged Cache + TLB -->
              <text x="486" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">並列形物理アドレスキャッシュ（TLB並列参照）</text>

              <rect x="354" y="42" width="132" height="24" rx="4" fill="rgba(229,200,142,0.16)" stroke="#e5c88e" />
              <text x="420" y="58" text-anchor="middle" fill="#f5e3bc" font-size="10">仮想ページアドレス</text>
              <rect x="490" y="42" width="126" height="24" rx="4" fill="rgba(125,211,252,0.16)" stroke="#7dd3fc" />
              <text x="553" y="58" text-anchor="middle" fill="#bae6fd" font-size="10">ページ内オフセット</text>

              <line x1="420" y1="66" x2="420" y2="94" stroke="#e5c88e" stroke-width="1.3" />
              <line x1="553" y1="66" x2="553" y2="94" stroke="#7dd3fc" stroke-width="1.3" />

              <rect x="366" y="94" width="108" height="32" rx="5" fill="rgba(229,200,142,0.14)" stroke="#e5c88e" />
              <text x="420" y="114" text-anchor="middle" fill="#f5e3bc" font-size="10.5" font-weight="600">TLB (Full連想)</text>

              <rect x="496" y="94" width="114" height="32" rx="5" fill="rgba(125,211,252,0.14)" stroke="#7dd3fc" />
              <text x="553" y="114" text-anchor="middle" fill="#bae6fd" font-size="10.5" font-weight="600">キャッシュ探索</text>

              <line x1="420" y1="126" x2="486" y2="152" stroke="#e5c88e" stroke-width="1.3" />
              <line x1="553" y1="126" x2="486" y2="152" stroke="#7dd3fc" stroke-width="1.3" />

              <rect x="424" y="150" width="124" height="26" rx="13" fill="rgba(134,239,172,0.16)" stroke="#86efac" />
              <text x="486" y="167" text-anchor="middle" fill="#dcfce7" font-size="10.5" font-weight="600">物理タグ照合 → 語出力</text>

              <text x="486" y="196" text-anchor="middle" fill="#94a3b8" font-size="9.5">利点：高速＆エイリアスなし ／ 欠点：容量がページサイズに制限</text>
            </svg>
          `}]},{id:"unit-ilp-ooo",chapter:"CHAPTER 07 · 第12回〜第13回（P.352–412）",category:"explanation",defaultOpen:!0,title:"命令レベル並列処理（VLIW・スーパスカラ）とアウトオブオーダ処理",summary:"並列度Pの資源要件（3Pポート・P²配線）、VLIW vs スーパスカラ、3つの静的最適化、3種のデータ依存（RAW/WAR/WAW）とレジスタリネーミング（ROB）、性能式とMIPSを整理。",blocks:[{heading:"1. 並列度 P のパイプライン要件と VLIW vs スーパスカラ（第12回）",body:"$N$ 段パイプライン（理論 $N$ 倍）に加え、複数演算器で $P$ 命令を同時処理すると理論スループットは **$P$ 倍**になる。並列度 $P$ のハードウェア要件は：<br/>① 命令キャッシュのバス幅・パイプラインレジスタ・デコーダ・演算フラグは **$P$ に比例**して増加。<br/>② **レジスタファイルのポート数**：読出し用 **$2P$** ＋ 書込み用 **$P$** ＝ **合計 $3P$ ポート**が必要。<br/>③ **フォワーディング機構**：全出力を全入力へ転送するためデータ線とマルチプレクサが **$P \\times P = P^2$** に増大し遅延要因となる。<br/>④ 同時実行命令間の依存チェック（およびデータキャッシュ1ポート時のロード/ストア同時実行不可＝構造ハザード制御）が必要。",table:{headers:["比較項目","VLIW","スーパスカラ"],rows:[["基本構成","並列実行する複数演算を**1つの長大命令語（100bit以上、IRは1つ）**に格納","RISCと同じ逐次形機械語から**プリデコード**で依存のない複数命令を発行"],["ハザード検出・並列化","**静的（コンパイラ**／機械語プログラマが事前解決）","**動的（ハードウェア**が実行時にプリデコードで検出）"],["透過性・互換性","**×（なし）**：演算器構成が命令形式に直結し固定化","**○（維持される）**：従来の機械語プログラムがそのまま動く"],["ハードウェア・制御遅延","簡単 ／ 制御遅延 **小**（高クロック化に有利）","複雑 ／ 制御遅延 **大**"],["命令フィールドの無駄","**有**（並列化できない空き領域が発生 → メモリ上で圧縮し解凍）","**無**"]]}},{heading:"2. コンパイラによる3つの静的最適化手法（第12回）",body:"・**ループアンローリング**：小さなループを複数周（例：4周）まとめて1つのループに展開し、**分岐命令の削減（4個→1個）とデータハザード解消**を行う手法（講義例：4周で16クロック→8クロックに半減）。<br/>・**ソフトウェアパイプライニング**：**ループ反復（イテレーション）をまたいで命令を移動**し（例：1回のループ内に「次周用のロード」「今周の加算」「前周結果のストア」を配置）、依存命令どうしの距離を離して並列度を高める技術。<br/>・**トレーススケジューリング**：ある分岐直後から次の分岐までの命令列を**基本ブロック**、その依存グラフを**制御フローグラフ**と呼ぶ。①実行履歴等から**最も実行確率の高い分岐パスの基本ブロック群を統合して「トレース」**を作り、②**分岐命令を超えた命令移動**を含むスケジューリングを施し、③トレース外へ分岐した際の不都合を補正するコード（**ブックキーピング**）を分岐先入口に挿入する。"},{heading:"3. アウトオブオーダ処理・3種のデータ依存・命令ウィンドウ（第13回）",body:"プログラムの意味を変えない範囲で実行時に命令の順番を動的に入れ替える処理を**アウトオブオーダ（OoO）処理**（動的スケジューリング）、入れ替えない処理を**インオーダ処理**という（Eステージ投入順を変える**OoO実行**と、レジスタ格納順を変える**OoO終了/完了**があり、講義例6.1では In/In 11クロック → In/OoO 10 → OoO/In 9 → OoO/OoO 8クロックへ短縮）。<br/>OoO処理では以下の**3種のデータ依存**が問題となる：<br/>① **フロー依存（RAW: Read After Write）**：命令Aが書いた値を後続Bが読む**真の依存関係**（フォワーディングと待ち合わせが必須）。<br/>② **逆依存（WAR: Write After Read）**：命令Aが読んだレジスタに後続Bが書き込む依存（レジスタ数不足が原因）。<br/>③ **出力依存（WAW: Write After Write）**：命令Aが書いたレジスタに後続Bが再度書き込む依存（レジスタ数不足が原因）。<br/>デコード済み命令を蓄え、依存と資源競合が解消した命令から発行するバッファを**命令ウィンドウ**と呼び、**集中形**（メモリ少・回路複雑で遅延大）と、各演算器ごとに置く**分散形（リザベーションステーション）**（高速動作可能・全体の回路規模大）がある。"},{heading:"4. レジスタリネーミング（マッピングテーブル・ROB）とプロセッサ性能指数（第13回）",body:"**逆依存（WAR）と出力依存（WAW）はレジスタリネーミングで完全に解消でき、ハザードはRAWだけになる**。静的リネーミングは命令フィールドのレジスタ数上限（5bit=32個等）や互換性喪失の問題があるため、ハードウェアで動的に行う（**エントリ作成まではインオーダ処理**）：<br/>・**（1）マッピングテーブル方式**：命令中の**論理レジスタ**（少数の名前）を実装上の多数の**物理レジスタ**へ対応付ける。ハード機構は簡単だが**パイプラインステージが1段増える**。<br/>・**（2）リオーダバッファ（ROB）方式**：フェッチ順にROBエントリ（書込先レジスタ番号＋値または `wait` タグ）を確保し、**エントリ番号をレジスタ番号の代わりに使う**ことで WAR/WAW を解消する。さらに順不同で完了した命令の結果を、**リタイア（コミット）時に元のプログラム順序通りにROBからレジスタファイルへ移すことで、例外や実行順の乱れを回復**する（パイプライン段数は少ないが機構が複雑）。<br/>・**プロセッサの性能式と性能指数**：性能は実行時間の逆数であり、**MIPS（Mega Instructions Per Second）**は1秒間に実行される命令数を**百万（$10^6$）単位**で表す指標である（平均命令実行時間と対で用いる）。",formula:"$$\\text{プロセッサの性能} = (\\text{クロックあたりの平均実行命令数}) \\times (\\text{クロック周波数})$$",svg:`
            <svg viewBox="0 0 640 225" class="diagram-svg" role="img" aria-label="3種のデータ依存(RAW/WAR/WAW)と分散形リザベーションステーション＋リオーダバッファ(ROB)構成図">
              <defs>
                <pattern id="csGrid5" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(125,211,252,0.06)" stroke-width="0.7" />
                </pattern>
              </defs>
              <rect width="640" height="225" rx="10" fill="url(#csGrid5)" />

              <!-- Left: 3 Data Dependencies -->
              <text x="150" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">3種のデータ依存とリネーミング効果</text>

              <rect x="22" y="42" width="256" height="44" rx="6" fill="rgba(248,113,113,0.12)" stroke="#f87171" />
              <text x="34" y="60" fill="#fca5a5" font-size="10.5" font-weight="600">① フロー依存 (RAW) ＝ 真の依存</text>
              <text x="34" y="76" fill="#cbd5e1" font-size="9.5">Aが書込 → Bが読出：リネーミングでも残る（待ち合わせ）</text>

              <rect x="22" y="96" width="256" height="44" rx="6" fill="rgba(125,211,252,0.12)" stroke="#7dd3fc" />
              <text x="34" y="114" fill="#bae6fd" font-size="10.5" font-weight="600">② 逆依存 (WAR)：Aが読出 → Bが書込</text>
              <text x="34" y="130" fill="#86efac" font-size="9.5">レジスタ不足が原因 → リネーミングで完全解消！</text>

              <rect x="22" y="150" width="256" height="44" rx="6" fill="rgba(125,211,252,0.12)" stroke="#7dd3fc" />
              <text x="34" y="168" fill="#bae6fd" font-size="10.5" font-weight="600">③ 出力依存 (WAW)：Aが書込 → Bが書込</text>
              <text x="34" y="184" fill="#86efac" font-size="9.5">レジスタ不足が原因 → リネーミングで完全解消！</text>

              <line x1="298" y1="20" x2="298" y2="206" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

              <!-- Right: OoO Pipeline with Reservation Stations & ROB -->
              <text x="468" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">分散形ウィンドウ＋リオーダバッファ（ROB）</text>

              <rect x="330" y="42" width="136" height="28" rx="5" fill="rgba(125,211,252,0.16)" stroke="#7dd3fc" />
              <text x="398" y="60" text-anchor="middle" fill="#ffffff" font-size="10">フェッチ &amp; デコード (In-Order)</text>

              <rect x="492" y="42" width="126" height="72" rx="6" fill="rgba(229,200,142,0.16)" stroke="#e5c88e" />
              <text x="555" y="62" text-anchor="middle" fill="#f5e3bc" font-size="10.5" font-weight="600">ROB (順序保持)</text>
              <text x="555" y="79" text-anchor="middle" fill="#cbd5e1" font-size="9">エントリ番号でリネーム</text>
              <text x="555" y="94" text-anchor="middle" fill="#cbd5e1" font-size="9">リタイア時に元の順番で</text>
              <text x="555" y="107" text-anchor="middle" fill="#fde68a" font-size="9">レジスタファイルへ反映</text>

              <line x1="466" y1="56" x2="492" y2="56" stroke="#e5c88e" stroke-width="1.2" />
              <line x1="398" y1="70" x2="398" y2="92" stroke="#7dd3fc" stroke-width="1.2" />

              <rect x="316" y="92" width="164" height="36" rx="5" fill="rgba(147,197,253,0.14)" stroke="#93c5fd" />
              <text x="398" y="108" text-anchor="middle" fill="#e0f2fe" font-size="9.8" font-weight="600">リザベーションステーション</text>
              <text x="398" y="121" text-anchor="middle" fill="#94a3b8" font-size="8.8">オペランド揃い次第 OoO 発行</text>

              <line x1="398" y1="128" x2="398" y2="148" stroke="#93c5fd" stroke-width="1.2" />

              <g font-size="9.5" text-anchor="middle" font-weight="600">
                <rect x="316" y="148" width="50" height="24" rx="4" fill="rgba(153,246,228,0.16)" stroke="#99f6e4" /><text x="341" y="164" fill="#ccfbf1">ALU</text>
                <rect x="373" y="148" width="50" height="24" rx="4" fill="rgba(153,246,228,0.16)" stroke="#99f6e4" /><text x="398" y="164" fill="#ccfbf1">MUL</text>
                <rect x="430" y="148" width="50" height="24" rx="4" fill="rgba(153,246,228,0.16)" stroke="#99f6e4" /><text x="455" y="164" fill="#ccfbf1">LD/ST</text>
              </g>
              <path d="M 480 160 L 555 160 L 555 114" fill="none" stroke="#e5c88e" stroke-width="1.2" stroke-dasharray="3 2" />
              <text x="470" y="196" text-anchor="middle" fill="#94a3b8" font-size="9.5">完了は順不同（OoO）→ ROBコミットでプログラム順序・例外整合性を回復</text>
            </svg>
          `}]},{id:"unit-io-exception",chapter:"CHAPTER 08 · 第14回（P.413–444）",category:"explanation",defaultOpen:!0,title:"入出力と周辺機器・磁気ディスク計算・DMA・例外処理",summary:"周辺装置分類とTN型液晶のシャッター原理、ハードディスクの構造・容量計算・アクセス時間計算、バスとポーリング/割込み、アービタ vs デイジーチェイン、DMA転送、例外処理とマスクレジスタを詳説。",blocks:[{heading:"1. 周辺装置の分類とTN型液晶ディスプレイの原理（第14回）",body:"周辺装置は対人間（入力：キーボード＝文字・マウス＝移動距離、出力：ディスプレイ＝静止画/動画・プリンタ＝記号/静止画）と対機械（入出力：DVD-RAM・磁気ディスク・LAN）に分類される。<br/>・**TN型液晶ディスプレイの動作原理**：配向膜の微細な溝によって液晶分子が**90度ねじれて配列**した層を、**偏光方向を直交させた2枚の偏光フィルター**で挟む。<br/>　- **電圧OFF**：入射光が液晶分子の隙間に沿って90度ねじれて進むため、下の偏光フィルターを**通過できる（明）**。<br/>　- **電圧ON**：液晶分子が電界に沿って**垂直に直立してねじれが取れる**ため、光がそのまま直進して下の偏光フィルターで**遮断される（暗／黒）**。つまり電圧を引き金に液晶が**光のシャッター**として機能する。"},{heading:"2. ハードディスク（HDD）の構造・容量計算・アクセス時間計算（第14回）",body:"磁性体ディスクを磁気ヘッドの電流磁界で磁化して記録し、電磁誘導で再生する。<br/>・**トラック**：同心円状の記録領域（外周のトラック0から内側へ番号付け）。<br/>・**シリンダ**：複数記録面のアクセスアームが同時に指す**同一半径のトラックの集合**（ヘッド移動なしで同時アクセス可能）。<br/>・**セクタとクラスタ**：トラックを放射状に等分した単位が**セクタ**（外周ほど分割数を増やして高密度化する改良が**ゾーンビット記録方式**）。読み書きはセクタまたは複数セクタをまとめた**クラスタ**単位で行い、余り領域に他データは書けない。書込み・消去の反復で空きセクタが断片化し速度低下する現象を**フラグメンテーション**、連続領域へ再整理する作業を**デフラグ**と呼ぶ。<br/>・**記憶容量公式**（講義例：$256\\text{ B/セクタ} \\times 40\\text{ セクタ/トラック} \\times 19\\text{ トラック/シリンダ} \\times 400\\text{ シリンダ} = 77,824,000\\text{ B}$）。<br/>・**アクセス時間公式**（講義例：シーク $20\\text{ ms}$、$20,000\\text{ B/トラック}$、$3,000\\text{ rpm} = 50\\text{ 回/秒} \\Rightarrow 1\\text{回転 }20\\text{ ms}$ で $4,000\\text{ B}$ 読取り）：<br/>　① **シーク時間**（ヘッド移動）$= 20\\text{ ms}$ ＋ ② **サーチ時間**（平均回転待ち＝**0.5回転分** $= 10\\text{ ms}$）＋ ③ **データ伝送時間**（$4,000 / (20,000/20) = 4\\text{ ms}$）$= \\mathbf{34\\text{ ms}}$（＋オーバーヘッド時間）。",formula:"$$T_{\\text{access}} = T_{\\text{seek}} + \\underbrace{\\frac{0.5}{R / 60}}_{\\text{平均サーチ時間（半回転）}} + \\underbrace{\\frac{\\text{読取バイト数}}{\\text{1トラック容量} \\times (R / 60)}}_{\\text{データ伝送時間}}$$"},{heading:"3. バス・ポーリング vs 割込み・割込み調停・DMA（Direct Memory Access）",body:"CPUと周辺装置は共有信号線である**バス**（**複数回路の同時出力は不可**）で結ばれ、**CPUクロックとは非同期**に通信する（最速はCPU–主記憶、次いでCPU–画像処理回路）。<br/>・**ポーリング**（CPUが定期的に順番に見回る：実装簡単・前後処理軽い／即時対応不可・無駄時間大）vs **割込み**（周辺装置が割込み信号で例外要求：無駄時間なし／ハード複雑・前後処理重い）。<br/>・**割込みの調停**：①**アービタ（調停器）方式**は同一優先度内を**ランダムアービタ**（乱数）で選び、異なる優先度間を**プライオリティエンコーダ**で優先度順に選択する。②**デイジーチェイン方式**はアービタを使わず要求線をワイヤードOR接続し、**割込み許可信号をCPUに近い装置から直列に順送り**する（要求中の装置が権利を獲得し下流への許可信号をオフにするため、上流装置が独占する場合がある）。<br/>・**データ転送3方式**：①入出力専用命令、②**メモリマップドI/O**（周辺装置にメモリアドレスを割当てロード/ストア命令でアクセス：①②はどちらもCPU介入）、③**DMA（Direct Memory Access）**（CPUを介さず専用ハード **DMAC** が主記憶⇔周辺装置間を直接転送）。<br/>・**DMAの手順**：①CPUがDMACの**MAR（開始アドレス）**と**カウンタC（転送量）**を設定し指示 → ②CPUはバスを手放しDMACがバス主導権を握って主記憶へ書込み、**1回ごとに `MAR` を `+1`、`C` を `-1`** → ③**`C = 0`** で転送を終了しバスの制御をCPUへ返す（汎用プロセッサで実現したものを入出力プロセッサ／チャネルプロセッサと呼ぶ）。",svg:`
            <svg viewBox="0 0 640 215" class="diagram-svg" role="img" aria-label="デイジーチェイン割込み調停とDMAC(MAR・カウンタC)によるDMA直接転送の動作図">
              <defs>
                <pattern id="csGrid6" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(125,211,252,0.06)" stroke-width="0.7" />
                </pattern>
              </defs>
              <rect width="640" height="215" rx="10" fill="url(#csGrid6)" />

              <!-- Left: Daisy Chain vs Arbiter -->
              <text x="158" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">割込み調停：デイジーチェイン方式</text>

              <rect x="20" y="64" width="56" height="44" rx="6" fill="rgba(229,200,142,0.18)" stroke="#e5c88e" />
              <text x="48" y="90" text-anchor="middle" fill="#f5e3bc" font-size="11" font-weight="600">CPU</text>

              <rect x="104" y="64" width="60" height="44" rx="5" fill="rgba(125,211,252,0.16)" stroke="#7dd3fc" />
              <text x="134" y="84" text-anchor="middle" fill="#ffffff" font-size="9.5">装置1</text>
              <text x="134" y="98" text-anchor="middle" fill="#99f6e4" font-size="8.5">(高優先)</text>

              <rect x="184" y="64" width="60" height="44" rx="5" fill="rgba(125,211,252,0.16)" stroke="#7dd3fc" />
              <text x="214" y="84" text-anchor="middle" fill="#ffffff" font-size="9.5">装置2</text>
              <text x="214" y="98" text-anchor="middle" fill="#f5e3bc" font-size="8.5">要求中→獲得</text>

              <rect x="258" y="64" width="52" height="44" rx="5" fill="rgba(148,163,184,0.12)" stroke="#64748b" />
              <text x="284" y="84" text-anchor="middle" fill="#94a3b8" font-size="9.5">装置3</text>
              <text x="284" y="98" text-anchor="middle" fill="#fca5a5" font-size="8.5">許可OFF</text>

              <!-- Grant line (serial) -->
              <line x1="76" y1="76" x2="104" y2="76" stroke="#86efac" stroke-width="1.5" />
              <line x1="164" y1="76" x2="184" y2="76" stroke="#86efac" stroke-width="1.5" />
              <line x1="244" y1="76" x2="258" y2="76" stroke="#f87171" stroke-width="1.5" stroke-dasharray="3 2" />
              <text x="158" y="52" text-anchor="middle" fill="#86efac" font-size="9.5">割込み許可信号：CPUに近い順へ直列伝達 →</text>

              <!-- Wired-OR request line -->
              <line x1="76" y1="130" x2="284" y2="130" stroke="#e5c88e" stroke-width="1.3" />
              <line x1="134" y1="108" x2="134" y2="130" stroke="#e5c88e" stroke-width="1.1" />
              <line x1="214" y1="108" x2="214" y2="130" stroke="#e5c88e" stroke-width="1.1" />
              <line x1="284" y1="108" x2="284" y2="130" stroke="#e5c88e" stroke-width="1.1" />
              <line x1="76" y1="130" x2="54" y2="108" stroke="#e5c88e" stroke-width="1.3" />
              <text x="166" y="147" text-anchor="middle" fill="#f5e3bc" font-size="9.5">← 割込み要求線（ワイヤードOR接続）</text>
              <text x="160" y="182" text-anchor="middle" fill="#94a3b8" font-size="9.2">※アービタ方式：同優先度＝ランダムアービタ</text>
              <text x="160" y="197" text-anchor="middle" fill="#94a3b8" font-size="9.2">異優先度＝プライオリティエンコーダで選択</text>

              <line x1="322" y1="20" x2="322" y2="200" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

              <!-- Right: DMA Controller -->
              <text x="480" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">DMA（Direct Memory Access）転送機構</text>

              <rect x="342" y="48" width="76" height="40" rx="6" fill="rgba(148,163,184,0.14)" stroke="#94a3b8" />
              <text x="380" y="66" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="600">CPU</text>
              <text x="380" y="80" text-anchor="middle" fill="#94a3b8" font-size="8.5">②バス開放</text>

              <rect x="436" y="44" width="182" height="58" rx="6" fill="rgba(229,200,142,0.16)" stroke="#e5c88e" />
              <text x="527" y="61" text-anchor="middle" fill="#f5e3bc" font-size="10.5" font-weight="600">DMAC（DMAコントローラ）</text>
              <rect x="446" y="69" width="80" height="24" rx="4" fill="rgba(2,5,14,0.65)" stroke="#7dd3fc" />
              <text x="486" y="85" text-anchor="middle" fill="#bae6fd" font-size="9.2">MAR (+1/語)</text>
              <rect x="532" y="69" width="76" height="24" rx="4" fill="rgba(2,5,14,0.65)" stroke="#99f6e4" />
              <text x="570" y="85" text-anchor="middle" fill="#ccfbf1" font-size="9.2">C (-1/語→0)</text>

              <line x1="418" y1="64" x2="436" y2="64" stroke="#e5c88e" stroke-width="1.3" />

              <rect x="352" y="132" width="106" height="38" rx="6" fill="rgba(125,211,252,0.16)" stroke="#7dd3fc" />
              <text x="405" y="155" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="600">主記憶 (DRAM)</text>

              <rect x="504" y="132" width="110" height="38" rx="6" fill="rgba(153,246,228,0.14)" stroke="#99f6e4" />
              <text x="559" y="155" text-anchor="middle" fill="#ccfbf1" font-size="10" font-weight="600">周辺装置バッファ</text>

              <line x1="458" y1="151" x2="504" y2="151" stroke="#86efac" stroke-width="2" />
              <line x1="527" y1="102" x2="481" y2="151" stroke="#e5c88e" stroke-width="1.3" stroke-dasharray="3 2" />
              <text x="482" y="192" text-anchor="middle" fill="#f5e3bc" font-size="9.5">①CPUがMAR・C初期設定 → ②DMACが直接転送 → ③C=0でバス返却</text>
            </svg>
          `},{heading:"4. 例外処理の3分類・手順・マスクレジスタと割込みベクタ（第14回）",body:"通常のプログラムにはない処理が必要な状態を**例外**という。処理手順は以下の4段階：<br/>① **受付判定**：**マスクレジスタ**（各ビットが優先度に対応し、**`1` のときは受け付けない**。カーネルのみ**特権命令**で設定可能）を確認し、複数要因が重なった場合は**最も高い優先度の要因を1つ選択**する。<br/>② **状態の退避**：実行中プログラムの**データレジスタ・PC・状態レジスタ**などを主記憶の適切な場所へ退避する。<br/>③ **カーネル起動**：状態レジスタの要因や**割込みベクタ**（例外処理ルーチンの先頭番地）に基づき、OSの中核である**カーネルプログラム**を起動して要因別の処理を実行する。<br/>④ **復帰**：処理完了後、必要に応じてPC等を復帰し元のプログラム実行へ戻る。",table:{headers:["例外の分類（表7.2）","主な発生要因","カーネルによる処理内容"],rows:[["ハードウェアエラー","電源エラー、バスエラー","プログラムの終了"],["命令実行による例外","オーバフロー、アドレスエラー、メモリ保護違反 ／ **ページフォルト** ／ **TLBミス** ／ 未定義命令 ／ **システムコール（トラップ）**","終了等 ／ **ページスワップ** ／ **TLBエントリ読込** ／ 専用ルーチン ／ **カーネルプログラム実行**"],["プログラム外割込み","**入出力要求** ／ **タイマ割込み**","データ転送後に復帰 ／ **プロセススイッチ**など"]]}}]}],quiz:{kicker:"INTERACTIVE 4-CHOICE DRILL",heading:"4択問題演習（全14回スライド完全対応・全32問）",lead:"第1回〜第14回（全444スライド）の定義・計算式・比較表・赤字強調ポイントから作成した4択問題です。選択肢をクリックすると即座に正誤判定と詳しい解説が表示されます（例題集は準備でき次第追加予定）。",items:[{id:"cs-q01",no:"Q01",category:"structure",categoryLabel:"構造・歴史・半導体",lecture:"第1回",tag:"定義確認",question:"命令セットアーキテクチャ（ISA）とマイクロアーキテクチャ、および半導体分業に関する記述として**正しいもの**はどれか。",options:["ISAは具体的な内部ハードウェア構造そのものを指し、マイクロアーキテクチャはソフトウェアから見た命令仕様を指す。","AppleやNVIDIA、ソシオネクストは製造工場を持たずに独自設計に特化する「ファブレス」企業に分類される。","スーパーコンピュータ「富岳」に搭載されたA64FXは、Intel x86アーキテクチャをベースに設計されている。","GPGPUとは、CPUとGPUを1つの半導体チップ上に統合したSoCを指す用語である。"],answer:1,explanation:"Apple・NVIDIA・ソシオネクストはファブレス企業です（ArmはIPベンダー、TSMCやRapidusはファウンドリ）。ISA＝「プロセッサの働き（仕様）」・マイクロアーキテクチャ＝「具体的ハードウェア構造」でAは逆。「富岳」のA64FXはARMベースであり、GPGPUはGPUを汎用計算（深層学習など）に最適化した技術です。"},{id:"cs-q02",no:"Q02",category:"structure",categoryLabel:"構造・歴史・半導体",lecture:"第2回",tag:"ひっかけ注意",question:"初期の電子式コンピュータ（ABC・ENIAC・EDVAC・FUJIC）に関する説明として**最も適切なもの**はどれか。",options:["ENIACは世界初の電子式汎用コンピュータであり、当初からプログラム内蔵式として動作した。","ABCは2進法を採用しメモリと演算機能を分離した最初期の電子計算機だが、プログラム内蔵式の汎用機ではなかった。","FUJICは日本で最初に開発されたトランジスタ式コンピュータであり、数値制御工作機械の制御に使われた。","EDVACは第3世代（IC/LSI）素子を用いて設計された世界初のプログラム内蔵式コンピュータである。"],answer:1,explanation:"ABCは2進法・コンデンサメモリ分離を備えた最初期の電子計算機ですが、連立一次方程式専用の非汎用機かつプログラム内蔵式ではありません。ENIACは世界初の電子式「汎用」機ですがプログラム内蔵式ではなく配線繋ぎ変えが必要でした。FUJIC（1956）は日本初の電子式（真空管式）コンピュータでレンズ設計用、EDVACも第1世代（真空管）です。"},{id:"cs-q03",no:"Q03",category:"structure",categoryLabel:"構造・歴史・半導体",lecture:"第2回",tag:"重要概念",question:"CPU内部の構成要素およびデコーダの定義に関する組み合わせとして**正しいもの**はどれか。",options:["プログラムカウンタ（PC）：主記憶から取り出した命令コードとオペランドそのものを一時記憶するレジスタ","命令レジスタ（IR）：次に実行すべき命令が格納されているメモリの番地を保持するレジスタ","デコーダ（DEC）：$n$ ビットの入力信号を $2^n$ 本の一意の出力に変換し、制御信号を生成する組み合わせ論理回路","フラグレジスタ（FR）：入力装置から送られたデータを演算装置へ直接中継するための専用バス制御レジスタ"],answer:2,explanation:"デコーダは $n$ ビット入力を $2^n$ の一意の出力に変換する組み合わせ論理回路です。選択肢Aは命令レジスタ（IR）の説明、Bはプログラムカウンタ（PC）の説明で役割が逆になっています。またFRはALUの演算結果によるCPU状態（ゼロ・負・桁上がり等）を保持するステータスレジスタです。"},{id:"cs-q04",no:"Q04",category:"structure",categoryLabel:"構造・歴史・半導体",lecture:"第2回",tag:"赤字重要",question:"フォン・ノイマンのボトルネックとハーバードアーキテクチャに関する説明として**誤っているもの**はどれか。",options:["フォン・ノイマンのボトルネックは、単一メモリ上の命令とデータが同一のデータバスで競合し速度が制限される問題である。","ハーバードアーキテクチャは命令メモリとデータメモリ（およびバス）を分離し、命令取出しとデータアクセスを並列化する。","ハーバードアーキテクチャは広義にはノイマン型コンピュータには分類されず、全く別の非ノイマン型体系である。","現代の多くのプロセッサは、メインメモリを単一にしつつCPU内部のキャッシュを命令用とデータ用に分離して高速化している。"],answer:2,explanation:"講義スライド（P.71）に明記されている通り、ハーバードアーキテクチャはプログラム内蔵・逐次処理などの基本特徴を備えているため、**広義にはノイマン型コンピュータに分類されます**。現代CPUがL1命令キャッシュとL1データキャッシュを分離している点も正しい記述です。"},{id:"cs-q05",no:"Q05",category:"data",categoryLabel:"数値表現・IEEE754・誤差",lecture:"第3回",tag:"計算",question:"10進数 $21.625_{(10)}$ を2進数に変換し、さらに「符号付き8ビット・2の補数表現」における `-1` を2進数で表した組み合わせとして**正しいもの**はどれか。",options:["$21.625_{(10)} = 10101.101_{(2)}$、8ビット2の補数の `-1` = `11111111`","$21.625_{(10)} = 10101.101_{(2)}$、8ビット2の補数の `-1` = `10000001`","$21.625_{(10)} = 10110.011_{(2)}$、8ビット2の補数の `-1` = `11111111`","$21.625_{(10)} = 10101.011_{(2)}$、8ビット2の補数の `-1` = `11111110`"],answer:0,explanation:"$21 = 16 + 4 + 1 = 10101_{(2)}$、小数部 $0.625 = 0.5 + 0.125 = 2^{-1} + 2^{-3} = 0.101_{(2)}$ です。また8bitの `+1`（`00000001`）を全ビット反転して `1` を足すと `11111110 + 1 = 11111111` になります（`10000001` は絶対値表現の `-1`、`11111110` は1の補数の `-1`）。"},{id:"cs-q06",no:"Q06",category:"data",categoryLabel:"数値表現・IEEE754・誤差",lecture:"第3回",tag:"ひっかけ注意",question:"8ビット2の補数表現とオーバーフローに関する記述として**正しいもの**はどれか。",options:["8ビット2の補数表現では `+0` と `-0` の2つのゼロが存在し、表現範囲は $-127 \\sim +127$ である。","ビット列 `10000000` は 10進数で $-127$ を表し、`+128` は8ビット2の補数で表せる最大値である。","2の補数加算では、異符号の2数を加算したときに最上位ビットからの桁上がりが発生するとオーバーフローになる。","2の補数加算では最上位からの桁上がりは無視し、同じ符号の数を加えて結果の符号ビットが変化したときにオーバーフローとなる。"],answer:3,explanation:"8bit 2の補数表現はゼロが `00000000` の1通りのみで、範囲は $-128 \\sim +127$（`10000000` $= -128$）です。加算時はMSBからのキャリーアウトを無視し、**同符号同士を加えて結果の符号ビット（MSB）が反転したとき**にのみオーバーフローが発生します（異符号加算ではオーバーフローしません）。"},{id:"cs-q07",no:"Q07",category:"data",categoryLabel:"数値表現・IEEE754・誤差",lecture:"第3回",tag:"規格詳細",question:"IEEE 754 単精度浮動小数点（32ビット）規格に関する記述として**誤っているもの**はどれか。",options:["符号部 1ビット、指数部 8ビット（バイアス 127）、仮数部 23ビットで構成され、10進有効桁数は約7桁である。","指数部が `0`（`00000000`）の非正規化数では、値式は $(-1)^{\\text{sign}} \\times 2^{-127} \\times (1.0 + \\text{frac})$ で計算される。","指数部が `255`（`11111111`）かつ仮数部がすべて `0` のとき、符号に応じて $+\\infty$ または $-\\infty$ を表す。","指数部が `255`（`11111111`）かつ仮数部が `0` でないとき、非数（NaN）を表す。"],answer:1,explanation:"重要な規約として、指数部 `exp = 0` の非正規化数では指数は $-127$ ではなく **`-126`** となり、隠れビット `1.0` も外れて **`(0.0 + frac)`** で計算されます（よって $(-1)^{\\text{sign}} \\times 2^{-126} \\times (0.0 + \\text{frac})$）。これにより `0` 周辺へ滑らかに接続できます。"},{id:"cs-q08",no:"Q08",category:"data",categoryLabel:"数値表現・IEEE754・誤差",lecture:"第3回",tag:"定義区別",question:"数値計算における誤差の名称と原因の組み合わせとして**正しいもの**はどれか。",options:["情報落ち：値がほぼ等しい2つの数の減算を行い、上位の有効数字が打ち消し合って有効桁数が急減する誤差","桁落ち：絶対値が極めて大きい数と小さい数を加減算し、小さい数の有効桁が仮数部からはみ出して失われる誤差","丸め誤差：10進の `0.1` のように2進で無限循環小数となる値を有限ビットに収める際などに生じる誤差","アンダーフロー：負の方向に絶対値が大きくなりすぎて最小表現可能数（例：$-10^{400}$）を下回ること"],answer:2,explanation:"選択肢AとBは「情報落ち（大小差が激しい加減算）」と「桁落ち（ほぼ等しい数の減算）」の定義が入れ替わっています。Dは「負のオーバーフロー」であり、アンダーフローは **0付近の微小な絶対値** が小さすぎて表せなくなる現象です。Cの丸め誤差（$0.1_{(10)} = 0.000110011\\dots_{(2)}$）が正解です。"},{id:"cs-q09",no:"Q09",category:"logic-mem",categoryLabel:"論理回路・ROM/RAM",lecture:"第4回",tag:"回路構成",question:"全加算器・$n$ビット加減算器およびALUに関する説明として**正しいもの**はどれか。",options:["全加算器（FA）は、半加算器（HA）2個と、それぞれの桁上げ出力を結合する ANDゲート 1個で構成される。","$n$ビット加減算器では、減数の各ビットに ExORゲート を接続し、制御信号 $S/\\overline{A}=1$ を全ExORと最下位 $C_{\\text{in}}$ に同時入力して減算を実現する。","浮動小数点数の加算では、仮数部の桁合わせを行う際に指数部を「小さい方」に合わせて仮数を左シフトする。","一般的なALU（74181など）は、整数の四則演算・論理演算だけでなく IEEE 754 浮動小数点演算も直接実行できる。"],answer:1,explanation:"Aは誤りで、2つの半加算器の桁上げは **ORゲート** で結合します。Cは「大きい方」の指数に合わせて小さい方の仮数を右シフトします。Dは誤りで、スライド（P.128）に「※一般的にALUでは浮動小数点演算は出来ない」と明記されています。BのExORと $C_{\\text{in}}=1$ による2の補数減算が正解です。"},{id:"cs-q10",no:"Q10",category:"logic-mem",categoryLabel:"論理回路・ROM/RAM",lecture:"第4回",tag:"順序回路",question:"立ち上がりエッジトリガ型 JKフリップフロップ（`↑` の瞬間に同期）と Dフリップフロップに関する記述として**誤っているもの**はどれか。",options:["クロックが High（`1`）に保たれている定常状態の間に入力 $J, K$ が変化すると、その瞬間に即座に出力 $Q$ が切り替わる。","立ち上がりエッジ `↑` の瞬間に $J=1,\\, K=1$ であれば、出力は直前状態の反転（$\\overline{Q_n}$）となる。","立ち上がりエッジ `↑` の瞬間に $J=0,\\, K=1$ であればリセット（$Q_{n+1}=0$）、$J=1,\\, K=0$ であればセット（$Q_{n+1}=1$）となる。","JKフリップフロップの $J$ に信号 $D$ を入れ、NOTゲートで反転した $\\overline{D}$ を $K$ に入力すると Dフリップフロップを構成できる。"],answer:0,explanation:"エッジトリガ方式では、出力の発振・意図しない反転を防ぐため、**クロックが立ち上がる瞬間（`↑`）にだけ**入力を取り込みます。クロックが High や Low で一定の期間中に入力が変化しても出力 $Q$ は変化しません。"},{id:"cs-q11",no:"Q11",category:"logic-mem",categoryLabel:"論理回路・ROM/RAM",lecture:"第5回",tag:"分類整理",question:"不揮発性メモリ（ROM）の分類と消去・書込み特性の組み合わせとして**正しいもの**はどれか。",options:["ヒューズROM：紫外線を用いて何度でも消去・書込みが可能である。","UVEPROM：電気的に1バイト単位で消去・書込みが行われる。","フラッシュメモリ：電気的に消去・書込みができ、ブロック単位での消去と高速書込みが可能である。","マスクROM：電源を切ると内容が消える揮発性メモリであり、ユーザが自由に書き換えられる。"],answer:2,explanation:"ROMはいずれも不揮発性です。ヒューズROM＝1回のみ書込可、UVEPROM＝紫外線で消去、EEPROM＝電気的に消去、フラッシュメモリ＝電気的に**ブロック単位**の消去・高速書込みが可能、マスクROM＝設計時固定で書換不可です。"},{id:"cs-q12",no:"Q12",category:"logic-mem",categoryLabel:"論理回路・ROM/RAM",lecture:"第5回",tag:"赤字重要",question:"SRAM・DRAM・レジスタファイルおよび主記憶装置の比較として**誤っているもの**はどれか。",options:["DRAMセルは「1トランジスタ＋1コンデンサ」で構成され、自然放電を防ぐため定期的なリフレッシュ操作が必要である。","SRAMセルは「4〜6トランジスタ」のフリップフロップで構成され、リフレッシュ不要で高速なためキャッシュやレジスタに使われる。","主記憶装置とレジスタファイルの相違点の1つは、構成素子が前者はDRAM、後者はSRAMである点である。","レジスタファイルは主記憶装置と同様に、1回のアクセスで原則1語の読出しまたは書込みしか行えない（1ポート構成）。"],answer:3,explanation:"レジスタファイルは演算サイクル（`レジスタ ⇒ ALU ⇒ レジスタ`）を1回で回すため、**2語の読出し＋1語の書込みを同時に行える3ポート構成**（読出しポート×2、書込みポート×1）を持っています。主記憶装置が原則1回に1語アクセスです。"},{id:"cs-q13",no:"Q13",category:"isa",categoryLabel:"命令セット・スタック",lecture:"第7回",tag:"計算",question:"命令語長が **32ビット**、命令の種類数（命令セットの大きさ）が **128種類**、汎用レジスタ数が **64個** のプロセッサを考える。R型（`op | rs | rt | rd | aux`）および I型（`op | rs | rt | imm`）における `aux` と `imm` のビット数として**正しいもの**はどれか。",options:["`aux` = 7ビット、`imm` = 13ビット","`aux` = 8ビット、`imm` = 14ビット","`aux` = 11ビット、`imm` = 16ビット","`aux` = 6ビット、`imm` = 12ビット"],answer:0,explanation:"公式より `op` $= \\log_2(128) = 7$ bit、各レジスタ番号（`rs`, `rt`, `rd`）$= \\log_2(64) = 6$ bit となります。よって R型の `aux` $= 32 - (7 + 6 \\times 3) = 32 - 25 =$ **7ビット**、I型の `imm` $= 32 - (7 + 6 \\times 2) = 32 - 19 =$ **13ビット** です。"},{id:"cs-q14",no:"Q14",category:"isa",categoryLabel:"命令セット・スタック",lecture:"第7回",tag:"ビット操作",question:"8ビットの2進数 `10110100` に対し、2ビットの**算術右シフト（`sra`）**を行った結果と、2ビットの**論理右シフト（`srl`）**を行った結果の組み合わせとして**正しいもの**はどれか。",options:["`sra` = `00101101`、`srl` = `11101101`","`sra` = `11101101`、`srl` = `00101101`","`sra` = `10101101`、`srl` = `00101101`","`sra` = `11101101`、`srl` = `11101101`"],answer:1,explanation:"`sra`（算術右シフト）は右に2ビットずらして空いた左端2ビットに**元の符号ビット（MSB = `1`）と同じ値**を詰めるため **`11101101`** となります。一方 `srl`（論理右シフト）は空いた左端2ビットに**常に `0`** を詰めるため **`00101101`** となります。"},{id:"cs-q15",no:"Q15",category:"isa",categoryLabel:"命令セット・スタック",lecture:"第8回",tag:"赤字重要",question:"本講義（第8回）で定義されているスタック操作（プッシュ／ポップ）、エンディアン、およびゼロレジスタ `r0` に関する記述として**正しいもの**はどれか。",options:["プッシュは `subi sp, sp, 4` の後に `sw r1, 0(sp)` を行い、ポップは `lw r1, 0(sp)` の後に `addi sp, sp, 4` を行う。","ビッグエンディアンでは、32ビットデータ `1A 3B 44 C1` を若い番地 $A_{00}$ から順に `C1, 44, 3B, 1A` と格納する。","プッシュは `sw r1, 0(sp)` の後に `addi sp, sp, 4` を行い、ポップは `subi sp, sp, 4` の後に `lw r1, 0(sp)` を行う。","ゼロレジスタ `r0` を用いて `r1` の全ビット反転を行う命令は `xor r1, r0, r1` である。"],answer:2,explanation:"第8回スライド（P.247）で赤字強調されている通り、本講義のスタックはプッシュで `sw r1, 0(sp)` → **`addi sp, sp, 4`**、ポップで **`subi sp, sp, 4`** → `lw r1, 0(sp)` と定義されています。ビッグエンディアンは上位から `1A, 3B, 44, C1`、ビット反転は `0` との同値演算 **`eq r1, r0, r1`**（`xor` では不変）です。"},{id:"cs-q16",no:"Q16",category:"isa",categoryLabel:"命令セット・スタック",lecture:"第7・8回",tag:"比較整理",question:"RISC と CISC の設計手法、および命令形式の分類に関する記述として**誤っているもの**はどれか。",options:["RISCではメモリアクセスを LOAD/STORE 命令のみに限定し、演算対象はレジスタのみとするためパイプライン処理が容易である。","RISCの制御方式には主にワイヤードロジック制御が用いられ、CISCには主にマイクロプログラム制御が用いられる。","代表例として ARM・MIPS・RISC-V は RISC に分類され、Intel x86 や AMD の多くのアーキテクチャは CISC に分類される。","`j` 命令および `jal` 命令は R型、`jr` 命令は A型に分類され、`jal` は戻り番地をレジスタ `R0` に保存する。"],answer:3,explanation:"`j` と `jal` は **A型**、`jr` は **R型** に分類されます。さらに `jal` が戻り番地 `(pc)+4` を保存するレジスタは `R0`（ゼロレジスタ）ではなく **`R31`** です。A・B・CのRISC/CISC対比はいずれも正しい記述です。"},{id:"cs-q17",no:"Q17",category:"pipeline",categoryLabel:"パイプライン・分岐予測",lecture:"第9回",tag:"基本公式",question:"1ステージの処理時間が $T$ の $N$ 段パイプライン（ハザードなし・オーバーヘッド無視）の性能に関する説明として**正しいもの**はどれか。",options:["パイプライン化によって 1命令あたりの実行時間（レイテンシ）が $T$ へと $1/N$ に短縮される。","パイプライン化により 1命令の実行時間は $N \\times T$ のままだが、スループットが $1/T$（非パイプライン時の $N$ 倍）に向上する。","$K$ 個の命令を $N$ 段パイプラインで実行完了するまでの総時間は $(N \\times K) \\times T$ となる。","各ステージの処理時間が不均一な場合、パイプライン全体のスループットは「全ステージの平均時間」で決まる。"],answer:1,explanation:"パイプライン化しても1命令単体の実行時間は $N \\times T$ のまま短縮されず、向上するのは**スループット（$1/T$＝$N$ 倍）**です。$K$ 命令の総実行時間は $(N + K - 1)T$、ボトルネックは平均ではなく**もっとも遅いステージの処理時間 $T_{\\max}$** で決まります。"},{id:"cs-q18",no:"Q18",category:"pipeline",categoryLabel:"パイプライン・分岐予測",lecture:"第9回",tag:"計算",question:"本講義の 4ステージ構成（F・D・E・W）のパイプラインで、**フォワーディングなし**の場合、5つの命令が**毎回すぐ直前の命令の結果レジスタを参照する（データ依存が連続する）**とき、5命令すべての完了までに何クロックかかるか。",options:["8 クロック","10 クロック","16 クロック","20 クロック"],answer:2,explanation:"第9回スライド（P.267）の計算例そのものです。直前命令の Wステージ終了後にレジスタ値が確定するため、第2〜第5命令はそれぞれ F のあと **2クロックずつストール** します。よって第1命令の4クロック＋後続4命令 $\\times$ 3クロックずつ $= 4 + 12 =$ **16クロック** です（1つおきに依存する場合は10クロック）。"},{id:"cs-q19",no:"Q19",category:"pipeline",categoryLabel:"パイプライン・分岐予測",lecture:"第9回",tag:"ひっかけ注意",question:"本講義の 4段パイプライン（F・D・E・W）におけるハザード解消法に関する記述として**誤っているもの**はどれか。",options:["Eステージの演算結果を転送するフォワーディングは、直後の命令だけでなく「2つ後の命令」にも適用する必要がある。","メモリアドレス加算器がDステージにある構成では、`add r1, r2, r3` の直後に `lw r4, dpl(r1)` が来ても E→E フォワーディングだけでは間に合わずストールする。","コンパイラが行う「命令スケジューリング」は、構造ハザードの解消に対しても効果が大きいソフトウェア的手法である。","4段パイプラインにおいて無条件分岐命令の分岐先決定を Wステージから Dステージに早めると、制御ハザードのストールが 3クロックから 0クロックになる。"],answer:3,explanation:"無条件分岐命令のアドレス確定を Dステージに早めても、Dステージ実行中に次の命令を誤ってF（フェッチ）してしまっているため、**1クロック分のストール**が残ります（3クロック → 1クロックに削減）。0クロックにするには「遅延分岐」や「完全一致する分岐予測」が必要です。A・B・Cはすべてスライドに明記された重要事項です。"},{id:"cs-q20",no:"Q20",category:"pipeline",categoryLabel:"パイプライン・分岐予測",lecture:"第9回",tag:"分岐予測",question:"動的な分岐予測（2ビット予測器および2レベル適応形予測器）の動作として**正しいもの**はどれか。",options:["BHT値が `01`（予測：分岐せず）のとき、実際に「分岐した（T）」場合でも BHT値は `01` のまま変化しない。","BHT値が `01`（予測：分岐せず）のとき、実際に「分岐した（T）」場合はパイプラインをフラッシュし、BHT値は `10`（予測：分岐する）へ更新される。","2レベル適応形予測器では、各分岐命令ごとの個別履歴のみを用い、他の分岐命令の履歴（大域履歴）は一切参照しない。","投機実行で分岐予測が外れた場合、Wステージの完了まで待ってからレジスタファイル上の計算結果を上書きして破棄する。"],answer:1,explanation:"本講義の2ビット飽和カウンタ（P.284–286）では、`01` で「分岐した（T）」場合は1回で即座に **`10`** へ遷移し、誤って実行中だった `F, D, E` の命令を**フラッシュ**します。また2レベル適応形予測器は「分岐命令ごとの履歴」と「全分岐の大域履歴」の**両方**を利用して90%超の成功率を出します。"},{id:"cs-q21",no:"Q21",category:"cache-vm",categoryLabel:"キャッシュ・仮想記憶",lecture:"第10回",tag:"方式比較",question:"キャッシュの書き込み方式（ライトスルー・ライトバック）および命令キャッシュに関する記述として**正しいもの**はどれか。",options:["ライトスルー方式ではストア命令実行のたびにキャッシュと主記憶の両方へ書き込むため高速なライトバッファを別途実装するが、命令キャッシュには書き戻し機構自体が不要である。","ライトバック方式ではストア命令の実行時に毎回主記憶へ書き込むため、キャッシュライン追い出し時の主記憶への書き戻しは不要である。","ライトスルー方式の方がライトバック方式よりもハードウェア実装が複雑であり、ライン追い出しが頻発した際にボトルネックとなりやすい。","データキャッシュでキャッシュミスが発生した場合でも、CPUはパイプラインを止めずに後続命令の実行を継続する。"],answer:0,explanation:"ライトスルー方式は毎回主記憶へもストアするため**ライトバッファ**を実装し、追出し時の書戻しは不要で実装が単純です（ライトバック方式は追出し時のみライン全体を書戻し、実装が複雑）。また**命令キャッシュは書込みが発生しないため書き戻し機構は不要**（P.318）であり、キャッシュミス時はパイプライン全体を止めてライン交換を行います。"},{id:"cs-q22",no:"Q22",category:"cache-vm",categoryLabel:"キャッシュ・仮想記憶",lecture:"第10回",tag:"計算・公式",question:"32ビットアドレス、容量 **32KB**（$2^{15}\\text{ B}$）、ラインサイズ **16B（4語）** の **2ウェイ・セットアソシアティブ形キャッシュ**における「タグ」と「インデックス」のビット数、および総命令数 $N$・クロック速度 $C$・ロード/ストア割合 $r_{ls}=0.3$・ミス率 $r_{miss}=0.05$・ストール時間 $t_{mstall}=20$ クロックのときの実行時間 $T_p$ の組み合わせとして**正しいもの**はどれか。",options:["タグ = 17ビット・インデックス = 11ビット、$T_p = 1.3 N / C$","タグ = 18ビット・インデックス = 10ビット、$T_p = 1.15 N / C$","タグ = 28ビット・インデックス = 0ビット、$T_p = 2.0 N / C$","タグ = 18ビット・インデックス = 10ビット、$T_p = 1.3 N / C$"],answer:3,explanation:"ライン内オフセットは $\\log_2(16) = 4$ bit、総ライン数 $L = 2^{15}/2^4 = 2^{11} = 2048$ です。2ウェイ（$A=2$）では $S = L/A = 1024 = 2^{10}$ より**インデックス 10ビット**、**タグ $= 32 - 10 - 4 =$ 18ビット**（P.313）となります（17/11はダイレクトマップ、28/0はフルアソシアティブ）。実行時間は $T_p = N(1 + r_{ls}\\cdot r_{miss}\\cdot t_{mstall})/C = N(1 + 0.3\\times 0.05\\times 20)/C =$ **$1.3 N / C$**（P.321）です。"},{id:"cs-q23",no:"Q23",category:"cache-vm",categoryLabel:"キャッシュ・仮想記憶",lecture:"第11回",tag:"ひっかけ注意",question:"ページング方式の仮想記憶・ページフォールト・TLB（Translation Lookaside Buffer）に関する記述として**誤っているもの**はどれか。",options:["ページテーブルの先頭物理アドレスを保持するページテーブルレジスタの値はプログラム（プロセス）ごとに決まり、ページテーブルはOSが管理するためユーザプログラムからの書き換えはできない。","二次記憶へのアクセス速度は極めて遅いため、仮想記憶の構成にはフルアソシアティブ形かつライトバック方式が用いられる。","ページテーブルの有効ビットが `0` のときに起こるページフォールトは、数クロックで完了するためOSを介さずCPUの専用ハードウェア回路のみで処理される。","TLBはページテーブル専用のフルアソシアティブ形キャッシュであり、そのタグの大きさは仮想ページアドレスの大きさに等しい。"],answer:2,explanation:"有効ビットが `0`（対象ページが主記憶に不在）で発生する**ページフォールト**は二次記憶アクセスを伴い非常に時間がかかるため、ハードウェアだけでなく**例外を発生させてOSの特権命令（ソフトウェア）でページイン／ページアウトとページテーブル更新を行います**（P.332）。A・B・Dはいずれも講義スライド通りの重要事項です。"},{id:"cs-q24",no:"Q24",category:"cache-vm",categoryLabel:"キャッシュ・仮想記憶",lecture:"第11回",tag:"表8.1・比較",question:"キャッシュとTLBを組み合わせたメモリアクセス機構、および「仮想メモリとキャッシュメモリの比較（表8.1）」に関する記述として**正しいもの**はどれか。",options:["並列形物理アドレスキャッシュは、TLB参照と同時にページ内オフセットをインデックスとしてキャッシュを引くため高速でエイリアスも生じないが、キャッシュサイズが制限される。","仮想アドレスキャッシュは、高速かつキャッシュサイズの制限がなく、複数の仮想アドレスが同一物理アドレスを指すエイリアス（別名）問題も一切発生しない。","直列形物理アドレスキャッシュは、3方式の中で語アクセスまでの時間が最も短いが、インデックスがページ内オフセットに制限される。","表8.1において、仮想メモリの制御方法は「ハードウェア主体（高速性を重視）」であり、キャッシュメモリの制御方法は「OS主体」である。"],answer:0,explanation:"**並列形物理アドレスキャッシュ**はページ内オフセットでキャッシュ探索をTLBと並列化するため高速・エイリアスなしですが、インデックス幅がページ内オフセットに縛られ容量制限があります（P.343）。仮想アドレスキャッシュは**エイリアスが発生**し、直列形は制限なしですが**遅い**です。また表8.1（P.351）の通り、仮想メモリ＝空間的増大・**OS主体**、キャッシュメモリ＝時間的高速化・**ハードウェア主体**です。"},{id:"cs-q25",no:"Q25",category:"ilp-ooo",categoryLabel:"並列処理・OoO",lecture:"第12回",tag:"比較・資源計算",question:"並列度 $P$ の並列パイプラインにおけるハードウェア要件、および VLIW とスーパスカラの比較として**誤っているもの**はどれか。",options:["並列度 $P$ のパイプラインでは、レジスタファイルに「読み出し用 $2P$ 個・書き込み用 $P$ 個」の合計 $3P$ ポートが必要となり、フォワーディングのマルチプレクサ規模は $P^2$ に増大する。","VLIWは1命令（100ビット以上）中に複数演算を詰め込みコンパイラが静的にハザードを解決するため制御ロジックが簡単になるが、プロセッサ構成に固定化され互換性・透過性が失われる。","スーパスカラは逐次形の機械語プログラムを入力とし、命令プリデコード段階でハードウェアが動的に依存関係を検出して並列実行するため、透過性と互換性が維持される。","VLIWは命令フィールドの無駄が一切生じず高いバイナリ互換性を持つのに対し、スーパスカラはコンパイラのみでハザードを検出するためハードウェアが極めて単純である。"],answer:3,explanation:"P.366の比較表の通り、**VLIW**は透過性・互換性が `×`・静的（コンパイラ）並列化・ハード簡単・制御遅延小・**命令フィールドの無駄「有」**（メモリ上で圧縮し解凍）、**スーパスカラ**は透過性・互換性が `○`・動的（ハードウェアのプリデコード）並列化・ハード複雑・制御遅延大・命令フィールドの無駄「無」であり、Dはすべて逆です。"},{id:"cs-q26",no:"Q26",category:"ilp-ooo",categoryLabel:"並列処理・OoO",lecture:"第12回",tag:"静的最適化",question:"コンパイラが行う静的最適化（ループアンローリング・ソフトウェアパイプライニング・トレーススケジューリング）に関する説明として**正しいもの**はどれか。",options:["トレーススケジューリングでは、実行確率の最も高い分岐パス上の基本ブロックを「トレース」として統合し分岐命令を超えた命令移動を行うが、トレース外へ分岐する入口には補正コード（ブックキーピング）を入れる。","ループアンローリングは、1周分のループ本体を細かく分割して分岐命令の数を増やすことで、制御ハザードの影響を軽減する手法である。","ソフトウェアパイプライニングは、同一ループ反復（イテレーション）の内部だけで命令を並べ替え、ループ間をまたぐ命令移動は一切行わない手法である。","基本ブロックとは、サブルーチンの先頭から終了命令まですべての分岐命令を内部に含んだプログラム単位のことである。"],answer:0,explanation:"**トレーススケジューリング**（P.375–377）は最頻パスの基本ブロック（ある分岐直後から次の分岐までの命令列）を統合して**トレース**とし、分岐を超えた命令移動とトレース外入口への補正コード（**ブックキーピング**）挿入を行います。ループアンローリングは複数周を1つにまとめて分岐命令を削減する手法、ソフトウェアパイプライニングは**ループ反復間にまたがって命令を移動**する手法です。"},{id:"cs-q27",no:"Q27",category:"ilp-ooo",categoryLabel:"並列処理・OoO",lecture:"第13回",tag:"依存関係",question:"アウトオブオーダ処理における3種類のデータ依存関係（フロー依存・逆依存・出力依存）と命令ウィンドウに関する記述として**正しいもの**はどれか。",options:["逆依存（WAR）および出力依存（WAW）は「真の依存関係」と呼ばれ、レジスタリネーミングを行っても解消できない。","レジスタリネーミングを行うことでレジスタ数不足に起因する逆依存（WAR）と出力依存（WAW）を解消でき、残るデータハザードは真の依存関係であるフロー依存（RAW）のみとなる。","命令Aが書き込んだ値を後続の命令Bが読み出す関係を「逆依存（WAR）」といい、命令Aが読み出したレジスタに後続の命令Bが書き込む関係を「フロー依存（RAW）」という。","各演算ユニットごとに配置する分散形命令ウィンドウ（リザベーションステーション）は、集中形に比べて動作が遅くなる代わりに全体の回路規模を小さくできる。"],answer:1,explanation:"命令Aが書いた値をBが読む**フロー依存（RAW）**が真の依存関係です。Aが読んだ後にBが書く**逆依存（WAR）**と、Aが書いた後にBがまた書く**出力依存（WAW）**はレジスタ不足による見かけ上の依存であり、**レジスタリネーミングで解消されてハザードはRAWだけになります**（P.392–393）。分散形（リザベーションステーション）は高速動作できる反面、全体の回路規模が大きくなります。"},{id:"cs-q28",no:"Q28",category:"ilp-ooo",categoryLabel:"並列処理・OoO",lecture:"第13回",tag:"リネーミング・性能",question:"ハードウェアによる動的レジスタリネーミング（マッピングテーブル・リオーダバッファ）およびプロセッサ性能指標に関する記述として**誤っているもの**はどれか。",options:["マッピングテーブル方式は、命令中の論理レジスタアドレスを多数の物理レジスタアドレスへ動的に対応付ける方式で、エントリ作成まではインオーダで処理されパイプラインステージが1つ増える。","リオーダバッファ（ROB）方式は、命令ごとのエントリ番号をレジスタアドレスの代わりに使ってWAR/WAWを防ぎ、リタイア（コミット）時に元のプログラム順通りにレジスタファイルへ移すことで実行順の乱れを回復する。","プロセッサの性能は「クロックあたりの平均実行命令数 $\\times$ クロック周波数」で表され、MIPSは1秒間に実行される命令数を百万（$10^6$）単位で表した指標である。","リオーダバッファ（ROB）方式では、演算が完了した命令から順不同のまま即座にレジスタファイル本体を上書きするため、例外発生時のプログラム順序整合性は失われる。"],answer:3,explanation:"リオーダバッファ（ROB）の核心は、演算完了がアウトオブオーダ（順不同）であっても、**リタイア（コミット）時に元のプログラム順番通りにROBからレジスタファイルへ書き戻すことで、例外やプログラムの見かけ上の整合性（実行順の乱れ）を回復する**点にあります（P.401, P.404）。"},{id:"cs-q29",no:"Q29",category:"io-exc",categoryLabel:"入出力・HDD・例外",lecture:"第14回",tag:"計算",question:"シーク時間が **$15\\text{ ms}$**、1トラックあたりの記憶容量が **$25,000\\text{ バイト}$**、回転数が **$6,000\\text{ rpm}$**（回／分）のハードディスクにおいて、**$5,000\\text{ バイト}$** のデータを読み取る場合の平均アクセス時間（オーバーヘッド無視）として**正しいもの**はどれか。",options:["$17\\text{ ms}$","$20\\text{ ms}$","$22\\text{ ms}$","$27\\text{ ms}$"],answer:2,explanation:"講義スライド（P.427–428）と同じ3ステップで求めます。①**シーク時間** $= 15\\text{ ms}$。②**サーチ時間（平均0.5回転）**：$6,000\\text{ rpm} = 100\\text{ 回/秒}$ より1回転は $10\\text{ ms}$、よって平均半回転は **$5\\text{ ms}$**。③**データ伝送時間**：転送速度 $= 25,000\\text{ B} / 10\\text{ ms} = 2,500\\text{ B/ms}$ より、$5,000\\text{ B}$ の転送は $5,000 / 2,500 =$ **$2\\text{ ms}$**。合計 $= 15 + 5 + 2 =$ **$22\\text{ ms}$** です。"},{id:"cs-q30",no:"Q30",category:"io-exc",categoryLabel:"入出力・HDD・例外",lecture:"第14回",tag:"周辺機器・バス",question:"周辺機器（TN型液晶ディスプレイ・磁気ディスク）およびバス・入出力起動方式に関する記述として**正しいもの**はどれか。",options:["TN型液晶ディスプレイでは、偏光方向を直交させた2枚の偏光フィルター間に90度ねじれた液晶を挟み、電圧OFFで光が通過し、電圧ONで液晶分子が直立して光を遮断するシャッター機能を利用する。","複数のアクセスアームが同時に指す同一半径トラックの集合を「クラスタ」と呼び、外周ほど分割数を減らす改良方式を「ゾーンビット記録方式」と呼ぶ。","CPUと周辺装置を接続するバスは複数回路からの同時出力が可能であり、周辺装置との通信はすべてCPUクロックに完全同期して行われる。","ポーリング方式は周辺装置からCPUへ割込み信号を送るため無駄な時間が一切なく、割込み方式はCPUが定期的に見回るため前処理と後処理が非常に軽い。"],answer:0,explanation:"TN型液晶は直交偏光板＋90度ねじれ液晶により「電圧OFF＝光通過、電圧ON＝分子直立で光遮断」のシャッター動作を行います（P.419）。同一半径トラックの集合は**シリンダ**（ゾーンビット記録は外周ほど分割数を増やし高密度化）、バスは**同時出力不可かつCPUクロックと非同期**（P.430）、Dはポーリングと割込みの説明が逆です。"},{id:"cs-q31",no:"Q31",category:"io-exc",categoryLabel:"入出力・HDD・例外",lecture:"第14回",tag:"割込み調停・DMA",question:"割込みの調停方式（アービタ・デイジーチェイン）およびデータ転送方式（メモリマップドI/O・DMA）に関する記述として**誤っているもの**はどれか。",options:["アービタ方式では、同一優先度の複数装置からの割込みをランダムアービタが乱数で選び、異なる優先度間はプライオリティエンコーダが優先度順に選択する。","デイジーチェイン方式はアービタを用いず、CPUからの割込み許可信号をCPUに近い装置から直列に順送りするため、優先度の高い装置が独占する場合がある。","メモリマップドI/Oは周辺装置にメモリアドレスを割り振ってロード／ストア命令で読み書きする方式であり、入出力専用命令方式と同様にCPUを利用したデータ転送である。","DMA転送では、1語を書き込むたびにCPUが介入してDMAC内のMARを1減らし、カウンタ（C）が最大値に達したところで転送を終了する。"],answer:3,explanation:"DMA転送（P.441）では、最初にCPUがDMACの **MAR（開始アドレス）** と **カウンタC（転送量）** を設定した後はCPUがバスアクセスをやめ、DMACがバス主導権を握って主記憶へ書き込むたびに **`MAR` を1増やし、`C` を1減らし、`C = 0` になったところで転送を終了**してバス制御をCPUへ返します。"},{id:"cs-q32",no:"Q32",category:"io-exc",categoryLabel:"入出力・HDD・例外",lecture:"第14回",tag:"例外処理",question:"例外処理の分類・マスクレジスタ・処理手順に関する記述として**正しいもの**はどれか。",options:["マスクレジスタの各ビットは例外の優先度に対応しており、ビットが `1` のときはその例外を受け付けず、そのセットはカーネルプログラムの特権命令でのみ可能である。","システムコール（トラップ）やページフォルトは「プログラム外割込み」に分類され、タイマ割込みや入出力要求は「命令実行による例外」に分類される。","CPUが例外を受け付けた際、実行中プログラムのPCやデータレジスタの退避は行わず、ユーザプログラム自身が直接例外処理を実行する。","複数の例外要因が重なって発生した場合、CPUは最も優先度の低い要因から順番にすべて同時に受け付ける。"],answer:0,explanation:"マスクレジスタ（P.444）は各ビットが優先度に対応し、**`1` のときは受け付けず、カーネルの特権命令のみセット可能**です。システムコールやページフォルトは「命令実行による例外」、タイマ割込み（プロセススイッチ等）や入出力要求は「プログラム外割込み」です。受付時は最高優先度を1つ選び、データレジスタ・PC・状態レジスタ等を退避してから割込みベクタ経由でカーネルを起動します。"}]}},bp=[{id:"electromagnetics",code:"01",name:"電磁気工学",enName:"ELECTROMAGNETICS",accent:"#7dd3fc",statusBadge:"EXAM READY · 過去問2年分 & ◎6大必出 & 4択12問",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-30 12 12)"/></svg>',shortDesc:"過去問2年分（2025・2024）× ノート全18ページ完全統合！0点・減点回避ルール、同軸回路L、◎波動方程式導出と4択12問で高得点を狙えます。",overview:"2025年度・2024年度 期末テスト過去問（生野先生）と授業ノート全18ページ・テキスト第9/10/12章・配布演習（#09・#11）を完全統合した試験得点特化ページです。2年連続出題の「マクスウェル4式・波動方程式導出・同軸往復回路 $L$・交流コンデンサ・太陽光/レーザ」を中心に、0点/減点回避ルールと全問途中式つき解説・直前4択12問を収録しています。",richContent:_p,lectures:[],glossary:[{term:"レンツの法則",desc:"誘導起電力（誘導電流）は、それを引き起こす磁束の変化を妨げる向きに生じるという法則（式の負号に対応）。"},{term:"ローレンツ力 F = q(E + v × B)",desc:"電場と磁場の中で運動する電荷に働く力。単極誘導やスイッチ付き回路の論述の出発点。"},{term:"自己・相互インダクタンス（L, M）",desc:"電流変化に対して自身または他方のコイルに生じる誘導起電力の比例定数。単位はヘンリー [H]。"},{term:"時定数 τ = L / R",desc:"RL回路の過渡現象で電流が定常値の約63.2%（1 - 1/e）に達する、または約36.8%（1/e）に減衰する時間。"},{term:"うず電流・表皮効果",desc:"変化磁場により導体内部に渦状に流れる誘導電流。高周波では内部で打ち消し合い表面付近に集中する。"},{term:"変位電流 I_d = ε₀ dΦ_E/dt",desc:"コンデンサ極板間など伝導電流のない空間で、電場の時間変化が磁場を生む働きを電流とみなしたもの。"},{term:"電磁波の波動方程式と光速 c = 1/√(ε₀μ₀)",desc:"真空中のマクスウェル方程式から導かれる波動方程式。有効数字4桁で 2.998×10⁸ m/s となり光速と一致。過去問では途中式が必須。"},{term:"ポインティング・ベクトル S = (E × B)/μ₀",desc:"電磁場が単位時間に単位面積を通って運ぶエネルギーの流れ [W/m²]。向きは電磁波の進行方向に一致する。"},{term:"電磁場のエネルギー保存則（連続の方程式）",desc:"ジュール熱がない空間で dU_em/dt + ∫ S·n dS = 0（微分形 ∂u_em/∂t + ∇·S = 0）が成り立つという法則。"},{term:"偏光と偏光板（U_e = U₀ cos²θ）",desc:"電磁波の電場振動方向の偏り。偏りのない自然光を偏光板に通すと透過エネルギー（強度）は半分（U₀/2）になる。"},{term:"同軸往復回路の内部インダクタンス（μ₁l / 8π）",desc:"内円柱導体（0 < r < a）では磁束が内側電流 r²/a² としか鎖交しないため部分鎖交磁束 Φ₁ = μ₁Il/(8π)（磁気エネルギーからは L₁ = μ₁l/(8π)）となる。"},{term:"ビオ・サバールの法則と磁気双極子磁場",desc:"軸上磁場 B = μ₀N₁Ia² / [2(a²+r²)^(3/2)] や、xz平面遠方点での Bx = (μ₀Ia²/4r³)(3xz/r²), Bz = (μ₀Ia²/4r³)(2 - 3x²/r²) の導出に用いる基礎法則。"}]},{id:"electronics",code:"02",name:"エレクトロニクスの基礎",enName:"FUNDAMENTALS OF ELECTRONICS",accent:"#93c5fd",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h5l3-5v10l-3-5"/><path d="M12 12h8"/><path d="M16 8v8"/></svg>',shortDesc:"半導体・ダイオード・トランジスタなど、電子デバイスの動作原理を基礎から補足します。",overview:"キャリア（電子・正孔）の振る舞いから、pn接合、ダイオード、トランジスタの増幅・スイッチング動作まで、電子回路の土台となる原理をまとめます。",lectures:[{number:"第1回",category:"explanation",categoryLabel:"本編解説",title:"半導体とキャリア（電子・正孔）の基礎",summary:"真性半導体と n型・p型半導体の違い、ドーピングの役割を整理します。",supplement:"価電子帯・伝導帯のエネルギーバンド図の見方や、なぜ不純物をわずかに混ぜるだけで電気伝導度が大きく変わるのかを補足していきます。"},{number:"補足",category:"supplement",categoryLabel:"発展・補足",title:"pn接合と空乏層のしくみ",summary:"ダイオードが電流を一方向だけに流す理由をステップごとに確認します。",supplement:"順方向バイアスと逆方向バイアスをかけたときの空乏層の幅の変化を、電流-電圧（I-V）特性と結びつけて理解するのがポイントです。"}],glossary:[{term:"正孔（ホール）",desc:"電子が抜けた穴を正の電荷を持つ粒子のようにみなしたもの。"},{term:"空乏層",desc:"pn接合の界面付近で自由キャリアがほとんど存在しなくなった領域。"},{term:"トランジスタ",desc:"微小な入力信号で大きな電流を制御し、増幅やスイッチングを行う能動素子。"}]},{id:"circuits",code:"03",name:"電気回路2",enName:"ELECTRIC CIRCUITS 2",accent:"#a5f3fc",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h3l2-5 3 10 3-10 2 5h7"/><circle cx="19" cy="12" r="2"/></svg>',shortDesc:"直流・交流回路の解析手法、フェーザ表示、過渡現象の解き方をステップ別に解説します。",overview:"オームの法則・キルヒホッフの法則を出発点に、テブナンの定理、複素数を用いた交流回路計算、RLC回路の過渡応答や周波数特性までを体系的に補足します。",lectures:[{number:"第1回",category:"explanation",categoryLabel:"本編解説",title:"キルヒホッフの法則と回路方程式",summary:"節点電流則（KCL）と閉路電圧則（KVL）の立て方のコツを整理します。",supplement:"複雑な回路でも迷わず立式できるように、基準節点の選び方やループ電流法の使い分けを具体例つきでまとめていきます。"},{number:"補足",category:"supplement",categoryLabel:"発展・補足",title:"交流回路とフェーザ表示のメリット",summary:"三角関数の微分・積分を複素数の四則演算に置き換える考え方を補足します。",supplement:"インダクタ（jωL）とキャパシタ（1/jωC）の位相の進み・遅れを複素平面上で視覚化すると、インピーダンス計算がスムーズになります。"}],glossary:[{term:"インピーダンス Z",desc:"交流回路における電流の流れにくさを複素数で表した量。"},{term:"フェーザ表示",desc:"正弦波交流の振幅と位相を複素ベクトルとして表現する手法。"},{term:"共振周波数",desc:"誘導性リアクタンスと容量性リアクタンスが打ち消し合う周波数。"}]},{id:"electrical-statistics",code:"04",name:"電気統計学",enName:"ELECTRICAL STATISTICS",accent:"#c4b5fd",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19h18"/><path d="M4 17c3 0 4.5-11 8-11s5 11 8 11"/><line x1="12" y1="6" x2="12" y2="19" stroke-dasharray="2 2"/></svg>',shortDesc:"確率分布・データ解析・推定や検定など、工学データの扱い方をわかりやすく補足します。",overview:"測定誤差の扱いや確率変数、正規分布・ポアソン分布などの主要分布、統計的推定・仮説検定まで、電気・電子工学で活きる統計の考え方を整理します。",lectures:[{number:"第1回",category:"explanation",categoryLabel:"本編解説",title:"記述統計とデータのばらつき",summary:"平均・分散・標準偏差の意味と、測定データの整理方法を確認します。",supplement:"標本分散で n ではなく n-1 で割る理由（不偏分散）など、授業中につまずきやすいポイントを具体例で補足していきます。"},{number:"補足",category:"supplement",categoryLabel:"発展・補足",title:"正規分布と標準化の考え方",summary:"異なる尺度のデータを標準正規分布へ変換して確率を読み取る手順を補足します。",supplement:"ノイズ解析や品質管理で頻繁に登場する「±1σ・±2σ・±3σ」の区間確率の感覚を身につけておくと実践で役立ちます。"}],glossary:[{term:"期待値・分散",desc:"確率変数の中心的な値（平均）と、そこからの散らばり具合を表す指標。"},{term:"中心極限定理",desc:"独立な確率変数の和が、サンプル数の増加に伴い正規分布に近づく定理。"},{term:"信頼区間",desc:"標本データから母集団の真のパラメータが含まれると推定される範囲。"}]},{id:"precision-machining",code:"05",name:"精密加工法",enName:"PRECISION MACHINING",accent:"#bae6fd",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1"/></svg>',shortDesc:"切削・研削・微細加工の原理と、高精度なものづくりを支える計測・誤差要因を補足します。",overview:"機械加工の基礎から、研削・研磨・放電加工・レーザー加工などの精密・微細加工技術、加工精度を左右する熱変形や振動要因までをわかりやすく整理します。",lectures:[{number:"第1回",category:"explanation",categoryLabel:"本編解説",title:"精密加工の分類と加工精度の指標",summary:"除去加工・付加加工・変形加工の違いと、寸法公差・表面粗さの基本を整理します。",supplement:"マイクロメートル（μm）やナノメートル（nm）オーダーの精度を実現するために、機械剛性や温度管理がなぜ重要なのかを補足します。"},{number:"補足",category:"supplement",categoryLabel:"発展・補足",title:"切削加工と研削・特殊加工の使い分け",summary:"加工対象（難削材・微細形状など）に応じた最適な加工法の選び方を補足します。",supplement:"工具摩耗やバリの発生メカニズム、放電加工・化学研磨などの非接触・微細加工の特徴を比較表で整理していく予定です。"}],glossary:[{term:"表面粗さ（Ra / Rz）",desc:"加工面の微細な凹凸の大きさを定量的に表す評価指標。"},{term:"寸法公差",desc:"設計寸法に対して許容される誤差の上限・下限の範囲。"},{term:"放電加工（EDM）",desc:"電極と工作物の間に微小な放電を発生させ、硬い金属も高精度に加工する手法。"}]},{id:"computer-system-1",code:"06",name:"コンピュータシステム1",enName:"COMPUTER SYSTEMS 1",accent:"#99f6e4",statusBadge:"EXAM READY · 全14回 & 4択32問",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/></svg>',shortDesc:"数値表現・論理回路・ISA・パイプライン・キャッシュ/仮想記憶・OoO・入出力まで、全14回資料と4択32問を完全収録。",overview:"第1回〜第14回の授業資料（全444スライド）をもとに、2の補数・IEEE 754・論理回路・命令セット（R/I/A型）・4段パイプライン・キャッシュと仮想記憶（TLB）・スーパスカラ/アウトオブオーダ処理・入出力（HDD計算・DMA・例外処理）までを体系的に解説し、即座に理解度を確認できる4択問題演習（全32問）を備えた試験対策ページです。",richContent:xp,lectures:[],glossary:[{term:"2の補数とオーバーフロー判定",desc:"全ビット反転＋1で負数を表す方式（8bitで -128〜+127）。MSBからの桁上がりは無視し、同符号加算でMSBが反転したときのみオーバーフロー。"},{term:"IEEE 754 と非正規化数",desc:"単精度は符号1・指数8（バイアス127）・仮数23bit。exp=0 の非正規化数は (-1)^s × 2^(-126) × (0.0 + frac) で表す。"},{term:"情報落ち・桁落ち",desc:"大小差が極端な加減算で小さい数が失われるのが「情報落ち」、ほぼ等しい数の減算で有効桁が激減するのが「桁落ち」。"},{term:"SRAM・DRAM と3ポートレジスタ",desc:"SRAM（4〜6Tr FF・高速・キャッシュ/レジスタ用）に対し、DRAM（1Tr+1C・要リフレッシュ・主記憶用）。レジスタファイルは読出2＋書込1の3ポート構成。"},{term:"R型・I型・A型命令とエンディアン",desc:"本講義の32bit命令3形式（j/jalはA型でR31に戻り番地保存、jrはR型）。Bigは上位バイトから、Littleは下位バイトから若い番地へ格納。"},{term:"4段パイプライン（F・D・E・W）",desc:"本講義独自の4段構成。Dステージにメモリアドレス加算があるため add 直後の lw（ベース参照）はフォワーディングのみでは間に合わず命令スケジューリングを併用。"},{term:"ライトスルーとライトバック",desc:"毎回主記憶へも書くライトスルー（ライトバッファ併用）と、ライン追出し時のみまとめて書戻すライトバック。命令キャッシュは書戻し機構不要。"},{term:"連想度（L = S × A）とLRU",desc:"総ライン数 L = セット数 S × 連想度 A（A=1がダイレクトマップ、S=1がフルアソシアティブ）。追出しには最も長く未使用のラインを選ぶLRU等を使う。"},{term:"TLB と並列形物理アドレスキャッシュ",desc:"TLBはページテーブル専用のフルアソシアティブキャッシュ。ページ内オフセットでキャッシュをTLBと並列探索することで高速かつエイリアスなしを実現。"},{term:"VLIW とスーパスカラ",desc:"コンパイラが静的に複数演算を長大命令へ束ねるVLIW（互換性×・ハード簡単）と、ハードがプリデコードで動的に並列発行するスーパスカラ（互換性○・ハード複雑）。"},{term:"レジスタリネーミングとROB",desc:"逆依存（WAR）と出力依存（WAW）を解消しRAWのみにする技術。リオーダバッファ（ROB）はOoO完了した結果をリタイア時に元の順序でコミットする。"},{term:"DMA とマスクレジスタ",desc:"DMACがCPUを介さず主記憶⇔周辺装置間を直接転送（1語ごとにMAR+1, C-1）。マスクレジスタはビット1で該当優先度の例外受付を禁止する（特権命令のみ変更可）。"}]},{id:"programming-practice-2",code:"07",name:"プログラミング実習2",enName:"PROGRAMMING PRACTICE 2",accent:"#86efac",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><polyline points="8 8 4 12 8 16"/><polyline points="16 8 20 12 16 16"/><line x1="13.5" y1="6" x2="10.5" y2="18"/></svg>',shortDesc:"実践的なプログラム設計・データ構造・デバッグの進め方をコード例とともに補足します。",overview:"関数分割や構造体・ポインタ・配列処理、アルゴリズムの実装、エラー原因の切り分け方まで、実習課題を進めるうえで役立つ実践的なポイントを解説・補足するページです。",lectures:[{number:"第1回",category:"explanation",categoryLabel:"本編解説",title:"プログラム設計と関数分割の基本",summary:"処理を小さな関数に整理し、読みやすく再利用しやすいコードを書くコツを整理します。",supplement:"引数と戻り値の設計方法や、変数のスコープ（有効範囲）を意識することで、バグの少ない実装ができるようになります。"},{number:"補足",category:"supplement",categoryLabel:"発展・補足",title:"つまずきやすいエラーとデバッグの進め方",summary:"コンパイルエラー・実行時エラーの読み取り方と、原因を特定する手順を補足します。",supplement:"エラーメッセージの行番号を確認する習慣や、途中経過の変数を出力して期待値と比較する切り分け手法をまとめていきます。"}],glossary:[{term:"スコープ（有効範囲）",desc:"変数や関数を参照できる範囲のこと。ローカル変数とグローバル変数の違いに注意。"},{term:"デバッグ",desc:"プログラムの不具合（バグ）の原因を特定し、正しく動作するように修正する作業。"},{term:"アルゴリズム",desc:"ある問題を解決するための計算手順や処理の流れを体系化したもの。"}]}],io={scatter:"01 // CONVERGENCE",sphere:"01 // LUMINOUS SPHERE",collapse:"02 // SINGULARITY",explode:"03 // EMERGENCE",whale:"04 // COMPLETE"},vp=document.getElementById("whale-canvas"),ro=document.getElementById("phase-label"),so=document.getElementById("intro-progress-fill"),Kr=document.getElementById("skip-btn"),tr=document.getElementById("subjects-grid"),yp=new gp(vp,{onPhaseChange(i){ro&&io[i]&&(ro.textContent=io[i])},onProgress(i){so&&(so.style.width=`${Math.round(i*100)}%`)},onIntroComplete(){document.body.classList.remove("intro-active")}});Kr==null||Kr.addEventListener("click",()=>{yp.skipToWhale()});const er=document.getElementById("mobile-menu-btn"),Qn=document.getElementById("mobile-drawer");if(er&&Qn){const i=()=>{Qn.hidden=!0,er.setAttribute("aria-expanded","false")};er.addEventListener("click",t=>{t.stopPropagation();const e=Qn.hidden;Qn.hidden=!e,er.setAttribute("aria-expanded",String(e))}),document.addEventListener("click",t=>{!Qn.hidden&&!t.target.closest(".mobile-nav-wrap")&&i()}),document.addEventListener("keydown",t=>{t.key==="Escape"&&!Qn.hidden&&i()})}const Mp=["subject-card--featured","subject-card--span2","subject-card--span2","subject-card--span2","subject-card--span2","subject-card--span3","subject-card--span3"],Sp=`
  <svg class="featured-art" viewBox="0 0 260 170" fill="none" aria-hidden="true">
    <path d="M20 85 C70 20, 190 20, 240 85" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 4" />
    <path d="M20 85 C85 45, 175 45, 240 85" stroke="currentColor" stroke-width="1" />
    <path d="M20 85 C70 150, 190 150, 240 85" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 4" />
    <path d="M20 85 C85 125, 175 125, 240 85" stroke="currentColor" stroke-width="1" />
    <circle cx="70" cy="85" r="5" fill="currentColor" opacity="0.7" />
    <circle cx="190" cy="85" r="5" fill="currentColor" opacity="0.7" />
  </svg>
`;if(tr){tr.innerHTML=bp.map((t,e)=>{const n=Mp[e]||"subject-card--span2",r=e===0;return`
      <a
        href="./subject.html?id=${encodeURIComponent(t.id)}"
        class="subject-card ${n}"
        style="--card-accent: ${t.accent}; transition-delay: ${Math.min(e*65,360)}ms;"
      >
        <span class="card-watermark" aria-hidden="true">${t.code}</span>
        ${r?Sp:""}
        <div class="subject-card-top">
          <div class="subject-badge-group">
            <span class="subject-icon" aria-hidden="true">${t.iconSvg||""}</span>
            <span class="subject-code">SUBJECT ${t.code}</span>
            ${t.statusBadge?`<span class="subject-status">${t.statusBadge}</span>`:""}
          </div>
          <span class="subject-en">${t.enName}</span>
        </div>
        <h3 class="subject-name">${t.name}</h3>
        <p class="subject-desc jp-text">${t.shortDesc}</p>
        <div class="subject-link-row">
          <span>この教科のページへ</span>
          <span class="subject-arrow" aria-hidden="true">→</span>
        </div>
      </a>
    `}).join(""),tr.querySelectorAll(".subject-card").forEach(t=>{t.addEventListener("pointermove",e=>{const n=t.getBoundingClientRect();t.style.setProperty("--mx",`${e.clientX-n.left}px`),t.style.setProperty("--my",`${e.clientY-n.top}px`)})});const i=tr.querySelectorAll(".subject-card");if("IntersectionObserver"in window){const t=new IntersectionObserver(e=>{e.forEach(n=>{n.isIntersecting&&(n.target.classList.add("is-visible"),t.unobserve(n.target))})},{threshold:.12});i.forEach(e=>t.observe(e))}else i.forEach(t=>t.classList.add("is-visible"))}
