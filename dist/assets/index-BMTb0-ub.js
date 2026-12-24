(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function e(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(r){if(r.ep)return;r.ep=!0;const a=e(r);fetch(r.href,a)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fa="174",jo=0,is=1,Ko=2,so=1,Qo=2,ei=3,xi=0,Se=1,Xe=2,ri=0,Qi=1,Ji=2,ns=3,rs=4,Jo=5,Ci=100,tl=101,el=102,il=103,nl=104,rl=200,al=201,sl=202,ol=203,jr=204,Kr=205,ll=206,cl=207,dl=208,fl=209,hl=210,ul=211,pl=212,ml=213,gl=214,Qr=0,Jr=1,ta=2,nn=3,ea=4,ia=5,na=6,ra=7,oo=0,_l=1,xl=2,_i=0,bl=1,$l=2,vl=3,lo=4,yl=5,Sl=6,Ml=7,co=300,rn=301,an=302,aa=303,sa=304,hr=306,oa=1e3,Li=1001,la=1002,Ve=1003,El=1004,Cn=1005,Ye=1006,_r=1007,Ii=1008,li=1009,fo=1010,ho=1011,$n=1012,ka=1013,Di=1014,ii=1015,ai=1016,Oa=1017,za=1018,sn=1020,uo=35902,po=1021,mo=1022,Oe=1023,go=1024,_o=1025,tn=1026,on=1027,xo=1028,Va=1029,bo=1030,Ha=1031,Ga=1033,ir=33776,nr=33777,rr=33778,ar=33779,ca=35840,da=35841,fa=35842,ha=35843,ua=36196,pa=37492,ma=37496,ga=37808,_a=37809,xa=37810,ba=37811,$a=37812,va=37813,ya=37814,Sa=37815,Ma=37816,Ea=37817,Ta=37818,wa=37819,Aa=37820,Ra=37821,sr=36492,Ca=36494,Pa=36495,$o=36283,La=36284,Ia=36285,Da=36286,Tl=3200,wl=3201,Al=0,Rl=1,gi="",Le="srgb",ln="srgb-linear",lr="linear",te="srgb",Ui=7680,as=519,Cl=512,Pl=513,Ll=514,vo=515,Il=516,Dl=517,Nl=518,Ul=519,ss=35044,os="300 es",ni=2e3,cr=2001;class fn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const r=i[t];if(r!==void 0){const a=r.indexOf(e);a!==-1&&r.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,t);t.target=null}}}const ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xr=Math.PI/180,Na=180/Math.PI;function vn(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ge[n&255]+ge[n>>8&255]+ge[n>>16&255]+ge[n>>24&255]+"-"+ge[t&255]+ge[t>>8&255]+"-"+ge[t>>16&15|64]+ge[t>>24&255]+"-"+ge[e&63|128]+ge[e>>8&255]+"-"+ge[e>>16&255]+ge[e>>24&255]+ge[i&255]+ge[i>>8&255]+ge[i>>16&255]+ge[i>>24&255]).toLowerCase()}function Vt(n,t,e){return Math.max(t,Math.min(e,n))}function Bl(n,t){return(n%t+t)%t}function br(n,t,e){return(1-e)*n+e*t}function pn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ye(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Ot{constructor(t=0,e=0){Ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Vt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),a=this.x-t.x,s=this.y-t.y;return this.x=a*i-s*r+t.x,this.y=a*r+s*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ut{constructor(t,e,i,r,a,s,o,l,c){Ut.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,a,s,o,l,c)}set(t,e,i,r,a,s,o,l,c){const f=this.elements;return f[0]=t,f[1]=r,f[2]=o,f[3]=e,f[4]=a,f[5]=l,f[6]=i,f[7]=s,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],f=i[4],h=i[7],u=i[2],m=i[5],x=i[8],$=r[0],p=r[3],d=r[6],T=r[1],M=r[4],y=r[7],I=r[2],C=r[5],w=r[8];return a[0]=s*$+o*T+l*I,a[3]=s*p+o*M+l*C,a[6]=s*d+o*y+l*w,a[1]=c*$+f*T+h*I,a[4]=c*p+f*M+h*C,a[7]=c*d+f*y+h*w,a[2]=u*$+m*T+x*I,a[5]=u*p+m*M+x*C,a[8]=u*d+m*y+x*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*s*f-e*o*c-i*a*f+i*o*l+r*a*c-r*s*l}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=f*s-o*c,u=o*l-f*a,m=c*a-s*l,x=e*h+i*u+r*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const $=1/x;return t[0]=h*$,t[1]=(r*c-f*i)*$,t[2]=(o*i-r*s)*$,t[3]=u*$,t[4]=(f*e-r*l)*$,t[5]=(r*a-o*e)*$,t[6]=m*$,t[7]=(i*l-c*e)*$,t[8]=(s*e-i*a)*$,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,a,s,o){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+t,-r*c,r*l,-r*(-c*s+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply($r.makeScale(t,e)),this}rotate(t){return this.premultiply($r.makeRotation(-t)),this}translate(t,e){return this.premultiply($r.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const $r=new Ut;function yo(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function dr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Fl(){const n=dr("canvas");return n.style.display="block",n}const ls={};function wi(n){n in ls||(ls[n]=!0,console.warn(n))}function kl(n,t,e){return new Promise(function(i,r){function a(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}function Ol(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function zl(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const cs=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ds=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vl(){const n={enabled:!0,workingColorSpace:ln,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===te&&(r.r=si(r.r),r.g=si(r.g),r.b=si(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===te&&(r.r=en(r.r),r.g=en(r.g),r.b=en(r.b))),r},fromWorkingColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},toWorkingColorSpace:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===gi?lr:this.spaces[r].transfer},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ln]:{primaries:t,whitePoint:i,transfer:lr,toXYZ:cs,fromXYZ:ds,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:i,transfer:te,toXYZ:cs,fromXYZ:ds,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),n}const Zt=Vl();function si(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function en(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Bi;class Hl{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Bi===void 0&&(Bi=dr("canvas")),Bi.width=t.width,Bi.height=t.height;const i=Bi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Bi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=dr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=si(a[s]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(si(e[i]/255)*255):e[i]=si(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Gl=0;class Wa{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gl++}),this.uuid=vn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(vr(r[s].image)):a.push(vr(r[s]))}else a=vr(r);i.url=a}return e||(t.images[this.uuid]=i),i}}function vr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Hl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Wl=0;class Me extends fn{constructor(t=Me.DEFAULT_IMAGE,e=Me.DEFAULT_MAPPING,i=Li,r=Li,a=Ye,s=Ii,o=Oe,l=li,c=Me.DEFAULT_ANISOTROPY,f=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wl++}),this.uuid=vn(),this.name="",this.source=new Wa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==co)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oa:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case la:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oa:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case la:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Me.DEFAULT_IMAGE=null;Me.DEFAULT_MAPPING=co;Me.DEFAULT_ANISOTROPY=1;class ae{constructor(t=0,e=0,i=0,r=1){ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,a=this.w,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*e+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*e+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*e+s[7]*i+s[11]*r+s[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,a;const l=t.elements,c=l[0],f=l[4],h=l[8],u=l[1],m=l[5],x=l[9],$=l[2],p=l[6],d=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-$)<.01&&Math.abs(x-p)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+$)<.1&&Math.abs(x+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,y=(m+1)/2,I=(d+1)/2,C=(f+u)/4,w=(h+$)/4,D=(x+p)/4;return M>y&&M>I?M<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(M),r=C/i,a=w/i):y>I?y<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(y),i=C/r,a=D/r):I<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(I),i=w/a,r=D/a),this.set(i,r,a,e),this}let T=Math.sqrt((p-x)*(p-x)+(h-$)*(h-$)+(u-f)*(u-f));return Math.abs(T)<.001&&(T=1),this.x=(p-x)/T,this.y=(h-$)/T,this.z=(u-f)/T,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this.w=Vt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this.w=Vt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ql extends fn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);const r={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new Me(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new Wa(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class He extends ql{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class So extends Me{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xl extends Me{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yn{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,a,s,o){let l=i[r+0],c=i[r+1],f=i[r+2],h=i[r+3];const u=a[s+0],m=a[s+1],x=a[s+2],$=a[s+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h;return}if(o===1){t[e+0]=u,t[e+1]=m,t[e+2]=x,t[e+3]=$;return}if(h!==$||l!==u||c!==m||f!==x){let p=1-o;const d=l*u+c*m+f*x+h*$,T=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){const I=Math.sqrt(M),C=Math.atan2(I,d*T);p=Math.sin(p*C)/I,o=Math.sin(o*C)/I}const y=o*T;if(l=l*p+u*y,c=c*p+m*y,f=f*p+x*y,h=h*p+$*y,p===1-o){const I=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=I,c*=I,f*=I,h*=I}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,r,a,s){const o=i[r],l=i[r+1],c=i[r+2],f=i[r+3],h=a[s],u=a[s+1],m=a[s+2],x=a[s+3];return t[e]=o*x+f*h+l*m-c*u,t[e+1]=l*x+f*u+c*h-o*m,t[e+2]=c*x+f*m+o*u-l*h,t[e+3]=f*x-o*h-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,a=t._z,s=t._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(r/2),h=o(a/2),u=l(i/2),m=l(r/2),x=l(a/2);switch(s){case"XYZ":this._x=u*f*h+c*m*x,this._y=c*m*h-u*f*x,this._z=c*f*x+u*m*h,this._w=c*f*h-u*m*x;break;case"YXZ":this._x=u*f*h+c*m*x,this._y=c*m*h-u*f*x,this._z=c*f*x-u*m*h,this._w=c*f*h+u*m*x;break;case"ZXY":this._x=u*f*h-c*m*x,this._y=c*m*h+u*f*x,this._z=c*f*x+u*m*h,this._w=c*f*h-u*m*x;break;case"ZYX":this._x=u*f*h-c*m*x,this._y=c*m*h+u*f*x,this._z=c*f*x-u*m*h,this._w=c*f*h+u*m*x;break;case"YZX":this._x=u*f*h+c*m*x,this._y=c*m*h+u*f*x,this._z=c*f*x-u*m*h,this._w=c*f*h-u*m*x;break;case"XZY":this._x=u*f*h-c*m*x,this._y=c*m*h-u*f*x,this._z=c*f*x+u*m*h,this._w=c*f*h+u*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],a=e[8],s=e[1],o=e[5],l=e[9],c=e[2],f=e[6],h=e[10],u=i+o+h;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(f-l)*m,this._y=(a-c)*m,this._z=(s-r)*m}else if(i>o&&i>h){const m=2*Math.sqrt(1+i-o-h);this._w=(f-l)/m,this._x=.25*m,this._y=(r+s)/m,this._z=(a+c)/m}else if(o>h){const m=2*Math.sqrt(1+o-i-h);this._w=(a-c)/m,this._x=(r+s)/m,this._y=.25*m,this._z=(l+f)/m}else{const m=2*Math.sqrt(1+h-i-o);this._w=(s-r)/m,this._x=(a+c)/m,this._y=(l+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,a=t._z,s=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=i*f+s*o+r*c-a*l,this._y=r*f+s*l+a*o-i*c,this._z=a*f+s*c+i*l-r*o,this._w=s*f-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,a=this._z,s=this._w;let o=s*t._w+i*t._x+r*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-e;return this._w=m*s+e*this._w,this._x=m*i+e*this._x,this._y=m*r+e*this._y,this._z=m*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,o),h=Math.sin((1-e)*f)/c,u=Math.sin(e*f)/c;return this._w=s*h+this._w*u,this._x=i*h+this._x*u,this._y=r*h+this._y*u,this._z=a*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,e=0,i=0){k.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fs.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fs.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*r,this.y=a[1]*e+a[4]*i+a[7]*r,this.z=a[2]*e+a[5]*i+a[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,a=t.elements,s=1/(a[3]*e+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*e+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*e+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,a=t.x,s=t.y,o=t.z,l=t.w,c=2*(s*r-o*i),f=2*(o*e-a*r),h=2*(a*i-s*e);return this.x=e+l*c+s*h-o*f,this.y=i+l*f+o*c-a*h,this.z=r+l*h+a*f-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*r,this.y=a[1]*e+a[5]*i+a[9]*r,this.z=a[2]*e+a[6]*i+a[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,a=t.z,s=e.x,o=e.y,l=e.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return yr.copy(this).projectOnVector(t),this.sub(yr)}reflect(t){return this.sub(yr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Vt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const yr=new k,fs=new yn;class Sn{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ue.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ue.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ue.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)t.isMesh===!0?t.getVertexPosition(s,Ue):Ue.fromBufferAttribute(a,s),Ue.applyMatrix4(t.matrixWorld),this.expandByPoint(Ue);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pn.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pn.copy(i.boundingBox)),Pn.applyMatrix4(t.matrixWorld),this.union(Pn)}const r=t.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ue),Ue.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mn),Ln.subVectors(this.max,mn),Fi.subVectors(t.a,mn),ki.subVectors(t.b,mn),Oi.subVectors(t.c,mn),di.subVectors(ki,Fi),fi.subVectors(Oi,ki),vi.subVectors(Fi,Oi);let e=[0,-di.z,di.y,0,-fi.z,fi.y,0,-vi.z,vi.y,di.z,0,-di.x,fi.z,0,-fi.x,vi.z,0,-vi.x,-di.y,di.x,0,-fi.y,fi.x,0,-vi.y,vi.x,0];return!Sr(e,Fi,ki,Oi,Ln)||(e=[1,0,0,0,1,0,0,0,1],!Sr(e,Fi,ki,Oi,Ln))?!1:(In.crossVectors(di,fi),e=[In.x,In.y,In.z],Sr(e,Fi,ki,Oi,Ln))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ue).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ue).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(je[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),je[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),je[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),je[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),je[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),je[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),je[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),je[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(je),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const je=[new k,new k,new k,new k,new k,new k,new k,new k],Ue=new k,Pn=new Sn,Fi=new k,ki=new k,Oi=new k,di=new k,fi=new k,vi=new k,mn=new k,Ln=new k,In=new k,yi=new k;function Sr(n,t,e,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){yi.fromArray(n,a);const o=r.x*Math.abs(yi.x)+r.y*Math.abs(yi.y)+r.z*Math.abs(yi.z),l=t.dot(yi),c=e.dot(yi),f=i.dot(yi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}const Yl=new Sn,gn=new k,Mr=new k;class ur{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Yl.setFromPoints(t).getCenter(i);let r=0;for(let a=0,s=t.length;a<s;a++)r=Math.max(r,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gn.subVectors(t,this.center);const e=gn.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(gn,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gn.copy(t.center).add(Mr)),this.expandByPoint(gn.copy(t.center).sub(Mr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ke=new k,Er=new k,Dn=new k,hi=new k,Tr=new k,Nn=new k,wr=new k;class Mo{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ke)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ke.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ke.copy(this.origin).addScaledVector(this.direction,e),Ke.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Er.copy(t).add(e).multiplyScalar(.5),Dn.copy(e).sub(t).normalize(),hi.copy(this.origin).sub(Er);const a=t.distanceTo(e)*.5,s=-this.direction.dot(Dn),o=hi.dot(this.direction),l=-hi.dot(Dn),c=hi.lengthSq(),f=Math.abs(1-s*s);let h,u,m,x;if(f>0)if(h=s*l-o,u=s*o-l,x=a*f,h>=0)if(u>=-x)if(u<=x){const $=1/f;h*=$,u*=$,m=h*(h+s*u+2*o)+u*(s*h+u+2*l)+c}else u=a,h=Math.max(0,-(s*u+o)),m=-h*h+u*(u+2*l)+c;else u=-a,h=Math.max(0,-(s*u+o)),m=-h*h+u*(u+2*l)+c;else u<=-x?(h=Math.max(0,-(-s*a+o)),u=h>0?-a:Math.min(Math.max(-a,-l),a),m=-h*h+u*(u+2*l)+c):u<=x?(h=0,u=Math.min(Math.max(-a,-l),a),m=u*(u+2*l)+c):(h=Math.max(0,-(s*a+o)),u=h>0?a:Math.min(Math.max(-a,-l),a),m=-h*h+u*(u+2*l)+c);else u=s>0?-a:a,h=Math.max(0,-(s*u+o)),m=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Er).addScaledVector(Dn,u),m}intersectSphere(t,e){Ke.subVectors(t.center,this.origin);const i=Ke.dot(this.direction),r=Ke.dot(Ke)-i*i,a=t.radius*t.radius;if(r>a)return null;const s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,a,s,o,l;const c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,r=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,r=(t.min.x-u.x)*c),f>=0?(a=(t.min.y-u.y)*f,s=(t.max.y-u.y)*f):(a=(t.max.y-u.y)*f,s=(t.min.y-u.y)*f),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Ke)!==null}intersectTriangle(t,e,i,r,a){Tr.subVectors(e,t),Nn.subVectors(i,t),wr.crossVectors(Tr,Nn);let s=this.direction.dot(wr),o;if(s>0){if(r)return null;o=1}else if(s<0)o=-1,s=-s;else return null;hi.subVectors(this.origin,t);const l=o*this.direction.dot(Nn.crossVectors(hi,Nn));if(l<0)return null;const c=o*this.direction.dot(Tr.cross(hi));if(c<0||l+c>s)return null;const f=-o*hi.dot(wr);return f<0?null:this.at(f/s,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class se{constructor(t,e,i,r,a,s,o,l,c,f,h,u,m,x,$,p){se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,a,s,o,l,c,f,h,u,m,x,$,p)}set(t,e,i,r,a,s,o,l,c,f,h,u,m,x,$,p){const d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=r,d[1]=a,d[5]=s,d[9]=o,d[13]=l,d[2]=c,d[6]=f,d[10]=h,d[14]=u,d[3]=m,d[7]=x,d[11]=$,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new se().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/zi.setFromMatrixColumn(t,0).length(),a=1/zi.setFromMatrixColumn(t,1).length(),s=1/zi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*s,e[9]=i[9]*s,e[10]=i[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,a=t.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(a),h=Math.sin(a);if(t.order==="XYZ"){const u=s*f,m=s*h,x=o*f,$=o*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=m+x*c,e[5]=u-$*c,e[9]=-o*l,e[2]=$-u*c,e[6]=x+m*c,e[10]=s*l}else if(t.order==="YXZ"){const u=l*f,m=l*h,x=c*f,$=c*h;e[0]=u+$*o,e[4]=x*o-m,e[8]=s*c,e[1]=s*h,e[5]=s*f,e[9]=-o,e[2]=m*o-x,e[6]=$+u*o,e[10]=s*l}else if(t.order==="ZXY"){const u=l*f,m=l*h,x=c*f,$=c*h;e[0]=u-$*o,e[4]=-s*h,e[8]=x+m*o,e[1]=m+x*o,e[5]=s*f,e[9]=$-u*o,e[2]=-s*c,e[6]=o,e[10]=s*l}else if(t.order==="ZYX"){const u=s*f,m=s*h,x=o*f,$=o*h;e[0]=l*f,e[4]=x*c-m,e[8]=u*c+$,e[1]=l*h,e[5]=$*c+u,e[9]=m*c-x,e[2]=-c,e[6]=o*l,e[10]=s*l}else if(t.order==="YZX"){const u=s*l,m=s*c,x=o*l,$=o*c;e[0]=l*f,e[4]=$-u*h,e[8]=x*h+m,e[1]=h,e[5]=s*f,e[9]=-o*f,e[2]=-c*f,e[6]=m*h+x,e[10]=u-$*h}else if(t.order==="XZY"){const u=s*l,m=s*c,x=o*l,$=o*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=u*h+$,e[5]=s*f,e[9]=m*h-x,e[2]=x*h-m,e[6]=o*f,e[10]=$*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zl,t,jl)}lookAt(t,e,i){const r=this.elements;return we.subVectors(t,e),we.lengthSq()===0&&(we.z=1),we.normalize(),ui.crossVectors(i,we),ui.lengthSq()===0&&(Math.abs(i.z)===1?we.x+=1e-4:we.z+=1e-4,we.normalize(),ui.crossVectors(i,we)),ui.normalize(),Un.crossVectors(we,ui),r[0]=ui.x,r[4]=Un.x,r[8]=we.x,r[1]=ui.y,r[5]=Un.y,r[9]=we.y,r[2]=ui.z,r[6]=Un.z,r[10]=we.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],f=i[1],h=i[5],u=i[9],m=i[13],x=i[2],$=i[6],p=i[10],d=i[14],T=i[3],M=i[7],y=i[11],I=i[15],C=r[0],w=r[4],D=r[8],v=r[12],b=r[1],A=r[5],W=r[9],V=r[13],Y=r[2],K=r[6],q=r[10],J=r[14],z=r[3],ot=r[7],B=r[11],tt=r[15];return a[0]=s*C+o*b+l*Y+c*z,a[4]=s*w+o*A+l*K+c*ot,a[8]=s*D+o*W+l*q+c*B,a[12]=s*v+o*V+l*J+c*tt,a[1]=f*C+h*b+u*Y+m*z,a[5]=f*w+h*A+u*K+m*ot,a[9]=f*D+h*W+u*q+m*B,a[13]=f*v+h*V+u*J+m*tt,a[2]=x*C+$*b+p*Y+d*z,a[6]=x*w+$*A+p*K+d*ot,a[10]=x*D+$*W+p*q+d*B,a[14]=x*v+$*V+p*J+d*tt,a[3]=T*C+M*b+y*Y+I*z,a[7]=T*w+M*A+y*K+I*ot,a[11]=T*D+M*W+y*q+I*B,a[15]=T*v+M*V+y*J+I*tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],a=t[12],s=t[1],o=t[5],l=t[9],c=t[13],f=t[2],h=t[6],u=t[10],m=t[14],x=t[3],$=t[7],p=t[11],d=t[15];return x*(+a*l*h-r*c*h-a*o*u+i*c*u+r*o*m-i*l*m)+$*(+e*l*m-e*c*u+a*s*u-r*s*m+r*c*f-a*l*f)+p*(+e*c*h-e*o*m-a*s*h+i*s*m+a*o*f-i*c*f)+d*(-r*o*f-e*l*h+e*o*u+r*s*h-i*s*u+i*l*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=t[9],u=t[10],m=t[11],x=t[12],$=t[13],p=t[14],d=t[15],T=h*p*c-$*u*c+$*l*m-o*p*m-h*l*d+o*u*d,M=x*u*c-f*p*c-x*l*m+s*p*m+f*l*d-s*u*d,y=f*$*c-x*h*c+x*o*m-s*$*m-f*o*d+s*h*d,I=x*h*l-f*$*l-x*o*u+s*$*u+f*o*p-s*h*p,C=e*T+i*M+r*y+a*I;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/C;return t[0]=T*w,t[1]=($*u*a-h*p*a-$*r*m+i*p*m+h*r*d-i*u*d)*w,t[2]=(o*p*a-$*l*a+$*r*c-i*p*c-o*r*d+i*l*d)*w,t[3]=(h*l*a-o*u*a-h*r*c+i*u*c+o*r*m-i*l*m)*w,t[4]=M*w,t[5]=(f*p*a-x*u*a+x*r*m-e*p*m-f*r*d+e*u*d)*w,t[6]=(x*l*a-s*p*a-x*r*c+e*p*c+s*r*d-e*l*d)*w,t[7]=(s*u*a-f*l*a+f*r*c-e*u*c-s*r*m+e*l*m)*w,t[8]=y*w,t[9]=(x*h*a-f*$*a-x*i*m+e*$*m+f*i*d-e*h*d)*w,t[10]=(s*$*a-x*o*a+x*i*c-e*$*c-s*i*d+e*o*d)*w,t[11]=(f*o*a-s*h*a-f*i*c+e*h*c+s*i*m-e*o*m)*w,t[12]=I*w,t[13]=(f*$*r-x*h*r+x*i*u-e*$*u-f*i*p+e*h*p)*w,t[14]=(x*o*r-s*$*r-x*i*l+e*$*l+s*i*p-e*o*p)*w,t[15]=(s*h*r-f*o*r+f*i*l-e*h*l-s*i*u+e*o*u)*w,this}scale(t){const e=this.elements,i=t.x,r=t.y,a=t.z;return e[0]*=i,e[4]*=r,e[8]*=a,e[1]*=i,e[5]*=r,e[9]*=a,e[2]*=i,e[6]*=r,e[10]*=a,e[3]*=i,e[7]*=r,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),a=1-i,s=t.x,o=t.y,l=t.z,c=a*s,f=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,f*o+i,f*l-r*s,0,c*l-r*o,f*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,a,s){return this.set(1,i,a,0,t,1,s,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,a=e._x,s=e._y,o=e._z,l=e._w,c=a+a,f=s+s,h=o+o,u=a*c,m=a*f,x=a*h,$=s*f,p=s*h,d=o*h,T=l*c,M=l*f,y=l*h,I=i.x,C=i.y,w=i.z;return r[0]=(1-($+d))*I,r[1]=(m+y)*I,r[2]=(x-M)*I,r[3]=0,r[4]=(m-y)*C,r[5]=(1-(u+d))*C,r[6]=(p+T)*C,r[7]=0,r[8]=(x+M)*w,r[9]=(p-T)*w,r[10]=(1-(u+$))*w,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let a=zi.set(r[0],r[1],r[2]).length();const s=zi.set(r[4],r[5],r[6]).length(),o=zi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),t.x=r[12],t.y=r[13],t.z=r[14],Be.copy(this);const c=1/a,f=1/s,h=1/o;return Be.elements[0]*=c,Be.elements[1]*=c,Be.elements[2]*=c,Be.elements[4]*=f,Be.elements[5]*=f,Be.elements[6]*=f,Be.elements[8]*=h,Be.elements[9]*=h,Be.elements[10]*=h,e.setFromRotationMatrix(Be),i.x=a,i.y=s,i.z=o,this}makePerspective(t,e,i,r,a,s,o=ni){const l=this.elements,c=2*a/(e-t),f=2*a/(i-r),h=(e+t)/(e-t),u=(i+r)/(i-r);let m,x;if(o===ni)m=-(s+a)/(s-a),x=-2*s*a/(s-a);else if(o===cr)m=-s/(s-a),x=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,a,s,o=ni){const l=this.elements,c=1/(e-t),f=1/(i-r),h=1/(s-a),u=(e+t)*c,m=(i+r)*f;let x,$;if(o===ni)x=(s+a)*h,$=-2*h;else if(o===cr)x=a*h,$=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=$,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const zi=new k,Be=new se,Zl=new k(0,0,0),jl=new k(1,1,1),ui=new k,Un=new k,we=new k,hs=new se,us=new yn;class ci{constructor(t=0,e=0,i=0,r=ci.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],f=r[9],h=r[2],u=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Vt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-f,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return hs.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hs,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return us.setFromEuler(this),this.setFromQuaternion(us,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ci.DEFAULT_ORDER="XYZ";class Eo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Kl=0;const ps=new k,Vi=new yn,Qe=new se,Bn=new k,_n=new k,Ql=new k,Jl=new yn,ms=new k(1,0,0),gs=new k(0,1,0),_s=new k(0,0,1),xs={type:"added"},tc={type:"removed"},Hi={type:"childadded",child:null},Ar={type:"childremoved",child:null};class Ee extends fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kl++}),this.uuid=vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ee.DEFAULT_UP.clone();const t=new k,e=new ci,i=new yn,r=new k(1,1,1);function a(){i.setFromEuler(e,!1)}function s(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new se},normalMatrix:{value:new Ut}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=Ee.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.premultiply(Vi),this}rotateX(t){return this.rotateOnAxis(ms,t)}rotateY(t){return this.rotateOnAxis(gs,t)}rotateZ(t){return this.rotateOnAxis(_s,t)}translateOnAxis(t,e){return ps.copy(t).applyQuaternion(this.quaternion),this.position.add(ps.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ms,t)}translateY(t){return this.translateOnAxis(gs,t)}translateZ(t){return this.translateOnAxis(_s,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qe.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Bn.copy(t):Bn.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),_n.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qe.lookAt(_n,Bn,this.up):Qe.lookAt(Bn,_n,this.up),this.quaternion.setFromRotationMatrix(Qe),r&&(Qe.extractRotation(r.matrixWorld),Vi.setFromRotationMatrix(Qe),this.quaternion.premultiply(Vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xs),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tc),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qe.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qe.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qe),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xs),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const s=this.children[i].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_n,t,Ql),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_n,Jl,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const h=l[c];a(t.shapes,h)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));r.material=o}else r.material=a(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(a(t.animations,l))}}if(e){const o=s(t.geometries),l=s(t.materials),c=s(t.textures),f=s(t.images),h=s(t.shapes),u=s(t.skeletons),m=s(t.animations),x=s(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),x.length>0&&(i.nodes=x)}return i.object=r,i;function s(o){const l=[];for(const c in o){const f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}Ee.DEFAULT_UP=new k(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fe=new k,Je=new k,Rr=new k,ti=new k,Gi=new k,Wi=new k,bs=new k,Cr=new k,Pr=new k,Lr=new k,Ir=new ae,Dr=new ae,Nr=new ae;class ke{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Fe.subVectors(t,e),r.cross(Fe);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(t,e,i,r,a){Fe.subVectors(r,e),Je.subVectors(i,e),Rr.subVectors(t,e);const s=Fe.dot(Fe),o=Fe.dot(Je),l=Fe.dot(Rr),c=Je.dot(Je),f=Je.dot(Rr),h=s*c-o*o;if(h===0)return a.set(0,0,0),null;const u=1/h,m=(c*l-o*f)*u,x=(s*f-o*l)*u;return a.set(1-m-x,x,m)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,i,r,a,s,o,l){return this.getBarycoord(t,e,i,r,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ti.x),l.addScaledVector(s,ti.y),l.addScaledVector(o,ti.z),l)}static getInterpolatedAttribute(t,e,i,r,a,s){return Ir.setScalar(0),Dr.setScalar(0),Nr.setScalar(0),Ir.fromBufferAttribute(t,e),Dr.fromBufferAttribute(t,i),Nr.fromBufferAttribute(t,r),s.setScalar(0),s.addScaledVector(Ir,a.x),s.addScaledVector(Dr,a.y),s.addScaledVector(Nr,a.z),s}static isFrontFacing(t,e,i,r){return Fe.subVectors(i,e),Je.subVectors(t,e),Fe.cross(Je).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fe.subVectors(this.c,this.b),Je.subVectors(this.a,this.b),Fe.cross(Je).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ke.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ke.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,a){return ke.getInterpolation(t,this.a,this.b,this.c,e,i,r,a)}containsPoint(t){return ke.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ke.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,a=this.c;let s,o;Gi.subVectors(r,i),Wi.subVectors(a,i),Cr.subVectors(t,i);const l=Gi.dot(Cr),c=Wi.dot(Cr);if(l<=0&&c<=0)return e.copy(i);Pr.subVectors(t,r);const f=Gi.dot(Pr),h=Wi.dot(Pr);if(f>=0&&h<=f)return e.copy(r);const u=l*h-f*c;if(u<=0&&l>=0&&f<=0)return s=l/(l-f),e.copy(i).addScaledVector(Gi,s);Lr.subVectors(t,a);const m=Gi.dot(Lr),x=Wi.dot(Lr);if(x>=0&&m<=x)return e.copy(a);const $=m*c-l*x;if($<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(i).addScaledVector(Wi,o);const p=f*x-m*h;if(p<=0&&h-f>=0&&m-x>=0)return bs.subVectors(a,r),o=(h-f)/(h-f+(m-x)),e.copy(r).addScaledVector(bs,o);const d=1/(p+$+u);return s=$*d,o=u*d,e.copy(i).addScaledVector(Gi,s).addScaledVector(Wi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const To={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Fn={h:0,s:0,l:0};function Ur(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Gt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,r=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Zt.toWorkingColorSpace(this,r),this}setHSL(t,e,i,r=Zt.workingColorSpace){if(t=Bl(t,1),e=Vt(e,0,1),i=Vt(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,s=2*i-a;this.r=Ur(s,a,t+1/3),this.g=Ur(s,a,t),this.b=Ur(s,a,t-1/3)}return Zt.toWorkingColorSpace(this,r),this}setStyle(t,e=Le){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){const i=To[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}copyLinearToSRGB(t){return this.r=en(t.r),this.g=en(t.g),this.b=en(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return Zt.fromWorkingColorSpace(_e.copy(this),t),Math.round(Vt(_e.r*255,0,255))*65536+Math.round(Vt(_e.g*255,0,255))*256+Math.round(Vt(_e.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(_e.copy(this),e);const i=_e.r,r=_e.g,a=_e.b,s=Math.max(i,r,a),o=Math.min(i,r,a);let l,c;const f=(o+s)/2;if(o===s)l=0,c=0;else{const h=s-o;switch(c=f<=.5?h/(s+o):h/(2-s-o),s){case i:l=(r-a)/h+(r<a?6:0);break;case r:l=(a-i)/h+2;break;case a:l=(i-r)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(_e.copy(this),e),t.r=_e.r,t.g=_e.g,t.b=_e.b,t}getStyle(t=Le){Zt.fromWorkingColorSpace(_e.copy(this),t);const e=_e.r,i=_e.g,r=_e.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL(Fn);const i=br(pi.h,Fn.h,e),r=br(pi.s,Fn.s,e),a=br(pi.l,Fn.l,e);return this.setHSL(i,r,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*r,this.g=a[1]*e+a[4]*i+a[7]*r,this.b=a[2]*e+a[5]*i+a[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _e=new Gt;Gt.NAMES=To;let ec=0;class Mn extends fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ec++}),this.uuid=vn(),this.name="",this.type="Material",this.blending=Qi,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jr,this.blendDst=Kr,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=nn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=as,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qi&&(i.blending=this.blending),this.side!==xi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==jr&&(i.blendSrc=this.blendSrc),this.blendDst!==Kr&&(i.blendDst=this.blendDst),this.blendEquation!==Ci&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==nn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==as&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){const s=[];for(const o in a){const l=a[o];delete l.metadata,s.push(l)}return s}if(e){const a=r(t.textures),s=r(t.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class qa extends Mn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const le=new k,kn=new Ot;let ic=0;class pe{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ic++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ss,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)kn.fromBufferAttribute(this,e),kn.applyMatrix3(t),this.setXY(e,kn.x,kn.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)le.fromBufferAttribute(this,e),le.applyMatrix3(t),this.setXYZ(e,le.x,le.y,le.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)le.fromBufferAttribute(this,e),le.applyMatrix4(t),this.setXYZ(e,le.x,le.y,le.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)le.fromBufferAttribute(this,e),le.applyNormalMatrix(t),this.setXYZ(e,le.x,le.y,le.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)le.fromBufferAttribute(this,e),le.transformDirection(t),this.setXYZ(e,le.x,le.y,le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=pn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ye(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),r=ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,a){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),r=ye(r,this.array),a=ye(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ss&&(t.usage=this.usage),t}}class wo extends pe{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Ao extends pe{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class oi extends pe{constructor(t,e,i){super(new Float32Array(t),e,i)}}let nc=0;const Pe=new se,Br=new Ee,qi=new k,Ae=new Sn,xn=new Sn,he=new k;class Ge extends fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nc++}),this.uuid=vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yo(t)?Ao:wo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Ut().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pe.makeRotationFromQuaternion(t),this.applyMatrix4(Pe),this}rotateX(t){return Pe.makeRotationX(t),this.applyMatrix4(Pe),this}rotateY(t){return Pe.makeRotationY(t),this.applyMatrix4(Pe),this}rotateZ(t){return Pe.makeRotationZ(t),this.applyMatrix4(Pe),this}translate(t,e,i){return Pe.makeTranslation(t,e,i),this.applyMatrix4(Pe),this}scale(t,e,i){return Pe.makeScale(t,e,i),this.applyMatrix4(Pe),this}lookAt(t){return Br.lookAt(t),Br.updateMatrix(),this.applyMatrix4(Br.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let r=0,a=t.length;r<a;r++){const s=t[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new oi(i,3))}else{const i=Math.min(t.length,e.count);for(let r=0;r<i;r++){const a=t[r];e.setXYZ(r,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const a=e[i];Ae.setFromBufferAttribute(a),this.morphTargetsRelative?(he.addVectors(this.boundingBox.min,Ae.min),this.boundingBox.expandByPoint(he),he.addVectors(this.boundingBox.max,Ae.max),this.boundingBox.expandByPoint(he)):(this.boundingBox.expandByPoint(Ae.min),this.boundingBox.expandByPoint(Ae.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ur);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const i=this.boundingSphere.center;if(Ae.setFromBufferAttribute(t),e)for(let a=0,s=e.length;a<s;a++){const o=e[a];xn.setFromBufferAttribute(o),this.morphTargetsRelative?(he.addVectors(Ae.min,xn.min),Ae.expandByPoint(he),he.addVectors(Ae.max,xn.max),Ae.expandByPoint(he)):(Ae.expandByPoint(xn.min),Ae.expandByPoint(xn.max))}Ae.getCenter(i);let r=0;for(let a=0,s=t.count;a<s;a++)he.fromBufferAttribute(t,a),r=Math.max(r,i.distanceToSquared(he));if(e)for(let a=0,s=e.length;a<s;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)he.fromBufferAttribute(o,c),l&&(qi.fromBufferAttribute(t,c),he.add(qi)),r=Math.max(r,i.distanceToSquared(he))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,r=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pe(new Float32Array(4*i.count),4));const s=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<i.count;D++)o[D]=new k,l[D]=new k;const c=new k,f=new k,h=new k,u=new Ot,m=new Ot,x=new Ot,$=new k,p=new k;function d(D,v,b){c.fromBufferAttribute(i,D),f.fromBufferAttribute(i,v),h.fromBufferAttribute(i,b),u.fromBufferAttribute(a,D),m.fromBufferAttribute(a,v),x.fromBufferAttribute(a,b),f.sub(c),h.sub(c),m.sub(u),x.sub(u);const A=1/(m.x*x.y-x.x*m.y);isFinite(A)&&($.copy(f).multiplyScalar(x.y).addScaledVector(h,-m.y).multiplyScalar(A),p.copy(h).multiplyScalar(m.x).addScaledVector(f,-x.x).multiplyScalar(A),o[D].add($),o[v].add($),o[b].add($),l[D].add(p),l[v].add(p),l[b].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let D=0,v=T.length;D<v;++D){const b=T[D],A=b.start,W=b.count;for(let V=A,Y=A+W;V<Y;V+=3)d(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const M=new k,y=new k,I=new k,C=new k;function w(D){I.fromBufferAttribute(r,D),C.copy(I);const v=o[D];M.copy(v),M.sub(I.multiplyScalar(I.dot(v))).normalize(),y.crossVectors(C,v);const A=y.dot(l[D])<0?-1:1;s.setXYZW(D,M.x,M.y,M.z,A)}for(let D=0,v=T.length;D<v;++D){const b=T[D],A=b.start,W=b.count;for(let V=A,Y=A+W;V<Y;V+=3)w(t.getX(V+0)),w(t.getX(V+1)),w(t.getX(V+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);const r=new k,a=new k,s=new k,o=new k,l=new k,c=new k,f=new k,h=new k;if(t)for(let u=0,m=t.count;u<m;u+=3){const x=t.getX(u+0),$=t.getX(u+1),p=t.getX(u+2);r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,$),s.fromBufferAttribute(e,p),f.subVectors(s,a),h.subVectors(r,a),f.cross(h),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,$),c.fromBufferAttribute(i,p),o.add(f),l.add(f),c.add(f),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ($,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)r.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),s.fromBufferAttribute(e,u+2),f.subVectors(s,a),h.subVectors(r,a),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)he.fromBufferAttribute(t,e),he.normalize(),t.setXYZ(e,he.x,he.y,he.z)}toNonIndexed(){function t(o,l){const c=o.array,f=o.itemSize,h=o.normalized,u=new c.constructor(l.length*f);let m=0,x=0;for(let $=0,p=l.length;$<p;$++){o.isInterleavedBufferAttribute?m=l[$]*o.data.stride+o.offset:m=l[$]*f;for(let d=0;d<f;d++)u[x++]=c[m++]}return new pe(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ge,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=t(l,i);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let f=0,h=c.length;f<h;f++){const u=c[f],m=t(u,i);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,l=s.length;o<l;o++){const c=s[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){const m=c[h];f.push(m.toJSON(t.data))}f.length>0&&(r[l]=f,a=!0)}a&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const r=t.attributes;for(const c in r){const f=r[c];this.setAttribute(c,f.clone(e))}const a=t.morphAttributes;for(const c in a){const f=[],h=a[c];for(let u=0,m=h.length;u<m;u++)f.push(h[u].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;const s=t.groups;for(let c=0,f=s.length;c<f;c++){const h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $s=new se,Si=new Mo,On=new ur,vs=new k,zn=new k,Vn=new k,Hn=new k,Fr=new k,Gn=new k,ys=new k,Wn=new k;class ze extends Ee{constructor(t=new Ge,e=new qa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(a&&o){Gn.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const f=o[l],h=a[l];f!==0&&(Fr.fromBufferAttribute(h,t),s?Gn.addScaledVector(Fr,f):Gn.addScaledVector(Fr.sub(e),f))}e.add(Gn)}return e}raycast(t,e){const i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),On.copy(i.boundingSphere),On.applyMatrix4(a),Si.copy(t.ray).recast(t.near),!(On.containsPoint(Si.origin)===!1&&(Si.intersectSphere(On,vs)===null||Si.origin.distanceToSquared(vs)>(t.far-t.near)**2))&&($s.copy(a).invert(),Si.copy(t.ray).applyMatrix4($s),!(i.boundingBox!==null&&Si.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Si)))}_computeIntersections(t,e,i){let r;const a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,f=a.attributes.uv1,h=a.attributes.normal,u=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(s))for(let x=0,$=u.length;x<$;x++){const p=u[x],d=s[p.materialIndex],T=Math.max(p.start,m.start),M=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let y=T,I=M;y<I;y+=3){const C=o.getX(y),w=o.getX(y+1),D=o.getX(y+2);r=qn(this,d,t,i,c,f,h,C,w,D),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{const x=Math.max(0,m.start),$=Math.min(o.count,m.start+m.count);for(let p=x,d=$;p<d;p+=3){const T=o.getX(p),M=o.getX(p+1),y=o.getX(p+2);r=qn(this,s,t,i,c,f,h,T,M,y),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let x=0,$=u.length;x<$;x++){const p=u[x],d=s[p.materialIndex],T=Math.max(p.start,m.start),M=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let y=T,I=M;y<I;y+=3){const C=y,w=y+1,D=y+2;r=qn(this,d,t,i,c,f,h,C,w,D),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{const x=Math.max(0,m.start),$=Math.min(l.count,m.start+m.count);for(let p=x,d=$;p<d;p+=3){const T=p,M=p+1,y=p+2;r=qn(this,s,t,i,c,f,h,T,M,y),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}}}function rc(n,t,e,i,r,a,s,o){let l;if(t.side===Se?l=i.intersectTriangle(s,a,r,!0,o):l=i.intersectTriangle(r,a,s,t.side===xi,o),l===null)return null;Wn.copy(o),Wn.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Wn);return c<e.near||c>e.far?null:{distance:c,point:Wn.clone(),object:n}}function qn(n,t,e,i,r,a,s,o,l,c){n.getVertexPosition(o,zn),n.getVertexPosition(l,Vn),n.getVertexPosition(c,Hn);const f=rc(n,t,e,i,zn,Vn,Hn,ys);if(f){const h=new k;ke.getBarycoord(ys,zn,Vn,Hn,h),r&&(f.uv=ke.getInterpolatedAttribute(r,o,l,c,h,new Ot)),a&&(f.uv1=ke.getInterpolatedAttribute(a,o,l,c,h,new Ot)),s&&(f.normal=ke.getInterpolatedAttribute(s,o,l,c,h,new k),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new k,materialIndex:0};ke.getNormal(zn,Vn,Hn,u.normal),f.face=u,f.barycoord=h}return f}class En extends Ge{constructor(t=1,e=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};const o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);const l=[],c=[],f=[],h=[];let u=0,m=0;x("z","y","x",-1,-1,i,e,t,s,a,0),x("z","y","x",1,-1,i,e,-t,s,a,1),x("x","z","y",1,1,t,i,e,r,s,2),x("x","z","y",1,-1,t,i,-e,r,s,3),x("x","y","z",1,-1,t,e,i,r,a,4),x("x","y","z",-1,-1,t,e,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new oi(c,3)),this.setAttribute("normal",new oi(f,3)),this.setAttribute("uv",new oi(h,2));function x($,p,d,T,M,y,I,C,w,D,v){const b=y/w,A=I/D,W=y/2,V=I/2,Y=C/2,K=w+1,q=D+1;let J=0,z=0;const ot=new k;for(let B=0;B<q;B++){const tt=B*A-V;for(let nt=0;nt<K;nt++){const st=nt*b-W;ot[$]=st*T,ot[p]=tt*M,ot[d]=Y,c.push(ot.x,ot.y,ot.z),ot[$]=0,ot[p]=0,ot[d]=C>0?1:-1,f.push(ot.x,ot.y,ot.z),h.push(nt/w),h.push(1-B/D),J+=1}}for(let B=0;B<D;B++)for(let tt=0;tt<w;tt++){const nt=u+tt+K*B,st=u+tt+K*(B+1),N=u+(tt+1)+K*(B+1),H=u+(tt+1)+K*B;l.push(nt,st,H),l.push(st,N,H),z+=6}o.addGroup(m,z,v),m+=z,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new En(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function cn(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function $e(n){const t={};for(let e=0;e<n.length;e++){const i=cn(n[e]);for(const r in i)t[r]=i[r]}return t}function ac(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ro(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const fr={clone:cn,merge:$e};var sc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,oc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xe extends Mn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sc,this.fragmentShader=oc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cn(t.uniforms),this.uniformsGroups=ac(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?e.uniforms[r]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[r]={type:"m4",value:s.toArray()}:e.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Co extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=ni}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const mi=new k,Ss=new Ot,Ms=new Ot;class Ie extends Co{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Na*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Na*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,Ss,Ms),e.subVectors(Ms,Ss)}setViewOffset(t,e,i,r,a,s){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(xr*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,a=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,e-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Xi=-90,Yi=1;class lc extends Ee{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ie(Xi,Yi,t,e);r.layers=this.layers,this.add(r);const a=new Ie(Xi,Yi,t,e);a.layers=this.layers,this.add(a);const s=new Ie(Xi,Yi,t,e);s.layers=this.layers,this.add(s);const o=new Ie(Xi,Yi,t,e);o.layers=this.layers,this.add(o);const l=new Ie(Xi,Yi,t,e);l.layers=this.layers,this.add(l);const c=new Ie(Xi,Yi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,a,s,o,l]=e;for(const c of e)this.remove(c);if(t===ni)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===cr)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,s,o,l,c,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const $=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,a),t.setRenderTarget(i,1,r),t.render(e,s),t.setRenderTarget(i,2,r),t.render(e,o),t.setRenderTarget(i,3,r),t.render(e,l),t.setRenderTarget(i,4,r),t.render(e,c),i.texture.generateMipmaps=$,t.setRenderTarget(i,5,r),t.render(e,f),t.setRenderTarget(h,u,m),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class Po extends Me{constructor(t,e,i,r,a,s,o,l,c,f){t=t!==void 0?t:[],e=e!==void 0?e:rn,super(t,e,i,r,a,s,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class cc extends He{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Po(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ye}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new En(5,5,5),a=new xe({name:"CubemapFromEquirect",uniforms:cn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Se,blending:ri});a.uniforms.tEquirect.value=e;const s=new ze(r,a),o=e.minFilter;return e.minFilter===Ii&&(e.minFilter=Ye),new lc(1,10,this).update(t,s),e.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(t,e,i,r){const a=t.getRenderTarget();for(let s=0;s<6;s++)t.setRenderTarget(this,s),t.clear(e,i,r);t.setRenderTarget(a)}}class Xn extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}}const dc={type:"move"};class kr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,a=null,s=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){s=!0;for(const $ of t.hand.values()){const p=e.getJointPose($,i),d=this._getHandJoint(c,$);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),m=.02,x=.005;c.inputState.pinching&&u>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dc)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Xn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Xa{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Gt(t),this.density=e}clone(){return new Xa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class fc extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Or=new k,hc=new k,uc=new Ut;class Ai{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=Or.subVectors(i,e).cross(hc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Or),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||uc.getNormalMatrix(t),r=this.coplanarPoint(Or).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mi=new ur,Yn=new k;class Lo{constructor(t=new Ai,e=new Ai,i=new Ai,r=new Ai,a=new Ai,s=new Ai){this.planes=[t,e,i,r,a,s]}set(t,e,i,r,a,s){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ni){const i=this.planes,r=t.elements,a=r[0],s=r[1],o=r[2],l=r[3],c=r[4],f=r[5],h=r[6],u=r[7],m=r[8],x=r[9],$=r[10],p=r[11],d=r[12],T=r[13],M=r[14],y=r[15];if(i[0].setComponents(l-a,u-c,p-m,y-d).normalize(),i[1].setComponents(l+a,u+c,p+m,y+d).normalize(),i[2].setComponents(l+s,u+f,p+x,y+T).normalize(),i[3].setComponents(l-s,u-f,p-x,y-T).normalize(),i[4].setComponents(l-o,u-h,p-$,y-M).normalize(),e===ni)i[5].setComponents(l+o,u+h,p+$,y+M).normalize();else if(e===cr)i[5].setComponents(o,h,$,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(t){return Mi.center.set(0,0,0),Mi.radius=.7071067811865476,Mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(Yn.x=r.normal.x>0?t.max.x:t.min.x,Yn.y=r.normal.y>0?t.max.y:t.min.y,Yn.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Yn)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Io extends Mn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Es=new se,Ua=new Mo,Zn=new ur,jn=new k;class Ts extends Ee{constructor(t=new Ge,e=new Io){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,r=this.matrixWorld,a=t.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zn.copy(i.boundingSphere),Zn.applyMatrix4(r),Zn.radius+=a,t.ray.intersectsSphere(Zn)===!1)return;Es.copy(r).invert(),Ua.copy(t.ray).applyMatrix4(Es);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const u=Math.max(0,s.start),m=Math.min(c.count,s.start+s.count);for(let x=u,$=m;x<$;x++){const p=c.getX(x);jn.fromBufferAttribute(h,p),ws(jn,p,l,r,t,e,this)}}else{const u=Math.max(0,s.start),m=Math.min(h.count,s.start+s.count);for(let x=u,$=m;x<$;x++)jn.fromBufferAttribute(h,x),ws(jn,x,l,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function ws(n,t,e,i,r,a,s){const o=Ua.distanceSqToPoint(n);if(o<e){const l=new k;Ua.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}class Do extends Me{constructor(t,e,i,r,a,s,o,l,c,f=tn){if(f!==tn&&f!==on)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===tn&&(i=Di),i===void 0&&f===on&&(i=sn),super(null,r,a,s,o,l,f,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ve,this.minFilter=l!==void 0?l:Ve,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Wa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Tn extends Ge{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const a=t/2,s=e/2,o=Math.floor(i),l=Math.floor(r),c=o+1,f=l+1,h=t/o,u=e/l,m=[],x=[],$=[],p=[];for(let d=0;d<f;d++){const T=d*u-s;for(let M=0;M<c;M++){const y=M*h-a;x.push(y,-T,0),$.push(0,0,1),p.push(M/o),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let T=0;T<o;T++){const M=T+c*d,y=T+c*(d+1),I=T+1+c*(d+1),C=T+1+c*d;m.push(M,y,C),m.push(y,I,C)}this.setIndex(m),this.setAttribute("position",new oi(x,3)),this.setAttribute("normal",new oi($,3)),this.setAttribute("uv",new oi(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tn(t.width,t.height,t.widthSegments,t.heightSegments)}}class pc extends Mn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class mc extends Mn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class No extends Co{constructor(t=-1,e=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=i-t,s=i+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class gc extends Ie{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class Uo{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=As(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=As();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function As(){return performance.now()}function Rs(n,t,e,i){const r=_c(i);switch(e){case po:return n*t;case go:return n*t;case _o:return n*t*2;case xo:return n*t/r.components*r.byteLength;case Va:return n*t/r.components*r.byteLength;case bo:return n*t*2/r.components*r.byteLength;case Ha:return n*t*2/r.components*r.byteLength;case mo:return n*t*3/r.components*r.byteLength;case Oe:return n*t*4/r.components*r.byteLength;case Ga:return n*t*4/r.components*r.byteLength;case ir:case nr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case rr:case ar:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case da:case ha:return Math.max(n,16)*Math.max(t,8)/4;case ca:case fa:return Math.max(n,8)*Math.max(t,8)/2;case ua:case pa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ma:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ga:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _a:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case xa:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ba:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case $a:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case va:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ya:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Sa:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ma:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ta:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case wa:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Aa:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ra:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case sr:case Ca:case Pa:return Math.ceil(n/4)*Math.ceil(t/4)*16;case $o:case La:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ia:case Da:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _c(n){switch(n){case li:case fo:return{byteLength:1,components:1};case $n:case ho:case ai:return{byteLength:2,components:1};case Oa:case za:return{byteLength:2,components:4};case Di:case ka:case ii:return{byteLength:4,components:1};case uo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fa);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Bo(){let n=null,t=!1,e=null,i=null;function r(a,s){e(a,s),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){n=a}}}function xc(n){const t=new WeakMap;function e(o,l){const c=o.array,f=o.usage,h=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,f),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const f=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,f);else{h.sort((m,x)=>m.start-x.start);let u=0;for(let m=1;m<h.length;m++){const x=h[u],$=h[m];$.start<=x.start+x.count+1?x.count=Math.max(x.count,$.start+$.count-x.start):(++u,h[u]=$)}h.length=u+1;for(let m=0,x=h.length;m<x;m++){const $=h[m];n.bufferSubData(c,$.start*f.BYTES_PER_ELEMENT,f,$.start,$.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:a,update:s}}var bc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$c=`#ifdef USE_ALPHAHASH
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
#endif`,vc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ec=`#ifdef USE_AOMAP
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
#endif`,Tc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wc=`#ifdef USE_BATCHING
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
#endif`,Ac=`#ifdef USE_BATCHING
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
} // validated`,Lc=`#ifdef USE_IRIDESCENCE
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
#endif`,Ic=`#ifdef USE_BUMPMAP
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
#endif`,Nc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Oc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zc=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vc=`#define PI 3.141592653589793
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
} // validated`,Hc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zc="gl_FragColor = linearToOutputTexel( gl_FragColor );",jc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kc=`#ifdef USE_ENVMAP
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
#endif`,Qc=`#ifdef USE_ENVMAP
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
#endif`,id=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ad=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sd=`#ifdef USE_GRADIENTMAP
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
#endif`,fd=`#ifdef USE_ENVMAP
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
#endif`,hd=`ToonMaterial material;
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
#endif`,$d=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Md=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ed=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Td=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ad=`#if defined( USE_POINTS_UV )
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
#endif`,Ld=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Id=`#ifdef USE_MORPHNORMALS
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
#endif`,Nd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ud=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Od=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zd=`#ifdef USE_NORMALMAP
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
#endif`,Vd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hd=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,Zd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ef=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rf=`float getShadowMask() {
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
}`,af=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sf=`#ifdef USE_SKINNING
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
#endif`,of=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lf=`#ifdef USE_SKINNING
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
#endif`,cf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,df=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ff=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uf=`#ifdef USE_TRANSMISSION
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
#endif`,pf=`#ifdef USE_TRANSMISSION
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
#endif`,mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const bf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$f=`uniform sampler2D t2D;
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
}`,vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ef=`#include <common>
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
}`,Tf=`#if DEPTH_PACKING == 3200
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
}`,wf=`#define DISTANCE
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
}`,Af=`#define DISTANCE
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
}`,Rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pf=`uniform float scale;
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
}`,Lf=`uniform vec3 diffuse;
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
}`,If=`#include <common>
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
}`,Df=`uniform vec3 diffuse;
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
}`,Nf=`#define LAMBERT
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
}`,Uf=`#define LAMBERT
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
}`,Bf=`#define MATCAP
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
}`,Ff=`#define MATCAP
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
}`,kf=`#define NORMAL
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
}`,Of=`#define NORMAL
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
}`,zf=`#define PHONG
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
}`,Vf=`#define PHONG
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
}`,Hf=`#define STANDARD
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
}`,Gf=`#define STANDARD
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
}`,Wf=`#define TOON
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
}`,qf=`#define TOON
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
}`,Xf=`uniform float size;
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
}`,Yf=`uniform vec3 diffuse;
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
}`,Zf=`#include <common>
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
}`,jf=`uniform vec3 color;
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
}`,Kf=`uniform float rotation;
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
}`,Qf=`uniform vec3 diffuse;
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
}`,Ft={alphahash_fragment:bc,alphahash_pars_fragment:$c,alphamap_fragment:vc,alphamap_pars_fragment:yc,alphatest_fragment:Sc,alphatest_pars_fragment:Mc,aomap_fragment:Ec,aomap_pars_fragment:Tc,batching_pars_vertex:wc,batching_vertex:Ac,begin_vertex:Rc,beginnormal_vertex:Cc,bsdfs:Pc,iridescence_fragment:Lc,bumpmap_pars_fragment:Ic,clipping_planes_fragment:Dc,clipping_planes_pars_fragment:Nc,clipping_planes_pars_vertex:Uc,clipping_planes_vertex:Bc,color_fragment:Fc,color_pars_fragment:kc,color_pars_vertex:Oc,color_vertex:zc,common:Vc,cube_uv_reflection_fragment:Hc,defaultnormal_vertex:Gc,displacementmap_pars_vertex:Wc,displacementmap_vertex:qc,emissivemap_fragment:Xc,emissivemap_pars_fragment:Yc,colorspace_fragment:Zc,colorspace_pars_fragment:jc,envmap_fragment:Kc,envmap_common_pars_fragment:Qc,envmap_pars_fragment:Jc,envmap_pars_vertex:td,envmap_physical_pars_fragment:fd,envmap_vertex:ed,fog_vertex:id,fog_pars_vertex:nd,fog_fragment:rd,fog_pars_fragment:ad,gradientmap_pars_fragment:sd,lightmap_pars_fragment:od,lights_lambert_fragment:ld,lights_lambert_pars_fragment:cd,lights_pars_begin:dd,lights_toon_fragment:hd,lights_toon_pars_fragment:ud,lights_phong_fragment:pd,lights_phong_pars_fragment:md,lights_physical_fragment:gd,lights_physical_pars_fragment:_d,lights_fragment_begin:xd,lights_fragment_maps:bd,lights_fragment_end:$d,logdepthbuf_fragment:vd,logdepthbuf_pars_fragment:yd,logdepthbuf_pars_vertex:Sd,logdepthbuf_vertex:Md,map_fragment:Ed,map_pars_fragment:Td,map_particle_fragment:wd,map_particle_pars_fragment:Ad,metalnessmap_fragment:Rd,metalnessmap_pars_fragment:Cd,morphinstance_vertex:Pd,morphcolor_vertex:Ld,morphnormal_vertex:Id,morphtarget_pars_vertex:Dd,morphtarget_vertex:Nd,normal_fragment_begin:Ud,normal_fragment_maps:Bd,normal_pars_fragment:Fd,normal_pars_vertex:kd,normal_vertex:Od,normalmap_pars_fragment:zd,clearcoat_normal_fragment_begin:Vd,clearcoat_normal_fragment_maps:Hd,clearcoat_pars_fragment:Gd,iridescence_pars_fragment:Wd,opaque_fragment:qd,packing:Xd,premultiplied_alpha_fragment:Yd,project_vertex:Zd,dithering_fragment:jd,dithering_pars_fragment:Kd,roughnessmap_fragment:Qd,roughnessmap_pars_fragment:Jd,shadowmap_pars_fragment:tf,shadowmap_pars_vertex:ef,shadowmap_vertex:nf,shadowmask_pars_fragment:rf,skinbase_vertex:af,skinning_pars_vertex:sf,skinning_vertex:of,skinnormal_vertex:lf,specularmap_fragment:cf,specularmap_pars_fragment:df,tonemapping_fragment:ff,tonemapping_pars_fragment:hf,transmission_fragment:uf,transmission_pars_fragment:pf,uv_pars_fragment:mf,uv_pars_vertex:gf,uv_vertex:_f,worldpos_vertex:xf,background_vert:bf,background_frag:$f,backgroundCube_vert:vf,backgroundCube_frag:yf,cube_vert:Sf,cube_frag:Mf,depth_vert:Ef,depth_frag:Tf,distanceRGBA_vert:wf,distanceRGBA_frag:Af,equirect_vert:Rf,equirect_frag:Cf,linedashed_vert:Pf,linedashed_frag:Lf,meshbasic_vert:If,meshbasic_frag:Df,meshlambert_vert:Nf,meshlambert_frag:Uf,meshmatcap_vert:Bf,meshmatcap_frag:Ff,meshnormal_vert:kf,meshnormal_frag:Of,meshphong_vert:zf,meshphong_frag:Vf,meshphysical_vert:Hf,meshphysical_frag:Gf,meshtoon_vert:Wf,meshtoon_frag:qf,points_vert:Xf,points_frag:Yf,shadow_vert:Zf,shadow_frag:jf,sprite_vert:Kf,sprite_frag:Qf},lt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},qe={basic:{uniforms:$e([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:$e([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:$e([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:$e([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:$e([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:$e([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:$e([lt.points,lt.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:$e([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:$e([lt.common,lt.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:$e([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:$e([lt.sprite,lt.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distanceRGBA:{uniforms:$e([lt.common,lt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distanceRGBA_vert,fragmentShader:Ft.distanceRGBA_frag},shadow:{uniforms:$e([lt.lights,lt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};qe.physical={uniforms:$e([qe.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};const Kn={r:0,b:0,g:0},Ei=new ci,Jf=new se;function th(n,t,e,i,r,a,s){const o=new Gt(0);let l=a===!0?0:1,c,f,h=null,u=0,m=null;function x(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function $(M){let y=!1;const I=x(M);I===null?d(o,l):I&&I.isColor&&(d(I,1),y=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,s):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(M,y){const I=x(y);I&&(I.isCubeTexture||I.mapping===hr)?(f===void 0&&(f=new ze(new En(1,1,1),new xe({name:"BackgroundCubeMaterial",uniforms:cn(qe.backgroundCube.uniforms),vertexShader:qe.backgroundCube.vertexShader,fragmentShader:qe.backgroundCube.fragmentShader,side:Se,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(C,w,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),Ei.copy(y.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),f.material.uniforms.envMap.value=I,f.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Jf.makeRotationFromEuler(Ei)),f.material.toneMapped=Zt.getTransfer(I.colorSpace)!==te,(h!==I||u!==I.version||m!==n.toneMapping)&&(f.material.needsUpdate=!0,h=I,u=I.version,m=n.toneMapping),f.layers.enableAll(),M.unshift(f,f.geometry,f.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new ze(new Tn(2,2),new xe({name:"BackgroundMaterial",uniforms:cn(qe.background.uniforms),vertexShader:qe.background.vertexShader,fragmentShader:qe.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(I.colorSpace)!==te,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(h!==I||u!==I.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,h=I,u=I.version,m=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function d(M,y){M.getRGB(Kn,Ro(n)),i.buffers.color.setClear(Kn.r,Kn.g,Kn.b,y,s)}function T(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,y=1){o.set(M),l=y,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,d(o,l)},render:$,addToRenderList:p,dispose:T}}function eh(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null);let a=r,s=!1;function o(b,A,W,V,Y){let K=!1;const q=h(V,W,A);a!==q&&(a=q,c(a.object)),K=m(b,V,W,Y),K&&x(b,V,W,Y),Y!==null&&t.update(Y,n.ELEMENT_ARRAY_BUFFER),(K||s)&&(s=!1,y(b,A,W,V),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function f(b){return n.deleteVertexArray(b)}function h(b,A,W){const V=W.wireframe===!0;let Y=i[b.id];Y===void 0&&(Y={},i[b.id]=Y);let K=Y[A.id];K===void 0&&(K={},Y[A.id]=K);let q=K[V];return q===void 0&&(q=u(l()),K[V]=q),q}function u(b){const A=[],W=[],V=[];for(let Y=0;Y<e;Y++)A[Y]=0,W[Y]=0,V[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:W,attributeDivisors:V,object:b,attributes:{},index:null}}function m(b,A,W,V){const Y=a.attributes,K=A.attributes;let q=0;const J=W.getAttributes();for(const z in J)if(J[z].location>=0){const B=Y[z];let tt=K[z];if(tt===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(tt=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(tt=b.instanceColor)),B===void 0||B.attribute!==tt||tt&&B.data!==tt.data)return!0;q++}return a.attributesNum!==q||a.index!==V}function x(b,A,W,V){const Y={},K=A.attributes;let q=0;const J=W.getAttributes();for(const z in J)if(J[z].location>=0){let B=K[z];B===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(B=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(B=b.instanceColor));const tt={};tt.attribute=B,B&&B.data&&(tt.data=B.data),Y[z]=tt,q++}a.attributes=Y,a.attributesNum=q,a.index=V}function $(){const b=a.newAttributes;for(let A=0,W=b.length;A<W;A++)b[A]=0}function p(b){d(b,0)}function d(b,A){const W=a.newAttributes,V=a.enabledAttributes,Y=a.attributeDivisors;W[b]=1,V[b]===0&&(n.enableVertexAttribArray(b),V[b]=1),Y[b]!==A&&(n.vertexAttribDivisor(b,A),Y[b]=A)}function T(){const b=a.newAttributes,A=a.enabledAttributes;for(let W=0,V=A.length;W<V;W++)A[W]!==b[W]&&(n.disableVertexAttribArray(W),A[W]=0)}function M(b,A,W,V,Y,K,q){q===!0?n.vertexAttribIPointer(b,A,W,Y,K):n.vertexAttribPointer(b,A,W,V,Y,K)}function y(b,A,W,V){$();const Y=V.attributes,K=W.getAttributes(),q=A.defaultAttributeValues;for(const J in K){const z=K[J];if(z.location>=0){let ot=Y[J];if(ot===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(ot=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(ot=b.instanceColor)),ot!==void 0){const B=ot.normalized,tt=ot.itemSize,nt=t.get(ot);if(nt===void 0)continue;const st=nt.buffer,N=nt.type,H=nt.bytesPerElement,et=N===n.INT||N===n.UNSIGNED_INT||ot.gpuType===ka;if(ot.isInterleavedBufferAttribute){const Q=ot.data,ct=Q.stride,gt=ot.offset;if(Q.isInstancedInterleavedBuffer){for(let mt=0;mt<z.locationSize;mt++)d(z.location+mt,Q.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let mt=0;mt<z.locationSize;mt++)p(z.location+mt);n.bindBuffer(n.ARRAY_BUFFER,st);for(let mt=0;mt<z.locationSize;mt++)M(z.location+mt,tt/z.locationSize,N,B,ct*H,(gt+tt/z.locationSize*mt)*H,et)}else{if(ot.isInstancedBufferAttribute){for(let Q=0;Q<z.locationSize;Q++)d(z.location+Q,ot.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Q=0;Q<z.locationSize;Q++)p(z.location+Q);n.bindBuffer(n.ARRAY_BUFFER,st);for(let Q=0;Q<z.locationSize;Q++)M(z.location+Q,tt/z.locationSize,N,B,tt*H,tt/z.locationSize*Q*H,et)}}else if(q!==void 0){const B=q[J];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(z.location,B);break;case 3:n.vertexAttrib3fv(z.location,B);break;case 4:n.vertexAttrib4fv(z.location,B);break;default:n.vertexAttrib1fv(z.location,B)}}}}T()}function I(){D();for(const b in i){const A=i[b];for(const W in A){const V=A[W];for(const Y in V)f(V[Y].object),delete V[Y];delete A[W]}delete i[b]}}function C(b){if(i[b.id]===void 0)return;const A=i[b.id];for(const W in A){const V=A[W];for(const Y in V)f(V[Y].object),delete V[Y];delete A[W]}delete i[b.id]}function w(b){for(const A in i){const W=i[A];if(W[b.id]===void 0)continue;const V=W[b.id];for(const Y in V)f(V[Y].object),delete V[Y];delete W[b.id]}}function D(){v(),s=!0,a!==r&&(a=r,c(a.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:v,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfProgram:w,initAttributes:$,enableAttribute:p,disableUnusedAttributes:T}}function ih(n,t,e){let i;function r(c){i=c}function a(c,f){n.drawArrays(i,c,f),e.update(f,i,1)}function s(c,f,h){h!==0&&(n.drawArraysInstanced(i,c,f,h),e.update(f,i,h))}function o(c,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,h);let m=0;for(let x=0;x<h;x++)m+=f[x];e.update(m,i,1)}function l(c,f,h,u){if(h===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<c.length;x++)s(c[x],f[x],u[x]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,f,0,u,0,h);let x=0;for(let $=0;$<h;$++)x+=f[$]*u[$];e.update(x,i,1)}}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function nh(n,t,e,i){let r;function a(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(w){return!(w!==Oe&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const D=w===ai&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==li&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ii&&!D)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),$=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=x>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:m,maxVertexTextures:x,maxTextureSize:$,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:T,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:I,maxSamples:C}}function rh(n){const t=this;let e=null,i=0,r=!1,a=!1;const s=new Ai,o=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const m=h.length!==0||u||i!==0||r;return r=u,i=h.length,m},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,m){const x=h.clippingPlanes,$=h.clipIntersection,p=h.clipShadows,d=n.get(h);if(!r||x===null||x.length===0||a&&!p)a?f(null):c();else{const T=a?0:i,M=T*4;let y=d.clippingState||null;l.value=y,y=f(x,u,M,m);for(let I=0;I!==M;++I)y[I]=e[I];d.clippingState=y,this.numIntersection=$?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(h,u,m,x){const $=h!==null?h.length:0;let p=null;if($!==0){if(p=l.value,x!==!0||p===null){const d=m+$*4,T=u.matrixWorldInverse;o.getNormalMatrix(T),(p===null||p.length<d)&&(p=new Float32Array(d));for(let M=0,y=m;M!==$;++M,y+=4)s.copy(h[M]).applyMatrix4(T,o),s.normal.toArray(p,y),p[y+3]=s.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=$,t.numIntersection=0,p}}function ah(n){let t=new WeakMap;function e(s,o){return o===aa?s.mapping=rn:o===sa&&(s.mapping=an),s}function i(s){if(s&&s.isTexture){const o=s.mapping;if(o===aa||o===sa)if(t.has(s)){const l=t.get(s).texture;return e(l,s.mapping)}else{const l=s.image;if(l&&l.height>0){const c=new cc(l.height);return c.fromEquirectangularTexture(n,s),t.set(s,c),s.addEventListener("dispose",r),e(c.texture,s.mapping)}else return null}}return s}function r(s){const o=s.target;o.removeEventListener("dispose",r);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}const Ki=4,Cs=[.125,.215,.35,.446,.526,.582],Pi=20,zr=new No,Ps=new Gt;let Vr=null,Hr=0,Gr=0,Wr=!1;const Ri=(1+Math.sqrt(5))/2,Zi=1/Ri,Ls=[new k(-Ri,Zi,0),new k(Ri,Zi,0),new k(-Zi,0,Ri),new k(Zi,0,Ri),new k(0,Ri,-Zi),new k(0,Ri,Zi),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],sh=new k;class Is{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,a={}){const{size:s=256,position:o=sh}=a;Vr=this._renderer.getRenderTarget(),Hr=this._renderer.getActiveCubeFace(),Gr=this._renderer.getActiveMipmapLevel(),Wr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Us(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ns(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vr,Hr,Gr),this._renderer.xr.enabled=Wr,t.scissorTest=!1,Qn(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rn||t.mapping===an?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vr=this._renderer.getRenderTarget(),Hr=this._renderer.getActiveCubeFace(),Gr=this._renderer.getActiveMipmapLevel(),Wr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ye,minFilter:Ye,generateMipmaps:!1,type:ai,format:Oe,colorSpace:ln,depthBuffer:!1},r=Ds(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ds(t,e,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=oh(a)),this._blurMaterial=lh(a,t,e)}return r}_compileMaterial(t){const e=new ze(this._lodPlanes[0],t);this._renderer.compile(e,zr)}_sceneToCubeUV(t,e,i,r,a){const l=new Ie(90,1,e,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,m=h.toneMapping;h.getClearColor(Ps),h.toneMapping=_i,h.autoClear=!1;const x=new qa({name:"PMREM.Background",side:Se,depthWrite:!1,depthTest:!1}),$=new ze(new En,x);let p=!1;const d=t.background;d?d.isColor&&(x.color.copy(d),t.background=null,p=!0):(x.color.copy(Ps),p=!0);for(let T=0;T<6;T++){const M=T%3;M===0?(l.up.set(0,c[T],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+f[T],a.y,a.z)):M===1?(l.up.set(0,0,c[T]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+f[T],a.z)):(l.up.set(0,c[T],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+f[T]));const y=this._cubeSize;Qn(r,M*y,T>2?y:0,y,y),h.setRenderTarget(r),p&&h.render($,l),h.render(t,l)}$.geometry.dispose(),$.material.dispose(),h.toneMapping=m,h.autoClear=u,t.background=d}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===rn||t.mapping===an;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Us()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ns());const a=r?this._cubemapMaterial:this._equirectMaterial,s=new ze(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;Qn(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(s,zr)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let a=1;a<r;a++){const s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Ls[(r-a-1)%Ls.length];this._blur(t,a-1,a,s,o)}e.autoClear=i}_blur(t,e,i,r,a){const s=this._pingPongRenderTarget;this._halfBlur(t,s,e,i,r,"latitudinal",a),this._halfBlur(s,t,i,i,r,"longitudinal",a)}_halfBlur(t,e,i,r,a,s,o){const l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new ze(this._lodPlanes[r],c),u=c.uniforms,m=this._sizeLods[i]-1,x=isFinite(a)?Math.PI/(2*m):2*Math.PI/(2*Pi-1),$=a/x,p=isFinite(a)?1+Math.floor(f*$):Pi;p>Pi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Pi}`);const d=[];let T=0;for(let w=0;w<Pi;++w){const D=w/$,v=Math.exp(-D*D/2);d.push(v),w===0?T+=v:w<p&&(T+=2*v)}for(let w=0;w<d.length;w++)d[w]=d[w]/T;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=d,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:M}=this;u.dTheta.value=x,u.mipInt.value=M-i;const y=this._sizeLods[r],I=3*y*(r>M-Ki?r-M+Ki:0),C=4*(this._cubeSize-y);Qn(e,I,C,3*y,2*y),l.setRenderTarget(e),l.render(h,zr)}}function oh(n){const t=[],e=[],i=[];let r=n;const a=n-Ki+1+Cs.length;for(let s=0;s<a;s++){const o=Math.pow(2,r);e.push(o);let l=1/o;s>n-Ki?l=Cs[s-n+Ki-1]:s===0&&(l=0),i.push(l);const c=1/(o-2),f=-c,h=1+c,u=[f,f,h,f,h,h,f,f,h,h,f,h],m=6,x=6,$=3,p=2,d=1,T=new Float32Array($*x*m),M=new Float32Array(p*x*m),y=new Float32Array(d*x*m);for(let C=0;C<m;C++){const w=C%3*2/3-1,D=C>2?0:-1,v=[w,D,0,w+2/3,D,0,w+2/3,D+1,0,w,D,0,w+2/3,D+1,0,w,D+1,0];T.set(v,$*x*C),M.set(u,p*x*C);const b=[C,C,C,C,C,C];y.set(b,d*x*C)}const I=new Ge;I.setAttribute("position",new pe(T,$)),I.setAttribute("uv",new pe(M,p)),I.setAttribute("faceIndex",new pe(y,d)),t.push(I),r>Ki&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Ds(n,t,e){const i=new He(n,t,e);return i.texture.mapping=hr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qn(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function lh(n,t,e){const i=new Float32Array(Pi),r=new k(0,1,0);return new xe({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ya(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Ns(){return new xe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ya(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Us(){return new xe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ya(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Ya(){return`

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
	`}function ch(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===aa||l===sa,f=l===rn||l===an;if(c||f){let h=t.get(o);const u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Is(n)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const m=o.image;return c&&m&&m.height>0||f&&m&&r(m)?(e===null&&(e=new Is(n)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",a),h.texture):null}}}return o}function r(o){let l=0;const c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function s(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:s}}function dh(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const r=e(i);return r===null&&wi("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function fh(n,t,e,i){const r={},a=new WeakMap;function s(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const x in u.attributes)t.remove(u.attributes[x]);u.removeEventListener("dispose",s),delete r[u.id];const m=a.get(u);m&&(t.remove(m),a.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(h,u){return r[u.id]===!0||(u.addEventListener("dispose",s),r[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const m in u)t.update(u[m],n.ARRAY_BUFFER)}function c(h){const u=[],m=h.index,x=h.attributes.position;let $=0;if(m!==null){const T=m.array;$=m.version;for(let M=0,y=T.length;M<y;M+=3){const I=T[M+0],C=T[M+1],w=T[M+2];u.push(I,C,C,w,w,I)}}else if(x!==void 0){const T=x.array;$=x.version;for(let M=0,y=T.length/3-1;M<y;M+=3){const I=M+0,C=M+1,w=M+2;u.push(I,C,C,w,w,I)}}else return;const p=new(yo(u)?Ao:wo)(u,1);p.version=$;const d=a.get(h);d&&t.remove(d),a.set(h,p)}function f(h){const u=a.get(h);if(u){const m=h.index;m!==null&&u.version<m.version&&c(h)}else c(h);return a.get(h)}return{get:o,update:l,getWireframeAttribute:f}}function hh(n,t,e){let i;function r(u){i=u}let a,s;function o(u){a=u.type,s=u.bytesPerElement}function l(u,m){n.drawElements(i,m,a,u*s),e.update(m,i,1)}function c(u,m,x){x!==0&&(n.drawElementsInstanced(i,m,a,u*s,x),e.update(m,i,x))}function f(u,m,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,a,u,0,x);let p=0;for(let d=0;d<x;d++)p+=m[d];e.update(p,i,1)}function h(u,m,x,$){if(x===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<u.length;d++)c(u[d]/s,m[d],$[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,a,u,0,$,0,x);let d=0;for(let T=0;T<x;T++)d+=m[T]*$[T];e.update(d,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function uh(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(e.calls++,s){case n.TRIANGLES:e.triangles+=o*(a/3);break;case n.LINES:e.lines+=o*(a/2);break;case n.LINE_STRIP:e.lines+=o*(a-1);break;case n.LINE_LOOP:e.lines+=o*a;break;case n.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function ph(n,t,e){const i=new WeakMap,r=new ae;function a(s,o,l){const c=s.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0;let u=i.get(o);if(u===void 0||u.count!==h){let b=function(){D.dispose(),i.delete(o),o.removeEventListener("dispose",b)};var m=b;u!==void 0&&u.texture.dispose();const x=o.morphAttributes.position!==void 0,$=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],T=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let y=0;x===!0&&(y=1),$===!0&&(y=2),p===!0&&(y=3);let I=o.attributes.position.count*y,C=1;I>t.maxTextureSize&&(C=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);const w=new Float32Array(I*C*4*h),D=new So(w,I,C,h);D.type=ii,D.needsUpdate=!0;const v=y*4;for(let A=0;A<h;A++){const W=d[A],V=T[A],Y=M[A],K=I*C*4*A;for(let q=0;q<W.count;q++){const J=q*v;x===!0&&(r.fromBufferAttribute(W,q),w[K+J+0]=r.x,w[K+J+1]=r.y,w[K+J+2]=r.z,w[K+J+3]=0),$===!0&&(r.fromBufferAttribute(V,q),w[K+J+4]=r.x,w[K+J+5]=r.y,w[K+J+6]=r.z,w[K+J+7]=0),p===!0&&(r.fromBufferAttribute(Y,q),w[K+J+8]=r.x,w[K+J+9]=r.y,w[K+J+10]=r.z,w[K+J+11]=Y.itemSize===4?r.w:1)}}u={count:h,texture:D,size:new Ot(I,C)},i.set(o,u),o.addEventListener("dispose",b)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,e);else{let x=0;for(let p=0;p<c.length;p++)x+=c[p];const $=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(n,"morphTargetBaseInfluence",$),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:a}}function mh(n,t,e,i){let r=new WeakMap;function a(l){const c=i.render.frame,f=l.geometry,h=t.get(l,f);if(r.get(h)!==c&&(t.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return h}function s(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:s}}const Fo=new Me,Bs=new Do(1,1),ko=new So,Oo=new Xl,zo=new Po,Fs=[],ks=[],Os=new Float32Array(16),zs=new Float32Array(9),Vs=new Float32Array(4);function hn(n,t,e){const i=n[0];if(i<=0||i>0)return n;const r=t*e;let a=Fs[r];if(a===void 0&&(a=new Float32Array(r),Fs[r]=a),t!==0){i.toArray(a,0);for(let s=1,o=0;s!==t;++s)o+=e,n[s].toArray(a,o)}return a}function de(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function fe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function pr(n,t){let e=ks[t];e===void 0&&(e=new Int32Array(t),ks[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function gh(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function _h(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;n.uniform2fv(this.addr,t),fe(e,t)}}function xh(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(de(e,t))return;n.uniform3fv(this.addr,t),fe(e,t)}}function bh(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;n.uniform4fv(this.addr,t),fe(e,t)}}function $h(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(de(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),fe(e,t)}else{if(de(e,i))return;Vs.set(i),n.uniformMatrix2fv(this.addr,!1,Vs),fe(e,i)}}function vh(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(de(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),fe(e,t)}else{if(de(e,i))return;zs.set(i),n.uniformMatrix3fv(this.addr,!1,zs),fe(e,i)}}function yh(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(de(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),fe(e,t)}else{if(de(e,i))return;Os.set(i),n.uniformMatrix4fv(this.addr,!1,Os),fe(e,i)}}function Sh(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Mh(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;n.uniform2iv(this.addr,t),fe(e,t)}}function Eh(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(de(e,t))return;n.uniform3iv(this.addr,t),fe(e,t)}}function Th(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;n.uniform4iv(this.addr,t),fe(e,t)}}function wh(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ah(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;n.uniform2uiv(this.addr,t),fe(e,t)}}function Rh(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(de(e,t))return;n.uniform3uiv(this.addr,t),fe(e,t)}}function Ch(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;n.uniform4uiv(this.addr,t),fe(e,t)}}function Ph(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_2D_SHADOW?(Bs.compareFunction=vo,a=Bs):a=Fo,e.setTexture2D(t||a,r)}function Lh(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Oo,r)}function Ih(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||zo,r)}function Dh(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||ko,r)}function Nh(n){switch(n){case 5126:return gh;case 35664:return _h;case 35665:return xh;case 35666:return bh;case 35674:return $h;case 35675:return vh;case 35676:return yh;case 5124:case 35670:return Sh;case 35667:case 35671:return Mh;case 35668:case 35672:return Eh;case 35669:case 35673:return Th;case 5125:return wh;case 36294:return Ah;case 36295:return Rh;case 36296:return Ch;case 35678:case 36198:case 36298:case 36306:case 35682:return Ph;case 35679:case 36299:case 36307:return Lh;case 35680:case 36300:case 36308:case 36293:return Ih;case 36289:case 36303:case 36311:case 36292:return Dh}}function Uh(n,t){n.uniform1fv(this.addr,t)}function Bh(n,t){const e=hn(t,this.size,2);n.uniform2fv(this.addr,e)}function Fh(n,t){const e=hn(t,this.size,3);n.uniform3fv(this.addr,e)}function kh(n,t){const e=hn(t,this.size,4);n.uniform4fv(this.addr,e)}function Oh(n,t){const e=hn(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function zh(n,t){const e=hn(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Vh(n,t){const e=hn(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Hh(n,t){n.uniform1iv(this.addr,t)}function Gh(n,t){n.uniform2iv(this.addr,t)}function Wh(n,t){n.uniform3iv(this.addr,t)}function qh(n,t){n.uniform4iv(this.addr,t)}function Xh(n,t){n.uniform1uiv(this.addr,t)}function Yh(n,t){n.uniform2uiv(this.addr,t)}function Zh(n,t){n.uniform3uiv(this.addr,t)}function jh(n,t){n.uniform4uiv(this.addr,t)}function Kh(n,t,e){const i=this.cache,r=t.length,a=pr(e,r);de(i,a)||(n.uniform1iv(this.addr,a),fe(i,a));for(let s=0;s!==r;++s)e.setTexture2D(t[s]||Fo,a[s])}function Qh(n,t,e){const i=this.cache,r=t.length,a=pr(e,r);de(i,a)||(n.uniform1iv(this.addr,a),fe(i,a));for(let s=0;s!==r;++s)e.setTexture3D(t[s]||Oo,a[s])}function Jh(n,t,e){const i=this.cache,r=t.length,a=pr(e,r);de(i,a)||(n.uniform1iv(this.addr,a),fe(i,a));for(let s=0;s!==r;++s)e.setTextureCube(t[s]||zo,a[s])}function tu(n,t,e){const i=this.cache,r=t.length,a=pr(e,r);de(i,a)||(n.uniform1iv(this.addr,a),fe(i,a));for(let s=0;s!==r;++s)e.setTexture2DArray(t[s]||ko,a[s])}function eu(n){switch(n){case 5126:return Uh;case 35664:return Bh;case 35665:return Fh;case 35666:return kh;case 35674:return Oh;case 35675:return zh;case 35676:return Vh;case 5124:case 35670:return Hh;case 35667:case 35671:return Gh;case 35668:case 35672:return Wh;case 35669:case 35673:return qh;case 5125:return Xh;case 36294:return Yh;case 36295:return Zh;case 36296:return jh;case 35678:case 36198:case 36298:case 36306:case 35682:return Kh;case 35679:case 36299:case 36307:return Qh;case 35680:case 36300:case 36308:case 36293:return Jh;case 36289:case 36303:case 36311:case 36292:return tu}}class iu{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Nh(e.type)}}class nu{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=eu(e.type)}}class ru{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let a=0,s=r.length;a!==s;++a){const o=r[a];o.setValue(t,e[o.id],i)}}}const qr=/(\w+)(\])?(\[|\.)?/g;function Hs(n,t){n.seq.push(t),n.map[t.id]=t}function au(n,t,e){const i=n.name,r=i.length;for(qr.lastIndex=0;;){const a=qr.exec(i),s=qr.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===r){Hs(e,c===void 0?new iu(o,n,t):new nu(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new ru(o),Hs(e,h)),e=h}}}class or{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=t.getActiveUniform(e,r),s=t.getUniformLocation(e,a.name);au(a,s,this)}}setValue(t,e,i,r){const a=this.map[e];a!==void 0&&a.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let a=0,s=e.length;a!==s;++a){const o=e[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,a=t.length;r!==a;++r){const s=t[r];s.id in e&&i.push(s)}return i}}function Gs(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const su=37297;let ou=0;function lu(n,t){const e=n.split(`
`),i=[],r=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let s=r;s<a;s++){const o=s+1;i.push(`${o===t?">":" "} ${o}: ${e[s]}`)}return i.join(`
`)}const Ws=new Ut;function cu(n){Zt._getMatrix(Ws,Zt.workingColorSpace,n);const t=`mat3( ${Ws.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(n)){case lr:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function qs(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=n.getShaderInfoLog(t).trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const s=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+lu(n.getShaderSource(t),s)}else return r}function du(n,t){const e=cu(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function fu(n,t){let e;switch(t){case bl:e="Linear";break;case $l:e="Reinhard";break;case vl:e="Cineon";break;case lo:e="ACESFilmic";break;case Sl:e="AgX";break;case Ml:e="Neutral";break;case yl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Jn=new k;function hu(){Zt.getLuminanceCoefficients(Jn);const n=Jn.x.toFixed(4),t=Jn.y.toFixed(4),e=Jn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uu(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bn).join(`
`)}function pu(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function mu(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=n.getActiveAttrib(t,r),s=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),e[s]={type:a.type,location:n.getAttribLocation(t,s),locationSize:o}}return e}function bn(n){return n!==""}function Xs(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ys(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const gu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ba(n){return n.replace(gu,xu)}const _u=new Map;function xu(n,t){let e=Ft[t];if(e===void 0){const i=_u.get(t);if(i!==void 0)e=Ft[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ba(e)}const bu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zs(n){return n.replace(bu,$u)}function $u(n,t,e,i){let r="";for(let a=parseInt(t);a<parseInt(e);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function js(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function vu(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===so?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Qo?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function yu(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case rn:case an:t="ENVMAP_TYPE_CUBE";break;case hr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Su(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case an:t="ENVMAP_MODE_REFRACTION";break}return t}function Mu(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case oo:t="ENVMAP_BLENDING_MULTIPLY";break;case _l:t="ENVMAP_BLENDING_MIX";break;case xl:t="ENVMAP_BLENDING_ADD";break}return t}function Eu(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Tu(n,t,e,i){const r=n.getContext(),a=e.defines;let s=e.vertexShader,o=e.fragmentShader;const l=vu(e),c=yu(e),f=Su(e),h=Mu(e),u=Eu(e),m=uu(e),x=pu(a),$=r.createProgram();let p,d,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(bn).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(bn).join(`
`),d.length>0&&(d+=`
`)):(p=[js(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bn).join(`
`),d=[js(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?Ft.tonemapping_pars_fragment:"",e.toneMapping!==_i?fu("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,du("linearToOutputTexel",e.outputColorSpace),hu(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bn).join(`
`)),s=Ba(s),s=Xs(s,e),s=Ys(s,e),o=Ba(o),o=Xs(o,e),o=Ys(o,e),s=Zs(s),o=Zs(o),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===os?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===os?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const M=T+p+s,y=T+d+o,I=Gs(r,r.VERTEX_SHADER,M),C=Gs(r,r.FRAGMENT_SHADER,y);r.attachShader($,I),r.attachShader($,C),e.index0AttributeName!==void 0?r.bindAttribLocation($,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation($,0,"position"),r.linkProgram($);function w(A){if(n.debug.checkShaderErrors){const W=r.getProgramInfoLog($).trim(),V=r.getShaderInfoLog(I).trim(),Y=r.getShaderInfoLog(C).trim();let K=!0,q=!0;if(r.getProgramParameter($,r.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,$,I,C);else{const J=qs(r,I,"vertex"),z=qs(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter($,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+W+`
`+J+`
`+z)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(V===""||Y==="")&&(q=!1);q&&(A.diagnostics={runnable:K,programLog:W,vertexShader:{log:V,prefix:p},fragmentShader:{log:Y,prefix:d}})}r.deleteShader(I),r.deleteShader(C),D=new or(r,$),v=mu(r,$)}let D;this.getUniforms=function(){return D===void 0&&w(this),D};let v;this.getAttributes=function(){return v===void 0&&w(this),v};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter($,su)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram($),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ou++,this.cacheKey=t,this.usedTimes=1,this.program=$,this.vertexShader=I,this.fragmentShader=C,this}let wu=0;class Au{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(t);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Ru(t),e.set(t,i)),i}}class Ru{constructor(t){this.id=wu++,this.code=t,this.usedTimes=0}}function Cu(n,t,e,i,r,a,s){const o=new Eo,l=new Au,c=new Set,f=[],h=r.logarithmicDepthBuffer,u=r.vertexTextures;let m=r.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function $(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,b,A,W,V){const Y=W.fog,K=V.geometry,q=v.isMeshStandardMaterial?W.environment:null,J=(v.isMeshStandardMaterial?e:t).get(v.envMap||q),z=J&&J.mapping===hr?J.image.height:null,ot=x[v.type];v.precision!==null&&(m=r.getMaxPrecision(v.precision),m!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",m,"instead."));const B=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,tt=B!==void 0?B.length:0;let nt=0;K.morphAttributes.position!==void 0&&(nt=1),K.morphAttributes.normal!==void 0&&(nt=2),K.morphAttributes.color!==void 0&&(nt=3);let st,N,H,et;if(ot){const Qt=qe[ot];st=Qt.vertexShader,N=Qt.fragmentShader}else st=v.vertexShader,N=v.fragmentShader,l.update(v),H=l.getVertexShaderID(v),et=l.getFragmentShaderID(v);const Q=n.getRenderTarget(),ct=n.state.buffers.depth.getReversed(),gt=V.isInstancedMesh===!0,mt=V.isBatchedMesh===!0,kt=!!v.map,zt=!!v.matcap,wt=!!J,E=!!v.aoMap,Jt=!!v.lightMap,Rt=!!v.bumpMap,Dt=!!v.normalMap,yt=!!v.displacementMap,Xt=!!v.emissiveMap,St=!!v.metalnessMap,S=!!v.roughnessMap,g=v.anisotropy>0,U=v.clearcoat>0,Z=v.dispersion>0,it=v.iridescence>0,X=v.sheen>0,Mt=v.transmission>0,ht=g&&!!v.anisotropyMap,xt=U&&!!v.clearcoatMap,Wt=U&&!!v.clearcoatNormalMap,at=U&&!!v.clearcoatRoughnessMap,bt=it&&!!v.iridescenceMap,At=it&&!!v.iridescenceThicknessMap,Ct=X&&!!v.sheenColorMap,$t=X&&!!v.sheenRoughnessMap,Ht=!!v.specularMap,Bt=!!v.specularColorMap,ee=!!v.specularIntensityMap,R=Mt&&!!v.transmissionMap,dt=Mt&&!!v.thicknessMap,G=!!v.gradientMap,j=!!v.alphaMap,pt=v.alphaTest>0,ut=!!v.alphaHash,Nt=!!v.extensions;let ne=_i;v.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ne=n.toneMapping);const me={shaderID:ot,shaderType:v.type,shaderName:v.name,vertexShader:st,fragmentShader:N,defines:v.defines,customVertexShaderID:H,customFragmentShaderID:et,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:m,batching:mt,batchingColor:mt&&V._colorsTexture!==null,instancing:gt,instancingColor:gt&&V.instanceColor!==null,instancingMorph:gt&&V.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ln,alphaToCoverage:!!v.alphaToCoverage,map:kt,matcap:zt,envMap:wt,envMapMode:wt&&J.mapping,envMapCubeUVHeight:z,aoMap:E,lightMap:Jt,bumpMap:Rt,normalMap:Dt,displacementMap:u&&yt,emissiveMap:Xt,normalMapObjectSpace:Dt&&v.normalMapType===Rl,normalMapTangentSpace:Dt&&v.normalMapType===Al,metalnessMap:St,roughnessMap:S,anisotropy:g,anisotropyMap:ht,clearcoat:U,clearcoatMap:xt,clearcoatNormalMap:Wt,clearcoatRoughnessMap:at,dispersion:Z,iridescence:it,iridescenceMap:bt,iridescenceThicknessMap:At,sheen:X,sheenColorMap:Ct,sheenRoughnessMap:$t,specularMap:Ht,specularColorMap:Bt,specularIntensityMap:ee,transmission:Mt,transmissionMap:R,thicknessMap:dt,gradientMap:G,opaque:v.transparent===!1&&v.blending===Qi&&v.alphaToCoverage===!1,alphaMap:j,alphaTest:pt,alphaHash:ut,combine:v.combine,mapUv:kt&&$(v.map.channel),aoMapUv:E&&$(v.aoMap.channel),lightMapUv:Jt&&$(v.lightMap.channel),bumpMapUv:Rt&&$(v.bumpMap.channel),normalMapUv:Dt&&$(v.normalMap.channel),displacementMapUv:yt&&$(v.displacementMap.channel),emissiveMapUv:Xt&&$(v.emissiveMap.channel),metalnessMapUv:St&&$(v.metalnessMap.channel),roughnessMapUv:S&&$(v.roughnessMap.channel),anisotropyMapUv:ht&&$(v.anisotropyMap.channel),clearcoatMapUv:xt&&$(v.clearcoatMap.channel),clearcoatNormalMapUv:Wt&&$(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&$(v.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&$(v.iridescenceMap.channel),iridescenceThicknessMapUv:At&&$(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&$(v.sheenColorMap.channel),sheenRoughnessMapUv:$t&&$(v.sheenRoughnessMap.channel),specularMapUv:Ht&&$(v.specularMap.channel),specularColorMapUv:Bt&&$(v.specularColorMap.channel),specularIntensityMapUv:ee&&$(v.specularIntensityMap.channel),transmissionMapUv:R&&$(v.transmissionMap.channel),thicknessMapUv:dt&&$(v.thicknessMap.channel),alphaMapUv:j&&$(v.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Dt||g),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!K.attributes.uv&&(kt||j),fog:!!Y,useFog:v.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ct,skinning:V.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:nt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:kt&&v.map.isVideoTexture===!0&&Zt.getTransfer(v.map.colorSpace)===te,decodeVideoTextureEmissive:Xt&&v.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(v.emissiveMap.colorSpace)===te,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Xe,flipSided:v.side===Se,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Nt&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&v.extensions.multiDraw===!0||mt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return me.vertexUv1s=c.has(1),me.vertexUv2s=c.has(2),me.vertexUv3s=c.has(3),c.clear(),me}function d(v){const b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(const A in v.defines)b.push(A),b.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(T(b,v),M(b,v),b.push(n.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function T(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function M(v,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),v.push(o.mask)}function y(v){const b=x[v.type];let A;if(b){const W=qe[b];A=fr.clone(W.uniforms)}else A=v.uniforms;return A}function I(v,b){let A;for(let W=0,V=f.length;W<V;W++){const Y=f[W];if(Y.cacheKey===b){A=Y,++A.usedTimes;break}}return A===void 0&&(A=new Tu(n,b,v,a),f.push(A)),A}function C(v){if(--v.usedTimes===0){const b=f.indexOf(v);f[b]=f[f.length-1],f.pop(),v.destroy()}}function w(v){l.remove(v)}function D(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:y,acquireProgram:I,releaseProgram:C,releaseShaderCache:w,programs:f,dispose:D}}function Pu(){let n=new WeakMap;function t(s){return n.has(s)}function e(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function i(s){n.delete(s)}function r(s,o,l){n.get(s)[o]=l}function a(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:a}}function Lu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Ks(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Qs(){const n=[];let t=0;const e=[],i=[],r=[];function a(){t=0,e.length=0,i.length=0,r.length=0}function s(h,u,m,x,$,p){let d=n[t];return d===void 0?(d={id:h.id,object:h,geometry:u,material:m,groupOrder:x,renderOrder:h.renderOrder,z:$,group:p},n[t]=d):(d.id=h.id,d.object=h,d.geometry=u,d.material=m,d.groupOrder=x,d.renderOrder=h.renderOrder,d.z=$,d.group=p),t++,d}function o(h,u,m,x,$,p){const d=s(h,u,m,x,$,p);m.transmission>0?i.push(d):m.transparent===!0?r.push(d):e.push(d)}function l(h,u,m,x,$,p){const d=s(h,u,m,x,$,p);m.transmission>0?i.unshift(d):m.transparent===!0?r.unshift(d):e.unshift(d)}function c(h,u){e.length>1&&e.sort(h||Lu),i.length>1&&i.sort(u||Ks),r.length>1&&r.sort(u||Ks)}function f(){for(let h=t,u=n.length;h<u;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:r,init:a,push:o,unshift:l,finish:f,sort:c}}function Iu(){let n=new WeakMap;function t(i,r){const a=n.get(i);let s;return a===void 0?(s=new Qs,n.set(i,[s])):r>=a.length?(s=new Qs,a.push(s)):s=a[r],s}function e(){n=new WeakMap}return{get:t,dispose:e}}function Du(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Gt};break;case"SpotLight":e={position:new k,direction:new k,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function Nu(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Uu=0;function Bu(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Fu(n){const t=new Du,e=Nu(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);const r=new k,a=new se,s=new se;function o(c){let f=0,h=0,u=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let m=0,x=0,$=0,p=0,d=0,T=0,M=0,y=0,I=0,C=0,w=0;c.sort(Bu);for(let v=0,b=c.length;v<b;v++){const A=c[v],W=A.color,V=A.intensity,Y=A.distance,K=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)f+=W.r*V,h+=W.g*V,u+=W.b*V;else if(A.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(A.sh.coefficients[q],V);w++}else if(A.isDirectionalLight){const q=t.get(A);if(q.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const J=A.shadow,z=e.get(A);z.shadowIntensity=J.intensity,z.shadowBias=J.bias,z.shadowNormalBias=J.normalBias,z.shadowRadius=J.radius,z.shadowMapSize=J.mapSize,i.directionalShadow[m]=z,i.directionalShadowMap[m]=K,i.directionalShadowMatrix[m]=A.shadow.matrix,T++}i.directional[m]=q,m++}else if(A.isSpotLight){const q=t.get(A);q.position.setFromMatrixPosition(A.matrixWorld),q.color.copy(W).multiplyScalar(V),q.distance=Y,q.coneCos=Math.cos(A.angle),q.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),q.decay=A.decay,i.spot[$]=q;const J=A.shadow;if(A.map&&(i.spotLightMap[I]=A.map,I++,J.updateMatrices(A),A.castShadow&&C++),i.spotLightMatrix[$]=J.matrix,A.castShadow){const z=e.get(A);z.shadowIntensity=J.intensity,z.shadowBias=J.bias,z.shadowNormalBias=J.normalBias,z.shadowRadius=J.radius,z.shadowMapSize=J.mapSize,i.spotShadow[$]=z,i.spotShadowMap[$]=K,y++}$++}else if(A.isRectAreaLight){const q=t.get(A);q.color.copy(W).multiplyScalar(V),q.halfWidth.set(A.width*.5,0,0),q.halfHeight.set(0,A.height*.5,0),i.rectArea[p]=q,p++}else if(A.isPointLight){const q=t.get(A);if(q.color.copy(A.color).multiplyScalar(A.intensity),q.distance=A.distance,q.decay=A.decay,A.castShadow){const J=A.shadow,z=e.get(A);z.shadowIntensity=J.intensity,z.shadowBias=J.bias,z.shadowNormalBias=J.normalBias,z.shadowRadius=J.radius,z.shadowMapSize=J.mapSize,z.shadowCameraNear=J.camera.near,z.shadowCameraFar=J.camera.far,i.pointShadow[x]=z,i.pointShadowMap[x]=K,i.pointShadowMatrix[x]=A.shadow.matrix,M++}i.point[x]=q,x++}else if(A.isHemisphereLight){const q=t.get(A);q.skyColor.copy(A.color).multiplyScalar(V),q.groundColor.copy(A.groundColor).multiplyScalar(V),i.hemi[d]=q,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=lt.LTC_FLOAT_1,i.rectAreaLTC2=lt.LTC_FLOAT_2):(i.rectAreaLTC1=lt.LTC_HALF_1,i.rectAreaLTC2=lt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;const D=i.hash;(D.directionalLength!==m||D.pointLength!==x||D.spotLength!==$||D.rectAreaLength!==p||D.hemiLength!==d||D.numDirectionalShadows!==T||D.numPointShadows!==M||D.numSpotShadows!==y||D.numSpotMaps!==I||D.numLightProbes!==w)&&(i.directional.length=m,i.spot.length=$,i.rectArea.length=p,i.point.length=x,i.hemi.length=d,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+I-C,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=w,D.directionalLength=m,D.pointLength=x,D.spotLength=$,D.rectAreaLength=p,D.hemiLength=d,D.numDirectionalShadows=T,D.numPointShadows=M,D.numSpotShadows=y,D.numSpotMaps=I,D.numLightProbes=w,i.version=Uu++)}function l(c,f){let h=0,u=0,m=0,x=0,$=0;const p=f.matrixWorldInverse;for(let d=0,T=c.length;d<T;d++){const M=c[d];if(M.isDirectionalLight){const y=i.directional[h];y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(p),h++}else if(M.isSpotLight){const y=i.spot[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(p),m++}else if(M.isRectAreaLight){const y=i.rectArea[x];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(p),s.identity(),a.copy(M.matrixWorld),a.premultiply(p),s.extractRotation(a),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),x++}else if(M.isPointLight){const y=i.point[u];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(p),u++}else if(M.isHemisphereLight){const y=i.hemi[$];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(p),$++}}}return{setup:o,setupView:l,state:i}}function Js(n){const t=new Fu(n),e=[],i=[];function r(f){c.camera=f,e.length=0,i.length=0}function a(f){e.push(f)}function s(f){i.push(f)}function o(){t.setup(e)}function l(f){t.setupView(e,f)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:s}}function ku(n){let t=new WeakMap;function e(r,a=0){const s=t.get(r);let o;return s===void 0?(o=new Js(n),t.set(r,[o])):a>=s.length?(o=new Js(n),s.push(o)):o=s[a],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const Ou=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zu=`uniform sampler2D shadow_pass;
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
}`;function Vu(n,t,e){let i=new Lo;const r=new Ot,a=new Ot,s=new ae,o=new pc({depthPacking:wl}),l=new mc,c={},f=e.maxTextureSize,h={[xi]:Se,[Se]:xi,[Xe]:Xe},u=new xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:Ou,fragmentShader:zu}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const x=new Ge;x.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const $=new ze(x,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=so;let d=this.type;this.render=function(C,w,D){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;const v=n.getRenderTarget(),b=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),W=n.state;W.setBlending(ri),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const V=d!==ei&&this.type===ei,Y=d===ei&&this.type!==ei;for(let K=0,q=C.length;K<q;K++){const J=C[K],z=J.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const ot=z.getFrameExtents();if(r.multiply(ot),a.copy(z.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(a.x=Math.floor(f/ot.x),r.x=a.x*ot.x,z.mapSize.x=a.x),r.y>f&&(a.y=Math.floor(f/ot.y),r.y=a.y*ot.y,z.mapSize.y=a.y)),z.map===null||V===!0||Y===!0){const tt=this.type!==ei?{minFilter:Ve,magFilter:Ve}:{};z.map!==null&&z.map.dispose(),z.map=new He(r.x,r.y,tt),z.map.texture.name=J.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();const B=z.getViewportCount();for(let tt=0;tt<B;tt++){const nt=z.getViewport(tt);s.set(a.x*nt.x,a.y*nt.y,a.x*nt.z,a.y*nt.w),W.viewport(s),z.updateMatrices(J,tt),i=z.getFrustum(),y(w,D,z.camera,J,this.type)}z.isPointLightShadow!==!0&&this.type===ei&&T(z,D),z.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(v,b,A)};function T(C,w){const D=t.update($);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,m.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new He(r.x,r.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(w,null,D,u,$,null),m.uniforms.shadow_pass.value=C.mapPass.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(w,null,D,m,$,null)}function M(C,w,D,v){let b=null;const A=D.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(A!==void 0)b=A;else if(b=D.isPointLight===!0?l:o,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const W=b.uuid,V=w.uuid;let Y=c[W];Y===void 0&&(Y={},c[W]=Y);let K=Y[V];K===void 0&&(K=b.clone(),Y[V]=K,w.addEventListener("dispose",I)),b=K}if(b.visible=w.visible,b.wireframe=w.wireframe,v===ei?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:h[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,D.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const W=n.properties.get(b);W.light=D}return b}function y(C,w,D,v,b){if(C.visible===!1)return;if(C.layers.test(w.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===ei)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,C.matrixWorld);const V=t.update(C),Y=C.material;if(Array.isArray(Y)){const K=V.groups;for(let q=0,J=K.length;q<J;q++){const z=K[q],ot=Y[z.materialIndex];if(ot&&ot.visible){const B=M(C,ot,v,b);C.onBeforeShadow(n,C,w,D,V,B,z),n.renderBufferDirect(D,null,V,B,C,z),C.onAfterShadow(n,C,w,D,V,B,z)}}}else if(Y.visible){const K=M(C,Y,v,b);C.onBeforeShadow(n,C,w,D,V,K,null),n.renderBufferDirect(D,null,V,K,C,null),C.onAfterShadow(n,C,w,D,V,K,null)}}const W=C.children;for(let V=0,Y=W.length;V<Y;V++)y(W[V],w,D,v,b)}function I(C){C.target.removeEventListener("dispose",I);for(const D in c){const v=c[D],b=C.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}const Hu={[Qr]:Jr,[ta]:na,[ea]:ra,[nn]:ia,[Jr]:Qr,[na]:ta,[ra]:ea,[ia]:nn};function Gu(n,t){function e(){let R=!1;const dt=new ae;let G=null;const j=new ae(0,0,0,0);return{setMask:function(pt){G!==pt&&!R&&(n.colorMask(pt,pt,pt,pt),G=pt)},setLocked:function(pt){R=pt},setClear:function(pt,ut,Nt,ne,me){me===!0&&(pt*=ne,ut*=ne,Nt*=ne),dt.set(pt,ut,Nt,ne),j.equals(dt)===!1&&(n.clearColor(pt,ut,Nt,ne),j.copy(dt))},reset:function(){R=!1,G=null,j.set(-1,0,0,0)}}}function i(){let R=!1,dt=!1,G=null,j=null,pt=null;return{setReversed:function(ut){if(dt!==ut){const Nt=t.get("EXT_clip_control");dt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);const ne=pt;pt=null,this.setClear(ne)}dt=ut},getReversed:function(){return dt},setTest:function(ut){ut?Q(n.DEPTH_TEST):ct(n.DEPTH_TEST)},setMask:function(ut){G!==ut&&!R&&(n.depthMask(ut),G=ut)},setFunc:function(ut){if(dt&&(ut=Hu[ut]),j!==ut){switch(ut){case Qr:n.depthFunc(n.NEVER);break;case Jr:n.depthFunc(n.ALWAYS);break;case ta:n.depthFunc(n.LESS);break;case nn:n.depthFunc(n.LEQUAL);break;case ea:n.depthFunc(n.EQUAL);break;case ia:n.depthFunc(n.GEQUAL);break;case na:n.depthFunc(n.GREATER);break;case ra:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}j=ut}},setLocked:function(ut){R=ut},setClear:function(ut){pt!==ut&&(dt&&(ut=1-ut),n.clearDepth(ut),pt=ut)},reset:function(){R=!1,G=null,j=null,pt=null,dt=!1}}}function r(){let R=!1,dt=null,G=null,j=null,pt=null,ut=null,Nt=null,ne=null,me=null;return{setTest:function(Qt){R||(Qt?Q(n.STENCIL_TEST):ct(n.STENCIL_TEST))},setMask:function(Qt){dt!==Qt&&!R&&(n.stencilMask(Qt),dt=Qt)},setFunc:function(Qt,De,Ze){(G!==Qt||j!==De||pt!==Ze)&&(n.stencilFunc(Qt,De,Ze),G=Qt,j=De,pt=Ze)},setOp:function(Qt,De,Ze){(ut!==Qt||Nt!==De||ne!==Ze)&&(n.stencilOp(Qt,De,Ze),ut=Qt,Nt=De,ne=Ze)},setLocked:function(Qt){R=Qt},setClear:function(Qt){me!==Qt&&(n.clearStencil(Qt),me=Qt)},reset:function(){R=!1,dt=null,G=null,j=null,pt=null,ut=null,Nt=null,ne=null,me=null}}}const a=new e,s=new i,o=new r,l=new WeakMap,c=new WeakMap;let f={},h={},u=new WeakMap,m=[],x=null,$=!1,p=null,d=null,T=null,M=null,y=null,I=null,C=null,w=new Gt(0,0,0),D=0,v=!1,b=null,A=null,W=null,V=null,Y=null;const K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,J=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(z)[1]),q=J>=1):z.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),q=J>=2);let ot=null,B={};const tt=n.getParameter(n.SCISSOR_BOX),nt=n.getParameter(n.VIEWPORT),st=new ae().fromArray(tt),N=new ae().fromArray(nt);function H(R,dt,G,j){const pt=new Uint8Array(4),ut=n.createTexture();n.bindTexture(R,ut),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Nt=0;Nt<G;Nt++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(dt,0,n.RGBA,1,1,j,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D(dt+Nt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return ut}const et={};et[n.TEXTURE_2D]=H(n.TEXTURE_2D,n.TEXTURE_2D,1),et[n.TEXTURE_CUBE_MAP]=H(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[n.TEXTURE_2D_ARRAY]=H(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),et[n.TEXTURE_3D]=H(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),Q(n.DEPTH_TEST),s.setFunc(nn),Rt(!1),Dt(is),Q(n.CULL_FACE),E(ri);function Q(R){f[R]!==!0&&(n.enable(R),f[R]=!0)}function ct(R){f[R]!==!1&&(n.disable(R),f[R]=!1)}function gt(R,dt){return h[R]!==dt?(n.bindFramebuffer(R,dt),h[R]=dt,R===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=dt),R===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=dt),!0):!1}function mt(R,dt){let G=m,j=!1;if(R){G=u.get(dt),G===void 0&&(G=[],u.set(dt,G));const pt=R.textures;if(G.length!==pt.length||G[0]!==n.COLOR_ATTACHMENT0){for(let ut=0,Nt=pt.length;ut<Nt;ut++)G[ut]=n.COLOR_ATTACHMENT0+ut;G.length=pt.length,j=!0}}else G[0]!==n.BACK&&(G[0]=n.BACK,j=!0);j&&n.drawBuffers(G)}function kt(R){return x!==R?(n.useProgram(R),x=R,!0):!1}const zt={[Ci]:n.FUNC_ADD,[tl]:n.FUNC_SUBTRACT,[el]:n.FUNC_REVERSE_SUBTRACT};zt[il]=n.MIN,zt[nl]=n.MAX;const wt={[rl]:n.ZERO,[al]:n.ONE,[sl]:n.SRC_COLOR,[jr]:n.SRC_ALPHA,[hl]:n.SRC_ALPHA_SATURATE,[dl]:n.DST_COLOR,[ll]:n.DST_ALPHA,[ol]:n.ONE_MINUS_SRC_COLOR,[Kr]:n.ONE_MINUS_SRC_ALPHA,[fl]:n.ONE_MINUS_DST_COLOR,[cl]:n.ONE_MINUS_DST_ALPHA,[ul]:n.CONSTANT_COLOR,[pl]:n.ONE_MINUS_CONSTANT_COLOR,[ml]:n.CONSTANT_ALPHA,[gl]:n.ONE_MINUS_CONSTANT_ALPHA};function E(R,dt,G,j,pt,ut,Nt,ne,me,Qt){if(R===ri){$===!0&&(ct(n.BLEND),$=!1);return}if($===!1&&(Q(n.BLEND),$=!0),R!==Jo){if(R!==p||Qt!==v){if((d!==Ci||y!==Ci)&&(n.blendEquation(n.FUNC_ADD),d=Ci,y=Ci),Qt)switch(R){case Qi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ji:n.blendFunc(n.ONE,n.ONE);break;case ns:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rs:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case Qi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ji:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ns:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rs:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}T=null,M=null,I=null,C=null,w.set(0,0,0),D=0,p=R,v=Qt}return}pt=pt||dt,ut=ut||G,Nt=Nt||j,(dt!==d||pt!==y)&&(n.blendEquationSeparate(zt[dt],zt[pt]),d=dt,y=pt),(G!==T||j!==M||ut!==I||Nt!==C)&&(n.blendFuncSeparate(wt[G],wt[j],wt[ut],wt[Nt]),T=G,M=j,I=ut,C=Nt),(ne.equals(w)===!1||me!==D)&&(n.blendColor(ne.r,ne.g,ne.b,me),w.copy(ne),D=me),p=R,v=!1}function Jt(R,dt){R.side===Xe?ct(n.CULL_FACE):Q(n.CULL_FACE);let G=R.side===Se;dt&&(G=!G),Rt(G),R.blending===Qi&&R.transparent===!1?E(ri):E(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),s.setFunc(R.depthFunc),s.setTest(R.depthTest),s.setMask(R.depthWrite),a.setMask(R.colorWrite);const j=R.stencilWrite;o.setTest(j),j&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Xt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):ct(n.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(R){b!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),b=R)}function Dt(R){R!==jo?(Q(n.CULL_FACE),R!==A&&(R===is?n.cullFace(n.BACK):R===Ko?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ct(n.CULL_FACE),A=R}function yt(R){R!==W&&(q&&n.lineWidth(R),W=R)}function Xt(R,dt,G){R?(Q(n.POLYGON_OFFSET_FILL),(V!==dt||Y!==G)&&(n.polygonOffset(dt,G),V=dt,Y=G)):ct(n.POLYGON_OFFSET_FILL)}function St(R){R?Q(n.SCISSOR_TEST):ct(n.SCISSOR_TEST)}function S(R){R===void 0&&(R=n.TEXTURE0+K-1),ot!==R&&(n.activeTexture(R),ot=R)}function g(R,dt,G){G===void 0&&(ot===null?G=n.TEXTURE0+K-1:G=ot);let j=B[G];j===void 0&&(j={type:void 0,texture:void 0},B[G]=j),(j.type!==R||j.texture!==dt)&&(ot!==G&&(n.activeTexture(G),ot=G),n.bindTexture(R,dt||et[R]),j.type=R,j.texture=dt)}function U(){const R=B[ot];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Z(){try{n.compressedTexImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function it(){try{n.compressedTexImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function X(){try{n.texSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Mt(){try{n.texSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ht(){try{n.compressedTexSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function xt(){try{n.compressedTexSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Wt(){try{n.texStorage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function at(){try{n.texStorage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function bt(){try{n.texImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function At(){try{n.texImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ct(R){st.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),st.copy(R))}function $t(R){N.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),N.copy(R))}function Ht(R,dt){let G=c.get(dt);G===void 0&&(G=new WeakMap,c.set(dt,G));let j=G.get(R);j===void 0&&(j=n.getUniformBlockIndex(dt,R.name),G.set(R,j))}function Bt(R,dt){const j=c.get(dt).get(R);l.get(dt)!==j&&(n.uniformBlockBinding(dt,j,R.__bindingPointIndex),l.set(dt,j))}function ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},ot=null,B={},h={},u=new WeakMap,m=[],x=null,$=!1,p=null,d=null,T=null,M=null,y=null,I=null,C=null,w=new Gt(0,0,0),D=0,v=!1,b=null,A=null,W=null,V=null,Y=null,st.set(0,0,n.canvas.width,n.canvas.height),N.set(0,0,n.canvas.width,n.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:Q,disable:ct,bindFramebuffer:gt,drawBuffers:mt,useProgram:kt,setBlending:E,setMaterial:Jt,setFlipSided:Rt,setCullFace:Dt,setLineWidth:yt,setPolygonOffset:Xt,setScissorTest:St,activeTexture:S,bindTexture:g,unbindTexture:U,compressedTexImage2D:Z,compressedTexImage3D:it,texImage2D:bt,texImage3D:At,updateUBOMapping:Ht,uniformBlockBinding:Bt,texStorage2D:Wt,texStorage3D:at,texSubImage2D:X,texSubImage3D:Mt,compressedTexSubImage2D:ht,compressedTexSubImage3D:xt,scissor:Ct,viewport:$t,reset:ee}}function Wu(n,t,e,i,r,a,s){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,f=new WeakMap;let h;const u=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(S,g){return m?new OffscreenCanvas(S,g):dr("canvas")}function $(S,g,U){let Z=1;const it=St(S);if((it.width>U||it.height>U)&&(Z=U/Math.max(it.width,it.height)),Z<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){const X=Math.floor(Z*it.width),Mt=Math.floor(Z*it.height);h===void 0&&(h=x(X,Mt));const ht=g?x(X,Mt):h;return ht.width=X,ht.height=Mt,ht.getContext("2d").drawImage(S,0,0,X,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+X+"x"+Mt+")."),ht}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),S;return S}function p(S){return S.generateMipmaps}function d(S){n.generateMipmap(S)}function T(S){return S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?n.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(S,g,U,Z,it=!1){if(S!==null){if(n[S]!==void 0)return n[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let X=g;if(g===n.RED&&(U===n.FLOAT&&(X=n.R32F),U===n.HALF_FLOAT&&(X=n.R16F),U===n.UNSIGNED_BYTE&&(X=n.R8)),g===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(X=n.R8UI),U===n.UNSIGNED_SHORT&&(X=n.R16UI),U===n.UNSIGNED_INT&&(X=n.R32UI),U===n.BYTE&&(X=n.R8I),U===n.SHORT&&(X=n.R16I),U===n.INT&&(X=n.R32I)),g===n.RG&&(U===n.FLOAT&&(X=n.RG32F),U===n.HALF_FLOAT&&(X=n.RG16F),U===n.UNSIGNED_BYTE&&(X=n.RG8)),g===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&(X=n.RG8UI),U===n.UNSIGNED_SHORT&&(X=n.RG16UI),U===n.UNSIGNED_INT&&(X=n.RG32UI),U===n.BYTE&&(X=n.RG8I),U===n.SHORT&&(X=n.RG16I),U===n.INT&&(X=n.RG32I)),g===n.RGB_INTEGER&&(U===n.UNSIGNED_BYTE&&(X=n.RGB8UI),U===n.UNSIGNED_SHORT&&(X=n.RGB16UI),U===n.UNSIGNED_INT&&(X=n.RGB32UI),U===n.BYTE&&(X=n.RGB8I),U===n.SHORT&&(X=n.RGB16I),U===n.INT&&(X=n.RGB32I)),g===n.RGBA_INTEGER&&(U===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),U===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),U===n.UNSIGNED_INT&&(X=n.RGBA32UI),U===n.BYTE&&(X=n.RGBA8I),U===n.SHORT&&(X=n.RGBA16I),U===n.INT&&(X=n.RGBA32I)),g===n.RGB&&U===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),g===n.RGBA){const Mt=it?lr:Zt.getTransfer(Z);U===n.FLOAT&&(X=n.RGBA32F),U===n.HALF_FLOAT&&(X=n.RGBA16F),U===n.UNSIGNED_BYTE&&(X=Mt===te?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function y(S,g){let U;return S?g===null||g===Di||g===sn?U=n.DEPTH24_STENCIL8:g===ii?U=n.DEPTH32F_STENCIL8:g===$n&&(U=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Di||g===sn?U=n.DEPTH_COMPONENT24:g===ii?U=n.DEPTH_COMPONENT32F:g===$n&&(U=n.DEPTH_COMPONENT16),U}function I(S,g){return p(S)===!0||S.isFramebufferTexture&&S.minFilter!==Ve&&S.minFilter!==Ye?Math.log2(Math.max(g.width,g.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?g.mipmaps.length:1}function C(S){const g=S.target;g.removeEventListener("dispose",C),D(g),g.isVideoTexture&&f.delete(g)}function w(S){const g=S.target;g.removeEventListener("dispose",w),b(g)}function D(S){const g=i.get(S);if(g.__webglInit===void 0)return;const U=S.source,Z=u.get(U);if(Z){const it=Z[g.__cacheKey];it.usedTimes--,it.usedTimes===0&&v(S),Object.keys(Z).length===0&&u.delete(U)}i.remove(S)}function v(S){const g=i.get(S);n.deleteTexture(g.__webglTexture);const U=S.source,Z=u.get(U);delete Z[g.__cacheKey],s.memory.textures--}function b(S){const g=i.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),i.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(g.__webglFramebuffer[Z]))for(let it=0;it<g.__webglFramebuffer[Z].length;it++)n.deleteFramebuffer(g.__webglFramebuffer[Z][it]);else n.deleteFramebuffer(g.__webglFramebuffer[Z]);g.__webglDepthbuffer&&n.deleteRenderbuffer(g.__webglDepthbuffer[Z])}else{if(Array.isArray(g.__webglFramebuffer))for(let Z=0;Z<g.__webglFramebuffer.length;Z++)n.deleteFramebuffer(g.__webglFramebuffer[Z]);else n.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&n.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&n.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let Z=0;Z<g.__webglColorRenderbuffer.length;Z++)g.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(g.__webglColorRenderbuffer[Z]);g.__webglDepthRenderbuffer&&n.deleteRenderbuffer(g.__webglDepthRenderbuffer)}const U=S.textures;for(let Z=0,it=U.length;Z<it;Z++){const X=i.get(U[Z]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),s.memory.textures--),i.remove(U[Z])}i.remove(S)}let A=0;function W(){A=0}function V(){const S=A;return S>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+r.maxTextures),A+=1,S}function Y(S){const g=[];return g.push(S.wrapS),g.push(S.wrapT),g.push(S.wrapR||0),g.push(S.magFilter),g.push(S.minFilter),g.push(S.anisotropy),g.push(S.internalFormat),g.push(S.format),g.push(S.type),g.push(S.generateMipmaps),g.push(S.premultiplyAlpha),g.push(S.flipY),g.push(S.unpackAlignment),g.push(S.colorSpace),g.join()}function K(S,g){const U=i.get(S);if(S.isVideoTexture&&yt(S),S.isRenderTargetTexture===!1&&S.version>0&&U.__version!==S.version){const Z=S.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(U,S,g);return}}e.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+g)}function q(S,g){const U=i.get(S);if(S.version>0&&U.__version!==S.version){N(U,S,g);return}e.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+g)}function J(S,g){const U=i.get(S);if(S.version>0&&U.__version!==S.version){N(U,S,g);return}e.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+g)}function z(S,g){const U=i.get(S);if(S.version>0&&U.__version!==S.version){H(U,S,g);return}e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+g)}const ot={[oa]:n.REPEAT,[Li]:n.CLAMP_TO_EDGE,[la]:n.MIRRORED_REPEAT},B={[Ve]:n.NEAREST,[El]:n.NEAREST_MIPMAP_NEAREST,[Cn]:n.NEAREST_MIPMAP_LINEAR,[Ye]:n.LINEAR,[_r]:n.LINEAR_MIPMAP_NEAREST,[Ii]:n.LINEAR_MIPMAP_LINEAR},tt={[Cl]:n.NEVER,[Ul]:n.ALWAYS,[Pl]:n.LESS,[vo]:n.LEQUAL,[Ll]:n.EQUAL,[Nl]:n.GEQUAL,[Il]:n.GREATER,[Dl]:n.NOTEQUAL};function nt(S,g){if(g.type===ii&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===Ye||g.magFilter===_r||g.magFilter===Cn||g.magFilter===Ii||g.minFilter===Ye||g.minFilter===_r||g.minFilter===Cn||g.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(S,n.TEXTURE_WRAP_S,ot[g.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,ot[g.wrapT]),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,ot[g.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,B[g.magFilter]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,B[g.minFilter]),g.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,tt[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Ve||g.minFilter!==Cn&&g.minFilter!==Ii||g.type===ii&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||i.get(g).__currentAnisotropy){const U=t.get("EXT_texture_filter_anisotropic");n.texParameterf(S,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,r.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy}}}function st(S,g){let U=!1;S.__webglInit===void 0&&(S.__webglInit=!0,g.addEventListener("dispose",C));const Z=g.source;let it=u.get(Z);it===void 0&&(it={},u.set(Z,it));const X=Y(g);if(X!==S.__cacheKey){it[X]===void 0&&(it[X]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,U=!0),it[X].usedTimes++;const Mt=it[S.__cacheKey];Mt!==void 0&&(it[S.__cacheKey].usedTimes--,Mt.usedTimes===0&&v(g)),S.__cacheKey=X,S.__webglTexture=it[X].texture}return U}function N(S,g,U){let Z=n.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),g.isData3DTexture&&(Z=n.TEXTURE_3D);const it=st(S,g),X=g.source;e.bindTexture(Z,S.__webglTexture,n.TEXTURE0+U);const Mt=i.get(X);if(X.version!==Mt.__version||it===!0){e.activeTexture(n.TEXTURE0+U);const ht=Zt.getPrimaries(Zt.workingColorSpace),xt=g.colorSpace===gi?null:Zt.getPrimaries(g.colorSpace),Wt=g.colorSpace===gi||ht===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,g.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,g.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let at=$(g.image,!1,r.maxTextureSize);at=Xt(g,at);const bt=a.convert(g.format,g.colorSpace),At=a.convert(g.type);let Ct=M(g.internalFormat,bt,At,g.colorSpace,g.isVideoTexture);nt(Z,g);let $t;const Ht=g.mipmaps,Bt=g.isVideoTexture!==!0,ee=Mt.__version===void 0||it===!0,R=X.dataReady,dt=I(g,at);if(g.isDepthTexture)Ct=y(g.format===on,g.type),ee&&(Bt?e.texStorage2D(n.TEXTURE_2D,1,Ct,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,Ct,at.width,at.height,0,bt,At,null));else if(g.isDataTexture)if(Ht.length>0){Bt&&ee&&e.texStorage2D(n.TEXTURE_2D,dt,Ct,Ht[0].width,Ht[0].height);for(let G=0,j=Ht.length;G<j;G++)$t=Ht[G],Bt?R&&e.texSubImage2D(n.TEXTURE_2D,G,0,0,$t.width,$t.height,bt,At,$t.data):e.texImage2D(n.TEXTURE_2D,G,Ct,$t.width,$t.height,0,bt,At,$t.data);g.generateMipmaps=!1}else Bt?(ee&&e.texStorage2D(n.TEXTURE_2D,dt,Ct,at.width,at.height),R&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,at.width,at.height,bt,At,at.data)):e.texImage2D(n.TEXTURE_2D,0,Ct,at.width,at.height,0,bt,At,at.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Bt&&ee&&e.texStorage3D(n.TEXTURE_2D_ARRAY,dt,Ct,Ht[0].width,Ht[0].height,at.depth);for(let G=0,j=Ht.length;G<j;G++)if($t=Ht[G],g.format!==Oe)if(bt!==null)if(Bt){if(R)if(g.layerUpdates.size>0){const pt=Rs($t.width,$t.height,g.format,g.type);for(const ut of g.layerUpdates){const Nt=$t.data.subarray(ut*pt/$t.data.BYTES_PER_ELEMENT,(ut+1)*pt/$t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,ut,$t.width,$t.height,1,bt,Nt)}g.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,0,$t.width,$t.height,at.depth,bt,$t.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,G,Ct,$t.width,$t.height,at.depth,0,$t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?R&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,0,$t.width,$t.height,at.depth,bt,At,$t.data):e.texImage3D(n.TEXTURE_2D_ARRAY,G,Ct,$t.width,$t.height,at.depth,0,bt,At,$t.data)}else{Bt&&ee&&e.texStorage2D(n.TEXTURE_2D,dt,Ct,Ht[0].width,Ht[0].height);for(let G=0,j=Ht.length;G<j;G++)$t=Ht[G],g.format!==Oe?bt!==null?Bt?R&&e.compressedTexSubImage2D(n.TEXTURE_2D,G,0,0,$t.width,$t.height,bt,$t.data):e.compressedTexImage2D(n.TEXTURE_2D,G,Ct,$t.width,$t.height,0,$t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?R&&e.texSubImage2D(n.TEXTURE_2D,G,0,0,$t.width,$t.height,bt,At,$t.data):e.texImage2D(n.TEXTURE_2D,G,Ct,$t.width,$t.height,0,bt,At,$t.data)}else if(g.isDataArrayTexture)if(Bt){if(ee&&e.texStorage3D(n.TEXTURE_2D_ARRAY,dt,Ct,at.width,at.height,at.depth),R)if(g.layerUpdates.size>0){const G=Rs(at.width,at.height,g.format,g.type);for(const j of g.layerUpdates){const pt=at.data.subarray(j*G/at.data.BYTES_PER_ELEMENT,(j+1)*G/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,at.width,at.height,1,bt,At,pt)}g.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,bt,At,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ct,at.width,at.height,at.depth,0,bt,At,at.data);else if(g.isData3DTexture)Bt?(ee&&e.texStorage3D(n.TEXTURE_3D,dt,Ct,at.width,at.height,at.depth),R&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,bt,At,at.data)):e.texImage3D(n.TEXTURE_3D,0,Ct,at.width,at.height,at.depth,0,bt,At,at.data);else if(g.isFramebufferTexture){if(ee)if(Bt)e.texStorage2D(n.TEXTURE_2D,dt,Ct,at.width,at.height);else{let G=at.width,j=at.height;for(let pt=0;pt<dt;pt++)e.texImage2D(n.TEXTURE_2D,pt,Ct,G,j,0,bt,At,null),G>>=1,j>>=1}}else if(Ht.length>0){if(Bt&&ee){const G=St(Ht[0]);e.texStorage2D(n.TEXTURE_2D,dt,Ct,G.width,G.height)}for(let G=0,j=Ht.length;G<j;G++)$t=Ht[G],Bt?R&&e.texSubImage2D(n.TEXTURE_2D,G,0,0,bt,At,$t):e.texImage2D(n.TEXTURE_2D,G,Ct,bt,At,$t);g.generateMipmaps=!1}else if(Bt){if(ee){const G=St(at);e.texStorage2D(n.TEXTURE_2D,dt,Ct,G.width,G.height)}R&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt,At,at)}else e.texImage2D(n.TEXTURE_2D,0,Ct,bt,At,at);p(g)&&d(Z),Mt.__version=X.version,g.onUpdate&&g.onUpdate(g)}S.__version=g.version}function H(S,g,U){if(g.image.length!==6)return;const Z=st(S,g),it=g.source;e.bindTexture(n.TEXTURE_CUBE_MAP,S.__webglTexture,n.TEXTURE0+U);const X=i.get(it);if(it.version!==X.__version||Z===!0){e.activeTexture(n.TEXTURE0+U);const Mt=Zt.getPrimaries(Zt.workingColorSpace),ht=g.colorSpace===gi?null:Zt.getPrimaries(g.colorSpace),xt=g.colorSpace===gi||Mt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,g.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,g.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const Wt=g.isCompressedTexture||g.image[0].isCompressedTexture,at=g.image[0]&&g.image[0].isDataTexture,bt=[];for(let j=0;j<6;j++)!Wt&&!at?bt[j]=$(g.image[j],!0,r.maxCubemapSize):bt[j]=at?g.image[j].image:g.image[j],bt[j]=Xt(g,bt[j]);const At=bt[0],Ct=a.convert(g.format,g.colorSpace),$t=a.convert(g.type),Ht=M(g.internalFormat,Ct,$t,g.colorSpace),Bt=g.isVideoTexture!==!0,ee=X.__version===void 0||Z===!0,R=it.dataReady;let dt=I(g,At);nt(n.TEXTURE_CUBE_MAP,g);let G;if(Wt){Bt&&ee&&e.texStorage2D(n.TEXTURE_CUBE_MAP,dt,Ht,At.width,At.height);for(let j=0;j<6;j++){G=bt[j].mipmaps;for(let pt=0;pt<G.length;pt++){const ut=G[pt];g.format!==Oe?Ct!==null?Bt?R&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,0,0,ut.width,ut.height,Ct,ut.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,Ht,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?R&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,0,0,ut.width,ut.height,Ct,$t,ut.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,Ht,ut.width,ut.height,0,Ct,$t,ut.data)}}}else{if(G=g.mipmaps,Bt&&ee){G.length>0&&dt++;const j=St(bt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,dt,Ht,j.width,j.height)}for(let j=0;j<6;j++)if(at){Bt?R&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,bt[j].width,bt[j].height,Ct,$t,bt[j].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ht,bt[j].width,bt[j].height,0,Ct,$t,bt[j].data);for(let pt=0;pt<G.length;pt++){const Nt=G[pt].image[j].image;Bt?R&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,0,0,Nt.width,Nt.height,Ct,$t,Nt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,Ht,Nt.width,Nt.height,0,Ct,$t,Nt.data)}}else{Bt?R&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ct,$t,bt[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ht,Ct,$t,bt[j]);for(let pt=0;pt<G.length;pt++){const ut=G[pt];Bt?R&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,0,0,Ct,$t,ut.image[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,Ht,Ct,$t,ut.image[j])}}}p(g)&&d(n.TEXTURE_CUBE_MAP),X.__version=it.version,g.onUpdate&&g.onUpdate(g)}S.__version=g.version}function et(S,g,U,Z,it,X){const Mt=a.convert(U.format,U.colorSpace),ht=a.convert(U.type),xt=M(U.internalFormat,Mt,ht,U.colorSpace),Wt=i.get(g),at=i.get(U);if(at.__renderTarget=g,!Wt.__hasExternalTextures){const bt=Math.max(1,g.width>>X),At=Math.max(1,g.height>>X);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,X,xt,bt,At,g.depth,0,Mt,ht,null):e.texImage2D(it,X,xt,bt,At,0,Mt,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,S),Dt(g)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,it,at.__webglTexture,0,Rt(g)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,it,at.__webglTexture,X),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Q(S,g,U){if(n.bindRenderbuffer(n.RENDERBUFFER,S),g.depthBuffer){const Z=g.depthTexture,it=Z&&Z.isDepthTexture?Z.type:null,X=y(g.stencilBuffer,it),Mt=g.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=Rt(g);Dt(g)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,X,g.width,g.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,X,g.width,g.height):n.renderbufferStorage(n.RENDERBUFFER,X,g.width,g.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,S)}else{const Z=g.textures;for(let it=0;it<Z.length;it++){const X=Z[it],Mt=a.convert(X.format,X.colorSpace),ht=a.convert(X.type),xt=M(X.internalFormat,Mt,ht,X.colorSpace),Wt=Rt(g);U&&Dt(g)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt,xt,g.width,g.height):Dt(g)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Wt,xt,g.width,g.height):n.renderbufferStorage(n.RENDERBUFFER,xt,g.width,g.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ct(S,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,S),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(g.depthTexture);Z.__renderTarget=g,(!Z.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),K(g.depthTexture,0);const it=Z.__webglTexture,X=Rt(g);if(g.depthTexture.format===tn)Dt(g)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(g.depthTexture.format===on)Dt(g)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function gt(S){const g=i.get(S),U=S.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==S.depthTexture){const Z=S.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),Z){const it=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,Z.removeEventListener("dispose",it)};Z.addEventListener("dispose",it),g.__depthDisposeCallback=it}g.__boundDepthTexture=Z}if(S.depthTexture&&!g.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");ct(g.__webglFramebuffer,S)}else if(U){g.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer[Z]),g.__webglDepthbuffer[Z]===void 0)g.__webglDepthbuffer[Z]=n.createRenderbuffer(),Q(g.__webglDepthbuffer[Z],S,!1);else{const it=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=g.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,X)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=n.createRenderbuffer(),Q(g.__webglDepthbuffer,S,!1);else{const Z=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=g.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,it)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(S,g,U){const Z=i.get(S);g!==void 0&&et(Z.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&gt(S)}function kt(S){const g=S.texture,U=i.get(S),Z=i.get(g);S.addEventListener("dispose",w);const it=S.textures,X=S.isWebGLCubeRenderTarget===!0,Mt=it.length>1;if(Mt||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=g.version,s.memory.textures++),X){U.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer[ht]=[];for(let xt=0;xt<g.mipmaps.length;xt++)U.__webglFramebuffer[ht][xt]=n.createFramebuffer()}else U.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer=[];for(let ht=0;ht<g.mipmaps.length;ht++)U.__webglFramebuffer[ht]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(Mt)for(let ht=0,xt=it.length;ht<xt;ht++){const Wt=i.get(it[ht]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=n.createTexture(),s.memory.textures++)}if(S.samples>0&&Dt(S)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let ht=0;ht<it.length;ht++){const xt=it[ht];U.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[ht]);const Wt=a.convert(xt.format,xt.colorSpace),at=a.convert(xt.type),bt=M(xt.internalFormat,Wt,at,xt.colorSpace,S.isXRRenderTarget===!0),At=Rt(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,At,bt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,U.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),Q(U.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),nt(n.TEXTURE_CUBE_MAP,g);for(let ht=0;ht<6;ht++)if(g.mipmaps&&g.mipmaps.length>0)for(let xt=0;xt<g.mipmaps.length;xt++)et(U.__webglFramebuffer[ht][xt],S,g,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,xt);else et(U.__webglFramebuffer[ht],S,g,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);p(g)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ht=0,xt=it.length;ht<xt;ht++){const Wt=it[ht],at=i.get(Wt);e.bindTexture(n.TEXTURE_2D,at.__webglTexture),nt(n.TEXTURE_2D,Wt),et(U.__webglFramebuffer,S,Wt,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,0),p(Wt)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ht=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,Z.__webglTexture),nt(ht,g),g.mipmaps&&g.mipmaps.length>0)for(let xt=0;xt<g.mipmaps.length;xt++)et(U.__webglFramebuffer[xt],S,g,n.COLOR_ATTACHMENT0,ht,xt);else et(U.__webglFramebuffer,S,g,n.COLOR_ATTACHMENT0,ht,0);p(g)&&d(ht),e.unbindTexture()}S.depthBuffer&&gt(S)}function zt(S){const g=S.textures;for(let U=0,Z=g.length;U<Z;U++){const it=g[U];if(p(it)){const X=T(S),Mt=i.get(it).__webglTexture;e.bindTexture(X,Mt),d(X),e.unbindTexture()}}}const wt=[],E=[];function Jt(S){if(S.samples>0){if(Dt(S)===!1){const g=S.textures,U=S.width,Z=S.height;let it=n.COLOR_BUFFER_BIT;const X=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=i.get(S),ht=g.length>1;if(ht)for(let xt=0;xt<g.length;xt++)e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let xt=0;xt<g.length;xt++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[xt]);const Wt=i.get(g[xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Wt,0)}n.blitFramebuffer(0,0,U,Z,0,0,U,Z,it,n.NEAREST),l===!0&&(wt.length=0,E.length=0,wt.push(n.COLOR_ATTACHMENT0+xt),S.depthBuffer&&S.resolveDepthBuffer===!1&&(wt.push(X),E.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,E)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,wt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let xt=0;xt<g.length;xt++){e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[xt]);const Wt=i.get(g[xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,Wt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){const g=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[g])}}}function Rt(S){return Math.min(r.maxSamples,S.samples)}function Dt(S){const g=i.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function yt(S){const g=s.render.frame;f.get(S)!==g&&(f.set(S,g),S.update())}function Xt(S,g){const U=S.colorSpace,Z=S.format,it=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||U!==ln&&U!==gi&&(Zt.getTransfer(U)===te?(Z!==Oe||it!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),g}function St(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=W,this.setTexture2D=K,this.setTexture2DArray=q,this.setTexture3D=J,this.setTextureCube=z,this.rebindTextures=mt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=Dt}function qu(n,t){function e(i,r=gi){let a;const s=Zt.getTransfer(r);if(i===li)return n.UNSIGNED_BYTE;if(i===Oa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===za)return n.UNSIGNED_SHORT_5_5_5_1;if(i===uo)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fo)return n.BYTE;if(i===ho)return n.SHORT;if(i===$n)return n.UNSIGNED_SHORT;if(i===ka)return n.INT;if(i===Di)return n.UNSIGNED_INT;if(i===ii)return n.FLOAT;if(i===ai)return n.HALF_FLOAT;if(i===po)return n.ALPHA;if(i===mo)return n.RGB;if(i===Oe)return n.RGBA;if(i===go)return n.LUMINANCE;if(i===_o)return n.LUMINANCE_ALPHA;if(i===tn)return n.DEPTH_COMPONENT;if(i===on)return n.DEPTH_STENCIL;if(i===xo)return n.RED;if(i===Va)return n.RED_INTEGER;if(i===bo)return n.RG;if(i===Ha)return n.RG_INTEGER;if(i===Ga)return n.RGBA_INTEGER;if(i===ir||i===nr||i===rr||i===ar)if(s===te)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===ir)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===nr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===rr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ar)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===ir)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===nr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===rr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ar)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ca||i===da||i===fa||i===ha)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===ca)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===da)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fa)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ha)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ua||i===pa||i===ma)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===ua||i===pa)return s===te?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===ma)return s===te?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ga||i===_a||i===xa||i===ba||i===$a||i===va||i===ya||i===Sa||i===Ma||i===Ea||i===Ta||i===wa||i===Aa||i===Ra)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===ga)return s===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_a)return s===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xa)return s===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ba)return s===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$a)return s===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===va)return s===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ya)return s===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sa)return s===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ma)return s===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ea)return s===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ta)return s===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wa)return s===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Aa)return s===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ra)return s===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sr||i===Ca||i===Pa)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===sr)return s===te?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ca)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pa)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$o||i===La||i===Ia||i===Da)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===sr)return a.COMPRESSED_RED_RGTC1_EXT;if(i===La)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ia)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Da)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===sn?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Xu=`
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

}`;class Zu{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const r=new Me,a=t.properties.get(r);a.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new xe({vertexShader:Xu,fragmentShader:Yu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new Tn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ju extends fn{constructor(t,e){super();const i=this;let r=null,a=1,s=null,o="local-floor",l=1,c=null,f=null,h=null,u=null,m=null,x=null;const $=new Zu,p=e.getContextAttributes();let d=null,T=null;const M=[],y=[],I=new Ot;let C=null;const w=new Ie;w.viewport=new ae;const D=new Ie;D.viewport=new ae;const v=[w,D],b=new gc;let A=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let H=M[N];return H===void 0&&(H=new kr,M[N]=H),H.getTargetRaySpace()},this.getControllerGrip=function(N){let H=M[N];return H===void 0&&(H=new kr,M[N]=H),H.getGripSpace()},this.getHand=function(N){let H=M[N];return H===void 0&&(H=new kr,M[N]=H),H.getHandSpace()};function V(N){const H=y.indexOf(N.inputSource);if(H===-1)return;const et=M[H];et!==void 0&&(et.update(N.inputSource,N.frame,c||s),et.dispatchEvent({type:N.type,data:N.inputSource}))}function Y(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",K);for(let N=0;N<M.length;N++){const H=y[N];H!==null&&(y[N]=null,M[N].disconnect(H))}A=null,W=null,$.reset(),t.setRenderTarget(d),m=null,u=null,h=null,r=null,T=null,st.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){a=N,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){o=N,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(N){if(r=N,r!==null){if(d=t.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",K),p.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(I),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let et=null,Q=null,ct=null;p.depth&&(ct=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=p.stencil?on:tn,Q=p.stencil?sn:Di);const gt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:a};h=new XRWebGLBinding(r,e),u=h.createProjectionLayer(gt),r.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),T=new He(u.textureWidth,u.textureHeight,{format:Oe,type:li,depthTexture:new Do(u.textureWidth,u.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const et={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(r,e,et),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),T=new He(m.framebufferWidth,m.framebufferHeight,{format:Oe,type:li,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),st.setContext(r),st.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return $.getDepthTexture()};function K(N){for(let H=0;H<N.removed.length;H++){const et=N.removed[H],Q=y.indexOf(et);Q>=0&&(y[Q]=null,M[Q].disconnect(et))}for(let H=0;H<N.added.length;H++){const et=N.added[H];let Q=y.indexOf(et);if(Q===-1){for(let gt=0;gt<M.length;gt++)if(gt>=y.length){y.push(et),Q=gt;break}else if(y[gt]===null){y[gt]=et,Q=gt;break}if(Q===-1)break}const ct=M[Q];ct&&ct.connect(et)}}const q=new k,J=new k;function z(N,H,et){q.setFromMatrixPosition(H.matrixWorld),J.setFromMatrixPosition(et.matrixWorld);const Q=q.distanceTo(J),ct=H.projectionMatrix.elements,gt=et.projectionMatrix.elements,mt=ct[14]/(ct[10]-1),kt=ct[14]/(ct[10]+1),zt=(ct[9]+1)/ct[5],wt=(ct[9]-1)/ct[5],E=(ct[8]-1)/ct[0],Jt=(gt[8]+1)/gt[0],Rt=mt*E,Dt=mt*Jt,yt=Q/(-E+Jt),Xt=yt*-E;if(H.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(Xt),N.translateZ(yt),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),ct[10]===-1)N.projectionMatrix.copy(H.projectionMatrix),N.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{const St=mt+yt,S=kt+yt,g=Rt-Xt,U=Dt+(Q-Xt),Z=zt*kt/S*St,it=wt*kt/S*St;N.projectionMatrix.makePerspective(g,U,Z,it,St,S),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function ot(N,H){H===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(H.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(r===null)return;let H=N.near,et=N.far;$.texture!==null&&($.depthNear>0&&(H=$.depthNear),$.depthFar>0&&(et=$.depthFar)),b.near=D.near=w.near=H,b.far=D.far=w.far=et,(A!==b.near||W!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),A=b.near,W=b.far),w.layers.mask=N.layers.mask|2,D.layers.mask=N.layers.mask|4,b.layers.mask=w.layers.mask|D.layers.mask;const Q=N.parent,ct=b.cameras;ot(b,Q);for(let gt=0;gt<ct.length;gt++)ot(ct[gt],Q);ct.length===2?z(b,w,D):b.projectionMatrix.copy(w.projectionMatrix),B(N,b,Q)};function B(N,H,et){et===null?N.matrix.copy(H.matrixWorld):(N.matrix.copy(et.matrixWorld),N.matrix.invert(),N.matrix.multiply(H.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(H.projectionMatrix),N.projectionMatrixInverse.copy(H.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Na*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(N){l=N,u!==null&&(u.fixedFoveation=N),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=N)},this.hasDepthSensing=function(){return $.texture!==null},this.getDepthSensingMesh=function(){return $.getMesh(b)};let tt=null;function nt(N,H){if(f=H.getViewerPose(c||s),x=H,f!==null){const et=f.views;m!==null&&(t.setRenderTargetFramebuffer(T,m.framebuffer),t.setRenderTarget(T));let Q=!1;et.length!==b.cameras.length&&(b.cameras.length=0,Q=!0);for(let mt=0;mt<et.length;mt++){const kt=et[mt];let zt=null;if(m!==null)zt=m.getViewport(kt);else{const E=h.getViewSubImage(u,kt);zt=E.viewport,mt===0&&(t.setRenderTargetTextures(T,E.colorTexture,u.ignoreDepthValues?void 0:E.depthStencilTexture),t.setRenderTarget(T))}let wt=v[mt];wt===void 0&&(wt=new Ie,wt.layers.enable(mt),wt.viewport=new ae,v[mt]=wt),wt.matrix.fromArray(kt.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(kt.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(zt.x,zt.y,zt.width,zt.height),mt===0&&(b.matrix.copy(wt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Q===!0&&b.cameras.push(wt)}const ct=r.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&h){const mt=h.getDepthInformation(et[0]);mt&&mt.isValid&&mt.texture&&$.init(t,mt,r.renderState)}}for(let et=0;et<M.length;et++){const Q=y[et],ct=M[et];Q!==null&&ct!==void 0&&ct.update(Q,H,c||s)}tt&&tt(N,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),x=null}const st=new Bo;st.setAnimationLoop(nt),this.setAnimationLoop=function(N){tt=N},this.dispose=function(){}}}const Ti=new ci,Ku=new se;function Qu(n,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,Ro(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function r(p,d,T,M,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?a(p,d):d.isMeshToonMaterial?(a(p,d),h(p,d)):d.isMeshPhongMaterial?(a(p,d),f(p,d)):d.isMeshStandardMaterial?(a(p,d),u(p,d),d.isMeshPhysicalMaterial&&m(p,d,y)):d.isMeshMatcapMaterial?(a(p,d),x(p,d)):d.isMeshDepthMaterial?a(p,d):d.isMeshDistanceMaterial?(a(p,d),$(p,d)):d.isMeshNormalMaterial?a(p,d):d.isLineBasicMaterial?(s(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?l(p,d,T,M):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Se&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Se&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const T=t.get(d),M=T.envMap,y=T.envMapRotation;M&&(p.envMap.value=M,Ti.copy(y),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),p.envMapRotation.value.setFromMatrix4(Ku.makeRotationFromEuler(Ti)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function s(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,T,M){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*T,p.scale.value=M*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function f(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,T){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Se&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=T.texture,p.transmissionSamplerSize.value.set(T.width,T.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,d){d.matcap&&(p.matcap.value=d.matcap)}function $(p,d){const T=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(T.matrixWorld),p.nearDistance.value=T.shadow.camera.near,p.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Ju(n,t,e,i){let r={},a={},s=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,M){const y=M.program;i.uniformBlockBinding(T,y)}function c(T,M){let y=r[T.id];y===void 0&&(x(T),y=f(T),r[T.id]=y,T.addEventListener("dispose",p));const I=M.program;i.updateUBOMapping(T,I);const C=t.render.frame;a[T.id]!==C&&(u(T),a[T.id]=C)}function f(T){const M=h();T.__bindingPointIndex=M;const y=n.createBuffer(),I=T.__size,C=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,I,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,y),y}function h(){for(let T=0;T<o;T++)if(s.indexOf(T)===-1)return s.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(T){const M=r[T.id],y=T.uniforms,I=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let C=0,w=y.length;C<w;C++){const D=Array.isArray(y[C])?y[C]:[y[C]];for(let v=0,b=D.length;v<b;v++){const A=D[v];if(m(A,C,v,I)===!0){const W=A.__offset,V=Array.isArray(A.value)?A.value:[A.value];let Y=0;for(let K=0;K<V.length;K++){const q=V[K],J=$(q);typeof q=="number"||typeof q=="boolean"?(A.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,W+Y,A.__data)):q.isMatrix3?(A.__data[0]=q.elements[0],A.__data[1]=q.elements[1],A.__data[2]=q.elements[2],A.__data[3]=0,A.__data[4]=q.elements[3],A.__data[5]=q.elements[4],A.__data[6]=q.elements[5],A.__data[7]=0,A.__data[8]=q.elements[6],A.__data[9]=q.elements[7],A.__data[10]=q.elements[8],A.__data[11]=0):(q.toArray(A.__data,Y),Y+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,W,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(T,M,y,I){const C=T.value,w=M+"_"+y;if(I[w]===void 0)return typeof C=="number"||typeof C=="boolean"?I[w]=C:I[w]=C.clone(),!0;{const D=I[w];if(typeof C=="number"||typeof C=="boolean"){if(D!==C)return I[w]=C,!0}else if(D.equals(C)===!1)return D.copy(C),!0}return!1}function x(T){const M=T.uniforms;let y=0;const I=16;for(let w=0,D=M.length;w<D;w++){const v=Array.isArray(M[w])?M[w]:[M[w]];for(let b=0,A=v.length;b<A;b++){const W=v[b],V=Array.isArray(W.value)?W.value:[W.value];for(let Y=0,K=V.length;Y<K;Y++){const q=V[Y],J=$(q),z=y%I,ot=z%J.boundary,B=z+ot;y+=ot,B!==0&&I-B<J.storage&&(y+=I-B),W.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=y,y+=J.storage}}}const C=y%I;return C>0&&(y+=I-C),T.__size=y,T.__cache={},this}function $(T){const M={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(M.boundary=4,M.storage=4):T.isVector2?(M.boundary=8,M.storage=8):T.isVector3||T.isColor?(M.boundary=16,M.storage=12):T.isVector4?(M.boundary=16,M.storage=16):T.isMatrix3?(M.boundary=48,M.storage=48):T.isMatrix4?(M.boundary=64,M.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),M}function p(T){const M=T.target;M.removeEventListener("dispose",p);const y=s.indexOf(M.__bindingPointIndex);s.splice(y,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete a[M.id]}function d(){for(const T in r)n.deleteBuffer(r[T]);s=[],r={},a={}}return{bind:l,update:c,dispose:d}}class tp{constructor(t={}){const{canvas:e=Fl(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=s;const x=new Uint32Array(4),$=new Int32Array(4);let p=null,d=null;const T=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Le,this.toneMapping=_i,this.toneMappingExposure=1;const y=this;let I=!1,C=0,w=0,D=null,v=-1,b=null;const A=new ae,W=new ae;let V=null;const Y=new Gt(0);let K=0,q=e.width,J=e.height,z=1,ot=null,B=null;const tt=new ae(0,0,q,J),nt=new ae(0,0,q,J);let st=!1;const N=new Lo;let H=!1,et=!1;this.transmissionResolutionScale=1;const Q=new se,ct=new se,gt=new k,mt=new ae,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let zt=!1;function wt(){return D===null?z:1}let E=i;function Jt(_,P){return e.getContext(_,P)}try{const _={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Fa}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),E===null){const P="webgl2";if(E=Jt(P,_),E===null)throw Jt(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Rt,Dt,yt,Xt,St,S,g,U,Z,it,X,Mt,ht,xt,Wt,at,bt,At,Ct,$t,Ht,Bt,ee,R;function dt(){Rt=new dh(E),Rt.init(),Bt=new qu(E,Rt),Dt=new nh(E,Rt,t,Bt),yt=new Gu(E,Rt),Dt.reverseDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),Xt=new uh(E),St=new Pu,S=new Wu(E,Rt,yt,St,Dt,Bt,Xt),g=new ah(y),U=new ch(y),Z=new xc(E),ee=new eh(E,Z),it=new fh(E,Z,Xt,ee),X=new mh(E,it,Z,Xt),Ct=new ph(E,Dt,S),at=new rh(St),Mt=new Cu(y,g,U,Rt,Dt,ee,at),ht=new Qu(y,St),xt=new Iu,Wt=new ku(Rt),At=new th(y,g,U,yt,X,m,l),bt=new Vu(y,X,Dt),R=new Ju(E,Xt,Dt,yt),$t=new ih(E,Rt,Xt),Ht=new hh(E,Rt,Xt),Xt.programs=Mt.programs,y.capabilities=Dt,y.extensions=Rt,y.properties=St,y.renderLists=xt,y.shadowMap=bt,y.state=yt,y.info=Xt}dt();const G=new ju(y,E);this.xr=G,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){const _=Rt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){const _=Rt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(_){_!==void 0&&(z=_,this.setSize(q,J,!1))},this.getSize=function(_){return _.set(q,J)},this.setSize=function(_,P,F=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=_,J=P,e.width=Math.floor(_*z),e.height=Math.floor(P*z),F===!0&&(e.style.width=_+"px",e.style.height=P+"px"),this.setViewport(0,0,_,P)},this.getDrawingBufferSize=function(_){return _.set(q*z,J*z).floor()},this.setDrawingBufferSize=function(_,P,F){q=_,J=P,z=F,e.width=Math.floor(_*F),e.height=Math.floor(P*F),this.setViewport(0,0,_,P)},this.getCurrentViewport=function(_){return _.copy(A)},this.getViewport=function(_){return _.copy(tt)},this.setViewport=function(_,P,F,O){_.isVector4?tt.set(_.x,_.y,_.z,_.w):tt.set(_,P,F,O),yt.viewport(A.copy(tt).multiplyScalar(z).round())},this.getScissor=function(_){return _.copy(nt)},this.setScissor=function(_,P,F,O){_.isVector4?nt.set(_.x,_.y,_.z,_.w):nt.set(_,P,F,O),yt.scissor(W.copy(nt).multiplyScalar(z).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(_){yt.setScissorTest(st=_)},this.setOpaqueSort=function(_){ot=_},this.setTransparentSort=function(_){B=_},this.getClearColor=function(_){return _.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(_=!0,P=!0,F=!0){let O=0;if(_){let L=!1;if(D!==null){const rt=D.texture.format;L=rt===Ga||rt===Ha||rt===Va}if(L){const rt=D.texture.type,ft=rt===li||rt===Di||rt===$n||rt===sn||rt===Oa||rt===za,_t=At.getClearColor(),vt=At.getClearAlpha(),Pt=_t.r,It=_t.g,Et=_t.b;ft?(x[0]=Pt,x[1]=It,x[2]=Et,x[3]=vt,E.clearBufferuiv(E.COLOR,0,x)):($[0]=Pt,$[1]=It,$[2]=Et,$[3]=vt,E.clearBufferiv(E.COLOR,0,$))}else O|=E.COLOR_BUFFER_BIT}P&&(O|=E.DEPTH_BUFFER_BIT),F&&(O|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),At.dispose(),xt.dispose(),Wt.dispose(),St.dispose(),g.dispose(),U.dispose(),X.dispose(),ee.dispose(),R.dispose(),Mt.dispose(),G.dispose(),G.removeEventListener("sessionstart",Za),G.removeEventListener("sessionend",ja),bi.stop()};function j(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const _=Xt.autoReset,P=bt.enabled,F=bt.autoUpdate,O=bt.needsUpdate,L=bt.type;dt(),Xt.autoReset=_,bt.enabled=P,bt.autoUpdate=F,bt.needsUpdate=O,bt.type=L}function ut(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Nt(_){const P=_.target;P.removeEventListener("dispose",Nt),ne(P)}function ne(_){me(_),St.remove(_)}function me(_){const P=St.get(_).programs;P!==void 0&&(P.forEach(function(F){Mt.releaseProgram(F)}),_.isShaderMaterial&&Mt.releaseShaderCache(_))}this.renderBufferDirect=function(_,P,F,O,L,rt){P===null&&(P=kt);const ft=L.isMesh&&L.matrixWorld.determinant()<0,_t=Go(_,P,F,O,L);yt.setMaterial(O,ft);let vt=F.index,Pt=1;if(O.wireframe===!0){if(vt=it.getWireframeAttribute(F),vt===void 0)return;Pt=2}const It=F.drawRange,Et=F.attributes.position;let qt=It.start*Pt,jt=(It.start+It.count)*Pt;rt!==null&&(qt=Math.max(qt,rt.start*Pt),jt=Math.min(jt,(rt.start+rt.count)*Pt)),vt!==null?(qt=Math.max(qt,0),jt=Math.min(jt,vt.count)):Et!=null&&(qt=Math.max(qt,0),jt=Math.min(jt,Et.count));const oe=jt-qt;if(oe<0||oe===1/0)return;ee.setup(L,O,_t,F,vt);let re,Yt=$t;if(vt!==null&&(re=Z.get(vt),Yt=Ht,Yt.setIndex(re)),L.isMesh)O.wireframe===!0?(yt.setLineWidth(O.wireframeLinewidth*wt()),Yt.setMode(E.LINES)):Yt.setMode(E.TRIANGLES);else if(L.isLine){let Tt=O.linewidth;Tt===void 0&&(Tt=1),yt.setLineWidth(Tt*wt()),L.isLineSegments?Yt.setMode(E.LINES):L.isLineLoop?Yt.setMode(E.LINE_LOOP):Yt.setMode(E.LINE_STRIP)}else L.isPoints?Yt.setMode(E.POINTS):L.isSprite&&Yt.setMode(E.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)wi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Yt.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(Rt.get("WEBGL_multi_draw"))Yt.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{const Tt=L._multiDrawStarts,ue=L._multiDrawCounts,Kt=L._multiDrawCount,Ne=vt?Z.get(vt).bytesPerElement:1,Ni=St.get(O).currentProgram.getUniforms();for(let Te=0;Te<Kt;Te++)Ni.setValue(E,"_gl_DrawID",Te),Yt.render(Tt[Te]/Ne,ue[Te])}else if(L.isInstancedMesh)Yt.renderInstances(qt,oe,L.count);else if(F.isInstancedBufferGeometry){const Tt=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,ue=Math.min(F.instanceCount,Tt);Yt.renderInstances(qt,oe,ue)}else Yt.render(qt,oe)};function Qt(_,P,F){_.transparent===!0&&_.side===Xe&&_.forceSinglePass===!1?(_.side=Se,_.needsUpdate=!0,Rn(_,P,F),_.side=xi,_.needsUpdate=!0,Rn(_,P,F),_.side=Xe):Rn(_,P,F)}this.compile=function(_,P,F=null){F===null&&(F=_),d=Wt.get(F),d.init(P),M.push(d),F.traverseVisible(function(L){L.isLight&&L.layers.test(P.layers)&&(d.pushLight(L),L.castShadow&&d.pushShadow(L))}),_!==F&&_.traverseVisible(function(L){L.isLight&&L.layers.test(P.layers)&&(d.pushLight(L),L.castShadow&&d.pushShadow(L))}),d.setupLights();const O=new Set;return _.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;const rt=L.material;if(rt)if(Array.isArray(rt))for(let ft=0;ft<rt.length;ft++){const _t=rt[ft];Qt(_t,F,L),O.add(_t)}else Qt(rt,F,L),O.add(rt)}),d=M.pop(),O},this.compileAsync=function(_,P,F=null){const O=this.compile(_,P,F);return new Promise(L=>{function rt(){if(O.forEach(function(ft){St.get(ft).currentProgram.isReady()&&O.delete(ft)}),O.size===0){L(_);return}setTimeout(rt,10)}Rt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let De=null;function Ze(_){De&&De(_)}function Za(){bi.stop()}function ja(){bi.start()}const bi=new Bo;bi.setAnimationLoop(Ze),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(_){De=_,G.setAnimationLoop(_),_===null?bi.stop():bi.start()},G.addEventListener("sessionstart",Za),G.addEventListener("sessionend",ja),this.render=function(_,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(P),P=G.getCamera()),_.isScene===!0&&_.onBeforeRender(y,_,P,D),d=Wt.get(_,M.length),d.init(P),M.push(d),ct.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),N.setFromProjectionMatrix(ct),et=this.localClippingEnabled,H=at.init(this.clippingPlanes,et),p=xt.get(_,T.length),p.init(),T.push(p),G.enabled===!0&&G.isPresenting===!0){const rt=y.xr.getDepthSensingMesh();rt!==null&&mr(rt,P,-1/0,y.sortObjects)}mr(_,P,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(ot,B),zt=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,zt&&At.addToRenderList(p,_),this.info.render.frame++,H===!0&&at.beginShadows();const F=d.state.shadowsArray;bt.render(F,_,P),H===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const O=p.opaque,L=p.transmissive;if(d.setupLights(),P.isArrayCamera){const rt=P.cameras;if(L.length>0)for(let ft=0,_t=rt.length;ft<_t;ft++){const vt=rt[ft];Qa(O,L,_,vt)}zt&&At.render(_);for(let ft=0,_t=rt.length;ft<_t;ft++){const vt=rt[ft];Ka(p,_,vt,vt.viewport)}}else L.length>0&&Qa(O,L,_,P),zt&&At.render(_),Ka(p,_,P);D!==null&&w===0&&(S.updateMultisampleRenderTarget(D),S.updateRenderTargetMipmap(D)),_.isScene===!0&&_.onAfterRender(y,_,P),ee.resetDefaultState(),v=-1,b=null,M.pop(),M.length>0?(d=M[M.length-1],H===!0&&at.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,T.pop(),T.length>0?p=T[T.length-1]:p=null};function mr(_,P,F,O){if(_.visible===!1)return;if(_.layers.test(P.layers)){if(_.isGroup)F=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(P);else if(_.isLight)d.pushLight(_),_.castShadow&&d.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||N.intersectsSprite(_)){O&&mt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(ct);const ft=X.update(_),_t=_.material;_t.visible&&p.push(_,ft,_t,F,mt.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||N.intersectsObject(_))){const ft=X.update(_),_t=_.material;if(O&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),mt.copy(_.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),mt.copy(ft.boundingSphere.center)),mt.applyMatrix4(_.matrixWorld).applyMatrix4(ct)),Array.isArray(_t)){const vt=ft.groups;for(let Pt=0,It=vt.length;Pt<It;Pt++){const Et=vt[Pt],qt=_t[Et.materialIndex];qt&&qt.visible&&p.push(_,ft,qt,F,mt.z,Et)}}else _t.visible&&p.push(_,ft,_t,F,mt.z,null)}}const rt=_.children;for(let ft=0,_t=rt.length;ft<_t;ft++)mr(rt[ft],P,F,O)}function Ka(_,P,F,O){const L=_.opaque,rt=_.transmissive,ft=_.transparent;d.setupLightsView(F),H===!0&&at.setGlobalState(y.clippingPlanes,F),O&&yt.viewport(A.copy(O)),L.length>0&&An(L,P,F),rt.length>0&&An(rt,P,F),ft.length>0&&An(ft,P,F),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Qa(_,P,F,O){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[O.id]===void 0&&(d.state.transmissionRenderTarget[O.id]=new He(1,1,{generateMipmaps:!0,type:Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float")?ai:li,minFilter:Ii,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const rt=d.state.transmissionRenderTarget[O.id],ft=O.viewport||A;rt.setSize(ft.z*y.transmissionResolutionScale,ft.w*y.transmissionResolutionScale);const _t=y.getRenderTarget();y.setRenderTarget(rt),y.getClearColor(Y),K=y.getClearAlpha(),K<1&&y.setClearColor(16777215,.5),y.clear(),zt&&At.render(F);const vt=y.toneMapping;y.toneMapping=_i;const Pt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),d.setupLightsView(O),H===!0&&at.setGlobalState(y.clippingPlanes,O),An(_,F,O),S.updateMultisampleRenderTarget(rt),S.updateRenderTargetMipmap(rt),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let Et=0,qt=P.length;Et<qt;Et++){const jt=P[Et],oe=jt.object,re=jt.geometry,Yt=jt.material,Tt=jt.group;if(Yt.side===Xe&&oe.layers.test(O.layers)){const ue=Yt.side;Yt.side=Se,Yt.needsUpdate=!0,Ja(oe,F,O,re,Yt,Tt),Yt.side=ue,Yt.needsUpdate=!0,It=!0}}It===!0&&(S.updateMultisampleRenderTarget(rt),S.updateRenderTargetMipmap(rt))}y.setRenderTarget(_t),y.setClearColor(Y,K),Pt!==void 0&&(O.viewport=Pt),y.toneMapping=vt}function An(_,P,F){const O=P.isScene===!0?P.overrideMaterial:null;for(let L=0,rt=_.length;L<rt;L++){const ft=_[L],_t=ft.object,vt=ft.geometry,Pt=O===null?ft.material:O,It=ft.group;_t.layers.test(F.layers)&&Ja(_t,P,F,vt,Pt,It)}}function Ja(_,P,F,O,L,rt){_.onBeforeRender(y,P,F,O,L,rt),_.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),L.onBeforeRender(y,P,F,O,_,rt),L.transparent===!0&&L.side===Xe&&L.forceSinglePass===!1?(L.side=Se,L.needsUpdate=!0,y.renderBufferDirect(F,P,O,L,_,rt),L.side=xi,L.needsUpdate=!0,y.renderBufferDirect(F,P,O,L,_,rt),L.side=Xe):y.renderBufferDirect(F,P,O,L,_,rt),_.onAfterRender(y,P,F,O,L,rt)}function Rn(_,P,F){P.isScene!==!0&&(P=kt);const O=St.get(_),L=d.state.lights,rt=d.state.shadowsArray,ft=L.state.version,_t=Mt.getParameters(_,L.state,rt,P,F),vt=Mt.getProgramCacheKey(_t);let Pt=O.programs;O.environment=_.isMeshStandardMaterial?P.environment:null,O.fog=P.fog,O.envMap=(_.isMeshStandardMaterial?U:g).get(_.envMap||O.environment),O.envMapRotation=O.environment!==null&&_.envMap===null?P.environmentRotation:_.envMapRotation,Pt===void 0&&(_.addEventListener("dispose",Nt),Pt=new Map,O.programs=Pt);let It=Pt.get(vt);if(It!==void 0){if(O.currentProgram===It&&O.lightsStateVersion===ft)return es(_,_t),It}else _t.uniforms=Mt.getUniforms(_),_.onBeforeCompile(_t,y),It=Mt.acquireProgram(_t,vt),Pt.set(vt,It),O.uniforms=_t.uniforms;const Et=O.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Et.clippingPlanes=at.uniform),es(_,_t),O.needsLights=qo(_),O.lightsStateVersion=ft,O.needsLights&&(Et.ambientLightColor.value=L.state.ambient,Et.lightProbe.value=L.state.probe,Et.directionalLights.value=L.state.directional,Et.directionalLightShadows.value=L.state.directionalShadow,Et.spotLights.value=L.state.spot,Et.spotLightShadows.value=L.state.spotShadow,Et.rectAreaLights.value=L.state.rectArea,Et.ltc_1.value=L.state.rectAreaLTC1,Et.ltc_2.value=L.state.rectAreaLTC2,Et.pointLights.value=L.state.point,Et.pointLightShadows.value=L.state.pointShadow,Et.hemisphereLights.value=L.state.hemi,Et.directionalShadowMap.value=L.state.directionalShadowMap,Et.directionalShadowMatrix.value=L.state.directionalShadowMatrix,Et.spotShadowMap.value=L.state.spotShadowMap,Et.spotLightMatrix.value=L.state.spotLightMatrix,Et.spotLightMap.value=L.state.spotLightMap,Et.pointShadowMap.value=L.state.pointShadowMap,Et.pointShadowMatrix.value=L.state.pointShadowMatrix),O.currentProgram=It,O.uniformsList=null,It}function ts(_){if(_.uniformsList===null){const P=_.currentProgram.getUniforms();_.uniformsList=or.seqWithValue(P.seq,_.uniforms)}return _.uniformsList}function es(_,P){const F=St.get(_);F.outputColorSpace=P.outputColorSpace,F.batching=P.batching,F.batchingColor=P.batchingColor,F.instancing=P.instancing,F.instancingColor=P.instancingColor,F.instancingMorph=P.instancingMorph,F.skinning=P.skinning,F.morphTargets=P.morphTargets,F.morphNormals=P.morphNormals,F.morphColors=P.morphColors,F.morphTargetsCount=P.morphTargetsCount,F.numClippingPlanes=P.numClippingPlanes,F.numIntersection=P.numClipIntersection,F.vertexAlphas=P.vertexAlphas,F.vertexTangents=P.vertexTangents,F.toneMapping=P.toneMapping}function Go(_,P,F,O,L){P.isScene!==!0&&(P=kt),S.resetTextureUnits();const rt=P.fog,ft=O.isMeshStandardMaterial?P.environment:null,_t=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ln,vt=(O.isMeshStandardMaterial?U:g).get(O.envMap||ft),Pt=O.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,It=!!F.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Et=!!F.morphAttributes.position,qt=!!F.morphAttributes.normal,jt=!!F.morphAttributes.color;let oe=_i;O.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(oe=y.toneMapping);const re=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Yt=re!==void 0?re.length:0,Tt=St.get(O),ue=d.state.lights;if(H===!0&&(et===!0||_!==b)){const be=_===b&&O.id===v;at.setState(O,_,be)}let Kt=!1;O.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==ue.state.version||Tt.outputColorSpace!==_t||L.isBatchedMesh&&Tt.batching===!1||!L.isBatchedMesh&&Tt.batching===!0||L.isBatchedMesh&&Tt.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&Tt.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&Tt.instancing===!1||!L.isInstancedMesh&&Tt.instancing===!0||L.isSkinnedMesh&&Tt.skinning===!1||!L.isSkinnedMesh&&Tt.skinning===!0||L.isInstancedMesh&&Tt.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&Tt.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&Tt.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&Tt.instancingMorph===!1&&L.morphTexture!==null||Tt.envMap!==vt||O.fog===!0&&Tt.fog!==rt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==at.numPlanes||Tt.numIntersection!==at.numIntersection)||Tt.vertexAlphas!==Pt||Tt.vertexTangents!==It||Tt.morphTargets!==Et||Tt.morphNormals!==qt||Tt.morphColors!==jt||Tt.toneMapping!==oe||Tt.morphTargetsCount!==Yt)&&(Kt=!0):(Kt=!0,Tt.__version=O.version);let Ne=Tt.currentProgram;Kt===!0&&(Ne=Rn(O,P,L));let Ni=!1,Te=!1,un=!1;const ie=Ne.getUniforms(),Re=Tt.uniforms;if(yt.useProgram(Ne.program)&&(Ni=!0,Te=!0,un=!0),O.id!==v&&(v=O.id,Te=!0),Ni||b!==_){yt.buffers.depth.getReversed()?(Q.copy(_.projectionMatrix),Ol(Q),zl(Q),ie.setValue(E,"projectionMatrix",Q)):ie.setValue(E,"projectionMatrix",_.projectionMatrix),ie.setValue(E,"viewMatrix",_.matrixWorldInverse);const ve=ie.map.cameraPosition;ve!==void 0&&ve.setValue(E,gt.setFromMatrixPosition(_.matrixWorld)),Dt.logarithmicDepthBuffer&&ie.setValue(E,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&ie.setValue(E,"isOrthographic",_.isOrthographicCamera===!0),b!==_&&(b=_,Te=!0,un=!0)}if(L.isSkinnedMesh){ie.setOptional(E,L,"bindMatrix"),ie.setOptional(E,L,"bindMatrixInverse");const be=L.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),ie.setValue(E,"boneTexture",be.boneTexture,S))}L.isBatchedMesh&&(ie.setOptional(E,L,"batchingTexture"),ie.setValue(E,"batchingTexture",L._matricesTexture,S),ie.setOptional(E,L,"batchingIdTexture"),ie.setValue(E,"batchingIdTexture",L._indirectTexture,S),ie.setOptional(E,L,"batchingColorTexture"),L._colorsTexture!==null&&ie.setValue(E,"batchingColorTexture",L._colorsTexture,S));const Ce=F.morphAttributes;if((Ce.position!==void 0||Ce.normal!==void 0||Ce.color!==void 0)&&Ct.update(L,F,Ne),(Te||Tt.receiveShadow!==L.receiveShadow)&&(Tt.receiveShadow=L.receiveShadow,ie.setValue(E,"receiveShadow",L.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(Re.envMap.value=vt,Re.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&P.environment!==null&&(Re.envMapIntensity.value=P.environmentIntensity),Te&&(ie.setValue(E,"toneMappingExposure",y.toneMappingExposure),Tt.needsLights&&Wo(Re,un),rt&&O.fog===!0&&ht.refreshFogUniforms(Re,rt),ht.refreshMaterialUniforms(Re,O,z,J,d.state.transmissionRenderTarget[_.id]),or.upload(E,ts(Tt),Re,S)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(or.upload(E,ts(Tt),Re,S),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&ie.setValue(E,"center",L.center),ie.setValue(E,"modelViewMatrix",L.modelViewMatrix),ie.setValue(E,"normalMatrix",L.normalMatrix),ie.setValue(E,"modelMatrix",L.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){const be=O.uniformsGroups;for(let ve=0,gr=be.length;ve<gr;ve++){const $i=be[ve];R.update($i,Ne),R.bind($i,Ne)}}return Ne}function Wo(_,P){_.ambientLightColor.needsUpdate=P,_.lightProbe.needsUpdate=P,_.directionalLights.needsUpdate=P,_.directionalLightShadows.needsUpdate=P,_.pointLights.needsUpdate=P,_.pointLightShadows.needsUpdate=P,_.spotLights.needsUpdate=P,_.spotLightShadows.needsUpdate=P,_.rectAreaLights.needsUpdate=P,_.hemisphereLights.needsUpdate=P}function qo(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(_,P,F){St.get(_.texture).__webglTexture=P,St.get(_.depthTexture).__webglTexture=F;const O=St.get(_);O.__hasExternalTextures=!0,O.__autoAllocateDepthBuffer=F===void 0,O.__autoAllocateDepthBuffer||Rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),O.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(_,P){const F=St.get(_);F.__webglFramebuffer=P,F.__useDefaultFramebuffer=P===void 0};const Xo=E.createFramebuffer();this.setRenderTarget=function(_,P=0,F=0){D=_,C=P,w=F;let O=!0,L=null,rt=!1,ft=!1;if(_){const vt=St.get(_);if(vt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(E.FRAMEBUFFER,null),O=!1;else if(vt.__webglFramebuffer===void 0)S.setupRenderTarget(_);else if(vt.__hasExternalTextures)S.rebindTextures(_,St.get(_.texture).__webglTexture,St.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){const Et=_.depthTexture;if(vt.__boundDepthTexture!==Et){if(Et!==null&&St.has(Et)&&(_.width!==Et.image.width||_.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(_)}}const Pt=_.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(ft=!0);const It=St.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(It[P])?L=It[P][F]:L=It[P],rt=!0):_.samples>0&&S.useMultisampledRTT(_)===!1?L=St.get(_).__webglMultisampledFramebuffer:Array.isArray(It)?L=It[F]:L=It,A.copy(_.viewport),W.copy(_.scissor),V=_.scissorTest}else A.copy(tt).multiplyScalar(z).floor(),W.copy(nt).multiplyScalar(z).floor(),V=st;if(F!==0&&(L=Xo),yt.bindFramebuffer(E.FRAMEBUFFER,L)&&O&&yt.drawBuffers(_,L),yt.viewport(A),yt.scissor(W),yt.setScissorTest(V),rt){const vt=St.get(_.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+P,vt.__webglTexture,F)}else if(ft){const vt=St.get(_.texture),Pt=P;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,vt.__webglTexture,F,Pt)}else if(_!==null&&F!==0){const vt=St.get(_.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,vt.__webglTexture,F)}v=-1},this.readRenderTargetPixels=function(_,P,F,O,L,rt,ft){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=St.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ft!==void 0&&(_t=_t[ft]),_t){yt.bindFramebuffer(E.FRAMEBUFFER,_t);try{const vt=_.texture,Pt=vt.format,It=vt.type;if(!Dt.textureFormatReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=_.width-O&&F>=0&&F<=_.height-L&&E.readPixels(P,F,O,L,Bt.convert(Pt),Bt.convert(It),rt)}finally{const vt=D!==null?St.get(D).__webglFramebuffer:null;yt.bindFramebuffer(E.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(_,P,F,O,L,rt,ft){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=St.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ft!==void 0&&(_t=_t[ft]),_t){const vt=_.texture,Pt=vt.format,It=vt.type;if(!Dt.textureFormatReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(P>=0&&P<=_.width-O&&F>=0&&F<=_.height-L){yt.bindFramebuffer(E.FRAMEBUFFER,_t);const Et=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Et),E.bufferData(E.PIXEL_PACK_BUFFER,rt.byteLength,E.STREAM_READ),E.readPixels(P,F,O,L,Bt.convert(Pt),Bt.convert(It),0);const qt=D!==null?St.get(D).__webglFramebuffer:null;yt.bindFramebuffer(E.FRAMEBUFFER,qt);const jt=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await kl(E,jt,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Et),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,rt),E.deleteBuffer(Et),E.deleteSync(jt),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(_,P=null,F=0){_.isTexture!==!0&&(wi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),P=arguments[0]||null,_=arguments[1]);const O=Math.pow(2,-F),L=Math.floor(_.image.width*O),rt=Math.floor(_.image.height*O),ft=P!==null?P.x:0,_t=P!==null?P.y:0;S.setTexture2D(_,0),E.copyTexSubImage2D(E.TEXTURE_2D,F,0,0,ft,_t,L,rt),yt.unbindTexture()};const Yo=E.createFramebuffer(),Zo=E.createFramebuffer();this.copyTextureToTexture=function(_,P,F=null,O=null,L=0,rt=null){_.isTexture!==!0&&(wi("WebGLRenderer: copyTextureToTexture function signature has changed."),O=arguments[0]||null,_=arguments[1],P=arguments[2],rt=arguments[3]||0,F=null),rt===null&&(L!==0?(wi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=L,L=0):rt=0);let ft,_t,vt,Pt,It,Et,qt,jt,oe;const re=_.isCompressedTexture?_.mipmaps[rt]:_.image;if(F!==null)ft=F.max.x-F.min.x,_t=F.max.y-F.min.y,vt=F.isBox3?F.max.z-F.min.z:1,Pt=F.min.x,It=F.min.y,Et=F.isBox3?F.min.z:0;else{const Ce=Math.pow(2,-L);ft=Math.floor(re.width*Ce),_t=Math.floor(re.height*Ce),_.isDataArrayTexture?vt=re.depth:_.isData3DTexture?vt=Math.floor(re.depth*Ce):vt=1,Pt=0,It=0,Et=0}O!==null?(qt=O.x,jt=O.y,oe=O.z):(qt=0,jt=0,oe=0);const Yt=Bt.convert(P.format),Tt=Bt.convert(P.type);let ue;P.isData3DTexture?(S.setTexture3D(P,0),ue=E.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(S.setTexture2DArray(P,0),ue=E.TEXTURE_2D_ARRAY):(S.setTexture2D(P,0),ue=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,P.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,P.unpackAlignment);const Kt=E.getParameter(E.UNPACK_ROW_LENGTH),Ne=E.getParameter(E.UNPACK_IMAGE_HEIGHT),Ni=E.getParameter(E.UNPACK_SKIP_PIXELS),Te=E.getParameter(E.UNPACK_SKIP_ROWS),un=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,re.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,re.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Pt),E.pixelStorei(E.UNPACK_SKIP_ROWS,It),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Et);const ie=_.isDataArrayTexture||_.isData3DTexture,Re=P.isDataArrayTexture||P.isData3DTexture;if(_.isDepthTexture){const Ce=St.get(_),be=St.get(P),ve=St.get(Ce.__renderTarget),gr=St.get(be.__renderTarget);yt.bindFramebuffer(E.READ_FRAMEBUFFER,ve.__webglFramebuffer),yt.bindFramebuffer(E.DRAW_FRAMEBUFFER,gr.__webglFramebuffer);for(let $i=0;$i<vt;$i++)ie&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,St.get(_).__webglTexture,L,Et+$i),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,St.get(P).__webglTexture,rt,oe+$i)),E.blitFramebuffer(Pt,It,ft,_t,qt,jt,ft,_t,E.DEPTH_BUFFER_BIT,E.NEAREST);yt.bindFramebuffer(E.READ_FRAMEBUFFER,null),yt.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(L!==0||_.isRenderTargetTexture||St.has(_)){const Ce=St.get(_),be=St.get(P);yt.bindFramebuffer(E.READ_FRAMEBUFFER,Yo),yt.bindFramebuffer(E.DRAW_FRAMEBUFFER,Zo);for(let ve=0;ve<vt;ve++)ie?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Ce.__webglTexture,L,Et+ve):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Ce.__webglTexture,L),Re?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,be.__webglTexture,rt,oe+ve):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,be.__webglTexture,rt),L!==0?E.blitFramebuffer(Pt,It,ft,_t,qt,jt,ft,_t,E.COLOR_BUFFER_BIT,E.NEAREST):Re?E.copyTexSubImage3D(ue,rt,qt,jt,oe+ve,Pt,It,ft,_t):E.copyTexSubImage2D(ue,rt,qt,jt,Pt,It,ft,_t);yt.bindFramebuffer(E.READ_FRAMEBUFFER,null),yt.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Re?_.isDataTexture||_.isData3DTexture?E.texSubImage3D(ue,rt,qt,jt,oe,ft,_t,vt,Yt,Tt,re.data):P.isCompressedArrayTexture?E.compressedTexSubImage3D(ue,rt,qt,jt,oe,ft,_t,vt,Yt,re.data):E.texSubImage3D(ue,rt,qt,jt,oe,ft,_t,vt,Yt,Tt,re):_.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,rt,qt,jt,ft,_t,Yt,Tt,re.data):_.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,rt,qt,jt,re.width,re.height,Yt,re.data):E.texSubImage2D(E.TEXTURE_2D,rt,qt,jt,ft,_t,Yt,Tt,re);E.pixelStorei(E.UNPACK_ROW_LENGTH,Kt),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ne),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Ni),E.pixelStorei(E.UNPACK_SKIP_ROWS,Te),E.pixelStorei(E.UNPACK_SKIP_IMAGES,un),rt===0&&P.generateMipmaps&&E.generateMipmap(ue),yt.unbindTexture()},this.copyTextureToTexture3D=function(_,P,F=null,O=null,L=0){return _.isTexture!==!0&&(wi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,O=arguments[1]||null,_=arguments[2],P=arguments[3],L=arguments[4]||0),wi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(_,P,F,O,L)},this.initRenderTarget=function(_){St.get(_).__webglFramebuffer===void 0&&S.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?S.setTextureCube(_,0):_.isData3DTexture?S.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?S.setTexture2DArray(_,0):S.setTexture2D(_,0),yt.unbindTexture()},this.resetState=function(){C=0,w=0,D=null,yt.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}const Vo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class wn{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ep=new No(-1,1,1,-1,0,1);class ip extends Ge{constructor(){super(),this.setAttribute("position",new oi([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new oi([0,2,0,0,2,0],2))}}const np=new ip;class Ho{constructor(t){this._mesh=new ze(np,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,ep)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class rp extends wn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof xe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=fr.clone(t.uniforms),this.material=new xe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ho(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class to extends wn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const r=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let s,o;this.inverse?(s=0,o=1):(s=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),a.buffers.stencil.setFunc(r.ALWAYS,s,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(r.EQUAL,1,4294967295),a.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),a.buffers.stencil.setLocked(!0)}}class ap extends wn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class sp{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new Ot);this._width=i.width,this._height=i.height,e=new He(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ai}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new rp(Vo),this.copyPass.material.blending=ri,this.clock=new Uo}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let r=0,a=this.passes.length;r<a;r++){const s=this.passes[r];if(s.enabled!==!1){if(s.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),s.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),s.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}to!==void 0&&(s instanceof to?i=!0:s instanceof ap&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,r)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class op extends wn{constructor(t,e,i=null,r=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Gt}render(t,e,i){const r=t.autoClear;t.autoClear=!1;let a,s;this.overrideMaterial!==null&&(s=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=s),t.autoClear=r}}const lp={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Gt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class dn extends wn{constructor(t,e,i,r){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=r,this.resolution=t!==void 0?new Ot(t.x,t.y):new Ot(256,256),this.clearColor=new Gt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new He(a,s,{type:ai}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new He(a,s,{type:ai});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const m=new He(a,s,{type:ai});m.texture.name="UnrealBloomPass.v"+h,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),a=Math.round(a/2),s=Math.round(s/2)}const o=lp;this.highPassUniforms=fr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xe({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];a=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ot(1/a,1/s),a=Math.round(a/2),s=Math.round(s/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const f=Vo;this.copyUniforms=fr.clone(f.uniforms),this.blendMaterial=new xe({uniforms:this.copyUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader,blending:Ji,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Gt,this.oldClearAlpha=1,this.basic=new qa,this.fsQuad=new Ho(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),r=Math.round(e/2);this.renderTargetBright.setSize(i,r);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(i,r),this.renderTargetsVertical[a].setSize(i,r),this.separableBlurMaterials[a].uniforms.invSize.value=new Ot(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(t,e,i,r,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const s=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=dn.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=dn.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=s}getSeparableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new xe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Ot(.5,.5)},direction:{value:new Ot(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}}dn.BlurDirectionX=new Ot(1,0);dn.BlurDirectionY=new Ot(0,1);function Lt(n,t){return n+Math.random()*(t-n)}function ce(n,t,e){const i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)}function Xr(n){return .54*Math.sin(n*Math.PI*1.28-.1)-.44*Math.pow(n,1.55)+.16}function eo(n){const t=Math.pow(ce(0,.22,n),.36),e=Math.pow(ce(0,.24,n),.42),i=Math.pow(1-ce(.24,1,n),1.24),r=1-.56*ce(.66,1,n),a=(.28+2.15*t*i)*r,s=.78+.22*ce(.05,.24,n),o=1+.15*Math.sin(ce(.16,.62,n)*Math.PI),l=.36*ce(.72,1,n)+.14*(1-ce(0,.2,n)),c=(.22+1.54*e*Math.pow(1-ce(.28,1,n),1.16))*s*o+l*.55,f=1+.32*Math.sin(ce(.04,.48,n)*Math.PI),h=(.2+1.72*Math.pow(ce(0,.22,n),.46)*Math.pow(1-ce(.28,.98,n),1.44))*f+l*.45;return{halfWidth:a,topHeight:c,bottomHeight:h}}function cp(n,t,e){const i=Math.hypot(n,t,e)||1;return[n/i,t/i,e/i]}function dp(n=28e3){const t=new Float32Array(n*3),e=new Float32Array(n*3),i=new Float32Array(n*3),r=new Float32Array(n*3),a=new Float32Array(n*3),s=new Float32Array(n*4),o=new Float32Array(n*3),l=Math.floor(n*.72),c=Math.floor(n*.14),f=Math.PI*(3-Math.sqrt(5));for(let B=0;B<n;B++){const tt=B*3;let nt,st,N;if(B<l){const H=1-2*(B+.5)/l,et=Math.sqrt(Math.max(0,1-H*H)),Q=f*B,ct=5.3+Lt(-.11,.11);nt=ct*et*Math.cos(Q),st=ct*H,N=ct*et*Math.sin(Q)}else if(B<l+c){const H=B%3,et=Math.random()*Math.PI*2,Q=Lt(5.65,6.85),ct=Lt(-.12,.12),gt=Q*Math.cos(et),mt=ct,kt=Q*Math.sin(et),zt=H===0?.18:H===1?.62:-.54,wt=H===0?-.12:H===1?.44:.48,E=Math.cos(zt),Jt=Math.sin(zt),Rt=mt*E-kt*Jt,Dt=mt*Jt+kt*E,yt=Math.cos(wt),Xt=Math.sin(wt);nt=gt*yt-Rt*Xt,st=gt*Xt+Rt*yt,N=Dt}else{const H=Math.random()*Math.PI*2,et=Math.acos(2*Math.random()-1),Q=3.7*Math.pow(Math.random(),.72);nt=Q*Math.sin(et)*Math.cos(H),st=Q*Math.cos(et),N=Q*Math.sin(et)*Math.sin(H)}o[tt]=nt,o[tt+1]=st,o[tt+2]=N}const h=new Uint32Array(n);for(let B=0;B<n;B++)h[B]=B;for(let B=n-1;B>0;B--){const tt=Math.floor(Math.random()*(B+1)),nt=h[B];h[B]=h[tt],h[tt]=nt}const u=Math.floor(n*.55),m=Math.floor(n*.17),x=Math.floor(n*.135),$=Math.floor(n*.025),p=n-u-m-x-$;let d=0;const T=(B,tt,nt,st,N,H,et,Q,ct=1)=>{if(d>=n)return;const gt=d*3,mt=d*4;r[gt]=B,r[gt+1]=tt,r[gt+2]=nt;const[kt,zt,wt]=cp(st,N,H);a[gt]=kt,a[gt+1]=zt,a[gt+2]=wt;const E=Math.random()*Math.PI*2,Jt=Math.acos(2*Math.random()-1),Rt=Lt(16,48);t[gt]=Rt*Math.sin(Jt)*Math.cos(E),t[gt+1]=Rt*Math.cos(Jt)*.72,t[gt+2]=Rt*Math.sin(Jt)*Math.sin(E);const Dt=h[d]*3;e[gt]=o[Dt],e[gt+1]=o[Dt+1],e[gt+2]=o[Dt+2];const yt=Math.random()*Math.PI*2,Xt=Math.acos(2*Math.random()-1),St=Lt(10.5,25)*(Q>.8?1.3:1);i[gt]=Math.sin(Xt)*Math.cos(yt)*St,i[gt+1]=Math.cos(Xt)*St,i[gt+2]=Math.sin(Xt)*Math.sin(yt)*St,s[mt]=ct*Lt(.7,1.35),s[mt+1]=Math.random()*Math.PI*2,s[mt+2]=et,s[mt+3]=Q,d++},M=19,y=(B,tt,nt)=>{const st=(.5-B)*M,N=Xr(B),{halfWidth:H,topHeight:et,bottomHeight:Q}=eo(B),ct=Math.cos(tt),gt=Math.sin(tt),mt=gt>=0?et:Q;let kt=N+gt*mt*nt;const zt=ct*H*nt;B<.14&&gt>0&&(kt-=(.14-B)*.75*gt);const wt=gt/Math.max(mt,.15),E=ct/Math.max(H,.15),Jt=B<.2?(.2-B)*1.6:-(B-.35)*.35;return{x:st,y:kt,z:zt,nx:Jt,ny:wt,nz:E}},I=560,C=80,w=2600,D=2800,v=u-I-C-w-D;for(let B=0;B<I;B++){const tt=Lt(.008,.245),nt=B%2===0?1:-1,st=-.09*Math.sin(ce(.008,.24,tt)*Math.PI*1.3)+.04,N=nt>0?st+Lt(-.016,.016):Math.PI-st+Lt(-.016,.016),H=y(tt,N,1.005);T(H.x,H.y,H.z,H.nx,H.ny,H.nz,Lt(1.02,1.32),.5,1.1)}for(let B=0;B<C;B++){const tt=B%2===0?1:-1,nt=.22+Lt(-.014,.014),st=tt>0?.12+Lt(-.025,.025):Math.PI-.12+Lt(-.025,.025),N=y(nt,st,1.02);T(N.x,N.y,N.z,N.nx,N.ny,N.nz,Lt(1.15,1.38),.5,1.14)}const b=18;for(let B=0;B<w;B++){const nt=B%b/(b-1)*2-1,st=Lt(.03,.5),N=.9-.22*ce(.32,.5,st),H=-Math.PI*.5+nt*N+Lt(-.008,.008),et=y(st,H,1.004),Q=ce(.03,.08,st)*(1-ce(.42,.5,st)),ct=Lt(.84,1.15)*(.65+.35*Q);T(et.x,et.y,et.z,et.nx,et.ny,et.nz,ct,.5,.96)}const A=22;for(let B=0;B<D;B++){const tt=B%A,nt=Math.pow(Math.random(),.88),N=tt/A*Math.PI*2+Lt(-.012,.012),H=y(nt,N,1.003),et=Math.sin(N)>.7?1.12:.94;T(H.x,H.y,H.z,H.nx,H.ny,H.nz,Lt(.76,1.06)*et,.5,.92)}for(let B=0;B<v;B++){const tt=Math.pow(Math.random(),.88),nt=Math.random()*Math.PI*2,st=Math.random()<.1,N=st?Math.pow(Math.random(),.55)*.9:Lt(.97,1.01),H=y(tt,nt,N),et=Math.sin(nt);let Q=st?Lt(.26,.42):Lt(.55,.92);!st&&Math.abs(et)>.9&&(Q=Math.max(Q,Lt(.88,1.14))),T(H.x,H.y,H.z,H.nx,H.ny,H.nz,Q,0,st?.85:1)}const W=Math.floor(m/2),V={1:null,[-1]:null};for(const B of[-1,1]){const tt=(nt,st)=>{const et=B*1.48,Q=5.45,ct=1+.42*(1-ce(0,.18,nt)),gt=-nt*2.85-Math.pow(nt,2)*1.55,mt=-nt*1.12-Math.sin(nt*Math.PI)*.62,kt=B*(nt*Q),zt=(1.22*(1-Math.pow(nt,1.35))+.08*(1-Math.pow(nt,2.5)))*ct*ce(0,.06,nt+.04),wt=st>.62?Math.sin(nt*Math.PI*9)*.085*(1-nt*.5):0,E=3.5+gt+st*zt*.62+wt,Jt=et+kt+B*st*zt*.1,Rt=(1-st*st)*.2*(1-nt*.78),Dt=Lt(-Rt,Rt),yt=-.82+mt+Dt+st*.08;return{x:E,y:yt,z:Jt,yOffset:Dt}};V[B]=tt(1,0);for(let nt=0;nt<W;nt++){const st=nt<W*.22,N=Math.pow(Math.random(),.85),H=st?Math.random()<.72?Lt(.8,1):Lt(-1,-.82):Lt(-1,1),{x:et,y:Q,z:ct,yOffset:gt}=tt(N,H),mt=gt>=0?1:-1,kt=st||N>.88?Lt(1.04,1.32):Lt(.66,.96);T(et,Q,ct,-.12,mt*.95,B*.25,kt,.5,st?1.06:.92)}}const Y=(B,tt,nt)=>{const N=Xr(.99),H=4.35,et=-8.95-Math.pow(B,1.18)*2.55+Math.sin(B*Math.PI)*.28,Q=(1-ce(0,.16,B))*.66,gt=(2.05*Math.sin(Math.pow(B,.72)*Math.PI)+.14*(1-Math.pow(B,2)))*(1-Q),mt=et-gt,kt=et+tt*(mt-et),zt=nt*(.05+B*H),wt=Math.pow(B,1.8)*.42-tt*.14,E=Math.sin(tt*Math.PI)*.16*(1-B*.8),Jt=Lt(-E,E),Rt=N+wt+Jt;return{x:kt,y:Rt,z:zt,yOffset:Jt}};for(let B=0;B<x;B++){const tt=B%2===0?1:-1,nt=B<x*.26,st=Math.pow(Math.random(),.78);let N=Math.random();nt&&(Math.random()<.65?N=Math.random()<.55?Lt(0,.08):Lt(.92,1):N=(Math.floor(Math.random()*6)+1)/7+Lt(-.015,.015));const{x:H,y:et,z:Q,yOffset:ct}=Y(st,N,tt),gt=ct>=0?1:-1,mt=N<.1||N>.9||st>.86?Lt(1.04,1.3):Lt(.72,1);T(H,et,Q,-.1,gt*.96,tt*.2,mt,.5,nt?1.04:.92)}for(let B=0;B<$;B++){const tt=Math.pow(Math.random(),.85),nt=Math.random(),st=.67,N=(.5-st)*M,{topHeight:H}=eo(st),et=Xr(st)+H*.9,Q=1.05,ct=Math.pow(tt,1.48)*1.25,gt=1+.55*(1-ce(0,.22,tt)),mt=1.42*(1-tt*.86)*gt,kt=N-ct-nt*mt+.45*(1-tt),zt=et+tt*Q,wt=.13*(1-tt*.78)*Math.sin(nt*Math.PI),E=Lt(-wt,wt),Jt=nt<.14||tt>.82?Lt(1.05,1.28):Lt(.82,1.08);T(kt,zt,E,.05,.25,E>=0?1:-1,Jt,.5,.95)}const K=Math.floor(p*.28),q=p-K,J=Y(1,.5,1),z=Y(1,.5,-1),ot=[V[1],V[-1],J,z];for(let B=0;B<K;B++){const tt=ot[B%ot.length],nt=Math.random(),st=nt*5.2+B%2*Math.PI,N=.06+nt*.55,H=tt.x-nt*7.2,et=tt.y+Math.sin(st)*N+nt*.25,Q=tt.z+Math.cos(st)*N,ct=Lt(.36,.68)*(1-nt*.58);T(H,et,Q,0,1,0,ct,1,Lt(.55,.9))}for(let B=0;B<q;B++){const tt=Lt(-20,17),nt=Lt(-10.5,10.5),st=Lt(-15,15),H=Math.hypot(tt*.42,nt,st)<5.2?1.85:1;T(tt,nt*H,st*H,0,1,0,Lt(.28,.72),1,Lt(.5,1.05))}return{count:d,scatterPos:t,spherePos:e,explodeDir:i,whalePos:r,whaleNormal:a,randomData:s}}const fp=`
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
`,hp=`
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
`,We=n=>Math.max(0,Math.min(1,n)),io=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,Yr=n=>1-Math.pow(1-n,3),mp=n=>n===0?0:Math.pow(2,10*n-10);class gp{constructor(t,e={}){this.canvas=t,this.callbacks=e,this.width=window.innerWidth,this.height=window.innerHeight,this.pixelRatio=Math.min(window.devicePixelRatio||1,2),this.clock=new Uo,this.elapsed=0,this.timelineTime=0,this.sphereSpinAccum=0,this.currentPhase="scatter",this.introCompleted=!1,this.pointer={x:0,y:0},this.targetPointer={x:0,y:0},this.isDragging=!1,this.dragStart={x:0,y:0},this.orbitOffset={yaw:0,pitch:0},this.targetOrbitOffset={yaw:0,pitch:0},this.dragVelocity={yaw:0,pitch:0},this.autoOrbitYaw=0,this.scrollProgress=0,this._initRenderer(),this._initScene(),this._initParticles(),this._initBackgroundStars(),this._initShockwave(),this._initPostProcessing(),this._bindEvents(),this.rafId=null,this._animate=this._animate.bind(this),this.start()}_initRenderer(){this.renderer=new tp({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(this.width,this.height),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setClearColor(132366,1),this.renderer.toneMapping=lo,this.renderer.toneMappingExposure=1.02}_initScene(){this.scene=new fc,this.scene.fog=new Xa(132366,.0095),this.camera=new Ie(46,this.width/this.height,.1,220),this.camera.position.set(0,.5,29),this.camera.lookAt(0,0,0)}_initParticles(){const t=dp(28e3),e=new Ge;e.setAttribute("position",new pe(t.scatterPos,3)),e.setAttribute("aSpherePos",new pe(t.spherePos,3)),e.setAttribute("aExplodeDir",new pe(t.explodeDir,3)),e.setAttribute("aWhalePos",new pe(t.whalePos,3)),e.setAttribute("aNormal",new pe(t.whaleNormal,3)),e.setAttribute("aRandom",new pe(t.randomData,4)),this.uniforms={uTime:{value:0},uPixelRatio:{value:this.pixelRatio},uGather:{value:0},uSphereSpin:{value:0},uSwell:{value:0},uCollapse:{value:0},uPostExplode:{value:0},uWhaleMorph:{value:0},uSwim:{value:0},uFlash:{value:0}};const i=new xe({uniforms:this.uniforms,vertexShader:fp,fragmentShader:hp,transparent:!0,depthWrite:!1,blending:Ji});this.whalePoints=new Ts(e,i),this.whalePoints.rotation.set(.05,-.18,.07),this.scene.add(this.whalePoints)}_initBackgroundStars(){this.starLayers=[];const t=[{count:950,minR:48,maxR:120,color:9684477,size:.18,opacity:.28},{count:320,minR:52,maxR:115,color:16317180,size:.3,opacity:.42}];for(const e of t){const i=new Float32Array(e.count*3);for(let o=0;o<e.count;o++){const l=e.minR+Math.random()*(e.maxR-e.minR),c=Math.random()*Math.PI*2,f=Math.acos(2*Math.random()-1);i[o*3]=l*Math.sin(f)*Math.cos(c),i[o*3+1]=l*Math.cos(f),i[o*3+2]=l*Math.sin(f)*Math.sin(c)}const r=new Ge;r.setAttribute("position",new pe(i,3));const a=new Io({color:e.color,size:e.size,transparent:!0,opacity:e.opacity,blending:Ji,depthWrite:!1}),s=new Ts(r,a);this.scene.add(s),this.starLayers.push(s)}}_initShockwave(){const t=new Tn(38,38);this.shockwaveUniforms={uProgress:{value:1}};const e=new xe({uniforms:this.shockwaveUniforms,vertexShader:up,fragmentShader:pp,transparent:!0,depthWrite:!1,blending:Ji,side:Xe});this.shockwaveMesh=new ze(t,e),this.shockwaveMesh.visible=!1,this.scene.add(this.shockwaveMesh)}_initPostProcessing(){this.composer=new sp(this.renderer);const t=new op(this.scene,this.camera);this.composer.addPass(t),this.bloomPass=new dn(new Ot(this.width,this.height),.54,.62,.26),this.composer.addPass(this.bloomPass)}_bindEvents(){this._onResize=()=>{this.width=window.innerWidth,this.height=window.innerHeight,this.pixelRatio=Math.min(window.devicePixelRatio||1,2),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix(),this.renderer.setSize(this.width,this.height),this.renderer.setPixelRatio(this.pixelRatio),this.composer.setSize(this.width,this.height),this.uniforms.uPixelRatio.value=this.pixelRatio},this._onPointerMove=t=>{if(this.targetPointer.x=t.clientX/this.width*2-1,this.targetPointer.y=-(t.clientY/this.height*2-1),this.isDragging){const e=t.clientX-this.dragStart.x,i=t.clientY-this.dragStart.y;this.dragStart.x=t.clientX,this.dragStart.y=t.clientY;const r=-e*.0052,a=i*.0042;this.targetOrbitOffset.yaw+=r,this.targetOrbitOffset.pitch=Math.max(-.65,Math.min(.65,this.targetOrbitOffset.pitch+a)),this.dragVelocity.yaw=r*24,this.dragVelocity.pitch=a*24}},this._onPointerDown=t=>{t.target.closest("button, a, input, .interactive-ui")||(this.isDragging=!0,this.dragStart.x=t.clientX,this.dragStart.y=t.clientY,this.dragVelocity.yaw=0,this.dragVelocity.pitch=0)},this._onPointerUp=()=>{this.isDragging=!1},this._onScroll=()=>{const t=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);this.scrollProgress=We(window.scrollY/t)},window.addEventListener("resize",this._onResize),window.addEventListener("pointermove",this._onPointerMove),window.addEventListener("pointerdown",this._onPointerDown),window.addEventListener("pointerup",this._onPointerUp),window.addEventListener("scroll",this._onScroll,{passive:!0})}skipToWhale(){var t,e,i,r;this.timelineTime=3.5,this.uniforms.uGather.value=1,this.uniforms.uSwell.value=0,this.uniforms.uCollapse.value=1,this.uniforms.uPostExplode.value=1,this.uniforms.uWhaleMorph.value=1,this.uniforms.uSwim.value=1,this.uniforms.uFlash.value=0,this.shockwaveMesh.visible=!1,this._setPhase("whale"),(e=(t=this.callbacks).onProgress)==null||e.call(t,1),this.introCompleted||(this.introCompleted=!0,(r=(i=this.callbacks).onIntroComplete)==null||r.call(i))}_setPhase(t){var e,i;this.currentPhase!==t&&(this.currentPhase=t,(i=(e=this.callbacks).onPhaseChange)==null||i.call(e,t))}_updateTimeline(t){var W,V,Y,K,q,J;this.timelineTime+=t;const e=this.timelineTime,i=.04,r=1.12,a=1.2,s=1.5,o=1.5,l=2.85,c=We((e-i)/(r-i)),f=io(c);this.uniforms.uGather.value=f;let h=1+f*3.1;if(e>=a&&e<o){const z=We((e-a)/(s-a));h+=z*9.8}else e>=o&&(h*=Math.max(0,1-(e-o)*3.5));this.sphereSpinAccum+=t*h,this.uniforms.uSphereSpin.value=this.sphereSpinAccum;let u=0;if(e>=r-.12&&e<a+.06){const z=We((e-(r-.12))/.18);u=Math.sin(z*Math.PI)}this.uniforms.uSwell.value=u;const m=We((e-a)/(s-a)),x=mp(m);this.uniforms.uCollapse.value=x;const $=e>=o?1:0;if(this.uniforms.uPostExplode.value=$,e>=o&&e<o+.72){this.shockwaveMesh.visible=!0;const z=We((e-o)/.72);this.shockwaveUniforms.uProgress.value=Yr(z),this.shockwaveMesh.lookAt(this.camera.position)}else this.shockwaveMesh.visible=!1;const p=We((e-o)/(l-o)),d=io(p);this.uniforms.uWhaleMorph.value=d;const T=We((e-(l-.45))/.85);this.uniforms.uSwim.value=Yr(T);let M=0;if(e>=a&&e<o+.48)if(e<o)M=Math.pow(m,2.5)*1.15;else{const z=We((e-o)/.48);M=(1-Yr(z))*1.3}if(this.uniforms.uFlash.value=M,this.bloomPass.strength=.54+M*.92,this.introCompleted||(V=(W=this.callbacks).onProgress)==null||V.call(W,We(e/l)),e<i?this._setPhase("scatter"):e<a?this._setPhase("sphere"):e<o?this._setPhase("collapse"):e<l?this._setPhase("explode"):(this._setPhase("whale"),this.introCompleted||(this.introCompleted=!0,(K=(Y=this.callbacks).onProgress)==null||K.call(Y,1),(J=(q=this.callbacks).onIntroComplete)==null||J.call(q))),this.pointer.x+=(this.targetPointer.x-this.pointer.x)*.045,this.pointer.y+=(this.targetPointer.y-this.pointer.y)*.045,!this.isDragging){this.targetOrbitOffset.yaw+=this.dragVelocity.yaw*t,this.targetOrbitOffset.pitch=Math.max(-.65,Math.min(.65,this.targetOrbitOffset.pitch+this.dragVelocity.pitch*t));const z=Math.exp(-t*4.5);if(this.dragVelocity.yaw*=z,this.dragVelocity.pitch*=z,d>.01){const ot=Math.min(1,Math.hypot(this.dragVelocity.yaw,this.dragVelocity.pitch));this.autoOrbitYaw+=t*.2*d*(1-ot*.65)}}this.orbitOffset.yaw+=(this.targetOrbitOffset.yaw-this.orbitOffset.yaw)*.08,this.orbitOffset.pitch+=(this.targetOrbitOffset.pitch-this.orbitOffset.pitch)*.08;const y=d,I=29.5-f*4.5-x*2.8+$*(1-y)*2.5+y*4.2+this.scrollProgress*4.5,C=y*.45+this.autoOrbitYaw+this.orbitOffset.yaw+this.pointer.x*.14,w=.04+y*.14+this.orbitOffset.pitch-this.pointer.y*.08-this.scrollProgress*.22,D=Math.sin(C)*Math.cos(w)*I,v=Math.sin(w)*I+this.scrollProgress*2.2,b=Math.cos(C)*Math.cos(w)*I;this.camera.position.set(D,v,b);const A=-y*1.55-this.scrollProgress*1.5;this.camera.lookAt(0,A,0)}_animate(){this.rafId=requestAnimationFrame(this._animate);const t=Math.min(this.clock.getDelta(),.05);this.elapsed+=t,this.uniforms.uTime.value=this.elapsed,this._updateTimeline(t),this.starLayers&&(this.starLayers[0].rotation.y+=t*.012,this.starLayers[1].rotation.y+=t*.018,this.starLayers[1].rotation.x+=t*.005),this.composer.render()}start(){this.rafId||(this.clock.start(),this._animate())}dispose(){this.rafId&&cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this._onResize),window.removeEventListener("pointermove",this._onPointerMove),window.removeEventListener("pointerdown",this._onPointerDown),window.removeEventListener("pointerup",this._onPointerUp),window.removeEventListener("scroll",this._onScroll),this.renderer.dispose()}}const _p={notice:"授業ノート全18ページ・テキスト第9/10/12章・配布演習（#09/#11）に加え、**2025年度・2024年度の期末テスト過去問（生野先生）**を完全統合しました。2年連続の出題構成・0点/減点トラップ対策・全問途中式つき解説・直前12問セルフチェックで満点を狙える構成です。",examFocusTocLabel:"◎ 過去問×ノート 6大必出",examFocusKicker:"EXAM PRIORITY — 2024 & 2025 PAST EXAMS × NOTE ◎",examFocusHeading:"◎ 期末試験 6大必出テーマ（過去問2年分×ノート◎）",essayTocLabel:"◎ 論述・導出ドリル（全4題）",essayKicker:"LOGICAL EXPLANATION & DERIVATION DRILL",essayHeading:"◎ 論述・導出セルフチェック（単極誘導・スイッチ・波動方程式・同軸回路L）",maxwellTocLabel:"◎ マクスウェルの方程式",maxwellKicker:"◎ NOTE P.16 & 2024/2025 Q1 — MAXWELL’S EQUATIONS",maxwellHeading:"◎ マクスウェルの方程式（積分形 ⇔ 微分形）",maxwellMatterNote:"**過去問・採点ルール上の超重要点**：大問1(1)ではガウスの法則の積分形を「**体積積分 $\\dfrac{1}{\\varepsilon_0}\\int_V \\rho\\,dV$**」で書くこと、大問1(3)では電流密度の記号にノート表記の $\\boldsymbol{i}$ ではなく **問題指定の $\\boldsymbol{j}$** を使うことが指定されています。<br/>**テキスト P.180 表12.2（$\\boldsymbol{D},\\boldsymbol{H}$ による表現）**：$\\nabla\\cdot\\boldsymbol{D}=\\rho$（$(1)^\\prime$）、$\\nabla\\cdot\\boldsymbol{B}=0$（$(2)^\\prime$）、$\\nabla\\times\\boldsymbol{E}+\\dfrac{\\partial\\boldsymbol{B}}{\\partial t}=\\boldsymbol{0}$（$(3)^\\prime$）、$\\nabla\\times\\boldsymbol{H}-\\dfrac{\\partial\\boldsymbol{D}}{\\partial t}=\\boldsymbol{j}$（$(4)^\\prime$）。アインシュタインの**特殊相対性理論のもとでも完全に成り立つ**基礎方程式です（テキスト P.182）。",unitsTocLabel:"単元別ノート＆テキスト解説",unitsKicker:"LECTURE NOTES P.1 – P.18 & TEXTBOOK CH.9, 10, 12",unitsHeading:"単元別・授業ノート＆テキスト詳細解説",exercisesTocLabel:"過去問2年分＆演習全解答",exercisesHeading:"過去問（2025・2024）＆ 配布・テキスト演習 完全解答",quizTocLabel:"直前チェック4択（12問）",examHighlights:[{tag:"必出 1（2024・2025 大問1 / ノート P.16）",title:"マクスウェル方程式4式（体積積分・$\\boldsymbol{j}$表記厳守）",targetAnchor:"#maxwell-table",summary:"2年連続で大問1の(1)〜(4)にそのまま出題。ガウス電場は体積積分 $\\frac{1}{\\varepsilon_0}\\int_V \\rho\\,dV$、アンペール・マクスウェルは問題文指定の電流密度 $\\boldsymbol{j}$ を使い、ベクトルと内積・外積を厳密に書き分ける。",keyFormula:"$$\\nabla \\times \\boldsymbol{B} = \\mu_0 \\boldsymbol{j} + \\varepsilon_0 \\mu_0 \\frac{\\partial \\boldsymbol{E}}{\\partial t}, \\quad \\int_S \\boldsymbol{E}\\cdot\\boldsymbol{n}\\,dS = \\frac{1}{\\varepsilon_0}\\int_V \\rho\\,dV$$"},{tag:"必出 2（2024・2025 大問1(5) / ノート P.17 新◎）",title:"真空中の波動方程式（$\\boldsymbol{E},\\boldsymbol{B}$）と光速 $2.998\\times 10^8\\,\\text{m/s}$",targetAnchor:"#drill-em-wave-derivation",summary:"「途中式が重要・波動方程式のみは0点」と明記される最頻出問題。$\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{A})=\\operatorname{grad}(\\operatorname{div}\\boldsymbol{A})-\\nabla^2\\boldsymbol{A}$ から $\\boldsymbol{E},\\,\\boldsymbol{B}$ 両方の波動方程式を導き、有効数字4桁の光速 $v = 2.998\\times 10^8\\,\\text{m/s}$ を求める。",keyFormula:"$$\\nabla^2 \\boldsymbol{E} = \\varepsilon_0 \\mu_0 \\frac{\\partial^2 \\boldsymbol{E}}{\\partial t^2}, \\quad v = \\frac{1}{\\sqrt{\\varepsilon_0 \\mu_0}} = 2.998\\times 10^8\\,\\text{m/s}$$"},{tag:"必出 3（2024・2025 大問3【2年連続】）",title:"同軸往復回路（$a,b,c$）の自己インダクタンス $L$",targetAnchor:"#drill-coaxial-inductance",summary:"差がつく最頻出計算。2024は磁気エネルギー法（4領域、単位長さ）、2025は異種透磁率 $\\mu_1,\\mu_0,\\mu_2$・部分鎖交磁束法（内円柱 $r^2/a^2$、外円筒 $(c^2-r^2)/(c^2-b^2)$）で $\\Phi_1,\\Phi_2,\\Phi_3$ と $L$ を導出。",keyFormula:"$$L = \\frac{\\mu_1 l}{8\\pi} + \\frac{\\mu_0 l}{2\\pi}\\ln\\frac{b}{a} + \\frac{\\mu_2 l}{2\\pi}\\left[\\frac{c^4}{(c^2-b^2)^2}\\ln\\frac{c}{b} - \\frac{3c^2-b^2}{4(c^2-b^2)}\\right]$$"},{tag:"必出 4（2024・2025 大問4 / ノート P.15 ◎）",title:"交流コンデンサの変位電流・磁場 $B(r)$ と太陽光・レーザ計算",targetAnchor:"#past-2025",summary:"$V(t)=V_0\\sin\\omega t$ 印加コンデンサの変位電流と $r \\lt R$ の $B(r)$ は2年連続で同型出題。さらに太陽光放射強度・集光レーザ光（直径 $\\to$ 半径の半減ミスに注意）・銅/石英の変位電流比を SI 単位付きで正確に算出する。",keyFormula:"$$B(r,t) = \\frac{\\mu_0 \\varepsilon_0 \\omega V_0 r}{2d}\\cos\\omega t, \\quad \\overline{S} = \\varepsilon_0 c E_{\\text{rms}}^2 = \\frac{1}{2}\\varepsilon_0 c E_0^2$$"},{tag:"必出 5（2025 大問2(2) / ノート P.3 ◎）",title:"単極誘導（$\\phi_{em}=\\frac{1}{2}B\\omega a^2$）とスイッチ回路論述",targetAnchor:"#essay-drills",summary:"回転する半径 $a$ の導体円板に生じる起電力計算（2025大問2(2)・9.4問4）と、「なぜ $-d\\Phi/dt$ を使えずローレンツ力 $\\boldsymbol{F}=q(\\boldsymbol{E}+\\boldsymbol{v}\\times\\boldsymbol{B})$ で解くか」を論述する問題。",keyFormula:"$$\\phi_{em} = \\int_0^a (\\omega r B)\\,dr = \\frac{1}{2} B \\omega a^2, \\quad \\boldsymbol{F} = q(\\boldsymbol{E} + \\boldsymbol{v}\\times\\boldsymbol{B})$$"},{tag:"必出 6（2024 大問2 / 2025 大問2(1)・3(1)）",title:"ビオ・サバールの法則（軸上・双極子近似）とコイルのトルク",targetAnchor:"#past-2024",summary:"円形コイルが軸上点 P に作る磁場 $B = \\frac{\\mu_0 N_1 I a^2}{2(a^2+r^2)^{3/2}}$（2025大問3(1)）や $xz$ 平面遠方点の成分導出（2024大問2）、正三角形コイルの各辺の力と $y$ 軸まわりモーメント $N = \\frac{\\sqrt{3}}{4}Ia^2 B$（2025大問2(1)）。",keyFormula:"$$B_{\\text{axis}} = \\frac{\\mu_0 N_1 I a^2}{2(a^2+r^2)^{3/2}}, \\quad N_{\\triangle} = \\frac{\\sqrt{3}}{4}Ia^2 B$$"}],examStrategy:{tocLabel:"過去問分析＆減点回避",kicker:"PAST EXAM STRATEGY — 2024 & 2025 SCORING GUARD",heading:"過去問2年分（2025・2024）分析 ＆ 0点・減点回避5大ルール",rules:[{badge:"0点回避 ①",severity:"danger",title:"誤解を招くベクトル表記 → 0点",detail:"2025大問1で赤枠警告「誤解を招くベクトル表記→0点」。$\\boldsymbol{E},\\boldsymbol{B},\\boldsymbol{j},d\\boldsymbol{l},\\boldsymbol{n}$ には必ず上矢印 $\\vec{E}$ や太字を用い、内積 $\\cdot$ と外積 $\\times$ を省略せず明確に区別して書く。"},{badge:"採点仕様 ②",severity:"warn",title:"積分形は「体積積分」＆ 電流密度 $\\boldsymbol{j}$ 指定",detail:"ガウス電場の積分形は必ず **$\\dfrac{1}{\\varepsilon_0}\\int_V \\rho\\,dV$**（$q/\\varepsilon_0$ で止めない）。アンペール・マクスウェルは問題文指定の **$\\boldsymbol{j}$** を使い、積分形も $\\mu_0\\int_S (\\boldsymbol{j} + \\varepsilon_0\\partial\\boldsymbol{E}/\\partial t)\\cdot\\boldsymbol{n}\\,dS$ と書く。"},{badge:"0点回避 ③",severity:"danger",title:"波動方程式のみ記述 → 0点（途中式必須）",detail:"2025大問1(5)で「波動方程式のみ書いている場合は0点」、全大問で「途中式を書くこと（無い場合は減点）」。$\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{A}) = \\operatorname{grad}(\\operatorname{div}\\boldsymbol{A}) - \\nabla^2\\boldsymbol{A}$ と $\\operatorname{div}\\boldsymbol{E}=0,\\operatorname{div}\\boldsymbol{B}=0$ の適用過程を $\\boldsymbol{E},\\boldsymbol{B}$ 両方で書く。"},{badge:"暗記必須 ④",severity:"warn",title:"定数 $\\varepsilon_0, \\mu_0$ と光速 4桁 $2.998\\times 10^8\\,\\text{m/s}$",detail:"2025年度では大問1(5)から $\\varepsilon_0, \\mu_0$ の数値が省略された。**$\\varepsilon_0 = 8.854\\times 10^{-12}\\,\\text{F/m}$**、**$\\mu_0 = 1.257\\times 10^{-6}\\,\\text{H/m}$**、有効数字4桁の **$v = 2.998\\times 10^8\\,\\text{m/s}$** を確実に暗記する。"},{badge:"減点回避 ⑤",severity:"warn",title:"「※単位が無いと減点」＆ 直径/実効値の罠",detail:"数値解には必ず `[V/m]`, `[T]`, `[m/s]`, `[H/m]` 等の単位を明記。特に直径 $200\\,\\mu\\text{m}$ や $10\\,\\mu\\text{m}$ は断面積計算で**半径 $d/2$** に直す点と、太陽光の**実効値/最大振幅**の両関係を意識する。"}],trendTable:{headers:["大問","2024年度（2024/12/23 生野）","2025年度（2025/12/22 生野）","高得点を取るための対策ポイント"],rows:[["**大問 1**","マクスウェル4式（積分・微分、$\\boldsymbol{j}$ 指定、体積積分）＋ 真空の波動方程式（$\\boldsymbol{E},\\boldsymbol{B}$）＋ 光速4桁（$\\varepsilon_0,\\mu_0$ 記載あり）","マクスウェル4式（同左・ベクトル表記厳守注意）＋ 真空の波動方程式（途中式なし0点、**$\\varepsilon_0,\\mu_0$ 省略で4桁暗記必須**）","**2年連続100%同型出題の確実な得点源**。表記・体積積分・$\\boldsymbol{j}$・途中式・$2.998\\times 10^8\\,\\text{m/s}$ を完璧に再現できるようにする"],["**大問 2**","微小円形コイルが $xz$ 平面上の点 P に作る磁場のビオ・サバール導出（$(1)\\sim(6)$ 座標・$d\\boldsymbol{s}\\times\\boldsymbol{R}$・近似展開 $B_x, B_z$）","(1) 一様磁場中の正三角形コイルの各辺の力と $y$ 軸まわり力のモーメント $N$ ／ (2) 回転導体円板（単極誘導）の起電力 $\\phi_{em}$","ビオ・サバールの外積計算と多項近似 $(1+x)^n\\approx 1+nx$、さらに $d\\boldsymbol{F}=Id\\boldsymbol{l}\\times\\boldsymbol{B}$ による力のモーメントと単極誘導 $\\frac{1}{2}B\\omega a^2$ を押さえる"],["**大問 3**","同軸往復回路（$a,b,c$・一様 $\\mu_0$）の磁気エネルギー法：4領域の $B(r), U_m$ と単位長さあたり自己インダクタンス $L$","(1) 円形コイル1の軸上点 P の磁束密度 $B$（ビオ・サバール） ／ (2) 同軸往復回路（$\\mu_1,\\mu_0,\\mu_2$）の部分鎖交磁束 $\\Phi_1,\\Phi_2,\\Phi_3$ と長さ $l$ あたり $L$","**最大の勝負所**。内円柱 $0 \\lt r \\lt a$ の鎖交比 $(r/a)^2 \\to \\mu_1 l/(8\\pi)$ と外円筒 $b \\lt r \\lt c$ の鎖交比 $(c^2-r^2)/(c^2-b^2)$ の両積分を暗算レベルで導出可能にする"],["**大問 4**","(1)(2) 銅・石英の変位電流比（1桁）／ (3) 交流円形コンデンサ ／ (4) 太陽光 $20\\,\\text{kcal/min/m}^2$（2桁）／ (5) $10\\,\\mu\\text{m}$ 光ビーム $E, B$（2桁）","(1) 交流円形コンデンサ ／ (2) 地表太陽光 $1000\\,\\text{W/m}^2$ の $E, B$ ／ (3) 太陽光励起レーザ（面積 $5\\,\\text{m}^2, 18\\%, 200\\,\\mu\\text{m}$）の $E, B$","交流コンデンサの $B(r)$ と $\\overline{S}=\\varepsilon_0 c E_{\\text{rms}}^2=\\frac{1}{2}\\varepsilon_0 c E_0^2$・$B=E/c$ はテキスト 12.7＋応用。直径の半径換算と**SI単位の明記**で満点"]]}},essayDrills:[{id:"switch-circuit",badge:"◎ 論述対策 ②（ノート P.3 右）",title:"② スイッチ付き回路：なぜ誘導電流が発生しないのか？",situation:"左端に電圧計 $V$、下辺に時間変化しない一様静磁場 $\\boldsymbol{B}$（紙面手前向き $\\odot$）の「磁場印加ゾーン」がある。スイッチ $S_1 \\to S_2 \\to S_3 \\to S_4 \\to S_5$ を順に切り替え（$S_1$ 開・$S_2$ 閉 → $S_2$ 開・$S_3$ 閉 → …）ていくと、閉回路の面積と囲む磁束 $\\Phi$ が増えているように見えるが、誘導電流（起電力）は発生しない。",svg:`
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
          `,hint:"$|\\boldsymbol{R}|^{-3} = (r^2 + a^2 - 2ax\\cos\\theta)^{-3/2} \\approx r^{-3}\\left(1 - \\dfrac{2ax\\cos\\theta}{r^2}\\right)^{-3/2} \\approx \\dfrac{1}{r^3}\\left(1 + \\dfrac{3ax}{r^2}\\cos\\theta\\right)$ に展開し、$\\int_0^{2\\pi}\\cos\\theta\\,d\\theta = 0$、$\\int_0^{2\\pi}\\cos^2\\theta\\,d\\theta = \\pi$ を使う。",solution:"(1) $Q = \\mathbf{(a\\cos\\theta,\\; a\\sin\\theta,\\; 0)}$<br/>(2) $Q$ を $\\theta$ で微分して $d\\boldsymbol{s} = \\mathbf{(-a\\sin\\theta,\\; a\\cos\\theta,\\; 0)\\,d\\theta}$<br/>(3) $\\boldsymbol{R} = P - Q = (x-a\\cos\\theta,\\; -a\\sin\\theta,\\; z)$ より $|\\boldsymbol{R}| = \\sqrt{(x-a\\cos\\theta)^2 + a^2\\sin^2\\theta + z^2} = \\mathbf{\\sqrt{x^2 + z^2 + a^2 - 2ax\\cos\\theta}}$<br/>(4) 外積を計算すると $d\\boldsymbol{s}\\times\\boldsymbol{R} = \\mathbf{(a z\\cos\\theta,\\; a z\\sin\\theta,\\; a^2 - a x\\cos\\theta)\\,d\\theta}$<br/>(5) $r^2=x^2+z^2$ とおくと $\\dfrac{1}{|\\boldsymbol{R}|^3} \\approx \\dfrac{1}{r^3}\\left(1 + \\dfrac{3ax}{r^2}\\cos\\theta\\right)$。ビオ・サバール式へ代入すると $$B_x = \\frac{\\mu_0 I}{4\\pi r^3}\\int_0^{2\\pi} a z\\cos\\theta\\left(1+\\frac{3ax}{r^2}\\cos\\theta\\right)d\\theta = \\frac{\\mu_0 I}{4\\pi r^3}\\cdot\\frac{3a^2 x z}{r^2}\\pi = \\frac{\\mu_0 I a^2}{4r^3}\\times\\mathbf{\\frac{3xz}{r^2}}$$ よって $\\square = \\mathbf{\\dfrac{3xz}{r^2}}$。<br/>(6) 同様に $z$ 成分を積分すると $$B_z = \\frac{\\mu_0 I}{4\\pi r^3}\\int_0^{2\\pi} (a^2 - ax\\cos\\theta)\\left(1+\\frac{3ax}{r^2}\\cos\\theta\\right)d\\theta = \\frac{\\mu_0 I a^2}{4\\pi r^3}\\left(2\\pi - \\frac{3\\pi x^2}{r^2}\\right) = \\frac{\\mu_0 I a^2}{4r^3}\\times\\mathbf{\\left(2 - \\frac{3x^2}{r^2}\\right)}$$ よって $\\square = \\mathbf{2 - \\dfrac{3x^2}{r^2}}$（$=\\dfrac{3z^2}{r^2}-1 = \\dfrac{2z^2-x^2}{r^2}$ も同値で正解）。"},{no:"2024 大問3",badge:"磁気エネルギー法：同軸往復回路（一様透磁率 μ₀）",question:"半径 $a$ の円柱状導体を内径 $b$・外径 $c$ の円筒状導体の内部に同軸挿入し、電流 $I$ の往復回路とした（導体透磁率 $\\mu_0$）。単位長さあたりの自己インダクタンス $L$ を磁気エネルギー $U = \\iiint_V \\frac{1}{2\\mu_0}B^2 dV$ から求めるため、(1) $a>r>0$、(2) $b>r>a$、(3) $c>r>b$ の各領域の $B(r)$ と単位長さあたりの磁気エネルギー $U_m$、(4) $r>c$ の $B(r), I(r)$、(5) 自己インダクタンス $L$ を求めよ。",hint:"円環体積素 $dV = 2\\pi r \\cdot 1 \\cdot dr$ を各領域で積分し、全エネルギー $U_{\\text{all}} = U_1 + U_2 + U_3 = \\frac{1}{2}LI^2$ から $L$ を出す。",solution:"(1) **$0 \\lt r \\lt a$**：$B(r)=\\dfrac{\\mu_0 I r}{2\\pi a^2}$、$$U_1 = \\int_0^a \\frac{1}{2\\mu_0}\\left(\\frac{\\mu_0 I r}{2\\pi a^2}\\right)^2 2\\pi r\\,dr = \\mathbf{\\frac{\\mu_0 I^2}{16\\pi}\\,[\\text{J/m}]}$$<br/>(2) **$a \\lt r \\lt b$**：$B(r)=\\dfrac{\\mu_0 I}{2\\pi r}$、$$U_2 = \\int_a^b \\frac{1}{2\\mu_0}\\left(\\frac{\\mu_0 I}{2\\pi r}\\right)^2 2\\pi r\\,dr = \\mathbf{\\frac{\\mu_0 I^2}{4\\pi}\\ln\\frac{b}{a}\\,[\\text{J/m}]}$$<br/>(3) **$b \\lt r \\lt c$**：$B(r)=\\dfrac{\\mu_0 I(c^2-r^2)}{2\\pi r(c^2-b^2)}$、$$U_3 = \\int_b^c \\frac{\\mu_0 I^2(c^2-r^2)^2}{4\\pi r(c^2-b^2)^2}\\,dr = \\mathbf{\\frac{\\mu_0 I^2}{4\\pi}\\left[\\frac{c^4}{(c^2-b^2)^2}\\ln\\frac{c}{b} - \\frac{3c^2-b^2}{4(c^2-b^2)}\\right]\\,[\\text{J/m}]}$$<br/>(4) **$r>c$**：往路 $+I$ と復路 $-I$ が打ち消し合うため **$I(r) = 0\\,[\\text{A}],\\; B(r) = 0\\,[\\text{T}]$**。<br/>(5) $U_{\\text{all}} = U_1+U_2+U_3 = \\dfrac{1}{2}LI^2$ より、単位長さあたりの自己インダクタンスは $$L = \\frac{2U_{\\text{all}}}{I^2} = \\mathbf{\\frac{\\mu_0}{2\\pi}\\left[\\frac{1}{4} + \\ln\\frac{b}{a} + \\frac{c^4}{(c^2-b^2)^2}\\ln\\frac{c}{b} - \\frac{3c^2-b^2}{4(c^2-b^2)}\\right]\\,[\\text{H/m}]}$$"},{no:"2024 大問4",badge:"※単位が無いと減点・変位電流比/コンデンサ/太陽光/光ビーム",question:"(1)(2) 銅（$\\sigma_{\\text{Cu}}=6\\times 10^7\\,\\text{S/m}$）および石英（$\\sigma_{\\text{SiO}_2}=10^{-15}\\,\\text{S/m}$）に振動数 $50\\,\\text{Hz}$ の振動電場を印加したときの変位電流と伝導電流の比を有効数字1桁で求めよ。<br/>(3) 半径 $R$・間隔 $d$ の円形平行平板コンデンサに交流電圧 $V(t)=V_0\\sin\\omega t$ をかけたときの変位電流 $I$ と $r \\lt R$ の $B(r)$。<br/>(4) 地表太陽光毎分 $20\\,\\text{kcal/m}^2$ の電場（有効数字2桁）。<br/>(5) 毎秒 $1.0\\,\\text{J}$・直径 $10\\,\\mu\\text{m}$ 光ビームの電場・磁場（有効数字2桁）。",hint:"(1)(2) $\\omega = 2\\pi\\times 50 = 100\\pi\\,\\text{s}^{-1}$、$\\varepsilon_0\\omega / \\sigma$ を有効数字1桁へ四捨五入。(4)(5) テキスト 12.7 問4・問5と同数値！**単位の書き忘れ厳禁**。",solution:"(1) 銅：$\\dfrac{\\varepsilon_0\\omega}{\\sigma_{\\text{Cu}}} = \\dfrac{8.854\\times 10^{-12}\\times 100\\pi}{6\\times 10^7} \\approx 4.64\\times 10^{-17} \\to \\mathbf{5\\times 10^{-17}}$（無次元・比）。<br/>(2) 石英：$\\dfrac{\\varepsilon_0\\omega}{\\sigma_{\\text{SiO}_2}} = \\dfrac{2.78\\times 10^{-9}}{10^{-15}} \\approx 2.78\\times 10^6 \\to \\mathbf{3\\times 10^6}$（無次元・比）。<br/>(3) $I(t) = \\mathbf{\\dfrac{\\varepsilon_0\\pi R^2\\omega V_0}{d}\\cos\\omega t\\,[\\text{A}]}$、$B(r,t) = \\mathbf{\\dfrac{\\mu_0\\varepsilon_0\\omega V_0 r}{2d}\\cos\\omega t\\,[\\text{T}]}$。<br/>(4) $\\overline{S} = \\dfrac{20\\times 10^3\\times 4.184}{60} \\approx 1.395\\times 10^3\\,\\text{W/m}^2$、$\\varepsilon_0 c = 8.854\\times 10^{-12}\\times 2.998\\times 10^8 \\approx 2.654\\times 10^{-3}\\,\\text{S}$ より実効値 $E_{\\text{rms}} \\approx \\mathbf{7.2\\times 10^2\\,\\text{V/m}}$（$\\varepsilon_0=8.8\\times 10^{-12}$ 使用なら $7.3\\times 10^2\\,\\text{V/m}$）、最大振幅 $E_0 \\approx \\mathbf{1.0\\times 10^3\\,\\text{V/m}}$。<br/>(5) 半径 $5.0\\,\\mu\\text{m} = 5.0\\times 10^{-6}\\,\\text{m}$ より $A=\\pi(5.0\\times 10^{-6})^2 \\approx 7.854\\times 10^{-11}\\,\\text{m}^2$、$\\overline{S} \\approx 1.273\\times 10^{10}\\,\\text{W/m}^2$。実効値 $E_{\\text{rms}} \\approx \\mathbf{2.2\\times 10^6\\,\\text{V/m}},\\; B_{\\text{rms}} \\approx \\mathbf{7.3\\times 10^{-3}\\,\\text{T}}$（最大振幅 $E_0 \\approx \\mathbf{3.1\\times 10^6\\,\\text{V/m}},\\; B_0 \\approx \\mathbf{1.0\\times 10^{-2}\\,\\text{T}}$）。"}]},{set:"#09 演習問題（電磁誘導：配布プリント 全6問）",items:[{no:"問1",question:"巻数 $N$ のコイルに $\\Phi = \\Phi_0 \\sin \\omega t$ の変化磁束が鎖交するとき、コイル内に生ずる起電力を求めよ。",hint:"ファラデーの電磁誘導の法則 $\\phi_{em} = -N \\dfrac{d\\Phi}{dt}$ をそのまま時間微分する。",solution:"$$\\phi_{em} = -N\\frac{d\\Phi}{dt} = -N\\frac{d}{dt}(\\Phi_0 \\sin\\omega t) = -N\\Phi_0 \\omega \\cos\\omega t$$"},{no:"問2",question:"一辺の長さ $l$、巻数 $N$ の正方形コイルがあり、その相隣る2辺を $x, y$ 軸とする。磁束密度 $B = a\\sin\\pi x \\cdot \\sin\\pi y \\cdot \\sin(2\\pi f t)$ の変化磁界が面に垂直な方向にあるとき、コイルに生ずる起電力を求めよ。",hint:"まず正方形領域 $0 \\le x \\le l, 0 \\le y \\le l$ で二重積分して磁束 $\\Phi(t)$ を求め、その後 $-N\\dfrac{d\\Phi}{dt}$ を計算する（ノート P.2 参照）。",solution:"$$\\Phi(t) = \\int_0^l \\int_0^l a\\sin(\\pi x)\\sin(\\pi y)\\sin(2\\pi ft)\\,dx\\,dy = a\\left[\\frac{1-\\cos(\\pi l)}{\\pi}\\right]^2 \\sin(2\\pi ft)$$ $$\\phi_{em} = -N\\frac{d\\Phi}{dt} = -\\frac{2Naf}{\\pi}(1 - \\cos\\pi l)^2 \\cos(2\\pi ft)$$"},{no:"問3",question:"2辺 $a, b$、巻数 $N$ の長方形コイルを、一様磁界 $H$（磁束密度 $B = \\mu_0 H$）の中で、磁界に垂直な軸のまわりに角速度 $\\omega$ で回転させるとき、コイルに発生する起電力を求めよ。",hint:"時刻 $t$ でコイル法線と磁界のなす角を $\\theta = \\omega t$ とする。ノート P.3 の指示どおり $B$ で表すことも確認。",solution:"面積 $S = ab$ より鎖交磁束は $\\Phi(t) = B ab \\cos\\omega t = \\mu_0 H ab \\cos\\omega t$。$$\\phi_{em} = -N\\frac{d\\Phi}{dt} = N B a b \\omega \\sin\\omega t = N\\mu_0 H a b \\omega \\sin\\omega t$$"},{no:"問4",question:"半径 $a$、長さ $l$、巻数 $N_1$ のソレノイドに電流 $I$ を流し、その中心で半径 $b$、巻数 $N_2$ の小コイルを角速度 $\\omega$ で回転させるとき、小コイルに発生する起電力を求めよ。",hint:"ソレノイド内部の磁束密度は $B = \\mu_0 \\dfrac{N_1}{l} I$。小コイルの面積は $\\pi b^2$。",solution:"小コイルを貫く磁束は $\\Phi(t) = B(\\pi b^2)\\cos\\omega t = \\dfrac{\\mu_0 \\pi b^2 N_1 I}{l}\\cos\\omega t$。$$\\phi_{em} = -N_2\\frac{d\\Phi}{dt} = \\frac{\\mu_0 \\pi b^2 N_1 N_2 I \\omega}{l}\\sin\\omega t$$"},{no:"問5",question:"面積 $S$、巻数 $N$、抵抗 $R$ の長方形コイルを、磁束密度 $B$ の一様な磁界中で磁界に垂直な軸のまわりに角速度 $\\omega$ で回転させる。(1) 磁界に垂直な位置から半回転する間に移動する電気量、(2) その間の電流の平均値、(3) 起電力の最大値を生ずる角度と最大値を求めよ。",hint:"移動電気量は $Q = \\int i\\,dt = \\dfrac{N|\\Delta\\Phi|}{R}$。半回転で磁束は $+BS \\to -BS$ と $2BS$ 変化する。",solution:"(1) $\\Phi$ が $BS$ から $-BS$ へ変化するので $Q = \\dfrac{N(BS - (-BS))}{R} = \\dfrac{2NBS}{R}$。<br/>(2) 半回転の時間は $t = \\dfrac{\\pi}{\\omega}$ なので、平均電流 $\\bar{I} = \\dfrac{Q}{\\pi/\\omega} = \\dfrac{2NBS\\omega}{\\pi R}$。<br/>(3) $\\phi_{em} = NBS\\omega\\sin\\theta$ より、最大値を生ずる角度は $\\theta = \\dfrac{\\pi}{2}$ (90°)（または $\\dfrac{3\\pi}{2}$：コイル面が磁界と平行のとき）、最大値は $\\phi_{em,\\max} = NBS\\omega$。"},{no:"問6",question:"長さ $l$、断面積 $S$、総巻数 $N$ のソレノイドに流れていた電流 $I_0$ を断つと、そのあとどれだけの電気量が移動するか。ただし回路の全抵抗を $R$ とする。",hint:"初期磁束 $\\Phi_0 = \\mu_0 \\dfrac{N}{l}I_0 S$ が $0$ になるまでの磁束変化を使う（$Q = \\dfrac{LI_0}{R}$ と同じ）。",solution:"$$Q = \\int_0^\\infty \\frac{N}{R}\\left(-\\frac{d\\Phi}{dt}\\right)dt = \\frac{N\\Phi_0}{R} = \\frac{\\mu_0 N^2 S I_0}{R l}$$"}]},{set:"#11 演習問題（インダクタンス・磁気エネルギー・減衰振動：配布プリント 全7問）",items:[{no:"問1",question:"巻数 100 のコイルに電流 200 mA 流したとき、$5 \\times 10^{-3}\\,\\text{Wb}$ の磁束が生じた。自己インダクタンスを求めよ。",hint:"$L = \\dfrac{N\\Phi}{I}$ に単位を SI（A, Wb）に揃えて代入。",solution:"$$L = \\frac{100 \\times 5 \\times 10^{-3}}{0.2} = 2.5\\,\\text{H}$$"},{no:"問2",question:"あるコイルに 1 ms の間に一様な割合で 500 mA 変化する電流を流したところ、50 V の誘導起電力が発生した。コイルの自己インダクタンスを求めよ。",hint:"$|V| = L\\left|\\dfrac{\\Delta I}{\\Delta t}\\right|$ を $L$ について解く。",solution:"$$L = \\frac{50}{0.5 / (1 \\times 10^{-3})} = \\frac{50}{500} = 0.1\\,\\text{H}\\;(100\\,\\text{mH})$$"},{no:"問3",question:"2つのコイル A, B がある。コイル A に 5 A の電流を流したとき、巻数 150 のコイル B と鎖交する磁束が $8 \\times 10^{-3}\\,\\text{Wb}$ だった。相互インダクタンスを求めよ。",hint:"$M = \\dfrac{N_B \\Phi_{BA}}{I_A}$ を計算する。",solution:"$$M = \\frac{150 \\times 8 \\times 10^{-3}}{5} = 0.24\\,\\text{H}\\;(240\\,\\text{mH})$$"},{no:"問4",question:"2本の半径 $a\\,(\\text{m})$ の無限長直線状導線を間隔 $d\\,(\\text{m})$ で平行に配置したときの相互インダクタンスを求めよ。平行導線には往復電流が流れ、$a \\ll d$ とする。",hint:"片方の無限長導線が距離 $r$ につくる磁束密度 $B = \\dfrac{\\mu_0 I}{2\\pi r}$ を $r = a$ から $d$ まで積分し、単位長さあたりの鎖交磁束を求める。",solution:"導線1の電流 $I$ により2導線間（単位長さあたり）を貫く磁束は $\\Phi = \\int_a^d \\dfrac{\\mu_0 I}{2\\pi r}\\,dr = \\dfrac{\\mu_0 I}{2\\pi}\\ln\\dfrac{d}{a}$。よって単位長さあたりの相互インダクタンスは $$M' = \\frac{\\Phi}{I} = \\frac{\\mu_0}{2\\pi}\\ln\\frac{d}{a}\\,[\\text{H/m}]$$（※往復2本の外部自己インダクタンス合計を考える場合はその2倍の $\\dfrac{\\mu_0}{\\pi}\\ln\\dfrac{d}{a}$ となる点も区別しておこう。）"},{no:"問5",question:"自己インダクタンス 1 H に 10 A の電流が流れているとき、インダクタンスに蓄えられるエネルギーはいくらか。",hint:"$U_m = \\dfrac{1}{2}LI^2$ に代入。",solution:"$$U_m = \\frac{1}{2} \\times 1 \\times 10^2 = 50\\,\\text{J}$$"},{no:"問6",question:"長さ 20 cm、断面積 $3\\,\\text{cm}^2$、比透磁率 3000 の環状フェライトコアに 1200 回のコイルを巻き、500 mA の電流を流したとき、フェライトコアに蓄えられるエネルギーを求めよ。",hint:"透磁率 $\\mu = \\mu_0 \\mu_r$ を使って $L = \\dfrac{\\mu N^2 S}{l}$ を求め、$U_m = \\dfrac{1}{2}LI^2$ を計算する。単位換算（$\\text{cm}^2 \\to 10^{-4}\\,\\text{m}^2$）に注意！",solution:"$l=0.2\\,\\text{m}$、$S=3\\times 10^{-4}\\,\\text{m}^2$、$\\mu = 4\\pi\\times 10^{-7}\\times 3000 \\approx 3.77\\times 10^{-3}\\,\\text{H/m}$。$$L = \\frac{\\mu N^2 S}{l} = \\frac{3.77\\times 10^{-3} \\times 1200^2 \\times 3\\times 10^{-4}}{0.2} \\approx 8.14\\,\\text{H}$$ $$U_m = \\frac{1}{2} L I^2 = \\frac{1}{2} \\times 8.14 \\times 0.5^2 \\approx 1.02\\,\\text{J}$$"},{no:"問7",question:"LCR直列回路がある。$L = 12\\,\\text{mH}$、$C = 1.6\\,\\mu\\text{F}$、$R = 1.5\\,\\Omega$ であり、初期状態でコンデンサに電荷 $Q$ が溜まっている。回路の電荷振動の振幅が初期値の 50% になるまでの時間を示しなさい。",hint:"ノート P.13 の減衰振動の式 $q = Q\\exp\\!\\left(-\\dfrac{R}{2L}t\\right)\\cos(\\omega' t + \\phi)$ の振幅部分に着目する（$C$ の値は減衰時間には現れない）。",solution:"振幅の減衰項が $0.5$ になる条件より $$\\exp\\!\\left(-\\frac{R}{2L}t\\right) = \\frac{1}{2} \\implies \\frac{R}{2L}t = \\ln 2$$ $$t = \\frac{2L}{R}\\ln 2 = \\frac{2 \\times 12\\times 10^{-3}}{1.5} \\times 0.6931 \\approx 1.11 \\times 10^{-2}\\,\\text{s}\\;(11.1\\,\\text{ms})$$"}]},{set:"テキスト第9章・第10章 章末演習問題（9.4節・10.4節 代表問題）",items:[{no:"9.4 問1",question:"検流計（上から侵入する磁束が増えると $+$ に振れるとする）につないだコイルの上から、永久磁石棒の N 極を下向きにして次の(1)〜(4)のように動かすとき、検流計はどのように振れるか。(1) 途中まで差し込んで止める、(2) 上から落下させてコイルを通過させる、(3) 途中で止めて左右に動かす、(4) N極とS極を逆にして(2)のように落下させる。",hint:"レンツの法則「コイルを貫く磁束の変化を妨げる向きに電流が流れる」と、速度（時間変化率 $|d\\Phi/dt|$）の大小に着目する。",solution:"(1) N極を差し込むと下向き磁束が増加し、妨げる向きに起電力が生じてまず $+$ に振れ、**静止すると $\\Delta\\Phi/\\Delta t = 0$ より $0$ に戻る**。<br/>(2) 落下進入時は $+$ に振れ、中心通過時に一瞬 $0$、抜ける際は下向き磁束が減少するため逆向き（$-$）に振れる。重力加速で通過時の方が速く、面積 $\\int i\\,dt = \\Delta\\Phi/R$ は等しいため、**後半の $-$ の方がピークが高く短い時間幅で振れる**。<br/>(3) 途中で止めて左右に揺らすと、軸対称からずれてコイルを貫く磁束がわずかに減・増するため、微小に振れる（完全に一様な軸方向のみ動く場合は振れない）。<br/>(4) 磁極を反転させると磁束変化の符号がすべて逆転するため、(2) とは逆に **最初に $-$、抜ける際に高く短い $+$** に振れる。"},{no:"9.4 問3",question:"一辺の長さ $l$ の正方形コイルを磁束密度 $B$ の一様磁場中で、磁場に垂直な軸のまわりに角速度 $\\omega$ で回転させる（法線 $\\boldsymbol{n}$ と $\\boldsymbol{B}$ の角 $\\theta=\\omega t$）。(1) 磁束 $\\Phi$、(2) 起電力 $\\phi_{em}$、(3) 抵抗 $R$ をつないだときの電流 $I$ と単位時間あたりジュール熱 $J$、(4) 力のモーメント $N$、(5) $0\\to\\theta$ まで回転させる仕事 $W$、(6) 仕事率 $dW/dt$ が $J$ に等しいことを確かめよ。",hint:"トルク $N = I S B \\sin\\theta$ とし、外力が逆らってなす仕事は $W = \\int_0^\\theta N\\,d\\theta'$。時間微分の連鎖律 $\\frac{dW}{dt} = N\\frac{d\\theta}{dt} = N\\omega$ を使う。",solution:"(1) $\\Phi = B l^2 \\cos\\theta = B l^2 \\cos\\omega t$。<br/>(2) $\\phi_{em} = -\\dfrac{d\\Phi}{dt} = B l^2 \\omega \\sin\\omega t$。<br/>(3) $I = \\dfrac{B l^2 \\omega}{R}\\sin\\omega t$、単位時間あたりジュール熱（消費電力）$J = I^2 R = \\dfrac{B^2 l^4 \\omega^2}{R}\\sin^2\\omega t$。<br/>(4) $N = I (l^2) B \\sin\\theta = \\dfrac{B^2 l^4 \\omega}{R}\\sin^2\\theta$。<br/>(5) 等角速度 $\\omega$ で回転させるとき $W = \\int_0^\\theta \\dfrac{B^2 l^4 \\omega}{R}\\sin^2\\theta'\\,d\\theta' = \\dfrac{B^2 l^4 \\omega}{R}\\left(\\dfrac{\\theta}{2} - \\dfrac{\\sin 2\\theta}{4}\\right)$。<br/>(6) 仕事率 $\\dfrac{dW}{dt} = N\\dfrac{d\\theta}{dt} = \\dfrac{B^2 l^4 \\omega}{R}\\sin^2(\\omega t)\\cdot\\omega = \\dfrac{B^2 l^4 \\omega^2}{R}\\sin^2\\omega t = J$ となり完全に一致！"},{no:"9.4 問4",question:"一様な磁場 $B$ に平行な中心軸のまわりに角速度 $\\omega$ で回転する導体円板（半径 $a$）がある。中心軸と円周との間に発生する起電力 $\\phi_{em}$ を求めよ。",hint:"単極誘導の計算問題。中心から半径 $r$ の位置の微小線素 $dr$ の速度は $v = \\omega r$。",solution:"半径方向に沿って自由電子にローレンツ力が働くため、中心から外周まで線積分すると $$\\phi_{em} = \\int_0^a (\\boldsymbol{v}\\times\\boldsymbol{B})\\cdot d\\boldsymbol{r} = \\int_0^a (\\omega r B)\\,dr = \\frac{1}{2} B \\omega a^2$$"},{no:"9.4 問5",question:"磁束密度 $B$ の水平方向磁場中で長さ $l$ の導線の先におもりをつけ、$B$ に垂直な平面内で単振動させる。(1) 角速度 $d\\theta/dt$ のとき支点から距離 $r$ の微小部分 $dr$ に生じる起電力の大きさ $d\\phi_{em}$、(2) 導線全体の起電力 $\\phi_{em}$、(3) 抵抗 $R$ を直列接続し振れ角が $0$ から $\\alpha$ まで振れる間に流れる電荷量 $Q$ を求めよ。",hint:"半径 $r$ の位置の速さは $v = r\\left|\\dfrac{d\\theta}{dt}\\right|$。$Q = \\int \\dfrac{\\phi_{em}}{R}dt = \\dfrac{1}{R}\\int_0^\\alpha \\dfrac{1}{2}B l^2 d\\theta$ として角度積分に帰着できる。",solution:"(1) $v = r\\left|\\dfrac{d\\theta}{dt}\\right|$ と $\\boldsymbol{v}\\perp\\boldsymbol{B}$ より $d\\phi_{em} = B v\\,dr = B r \\left|\\dfrac{d\\theta}{dt}\\right| dr$。<br/>(2) $0$ から $l$ まで積分して $\\phi_{em} = \\int_0^l B r \\left|\\dfrac{d\\theta}{dt}\\right| dr = \\dfrac{1}{2} B l^2 \\left|\\dfrac{d\\theta}{dt}\\right|$。<br/>(3) $Q = \\int_0^t \\dfrac{\\phi_{em}}{R}dt = \\dfrac{B l^2}{2R}\\int_0^\\alpha d\\theta = \\dfrac{B l^2 \\alpha}{2R}$（または掃過扇形面積 $\\Delta S = \\frac{1}{2}l^2\\alpha$ より $Q = \\dfrac{B\\Delta S}{R}$）。"},{no:"9.4 問6",question:"半径 $a$、抵抗 $R$ の円形コイルの中心軸上で、中心 $O$ から距離 $x$ の点 $P$ に仮想的な点磁荷 $q_m$ があり、距離 $r$ の場所に生じる磁束密度が $\\boldsymbol{B}(\\boldsymbol{r}) = \\dfrac{q_m\\boldsymbol{r}}{4\\pi r^3}$ であるとする。(1) コイルを貫く磁束 $\\Phi$、(2) 点磁荷が点 $P$ から点 $O$ まで移動するときコイルに流れる全電荷量 $Q$ を求めよ。",hint:"コイル面上の中心からの動径を $s$（$0 \\le s \\le a$）とし、$B_x = \\dfrac{q_m x}{4\\pi(x^2+s^2)^{3/2}}$ を円環素 $2\\pi s\\,ds$ で積分する。",solution:"(1) $r = \\sqrt{x^2+s^2}$、$\\cos\\theta = \\dfrac{x}{\\sqrt{x^2+s^2}}$ より $$\\Phi(x) = \\int_0^a \\frac{q_m x}{4\\pi (x^2+s^2)^{3/2}} \\cdot 2\\pi s\\,ds = \\frac{q_m x}{2}\\left[-\\frac{1}{\\sqrt{x^2+s^2}}\\right]_0^a = \\frac{q_m}{2}\\left(1 - \\frac{x}{\\sqrt{x^2+a^2}}\\right)$$<br/>(2) $x \\to 0^+$ で $\\Phi(0^+) = \\dfrac{q_m}{2}$ となるため、変化量 $\\Delta\\Phi = \\Phi(0^+) - \\Phi(x) = \\dfrac{q_m x}{2\\sqrt{x^2+a^2}}$。よって全電荷量は $$Q = \\frac{\\Delta\\Phi}{R} = \\frac{q_m x}{2R\\sqrt{x^2+a^2}}$$"},{no:"10.4 問2",question:"電流 $I$ が流れる無限長直線針金と一辺 $a$（抵抗値 $R$）の正方形回路が同じ平面上に最短距離 $d$ だけ離れて並んでいる。(1) 針金から $x$ 離れた点の磁場 $B(x)$、(2) 正方形回路を貫く磁束 $\\Phi$、(3) 相互インダクタンス $M$、(4) 直線電流が時間変化するとき正方形回路に流れる電流を求めよ。",hint:"アンペールの法則より $B(x) = \\dfrac{\\mu_0 I}{2\\pi x}$。これを $x = d$ から $d+a$ まで面積素 $a\\,dx$ で積分する。",solution:"(1) $B(x) = \\dfrac{\\mu_0 I}{2\\pi x}$。<br/>(2) $\\Phi = \\int_d^{d+a} \\dfrac{\\mu_0 I}{2\\pi x}\\,a\\,dx = \\dfrac{\\mu_0 a I}{2\\pi}\\ln\\left(\\dfrac{d+a}{d}\\right) = \\dfrac{\\mu_0 a I}{2\\pi}\\ln\\left(1 + \\dfrac{a}{d}\\right)$。<br/>(3) $M = \\dfrac{\\Phi}{I} = \\dfrac{\\mu_0 a}{2\\pi}\\ln\\left(1 + \\dfrac{a}{d}\\right)$。<br/>(4) 起電力 $\\phi_{em} = -M\\dfrac{dI}{dt}$ より、誘導電流の大きさは $|i| = \\dfrac{M}{R}\\left|\\dfrac{dI}{dt}\\right| = \\dfrac{\\mu_0 a}{2\\pi R}\\ln\\left(1 + \\dfrac{a}{d}\\right)\\left|\\dfrac{dI}{dt}\\right|$。"},{no:"10.4 問3 & 問5",question:"[問3] 半径 $a$ と $b$（$a \\lt b$）の同軸円筒導体に互いに逆向きの電流 $I$ を流すとき、長さ $l$ あたりの自己インダクタンス $L$ を求めよ。<br/>[問5] 2つのコイルの自己インダクタンス $L_1, L_2$ と相互インダクタンス $M$ の間に $L_1 L_2 \\ge M^2$ が成り立つことを示し、等号が成り立つ条件を述べよ。",hint:"問3は $a \\le r \\le b$ の間の磁束を積分する。問5は2つのコイルの全磁気エネルギー $U_m = \\frac{1}{2}L_1 I_1^2 + M I_1 I_2 + \\frac{1}{2}L_2 I_2^2 \\ge 0$ の平方完成（または判別式）を用いる。",solution:"[問3] 同軸間（$a \\le r \\le b$）の磁束密度はアンペールの法則より $B(r) = \\dfrac{\\mu_0 I}{2\\pi r}$（外側 $r>b$ では往復電流が打ち消し合い $B=0$）。よって長さ $l$ の断面を通る磁束は $\\Phi = \\int_a^b \\dfrac{\\mu_0 I}{2\\pi r} l\\,dr = \\dfrac{\\mu_0 l I}{2\\pi}\\ln\\dfrac{b}{a} \\implies L = \\dfrac{\\mu_0 l}{2\\pi}\\ln\\dfrac{b}{a}$。<br/>[問5] 任意の電流 $I_1, I_2$ に対して磁気エネルギーは負になり得ないため $U_m = \\dfrac{1}{2}L_1\\left(I_1 + \\dfrac{M}{L_1}I_2\\right)^2 + \\dfrac{1}{2}\\left(L_2 - \\dfrac{M^2}{L_1}\\right)I_2^2 \\ge 0$。これが常に成り立つ条件から $L_2 - \\dfrac{M^2}{L_1} \\ge 0 \\implies L_1 L_2 \\ge M^2$ が示される。**等号は「漏れ磁束がまったくなく、一方の磁束がすべて他方と鎖交する（完全結合・結合係数 $k=1$）とき」に成り立つ**。"}]},{set:"テキスト第12章 章末演習問題（12.7節 全6問：変位電流・電磁波・ポインティング）",items:[{no:"12.7 問1",question:"銅の電気伝導度を $\\sigma = 6\\times 10^7\\,\\Omega^{-1}\\text{m}^{-1}$、ガラスの電気伝導度を $\\sigma = 10^{-15}\\,\\Omega^{-1}\\text{m}^{-1}$ とする。振動数 $\\nu = 50\\,\\text{s}^{-1}$ の振動電場をかけたとき、変位電流と伝導電流の比を銅・ガラスそれぞれについて求めよ。",hint:"テキスト P.180 (12.16)式 $\\left|\\dfrac{i_d}{i}\\right| = \\varepsilon_0\\omega\\rho = \\dfrac{\\varepsilon_0\\omega}{\\sigma}$ を用いる（$\\omega = 2\\pi\\nu$、$\\varepsilon_0 \\approx 8.854\\times 10^{-12}\\,\\text{F/m}$）。",solution:"角振動数 $\\omega = 2\\pi\\nu = 2\\pi\\times 50 \\approx 314.2\\,\\text{s}^{-1}$、$\\varepsilon_0\\omega \\approx (8.854\\times 10^{-12})\\times 314.2 \\approx 2.78\\times 10^{-9}\\,\\text{S/m}$。<br/>・**銅**：$\\left|\\dfrac{i_d}{i}\\right| = \\dfrac{2.78\\times 10^{-9}}{6\\times 10^7} \\approx 4.6\\times 10^{-17}$（伝導電流が圧倒的）。<br/>・**ガラス**：$\\left|\\dfrac{i_d}{i}\\right| = \\dfrac{2.78\\times 10^{-9}}{10^{-15}} \\approx 2.8\\times 10^6$（絶縁体では変位電流が圧倒的）。"},{no:"12.7 問2",question:"半径 $R$ の円形導体板を間隔 $d$ で向かい合わせたコンデンサに交流電圧 $V(t) = V_0\\sin\\omega t$ をかけた。コンデンサ極板間の変位電流 $I_d$ と中心から $r\\,(\\lt R)$ の距離での磁場の強さ $B(r)$（および $H(r)$）を求めよ。",hint:"極板間の一様電場は $E(t) = \\dfrac{V(t)}{d}$。変位電流密度 $i_d = \\varepsilon_0 \\dfrac{dE}{dt}$ から全変位電流 $I_d = \\pi R^2 i_d$ と $r \\lt R$ のアンペール・マクスウェルの法則を適用。",solution:"電場 $E(t) = \\dfrac{V_0}{d}\\sin\\omega t$ より変位電流密度は $i_d(t) = \\varepsilon_0\\dfrac{dE}{dt} = \\dfrac{\\varepsilon_0\\omega V_0}{d}\\cos\\omega t$。よって極板間の全変位電流は $$I_d(t) = \\pi R^2 i_d(t) = \\frac{\\varepsilon_0\\pi R^2\\omega V_0}{d}\\cos\\omega t$$ 半径 $r \\lt R$ の円周では $2\\pi r B(r,t) = \\mu_0 (\\pi r^2 i_d)$ より $$B(r,t) = \\frac{\\mu_0 \\varepsilon_0 \\omega V_0 r}{2d}\\cos\\omega t \\qquad \\left(H(r,t) = \\frac{B}{\\mu_0} = \\frac{\\varepsilon_0\\omega V_0 r}{2d}\\cos\\omega t\\right)$$"},{no:"12.7 問3",question:"右に進む電磁波の図に対し、電場 $\\boldsymbol{E}$ の向きが同じで「左に進む電磁波」の磁場 $\\boldsymbol{B}$ の向きはどのようになるか。その理由とともに述べよ。",hint:"電磁波の進行方向はポインティング・ベクトル $\\boldsymbol{S} = \\dfrac{1}{\\mu_0}\\boldsymbol{E}\\times\\boldsymbol{B}$ の向きに一致する（またはテキスト P.185 (12.57)式 $B_y = \\frac{1}{v}f(z-vt) - \\frac{1}{v}g(z+vt)$ における後退波の負号）。",solution:"**右に進む電磁波とはすべて逆向き**（$\\boldsymbol{E}$ が上向きの領域では紙面奥側ではなく**紙面手前向き**、$\\boldsymbol{E}$ が下向きの領域では**紙面奥向き**）になる。<br/>**理由**：電磁波のエネルギー進行方向はポインティング・ベクトル $\\boldsymbol{S} = \\dfrac{1}{\\mu_0}\\boldsymbol{E}\\times\\boldsymbol{B}$ の向き（$\\boldsymbol{E}$ から $\\boldsymbol{B}$ へ右ねじを回して進む向き）に一致するため、$\\boldsymbol{E}$ の向きを変えずに進行方向 $\\boldsymbol{S}$ を左向きへ反転させるには $\\boldsymbol{B}$ の向きを反転させる必要がある（波動方程式の解 $(12.57)$ 式の後退波 $g(z+vt)$ の負号にも対応）。"},{no:"12.7 問4",question:"地球は太陽から $1\\,\\text{m}^2$ 当たり毎分 $20\\,\\text{kcal}$ の放射熱を受けている。このとき地上での太陽光の電場の強さを求めよ。ただし光速 $c = 3.0\\times 10^8\\,\\text{m/s}$、真空中の誘電率 $\\varepsilon_0 = 8.8\\times 10^{-12}\\,\\text{F/m}$ とする（$1\\,\\text{cal} \\approx 4.18\\,\\text{J}$）。",hint:"毎分 $20\\,\\text{kcal/m}^2$ を SI単位 $[\\text{W/m}^2] = [\\text{J}/(\\text{s}\\cdot\\text{m}^2)]$ に換算し、平面波のポインティング・ベクトル平均 $\\overline{S} = \\varepsilon_0 c E_{\\text{rms}}^2 = \\frac{1}{2}\\varepsilon_0 c E_0^2$ を用いる。",solution:"エネルギー流束密度（時間平均ポインティング・ベクトル）は $$\\overline{S} = \\frac{20 \\times 10^3 \\times 4.184}{60} \\approx 1.395\\times 10^3\\,\\text{W/m}^2$$ テキスト (12.81)式 $S = \\varepsilon_0 c E^2$ より $\\varepsilon_0 c = 8.8\\times 10^{-12}\\times 3.0\\times 10^8 = 2.64\\times 10^{-3}\\,\\text{S}$。よって<br/>・**実効値** $E_{\\text{rms}} = \\sqrt{\\dfrac{\\overline{S}}{\\varepsilon_0 c}} = \\sqrt{\\dfrac{1.395\\times 10^3}{2.64\\times 10^{-3}}} \\approx 7.3\\times 10^2\\,\\text{V/m}$<br/>・**最大振幅** $E_0 = \\sqrt{2}\\,E_{\\text{rms}} \\approx 1.0\\times 10^3\\,\\text{V/m}$"},{no:"12.7 問5",question:"毎秒 $1.0$ ジュールのエネルギーを出す光源から直径 $0.010\\,\\text{mm}$ の細い光のビームが出ている。この光の電場・磁場の強さ $E, B$ を有効数字2桁で求めよ（$c = 3.0\\times 10^8\\,\\text{m/s},\\; \\varepsilon_0 = 8.8\\times 10^{-12}\\,\\text{F/m}$）。",hint:"半径 $r = 5.0\\times 10^{-6}\\,\\text{m}$ の断面積 $A = \\pi r^2$ で $1.0\\,\\text{W}$ を割って $\\overline{S}$ を求め、$E$ と $B = E/c$ を計算する。",solution:"断面積 $A = \\pi (5.0\\times 10^{-6})^2 \\approx 7.854\\times 10^{-11}\\,\\text{m}^2$ より $\\overline{S} = \\dfrac{1.0}{7.854\\times 10^{-11}} \\approx 1.273\\times 10^{10}\\,\\text{W/m}^2$。$\\varepsilon_0 c = 2.64\\times 10^{-3}$ を用いて：<br/>・**実効値**：$E_{\\text{rms}} = \\sqrt{\\dfrac{\\overline{S}}{\\varepsilon_0 c}} \\approx 2.2\\times 10^6\\,\\text{V/m}$、$B_{\\text{rms}} = \\dfrac{E_{\\text{rms}}}{c} \\approx 7.3\\times 10^{-3}\\,\\text{T}$<br/>・**最大振幅**：$E_0 = \\sqrt{2}\\,E_{\\text{rms}} \\approx 3.1\\times 10^6\\,\\text{V/m}$、$B_0 = \\dfrac{E_0}{c} \\approx 1.0\\times 10^{-2}\\,\\text{T}$"},{no:"12.7 問6",question:"一様な電場 $E$ と一様な電流密度 $i$ が流れている半径 $R$ の導線内のエネルギーの流れを考える。(1) 中心から $r\\,(\\lt R)$ の場所での磁場 $B(r)$、(2) その点でのポインティング・ベクトルの向きと大きさ、(3) 半径 $r$・単位長さの円筒表面から単位時間に入り込むエネルギーの総量 $W(r)$、(4) (3)の結果を $r$ で微分し、それが薄肉円筒表面で消費されるジュール熱であることを確かめよ。",hint:"導線の軸方向に $\\boldsymbol{E},\\,\\boldsymbol{i}$ をとると、右ねじの法則で周方向に $\\boldsymbol{B}$ が生じ、$\\boldsymbol{S} = (\\boldsymbol{E}\\times\\boldsymbol{B})/\\mu_0$ は円筒外側から中心軸へ向かう。",solution:"(1) 半径 $r$ 内を流れる電流は $\\pi r^2 i$ なので、アンペールの法則 $2\\pi r B(r) = \\mu_0 \\pi r^2 i \\implies B(r) = \\dfrac{1}{2}\\mu_0 i r$。<br/>(2) $\\boldsymbol{E}$ は軸方向、$\\boldsymbol{B}$ は周方向で直交するため、$\\boldsymbol{S} = \\dfrac{1}{\\mu_0}\\boldsymbol{E}\\times\\boldsymbol{B}$ の**向きは導線の側面から中心軸へ向かう半径方向内向き**、大きさは $S(r) = \\dfrac{E B(r)}{\\mu_0} = \\dfrac{1}{2} E i r$。<br/>(3) 半径 $r$・単位長さの円筒側面面積は $2\\pi r \\cdot 1$ であり $\\boldsymbol{S}$ は面に垂直に流入するので、流入エネルギー総量は $W(r) = 2\\pi r S(r) = \\pi r^2 E i$。<br/>(4) $W(r)$ を $r$ で微分すると $\\dfrac{dW}{dr} = 2\\pi r E i$。半径 $r$〜$r+dr$・単位長さの薄い円筒殻の体積は $dV = 2\\pi r\\,dr$ であり、そこで単位時間あたりに消費されるジュール熱 $(\\boldsymbol{E}\\cdot\\boldsymbol{i})dV = 2\\pi r E i\\,dr$ の単位半径幅あたりと完全に一致する。"}]}],quiz:{kicker:"PRE-EXAM 4-CHOICE CHECK — AVOID ZERO & DEDUCTION TRAPS",heading:"本番直前・失点防止 4択セルフチェック（過去問×ノート 全12問）",lead:"2024・2025年度過去問で「0点」や「減点」に直結した引っかかりポイントと、頻出計算の公式チェック12問です。試験直前の最終確認として全問正解を目指しましょう。",items:[{id:"em-q01",no:"Q01",category:"maxwell-wave",categoryLabel:"マクスウェル・波動方程式",lecture:"2024/2025 大問1",tag:"採点仕様",question:"生野先生の過去問大問1(1)〜(4)でマクスウェル方程式4式を解答する際の条件として**正しいもの**はどれか。",options:["ガウスの法則（電場）の積分形は「電荷 $q$ の体積積分 $\\frac{1}{\\varepsilon_0}\\int_V \\rho\\,dV$」、マクスウェル・アンペールの法則の電流密度は「$\\boldsymbol{j}$」を用いて記述する。","ガウスの法則（電場）の積分形は $\\frac{q}{\\varepsilon_0}$ のみで簡潔に書き、電流密度には「$\\boldsymbol{i}$」を用いるよう指定されている。","内積（$\\cdot$）と外積（$\\times$）を書き分ける必要はなく、スカラーとベクトルの記号を統一して矢印なしで書けばよい。","ファラデーの法則の微分形は静磁場と同じ $\\nabla\\times\\boldsymbol{E} = \\dfrac{\\partial\\boldsymbol{B}}{\\partial t}$（正符号）として記述する。"],answer:0,explanation:"2024・2025年とも大問1(1)で「積分形の電荷は体積積分を用いて記述すること」、(3)で「電流密度 $\\boldsymbol{j}$」が指定され、さらに2025年では「**誤解を招くベクトル表記 → 0点**」と明記されています。ファラデーの法則は負号 $-\\partial\\boldsymbol{B}/\\partial t$ が不可欠です。"},{id:"em-q02",no:"Q02",category:"maxwell-wave",categoryLabel:"マクスウェル・波動方程式",lecture:"ノート P.17 ◎",tag:"0点回避",question:"2025年度 大問1(5)（ノート P.17 新規◎）の真空中波動方程式の導出について、**正しい記述**はどれか。",options:["最終結果 $\\nabla^2\\boldsymbol{E} = \\varepsilon_0\\mu_0\\frac{\\partial^2\\boldsymbol{E}}{\\partial t^2}$ と $\\nabla^2\\boldsymbol{B} = \\varepsilon_0\\mu_0\\frac{\\partial^2\\boldsymbol{B}}{\\partial t^2}$ を暗記して書いておけば途中式なしでも満点となる。","$\\operatorname{rot}(\\operatorname{rot}\\boldsymbol{E}) = \\operatorname{grad}(\\operatorname{div}\\boldsymbol{E}) - \\nabla^2\\boldsymbol{E}$ に真空中の $\\operatorname{div}\\boldsymbol{E}=0$ と $\\operatorname{rot}\\boldsymbol{B} = \\varepsilon_0\\mu_0\\partial_t\\boldsymbol{E}$ を代入して途中式を示す必要があり、波動方程式のみでは 0点となる。","真空中でも電荷密度 $\\rho \\neq 0$ の項を残したまま $\\nabla(\\rho/\\varepsilon_0)$ を含む形で波動方程式を導くのが正解である。","電場 $\\boldsymbol{E}$ の波動方程式だけを導出しておけば、磁場 $\\boldsymbol{B}$ については導出も式記述も不要である。"],answer:1,explanation:"2025年度大問1(5)には「【注意】**途中式が重要．波動方程式のみ書いている場合は0点**」と明記されています。真空中（$\\rho=0,\\,\\boldsymbol{j}=\\boldsymbol{0}$）の4式からベクトル恒等式を使って $\\boldsymbol{E},\\,\\boldsymbol{B}$ 両方の波動方程式を丁寧に導く必要があります。"},{id:"em-q03",no:"Q03",category:"maxwell-wave",categoryLabel:"マクスウェル・波動方程式",lecture:"2024/2025 大問1(5)",tag:"定数暗記",question:"真空中の誘電率 $\\varepsilon_0 = 8.854\\times 10^{-12}\\,\\text{F/m}$、透磁率 $\\mu_0 = 1.257\\times 10^{-6}\\,\\text{H/m}$ から求まる波動速度 $v = \\dfrac{1}{\\sqrt{\\varepsilon_0\\mu_0}}$（有効数字4桁）として**正しいもの**はどれか。",options:["$2.990 \\times 10^8\\,\\text{m/s}$","$3.000 \\times 10^8\\,\\text{m/s}$","$2.998 \\times 10^8\\,\\text{m/s}$","$2.996 \\times 10^8\\,\\text{m/s}$"],answer:2,explanation:"$8.854\\times 10^{-12}\\times 1.257\\times 10^{-6} \\approx 1.1129478\\times 10^{-17}$ の平方根の逆数は $2.9975\\dots \\times 10^8$ となり、有効数字4桁に丸めると **$2.998 \\times 10^8\\,\\text{m/s}$** です（精密値 $2.9979\\times 10^8$ を4桁に丸めても同じ $2.998\\times 10^8\\,\\text{m/s}$）。2025年度では定数が与えられなかったため定数ごと暗記しておきましょう。"},{id:"em-q04",no:"Q04",category:"maxwell-wave",categoryLabel:"マクスウェル・波動方程式",lecture:"テキスト 12.3–12.6",tag:"概念区別",question:"マクスウェル方程式（$(\\boldsymbol{D},\\boldsymbol{H})$ 表現含む）と真空中の電磁波の性質に関する記述として**誤っているもの**はどれか。",options:["$\\boldsymbol{D}=\\varepsilon_0\\boldsymbol{E},\\; \\boldsymbol{H}=\\boldsymbol{B}/\\mu_0$ を用いると $(4)^\\prime$ 式は $\\nabla\\times\\boldsymbol{H} - \\dfrac{\\partial\\boldsymbol{D}}{\\partial t} = \\boldsymbol{j}$ と表せる。","真空中の平面電磁波では $\\nabla\\cdot\\boldsymbol{E}=0$ より $\\boldsymbol{k}\\cdot\\boldsymbol{E}_0 = 0$ が従い、電場・磁場・進行方向が互いに直交する横波となる。","正弦平面波 $E_x = E_0\\sin(kz-\\omega t),\\; B_y = \\frac{E_0}{c}\\sin(kz-\\omega t)$ では $E_0 = c B_0$ が成り立つ。","マクスウェル方程式はニュートンの運動方程式と同じく非相対論的近似式であり、特殊相対性理論のもとでは成り立たない。"],answer:3,explanation:"テキスト P.182 に明記されている通り、ニュートン力学が低速近似であったのに対し、**マクスウェル方程式は特殊相対性理論のもとでも完全に正しい基礎方程式**です（アインシュタインはマクスウェル方程式を洞察して特殊相対性理論を導いた）。"},{id:"em-q05",no:"Q05",category:"coaxial-induction",categoryLabel:"同軸回路・電磁誘導",lecture:"2024/2025 大問3",tag:"超頻出計算",question:"半径 $a$・透磁率 $\\mu_1$・長さ $l$ の一様電流 $I$ が流れる円柱状内部導体（$0 \\lt r \\lt a$）において、電流の鎖交割合 $r^2/a^2$ を考慮した**内部鎖交磁束 $\\Phi_1$** として**正しいもの**はどれか。",options:["$\\Phi_1 = \\dfrac{\\mu_1 I l}{8\\pi}$","$\\Phi_1 = \\dfrac{\\mu_1 I l}{4\\pi}$","$\\Phi_1 = \\dfrac{\\mu_1 I l}{2\\pi}$","$\\Phi_1 = \\dfrac{\\mu_1 I l}{16\\pi}$"],answer:0,explanation:"内部磁束密度 $B_1(r) = \\frac{\\mu_1 I r}{2\\pi a^2}$ に、鎖交する内側電流の割合 $r^2/a^2$ を掛けて積分すると $\\Phi_1 = \\int_0^a \\frac{r^2}{a^2} \\frac{\\mu_1 I r}{2\\pi a^2} l\\,dr = \\frac{\\mu_1 I l}{8\\pi}$ です（割合を掛け忘れると $\\frac{\\mu_1 I l}{4\\pi}$ になってしまいます。なお $\\frac{\\mu_1 I^2 l}{16\\pi}$ は磁気エネルギー $U_1$ で $U_1=\\frac{1}{2}L_1 I^2$ から同じく $L_1=\\frac{\\mu_1 l}{8\\pi}$ となります）。"},{id:"em-q06",no:"Q06",category:"coaxial-induction",categoryLabel:"同軸回路・電磁誘導",lecture:"2024/2025 大問3",tag:"同軸回路",question:"同軸往復回路（内半径 $a$ に $+I$、外円筒 $b \\lt r \\lt c$ に均一な戻り電流 $-I$）において、外円筒導体内部（$b \\lt r \\lt c$）の半径 $r$ の円周が囲む正味電流 $I(r)$、および最外部（$r > c$）の磁束密度 $B(r)$ の組み合わせとして**正しいもの**はどれか。",options:["$b \\lt r \\lt c$: $I(r) = I\\dfrac{r^2-b^2}{c^2-b^2}$、$r>c$: $B(r) = \\dfrac{\\mu_0 I}{2\\pi r}$","$b \\lt r \\lt c$: $I(r) = I\\dfrac{c^2-r^2}{c^2-b^2}$、$r>c$: $B(r) = 0$","$b \\lt r \\lt c$: $I(r) = I\\dfrac{c^2-r^2}{c^2-b^2}$、$r>c$: $B(r) = \\dfrac{\\mu_0 I}{2\\pi r}$","$b \\lt r \\lt c$: $I(r) = I$、$r>c$: $B(r) = 0$"],answer:1,explanation:"$b \\lt r \\lt c$ では中心の $+I$ から外円筒の内側部分 $-I\\frac{r^2-b^2}{c^2-b^2}$ を差し引くため正味電流は $I(r) = I\\frac{c^2-r^2}{c^2-b^2}$ となります（$r=b$ で $I$、$r=c$ で $0$ になる検算が有効）。$r>c$ では往路と復路が完全相殺し $B(r)=0$ です。"},{id:"em-q07",no:"Q07",category:"coaxial-induction",categoryLabel:"同軸回路・電磁誘導",lecture:"2025 大問2(1)",tag:"トルク計算",question:"2025年度 大問2(1) のように、一辺 $a$ の正三角形コイル（底辺が $x$ 軸、反時計回り電流 $I$）に一様磁場 $\\boldsymbol{B}=(B,0,0)$ を加えたとき、各辺の力の状況と $y$ 軸まわりの力のモーメント $N$ の組み合わせとして**正しいもの**はどれか。",options:["3辺すべてに大きさ $IaB$ の力が働き、$N = \\dfrac{\\sqrt{3}}{2} I a^2 B$","底辺 BC の力は最大値 $IaB$ となり、他の2辺の力はゼロで $N = \\dfrac{1}{2} I a^2 B$","底辺 BC の力は $\\mathbf{0}$、辺 CA と AB には大きさ $\\dfrac{\\sqrt{3}}{2}IaB$ の逆向き（$\\mp z$ 向き）の力が働き、$N = \\dfrac{\\sqrt{3}}{4} I a^2 B$","底辺 BC の力は $\\mathbf{0}$、辺 CA と AB の力は同じ向き（$+z$ 向き）に揃うため $N = 0$"],answer:2,explanation:"電流と磁場 $\\boldsymbol{B}=(B,0,0)$ が平行な底辺 BC は $\\boldsymbol{F}_{BC}=\\boldsymbol{0}$。斜辺 CA・AB は高さ成分 $\\pm\\frac{\\sqrt{3}}{2}a$ が寄与して $\\boldsymbol{F}_{CA}=(0,0,-\\frac{\\sqrt{3}}{2}IaB)$、$\\boldsymbol{F}_{AB}=(0,0,+\\frac{\\sqrt{3}}{2}IaB)$ となり、作用点 $|x|=a/4$ との積の和で $N = \\frac{\\sqrt{3}}{4}Ia^2 B$（$=I S B$）になります。"},{id:"em-q08",no:"Q08",category:"coaxial-induction",categoryLabel:"同軸回路・電磁誘導",lecture:"2025 大問2(2) / P.3 ◎",tag:"単極誘導・論述",question:"単極誘導（一様磁場 $B$ に平行な中心軸まわりに角速度 $\\omega$ で回転する半径 $a$ の導体円板）およびスイッチ付き回路に関する記述として**正しいもの**はどれか。",options:["導体円板の半径 $a$ と外周間に発生する起電力は $\\phi_{em} = B\\omega a^2$ である。","スイッチ付き回路では閉回路の見かけの面積が増えるため、$-d\\Phi/dt \\neq 0$ により必ず誘導電流が発生する。","単極誘導円板の中心と外周を導線で結んで**回路ごと一体で回転**させると、外部導線のローレンツ力と相殺せず起電力は2倍になる。","単極誘導は $\\phi_{em}=\\int_0^a \\omega r B\\,dr = \\dfrac{1}{2}B\\omega a^2$ とローレンツ力で求められ、スイッチ付き回路は $\\partial\\boldsymbol{B}/\\partial t = \\boldsymbol{0}$ かつ導線速度 $\\boldsymbol{v}=\\boldsymbol{0}$ のため誘導電流は流れない。"],answer:3,explanation:"回転導体円板の起電力は $\\int_0^a \\omega r B\\,dr = \\frac{1}{2}B\\omega a^2$（2025大問2(2)）。外部回路ごと一体回転させると一周線積分が $0$ で打ち消し合います。またスイッチ付き回路は $\\partial_t\\boldsymbol{B}=\\boldsymbol{0}$ かつ導線自体が静止（$\\boldsymbol{v}=\\boldsymbol{0}$）のため $\\boldsymbol{F}=\\boldsymbol{0}$ で誘導電流は発生しません。"},{id:"em-q09",no:"Q09",category:"wave-poynting",categoryLabel:"変位電流・ポインティング",lecture:"2024/2025 大問4",tag:"コンデンサ磁場",question:"半径 $R$・間隔 $d$ の円形平行平板コンデンサに交流電圧 $V(t) = V_0\\sin\\omega t$ をかけたとき、極板間の全変位電流 $I_d(t)$ と中心軸から距離 $r\\,(\\lt R)$ の磁束密度 $B(r,t)$ として**正しいもの**はどれか。",options:["$I_d(t) = \\dfrac{\\varepsilon_0\\pi R^2\\omega V_0}{d}\\cos\\omega t$、$B(r,t) = \\dfrac{\\mu_0\\varepsilon_0\\omega V_0 r}{2d}\\cos\\omega t$","$I_d(t) = \\dfrac{\\varepsilon_0\\pi R^2 V_0}{d}\\sin\\omega t$、$B(r,t) = \\dfrac{\\mu_0\\varepsilon_0\\omega V_0 R^2}{2 d r}\\cos\\omega t$","$I_d(t) = \\dfrac{\\varepsilon_0\\pi R^2\\omega V_0}{d}\\cos\\omega t$、$B(r,t) = \\dfrac{\\mu_0\\varepsilon_0\\omega V_0 r}{2\\pi d}\\cos\\omega t$","$I_d(t) = \\dfrac{\\varepsilon_0\\omega V_0}{d}\\cos\\omega t$、$B(r,t) = \\dfrac{\\mu_0\\varepsilon_0\\omega V_0 r^2}{2d}\\sin\\omega t$"],answer:0,explanation:"$E=\\frac{V_0}{d}\\sin\\omega t$ より $i_d = \\varepsilon_0\\frac{dE}{dt} = \\frac{\\varepsilon_0\\omega V_0}{d}\\cos\\omega t$。全面積 $\\pi R^2$ を掛けて $I_d = \\frac{\\varepsilon_0\\pi R^2\\omega V_0}{d}\\cos\\omega t$。また $r \\lt R$ では $2\\pi r B = \\mu_0(\\pi r^2 i_d)$ より $\\pi$ が約分されて $B(r,t) = \\frac{\\mu_0\\varepsilon_0\\omega V_0 r}{2d}\\cos\\omega t$ となります（2024・2025 大問4 で2年連続出題）。"},{id:"em-q10",no:"Q10",category:"wave-poynting",categoryLabel:"変位電流・ポインティング",lecture:"2024 大問4(1)(2)",tag:"単位・オーダー",question:"周波数 $50\\,\\text{Hz}$ の交流電場を加えたとき、銅（$\\sigma = 6\\times 10^7\\,\\text{S/m}$）と石英ガラス（$\\sigma = 10^{-15}\\,\\text{S/m}$）における「変位電流と伝導電流の比 $|i_d / i|$」（有効数字1桁）の組み合わせとして**正しいもの**はどれか。",options:["銅：$5\\times 10^{-17}$、石英：$3\\times 10^{-6}$","銅：$5\\times 10^{-17}$、石英：$3\\times 10^6$","銅：$5\\times 10^{16}$、石英：$3\\times 10^{-6}$","銅：$2\\times 10^7$、石英：$3\\times 10^{-15}$"],answer:1,explanation:"$\\left|\\frac{i_d}{i}\\right| = \\frac{\\varepsilon_0\\omega}{\\sigma}$ に $\\omega = 2\\pi\\times 50 \\approx 314.2\\,\\text{s}^{-1}$、$\\varepsilon_0\\omega \\approx 2.78\\times 10^{-9}\\,\\text{S/m}$ を代入すると、銅では $\\frac{2.78\\times 10^{-9}}{6\\times 10^7} \\approx 5\\times 10^{-17}$、絶縁体の石英では $\\frac{2.78\\times 10^{-9}}{10^{-15}} \\approx 3\\times 10^6$ となります。"},{id:"em-q11",no:"Q11",category:"wave-poynting",categoryLabel:"変位電流・ポインティング",lecture:"2025 大問4(2)(3)",tag:"レーザ集光計算",question:"面積 $5\\,\\text{m}^2$ で太陽光（$1000\\,\\text{W/m}^2$）を集光し、変換効率 $18\\%$ の単一波長レーザ光（直径 $200\\,\\mu\\text{m}$ の平行ビーム）を得たとき（2025 大問4(3)）、このビームの放射強度 $\\overline{S}$ と電場・磁場の強さ（実効値）の計算手順として**正しいもの**はどれか。",options:["$\\overline{S} = 1000\\times 0.18 = 180\\,\\text{W/m}^2$ だけを用いて $E_{\\text{rms}} = \\sqrt{\\overline{S}/(\\varepsilon_0 c)}$ を計算する。","レーザ全仕事率 $P = 900\\,\\text{W}$、ビーム**半径**としてそのまま $200\\times 10^{-6}\\,\\text{m}$ を代入し $A = 4\\pi\\times 10^{-8}\\,\\text{m}^2$ とする。","レーザ全仕事率 $P = 900\\,\\text{W}$、ビーム**半径** $r_b = 1.0\\times 10^{-4}\\,\\text{m}$ より断面積 $A = \\pi\\times 10^{-8}\\,\\text{m}^2$ として $\\overline{S} = P/A \\approx 2.865\\times 10^{10}\\,\\text{W/m}^2$ から $E_{\\text{rms}} = \\sqrt{\\overline{S}/(\\varepsilon_0 c)} \\approx 3.28\\times 10^6\\,\\text{V/m}$、$B_{\\text{rms}} = E_{\\text{rms}}/c \\approx 1.09\\times 10^{-2}\\,\\text{T}$ を得る。","磁束密度は $B = c E$（光速を掛ける）で求め、単位は書かなくても減点されない。"],answer:2,explanation:"よくある致命的ミスは「直径 $200\\,\\mu\\text{m}$ をそのまま半径 $r$ にして断面積が4倍になる」「$B = c E$ と掛けてしまう（正しくは $B = E/c$）」「単位を書き忘れる（過去問に『単位が無いと減点します』と明記）」の3つです。正しくは $P=900\\,\\text{W}$、$r_b=1.0\\times 10^{-4}\\,\\text{m}$ です。"},{id:"em-q12",no:"Q12",category:"wave-poynting",categoryLabel:"変位電流・ポインティング",lecture:"テキスト 12.5–12.7",tag:"電磁波・偏光",question:"テキスト第12章（ポインティングベクトル・偏光板・球面波/平面波）に関する記述として**誤っているもの**はどれか。",options:["ジュール熱が発生しない空間領域では、エネルギー保存則 $\\dfrac{d}{dt}U_{em} + \\int_S \\boldsymbol{S}\\cdot\\boldsymbol{n}\\,dS = 0$（連続の方程式 $\\dfrac{\\partial u_{em}}{\\partial t} + \\nabla\\cdot\\boldsymbol{S} = 0$）が成り立つ。","右に進む電磁波と同じ向きに電場 $\\boldsymbol{E}$ を保ったまま「左に進む電磁波」を作るには、$\\boldsymbol{S}=\\frac{1}{\\mu_0}\\boldsymbol{E}\\times\\boldsymbol{B}$ の向きが逆になるよう磁場 $\\boldsymbol{B}$ の向きをすべて反転させる必要がある。","直線偏光の透過強度 $U_e = U_0\\cos^2\\theta$ より、偏りのない自然光を偏光板に通すと、エネルギー（光の強度）は $U_0 / 2$ と半分になる。","電流 $I$ が流れる円柱導線の内部では、ポインティング・ベクトル $\\boldsymbol{S}$ は導線の中心軸から外側へ向かって放射状に**流出**している。"],answer:3,explanation:"テキスト 12.7 問6 の通り、一様電場 $\\boldsymbol{E}$ が軸方向・磁場 $\\boldsymbol{B}$ が周方向である円柱導線では、$\\boldsymbol{S} = \\frac{1}{\\mu_0}\\boldsymbol{E}\\times\\boldsymbol{B}$ は導線の側面から中心軸へ向かって**半径方向内向き（流入）**になり、内部でジュール熱として消費されます（ノート P.18 と対比して整理しておきましょう）。"}]}},xp={notice:"講義資料全13回（担当：常盤和靖 先生／教科書：裳華房『統計力学』岡部豊 著）・**レポート1 公式解答例（全5題）**・**過去問（2019年度・試験60分・関数電卓持込可）**を完全統合した試験対策ページです。頻出の証明・導出ドリル4題、全7章の詳細解説、過去問＆レポート完全解答、理解度チェック4択問題（全20問）を収録しています。",examFocusTocLabel:"◎ 試験必出 6大テーマ",examFocusKicker:"EXAM PRIORITY — 13 LECTURES × PAST EXAM × REPORT 1",examFocusHeading:"◎ 期末試験 6大必出テーマ（過去問×レポート×全13回）",essayTocLabel:"◎ 証明・導出ドリル（全4題）",essayKicker:"PROOF & DERIVATION DRILL",essayHeading:"◎ 証明・導出セルフチェック（熱力学関係式・分配関数・固体比熱・フェルミ気体）",unitsTocLabel:"単元別・全13回講義解説",unitsKicker:"LECTURE NOTES #01 – #13 (TEXTBOOK CH.1 – CH.6)",unitsHeading:"単元別・授業レジュメ詳細解説（第1回〜第13回）",quizTocLabel:"4択問題演習（全20問）",exercisesTocLabel:"過去問＆レポート1全解答",exercisesHeading:"過去問（2019）＆ レポート1（全5題）完全解答と解説",examHighlights:[{tag:"必出 1（第1〜2回 / 過去問 大問2 / レポート問1）",title:"熱力学ポテンシャル（$U, H, F, G$）とマクスウェルの関係式",targetAnchor:"#drill-thermo-relations",summary:"4つのポテンシャルの全微分とマクスウェル4式から、内部エネルギーの体積依存性 $\\left(\\frac{\\partial U}{\\partial V}\\right)_T = T\\left(\\frac{\\partial p}{\\partial T}\\right)_V - p$ や $C_p - C_V$ を証明する最頻出テーマ。",keyFormula:"$$\\left(\\frac{\\partial U}{\\partial V}\\right)_T = T\\left(\\frac{\\partial p}{\\partial T}\\right)_V - p, \\quad C_p - C_V = T\\left(\\frac{\\partial p}{\\partial T}\\right)_V\\left(\\frac{\\partial V}{\\partial T}\\right)_p$$"},{tag:"必出 2（第4〜6回 / 過去問 大問1(1)(2)）",title:"等確率の原理・エルゴード仮説・ボルツマンの関係式",targetAnchor:"#unit-principles",summary:"孤立系の位相空間（$\\mu$ 空間・$\\Gamma$ 空間）、等確率の原理と長時間平均＝位相平均（エルゴード仮説）、熱力学的重率 $W(E)$、スターリングの公式によるエントロピー導出を確実に押さえる。",keyFormula:"$$S = k_B \\ln W(E), \\quad \\ln N! \\approx N(\\ln N - 1) \\quad (N \\gg 1)$$"},{tag:"必出 3（第7〜8回 / 過去問 大問3 / レポート問2・5）",title:"3つの統計集団（小正準・正準 $Z$・大正準 $Z_G$）",targetAnchor:"#drill-canonical-z",summary:"カノニカル分布の分配関数 $Z$ から $\\langle E \\rangle, F, p, S, C_V$ を一気に導く手順（過去問大問3・レポート問2・5）と、大正準集団の大分配関数 $Z_G$・グランドポテンシャル $\\Omega$ の関係式。",keyFormula:"$$\\langle E \\rangle = -\\frac{\\partial \\ln Z}{\\partial \\beta}, \\quad F = -k_B T \\ln Z, \\quad p = k_B T\\left(\\frac{\\partial \\ln Z}{\\partial V}\\right)_{N,T}$$"},{tag:"必出 4（第9〜10回 / 過去問 大問1(3) / レポート問3）",title:"2原子分子・固体比熱（デバイの $T^3$ 則）・格子欠陥・吸着",targetAnchor:"#drill-solid-heat",summary:"アインシュタインモデル（高温 $3R$・低温指数減衰）とデバイモデル（低温で $C_V \\propto T^3$）の対比、フレンケル欠陥濃度、ラングミューアの等温吸着式を押さえる。",keyFormula:"$$C_V^{\\text{Debye}} \\cong \\frac{12\\pi^4}{5}Nk_B\\left(\\frac{T}{\\Theta_D}\\right)^3 \\propto T^3 \\quad (T \\ll \\Theta_D)$$"},{tag:"必出 5（第11〜12回 / 過去問 大問1(4)(5)）",title:"ボース統計・フェルミ統計とパウリの排他原理",targetAnchor:"#unit-bose-fermi",summary:"同種粒子の不可区別性から導かれる対称波動関数（ボース粒子）・反対称波動関数（フェルミ粒子・スレーター行列式）・パウリの排他原理、小正準＆大正準による両分布の導出を整理。",keyFormula:"$$\\langle n_j \\rangle = \\frac{1}{e^{\\beta(\\varepsilon_j - \\mu)} \\mp 1} \\quad (-\\text{：ボース},\\; +\\text{：フェルミ})$$"},{tag:"必出 6（第12〜13回 / 関数電卓計算対応）",title:"量子補正（$\\lambda_T$）と理想フェルミ気体の低温電子比熱",targetAnchor:"#drill-fermi-gas",summary:"熱的ド・ブロイ波長 $\\lambda_T$ による量子補正の符号（ボース引力・フェルミ斥力）、フェルミ波数 $k_F$・フェルミ温度 $T_F$（金属 K の数値計算）、ゾンマーフェルト展開からの低温比熱 $C_V = \\gamma T$。",keyFormula:"$$C_V = \\gamma T = \\frac{\\pi^2 N k_B^2}{2\\mu_0}T, \\quad \\lambda_T = \\frac{h}{\\sqrt{2\\pi m k_B T}}$$"}],examStrategy:{tocLabel:"過去問・出題傾向＆攻略",kicker:"PAST EXAM & REPORT ANALYSIS — SCORING STRATEGY",heading:"過去問（2019）＆ レポート1 出題分析と高得点4大ルール",rules:[{badge:"試験形式 ①",severity:"danger",title:"試験60分・関数電卓持込可（試験約7割＋レポート約3割）",detail:"2019年度過去問では「試験時間60分・筆記用具と関数電卓のみ持込可」。講義13回目の**金属カリウム（K）の $k_F, v_F, \\mu_0, T_F, \\gamma$ 数値計算**のような問題も電卓計算で出題されうるため、物理定数（$k_B, h, \\hbar, m_e$）の使い方と指数計算を練習しておく。"},{badge:"確実得点 ②",severity:"warn",title:"大問1（用語・基本式）は一問一答で満点を狙う",detail:"エルゴード仮説、ボルツマンの関係式 $S = k_B \\ln W(E)$、デバイの低温比熱（$T^3$ 依存性）、ボース粒子／フェルミ粒子、パウリの排他原理など、**定番の定義・用語は正確に漢字・数式で再現**できるようにする。"},{badge:"減点回避 ③",severity:"danger",title:"偏微分の固定変数（添字）を省略せずに必ず明記する",detail:"熱力学・統計力学の証明では $\\left(\\frac{\\partial U}{\\partial V}\\right)_T$・$\\left(\\frac{\\partial p}{\\partial T}\\right)_V$・$\\left(\\frac{\\partial V}{\\partial T}\\right)_p$・$\\left(\\frac{\\partial \\ln Z}{\\partial V}\\right)_{N,T}$ のように**何を一定にして偏微分しているか**が採点の要になる。"},{badge:"導出パターン ④",severity:"warn",title:"$Z, Z_G$ から熱力学量への一本道を丸ごと覚える",detail:"「$Z = \\sum e^{-\\beta E_j}$ → $\\ln Z$ → $\\langle E \\rangle = -\\partial_\\beta \\ln Z$ → $F = -k_B T\\ln Z$ → $p = -(\\partial F/\\partial V)_{N,T} = k_B T(\\partial \\ln Z/\\partial V)_{N,T}$、$S = -(\\partial F/\\partial T)_V$」および大正準の $\\Omega = -k_B T\\ln Z_G$ の流れは過去問・レポート両方の王道パターン。"}],trendTable:{headers:["区分・出題元","出題された内容・テーマ","関連講義回","本番で得点するポイント"],rows:[["**過去問 大問1**","用語・基本式5問（エルゴード仮説、$S=k_B\\ln W(E)$、デバイ $T^3$ 則、ボース/フェルミ粒子、パウリの原理）","第4〜6回・第9回・第11回","定義文からキーワードを即答。$\\log$ と $\\ln$ は自然対数であることを明記"],["**過去問 大問2 / レポート問1**","$\\left(\\frac{\\partial U}{\\partial V}\\right)_T = T\\left(\\frac{\\partial p}{\\partial T}\\right)_V - p$ の証明、実在気体（ファンデルワールス近似）と理想気体への適用、$C_p - C_V$ 証明","第1〜2回","$dU=TdS-pdV$ とマクスウェル $\\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial p}{\\partial T}\\right)_V$ の2ステップを確実に再現"],["**過去問 大問3 / レポート問2・5**","カノニカル分配関数 $Z$ から $\\langle E \\rangle, p$ の導出、プランク振動子・古典理想気体の位相空間分配関数（$1/N!$ の理由・$U, C_V, pV=Nk_B T$）","第5〜7回","$\\beta = 1/(k_B T)$ による連鎖律 $\\frac{\\partial}{\\partial T} = -k_B\\beta^2\\frac{\\partial}{\\partial \\beta}$ とガウス積分・スターリングの公式を正確に使う"],["**レポート問3・4 / 応用**","アインシュタインモデルのエントロピー $S$ 証明、1次元ゴム鎖（$W, S, f$, ばね定数 $k_B T/(Na^2)$）、2原子分子回転比熱、格子欠陥、ラングミューア吸着","第6回・第9〜10回","ゴムは $U$ が $x$ に依らず $f=-T(\\partial S/\\partial x)_T$（エントロピー弾性）。デバイ関数の微分・高温/低温極限も確認"],["**第11〜13回（発展重点）**","ボース/フェルミ分布（小正準・大正準）、量子補正（$\\lambda_T$）、理想フェルミ気体（$k_F, v_F, \\mu_0, T_F$、金属 K の数値計算）、低温電子比熱 $C_V = \\gamma T$","第11〜13回","過去問範囲より後の講義分。**金属 K の電卓計算・$C_V = \\gamma T$ の定性的理由（$k_B T/\\mu_0$ 倍）・量子補正の符号**が最有力"]]}},essayDrills:[{id:"thermo-relations",badge:"◎ 証明対策 ①（過去問 大問2 / レポート問1 / 第2回）",title:"① 熱力学関係式 $(\\partial U/\\partial V)_T = T(\\partial p/\\partial T)_V - p$ と $C_p - C_V$ の証明",situation:"熱力学の基本関係式 $dU = TdS - pdV$ およびマクスウェルの関係式から、内部エネルギーの体積依存性の式、1 mol の実在気体・理想気体への適用、さらに定圧・定積比熱の差 $C_p - C_V = T\\left(\\frac{\\partial p}{\\partial T}\\right)_V\\left(\\frac{\\partial V}{\\partial T}\\right)_p$ までを一貫して証明する。",svg:`
        <svg viewBox="0 0 480 230" class="diagram-svg" role="img" aria-label="熱力学ポテンシャルU,H,F,Gと独立変数S,V,T,pの熱力学的四角形">
          <defs>
            <pattern id="e2Grid1" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(147,197,253,0.06)" stroke-width="0.7" />
            </pattern>
          </defs>
          <rect width="480" height="230" rx="10" fill="url(#e2Grid1)" />
          <text x="150" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">熱力学的四角形（講義2回目）</text>

          <!-- Square -->
          <rect x="86" y="54" width="128" height="128" fill="rgba(147,197,253,0.06)" stroke="rgba(147,197,253,0.45)" stroke-width="1.5" rx="6" />
          <!-- Diagonal arrows -->
          <line x1="90" y1="58" x2="210" y2="178" stroke="#e5c88e" stroke-width="1.4" stroke-dasharray="4 3" />
          <line x1="90" y1="178" x2="210" y2="58" stroke="#99f6e4" stroke-width="1.4" stroke-dasharray="4 3" />

          <!-- Corner variables -->
          <circle cx="86" cy="54" r="14" fill="#080e1c" stroke="#93c5fd" stroke-width="1.5" />
          <text x="86" y="59" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="600">V</text>
          <circle cx="214" cy="54" r="14" fill="#080e1c" stroke="#93c5fd" stroke-width="1.5" />
          <text x="214" y="59" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="600">S</text>
          <circle cx="86" cy="182" r="14" fill="#080e1c" stroke="#e5c88e" stroke-width="1.5" />
          <text x="86" y="187" text-anchor="middle" fill="#f5e3bc" font-size="13" font-weight="600">T</text>
          <circle cx="214" cy="182" r="14" fill="#080e1c" stroke="#99f6e4" stroke-width="1.5" />
          <text x="214" y="187" text-anchor="middle" fill="#ccfbf1" font-size="13" font-weight="600">p</text>

          <!-- Potentials on edges -->
          <text x="150" y="45" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="600">U(S,V)</text>
          <text x="64" y="122" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="600">F(T,V)</text>
          <text x="236" y="122" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="600">H(S,p)</text>
          <text x="150" y="203" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="600">G(T,p)</text>

          <!-- Right guide -->
          <line x1="274" y1="36" x2="274" y2="206" stroke="rgba(255,255,255,0.1)" stroke-width="1" />
          <text x="376" y="54" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="600">よく使う関係式</text>
          <text x="290" y="82" fill="#e2e8f0" font-size="10.2">dU = TdS − pdV</text>
          <text x="290" y="106" fill="#e2e8f0" font-size="10.2">dF = −SdT − pdV</text>
          <text x="290" y="132" fill="#f5e3bc" font-size="10">Maxwell（F より）:</text>
          <text x="290" y="152" fill="#99f6e4" font-size="10.2">(∂S/∂V)_T = (∂p/∂T)_V</text>
          <text x="290" y="180" fill="#f5e3bc" font-size="10">対角線向きで符号 ± 決定</text>
          <text x="290" y="198" fill="#cbd5e1" font-size="9.5">S→T (+), V→−p (−) が基本</text>
        </svg>
      `,logicSteps:[{step:"ステップ 1：F(T,V) の完全微分性からマクスウェルの関係式を出す",detail:"ヘルムホルツの自由エネルギー $F = U - TS$ を全微分すると $dF = dU - TdS - SdT = -SdT - pdV$。したがって $S = -\\left(\\frac{\\partial F}{\\partial T}\\right)_V$, $p = -\\left(\\frac{\\partial F}{\\partial V}\\right)_T$。2階偏微分の順序交換 $\\frac{\\partial^2 F}{\\partial V\\partial T} = \\frac{\\partial^2 F}{\\partial T\\partial V}$ より、**$\\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial p}{\\partial T}\\right)_V$** が得られる。"},{step:"ステップ 2：dU = TdS − pdV を T 一定で V で偏微分する",detail:"$U(T,V)$ として $dS = \\left(\\frac{\\partial S}{\\partial T}\\right)_V dT + \\left(\\frac{\\partial S}{\\partial V}\\right)_T dV$ を $dU = TdS - pdV$ へ代入し、$dV$ の係数を比較（または $T$ 一定で $V$ 偏微分）すると、$\\left(\\frac{\\partial U}{\\partial V}\\right)_T = T\\left(\\frac{\\partial S}{\\partial V}\\right)_T - p$。ここにステップ1のマクスウェルの関係式を代入して **$\\left(\\frac{\\partial U}{\\partial V}\\right)_T = T\\left(\\frac{\\partial p}{\\partial T}\\right)_V - p$** が証明される。"},{step:"ステップ 3：C_p − C_V の証明へつなげる（レポート問1(ii)）",detail:"$d'Q = dU + pdV = \\left(\\frac{\\partial U}{\\partial T}\\right)_V dT + \\left[\\left(\\frac{\\partial U}{\\partial V}\\right)_T + p\\right] dV$。圧力一定のとき $T$ で微分すると $C_p = C_V + \\left[\\left(\\frac{\\partial U}{\\partial V}\\right)_T + p\\right]\\left(\\frac{\\partial V}{\\partial T}\\right)_p$。ステップ2の $\\left(\\frac{\\partial U}{\\partial V}\\right)_T + p = T\\left(\\frac{\\partial p}{\\partial T}\\right)_V$ を代入すると **$C_p - C_V = T\\left(\\frac{\\partial p}{\\partial T}\\right)_V\\left(\\frac{\\partial V}{\\partial T}\\right)_p$** を得る。"}],modelAnswer:"$F = U - TS$ より $dF = -SdT - pdV$。完全微分の条件 $\\frac{\\partial^2 F}{\\partial V\\partial T} = \\frac{\\partial^2 F}{\\partial T\\partial V}$ からマクスウェルの関係式 $\\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial p}{\\partial T}\\right)_V$ が成り立つ。$dU = TdS - pdV$ より $T$ 一定のもと $V$ で偏微分すると $\\left(\\frac{\\partial U}{\\partial V}\\right)_T = T\\left(\\frac{\\partial S}{\\partial V}\\right)_T - p = T\\left(\\frac{\\partial p}{\\partial T}\\right)_V - p$。理想気体（$pV=nRT$）では $\\left(\\frac{\\partial p}{\\partial T}\\right)_V = \\frac{nR}{V} = \\frac{p}{T}$ より $\\left(\\frac{\\partial U}{\\partial V}\\right)_T = 0$ となり、$U$ は $T$ のみの関数となる。"},{id:"canonical-z",badge:"◎ 導出対策 ②（過去問 大問3 / レポート問2・5 / 第7回）",title:"② カノニカル分配関数 $Z$ から $\\langle E \\rangle, F, p, S, C_V$ とゆらぎの導出",situation:"温度 $T$ の熱浴と接する系（粒子数 $N$・体積 $V$ 一定）の分配関数 $Z = \\sum_j g_j e^{-\\beta E_j}$（$\\beta = \\frac{1}{k_B T}$）を出発点に、平均エネルギー $\\langle E \\rangle$、ヘルムホルツの自由エネルギー $F$、圧力 $p$、エントロピー $S$、定積比熱 $C_V$ とエネルギー分散 $\\langle E^2 \\rangle - \\langle E \\rangle^2$ を導く。",svg:`
        <svg viewBox="0 0 480 220" class="diagram-svg" role="img" aria-label="カノニカル分配関数ZからlnZを経て各熱力学量E,F,p,S,Cvへつながる関係図">
          <defs>
            <pattern id="e2Grid2" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(147,197,253,0.06)" stroke-width="0.7" />
            </pattern>
          </defs>
          <rect width="480" height="220" rx="10" fill="url(#e2Grid2)" />
          <text x="240" y="24" text-anchor="middle" fill="#bae6fd" font-size="11.5" font-weight="600">分配関数 Z から全熱力学量への一本道</text>

          <!-- Center node Z -->
          <rect x="28" y="84" width="110" height="54" rx="10" fill="rgba(147,197,253,0.16)" stroke="#93c5fd" stroke-width="1.8" />
          <text x="83" y="106" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="600">Z = Σ g_j e^(−βE_j)</text>
          <text x="83" y="124" text-anchor="middle" fill="#bae6fd" font-size="9.5">β = 1 / (k_B T)</text>

          <!-- Arrows to E and F -->
          <line x1="138" y1="98" x2="196" y2="66" stroke="#e5c88e" stroke-width="1.6" />
          <polygon points="200,64 191,64 195,71" fill="#e5c88e" />
          <line x1="138" y1="124" x2="196" y2="152" stroke="#99f6e4" stroke-width="1.6" />
          <polygon points="200,154 195,147 191,154" fill="#99f6e4" />

          <!-- E box -->
          <rect x="200" y="42" width="128" height="44" rx="8" fill="rgba(229,200,142,0.12)" stroke="#e5c88e" stroke-width="1.5" />
          <text x="264" y="61" text-anchor="middle" fill="#f5e3bc" font-size="11" font-weight="600">⟨E⟩ = −∂(ln Z)/∂β</text>
          <text x="264" y="77" text-anchor="middle" fill="#cbd5e1" font-size="9.2">V, N 一定</text>

          <!-- F box -->
          <rect x="200" y="132" width="128" height="44" rx="8" fill="rgba(153,246,228,0.12)" stroke="#99f6e4" stroke-width="1.5" />
          <text x="264" y="151" text-anchor="middle" fill="#ccfbf1" font-size="11" font-weight="600">F = −k_B T ln Z</text>
          <text x="264" y="167" text-anchor="middle" fill="#cbd5e1" font-size="9.2">独立変数 (T, V, N)</text>

          <!-- Arrows right -->
          <line x1="328" y1="64" x2="354" y2="64" stroke="#e5c88e" stroke-width="1.5" />
          <polygon points="358,64 351,60 351,68" fill="#e5c88e" />
          <line x1="328" y1="146" x2="354" y2="128" stroke="#99f6e4" stroke-width="1.5" />
          <polygon points="358,125 350,126 355,133" fill="#99f6e4" />
          <line x1="328" y1="162" x2="354" y2="180" stroke="#99f6e4" stroke-width="1.5" />
          <polygon points="358,183 355,175 350,182" fill="#99f6e4" />

          <!-- Cv, p, S boxes -->
          <rect x="358" y="42" width="106" height="44" rx="8" fill="rgba(15,23,42,0.75)" stroke="rgba(229,200,142,0.5)" stroke-width="1.2" />
          <text x="411" y="61" text-anchor="middle" fill="#fde68a" font-size="10.2" font-weight="600">C_V = −k_Bβ² ∂⟨E⟩/∂β</text>
          <text x="411" y="76" text-anchor="middle" fill="#cbd5e1" font-size="8.8">= k_Bβ²(⟨E²⟩−⟨E⟩²)</text>

          <rect x="358" y="102" width="106" height="40" rx="8" fill="rgba(15,23,42,0.75)" stroke="rgba(153,246,228,0.5)" stroke-width="1.2" />
          <text x="411" y="120" text-anchor="middle" fill="#ccfbf1" font-size="10.2" font-weight="600">p = −(∂F/∂V)_T,N</text>
          <text x="411" y="134" text-anchor="middle" fill="#cbd5e1" font-size="8.8">= k_B T (∂lnZ/∂V)_T,N</text>

          <rect x="358" y="158" width="106" height="40" rx="8" fill="rgba(15,23,42,0.75)" stroke="rgba(147,197,253,0.5)" stroke-width="1.2" />
          <text x="411" y="176" text-anchor="middle" fill="#bae6fd" font-size="10.2" font-weight="600">S = −(∂F/∂T)_V,N</text>
          <text x="411" y="190" text-anchor="middle" fill="#cbd5e1" font-size="8.8">= (⟨E⟩ − F) / T</text>
        </svg>
      `,logicSteps:[{step:"ステップ 1：平均エネルギー ⟨E⟩ = −∂(ln Z)/∂β の証明",detail:"状態 $j$ の出現確率は $p_j = \\frac{e^{-\\beta E_j}}{Z}$ なので平均エネルギーは $\\langle E \\rangle = \\frac{1}{Z}\\sum_j E_j e^{-\\beta E_j}$。一方 $-\\frac{\\partial \\ln Z}{\\partial \\beta} = -\\frac{1}{Z}\\frac{\\partial}{\\partial \\beta}\\sum_j e^{-\\beta E_j} = -\\frac{1}{Z}\\sum_j (-E_j)e^{-\\beta E_j} = \\frac{1}{Z}\\sum_j E_j e^{-\\beta E_j} = \\langle E \\rangle$ となり一致する（縮退度 $g_j$ があっても同じ）。"},{step:"ステップ 2：F = −k_B T ln Z と圧力 p = k_B T (∂ln Z/∂V)_{N,T} の導出",detail:"$\\frac{d\\beta}{dT} = -\\frac{1}{k_B T^2}$ より $\\langle E \\rangle = -\\frac{\\partial \\ln Z}{\\partial \\beta} = k_B T^2 \\frac{\\partial \\ln Z}{\\partial T}$。ギブス-ヘルムホルツの式 $E = -T^2 \\left(\\frac{\\partial(F/T)}{\\partial T}\\right)_V$ と比較して **$F = -k_B T \\ln Z$** が得られる。これを $p = -\\left(\\frac{\\partial F}{\\partial V}\\right)_{N,T}$ に代入すると **$p = k_B T\\left(\\frac{\\partial \\ln Z}{\\partial V}\\right)_{N,T}$** が示される。"},{step:"ステップ 3：比熱 C_V とエネルギーのゆらぎ（分散）",detail:"$C_V = \\left(\\frac{\\partial \\langle E \\rangle}{\\partial T}\\right)_V = -k_B\\beta^2 \\left(\\frac{\\partial \\langle E \\rangle}{\\partial \\beta}\\right)_V$。$langle E \\rangle = \\frac{\\sum E_j e^{-\\beta E_j}}{Z}$ を商の微分で $\\beta$ 微分すると **$C_V = k_B \\beta^2 (\\langle E^2 \\rangle - \\langle E \\rangle^2)$** が導かれる。"}],modelAnswer:"分配関数 $Z = \\sum_j e^{-\\beta E_j}$ に対し、対数微分 $-\\frac{\\partial \\ln Z}{\\partial \\beta} = -\\frac{1}{Z}\\sum_j (-E_j e^{-\\beta E_j}) = \\frac{1}{Z}\\sum_j E_j e^{-\\beta E_j} = \\langle E \\rangle$ が成り立つ。また $F = -k_B T \\ln Z$ より $p = -\\left(\\frac{\\partial F}{\\partial V}\\right)_{N,T} = k_B T\\left(\\frac{\\partial \\ln Z}{\\partial V}\\right)_{N,T}$、$S = -\\left(\\frac{\\partial F}{\\partial T}\\right)_{N,V}$、$C_V = -k_B\\beta^2\\left(\\frac{\\partial \\langle E \\rangle}{\\partial \\beta}\\right)_V = k_B\\beta^2(\\langle E^2 \\rangle - \\langle E \\rangle^2)$ となる。"},{id:"solid-heat",badge:"◎ 導出対策 ③（過去問 大問1(3) / レポート問3 / 第9回）",title:"③ 固体の格子振動比熱：アインシュタインモデル vs デバイの $T^3$ 則",situation:"$N$ 個の原子からなる固体を $3N$ 個の基準振動モードとして扱い、アインシュタインモデル（単一角振動数 $\\omega_E$）とデバイモデル（弾性連続体・状態密度 $g(\\omega) \\propto \\omega^2$・カットオフ $\\omega_D$）の低温比熱の違いを明確に説明する。",svg:`
        <svg viewBox="0 0 480 215" class="diagram-svg" role="img" aria-label="デバイモデルとアインシュタインモデルの状態密度g(ω)と比熱Cv(T)の比較図">
          <defs>
            <pattern id="e2Grid3" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(147,197,253,0.06)" stroke-width="0.7" />
            </pattern>
          </defs>
          <rect width="480" height="215" rx="10" fill="url(#e2Grid3)" />

          <!-- Left: g(ω) -->
          <text x="122" y="22" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="600">状態密度 g(ω)</text>
          <line x1="36" y1="168" x2="212" y2="168" stroke="#cbd5e1" stroke-width="1.3" />
          <line x1="36" y1="168" x2="36" y2="42" stroke="#cbd5e1" stroke-width="1.3" />
          <text x="216" y="172" fill="#e2e8f0" font-size="10.5">ω</text>
          <text x="24" y="48" fill="#e2e8f0" font-size="10">g</text>
          <!-- Debye parabola -->
          <path d="M 36 168 Q 108 164 156 58 L 156 168" fill="rgba(153,246,228,0.12)" stroke="#99f6e4" stroke-width="2" />
          <text x="156" y="183" text-anchor="middle" fill="#99f6e4" font-size="9.5">ω_D</text>
          <text x="92" y="118" fill="#99f6e4" font-size="9.5">∝ ω² (Debye)</text>
          <!-- Einstein delta peak -->
          <line x1="122" y1="168" x2="122" y2="52" stroke="#e5c88e" stroke-width="2.2" />
          <polygon points="122,47 118,55 126,55" fill="#e5c88e" />
          <text x="122" y="183" text-anchor="middle" fill="#f5e3bc" font-size="9.5">ω_E</text>
          <text x="124" y="44" text-anchor="middle" fill="#f5e3bc" font-size="8.6">3N δ(ω−ω_E)</text>

          <line x1="242" y1="24" x2="242" y2="196" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

          <!-- Right: Cv(T) -->
          <text x="362" y="22" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="600">定積比熱 C_V(T)</text>
          <line x1="276" y1="168" x2="454" y2="168" stroke="#cbd5e1" stroke-width="1.3" />
          <line x1="276" y1="168" x2="276" y2="42" stroke="#cbd5e1" stroke-width="1.3" />
          <line x1="276" y1="68" x2="450" y2="68" stroke="rgba(255,255,255,0.28)" stroke-width="1" stroke-dasharray="4 3" />
          <text x="262" y="72" text-anchor="end" fill="#e2e8f0" font-size="9">3R</text>
          <text x="458" y="172" fill="#e2e8f0" font-size="10.5">T</text>
          <!-- Debye curve -->
          <path d="M 276 168 C 304 166, 326 112, 360 84 C 390 71, 420 69, 450 68" fill="none" stroke="#99f6e4" stroke-width="2" />
          <!-- Einstein curve (drops faster) -->
          <path d="M 276 168 C 314 168, 336 124, 370 92 C 398 74, 424 70, 450 68" fill="none" stroke="#e5c88e" stroke-width="1.8" stroke-dasharray="5 3" />
          <text x="330" y="110" fill="#99f6e4" font-size="9.2">Debye (∝ T³)</text>
          <text x="366" y="140" fill="#f5e3bc" font-size="9">Einstein (指数減衰)</text>
          <text x="362" y="192" text-anchor="middle" fill="#cbd5e1" font-size="9.2">高温極限は両モデルとも 3Nk_B = 3R（デュロン・プティ則）</text>
        </svg>
      `,logicSteps:[{step:"ステップ 1：アインシュタインモデルの比熱と限界",detail:"全 $3N$ 個の調和振動子が同じ角振動数 $\\omega_E$ をもつと仮定し、$\\Theta_E = \\frac{\\hbar\\omega_E}{k_B}$ とおくと $C_V = 3Nk_B\\left(\\frac{\\Theta_E}{T}\\right)^2 \\frac{e^{\\Theta_E/T}}{(e^{\\Theta_E/T}-1)^2}$。高温（$T \\gg \\Theta_E$）では **$3Nk_B = 3R$（デュロン・プティの法則）** に一致するが、低温（$T \\ll \\Theta_E$）では $\\left(\\frac{\\Theta_E}{T}\\right)^2 e^{-\\Theta_E/T}$ と**実際より急激に 0 に近づきすぎる**。"},{step:"ステップ 2：デバイモデルの状態密度 g(ω) とカットオフ ω_D",detail:"固体を連続弾性体（1縦波＋2横波＝3モード、分散関係 $\\omega = ck$）とみなすと、周期的境界条件から $g(\\omega)d\\omega = 3 \\times \\frac{V}{2\\pi^2 c^3}\\omega^2 d\\omega$。全自由度 $\\int_0^{\\omega_D} g(\\omega)d\\omega = 3N$ の条件よりカットオフ振動数 $\\omega_D = \\left(\\frac{6\\pi^2 c^3 N}{V}\\right)^{1/3}$ と $g(\\omega) = \\frac{9N}{\\omega_D^3}\\omega^2\\,(\\omega \\le \\omega_D)$ が決まる。"},{step:"ステップ 3：デバイ温度 Θ_D と低温の T³ 則",detail:"$x = \\beta\\hbar\\omega_D = \\frac{\\Theta_D}{T}$、デバイ関数 $D(x) = \\frac{3}{x^3}\\int_0^x \\frac{t^3}{e^t - 1}dt$ を用いると $C_V = 3Nk_B\\left[4D(x) - \\frac{3x}{e^x - 1}\\right]$。低温（$x \\gg 1$）では積分上限を $\\infty$ とでき、$\\int_0^\\infty \\frac{t^3}{e^t - 1}dt = \\Gamma(4)\\zeta(4) = 6\\times\\frac{\\pi^4}{90} = \\frac{\\pi^4}{15}$ より $D(x) \\approx \\frac{\\pi^4}{5x^3}$。よって **$C_V \\cong \\frac{12\\pi^4}{5}Nk_B\\left(\\frac{T}{\\Theta_D}\\right)^3 \\propto T^3$（デバイの $T^3$ 則）** となり実験とよく一致する。"}],modelAnswer:"アインシュタインモデルは単一振動数 $\\omega_E$ を仮定するため低温で $C_V \\propto (\\Theta_E/T)^2 e^{-\\Theta_E/T}$ と急減しすぎた。デバイモデルでは縦波1＋横波2の弾性波状態密度 $g(\\omega) = \\frac{9N}{\\omega_D^3}\\omega^2\\,(\\omega \\le \\omega_D)$ を導入する。低温 $T \\ll \\Theta_D$ では $x = \\Theta_D/T \\gg 1$ で $D(x) \\approx \\frac{\\pi^4}{5x^3}$ となるため、$C_V \\cong \\frac{12\\pi^4}{5}Nk_B\\left(\\frac{T}{\\Theta_D}\\right)^3$ と **$T^3$ に比例**する（高温極限では $3Nk_B = 3R$）。"},{id:"fermi-gas",badge:"◎ 導出対策 ④（第13回 §6.2 重点・フェルミ縮退）",title:"④ 理想フェルミ気体の低温電子比熱 $C_V = \\gamma T$ とフェルミ縮退",situation:"1価金属（Na, K など）中の自由電子を理想フェルミ気体として扱い、絶対零度でのフェルミエネルギー $\\mu_0$・フェルミ波数 $k_F$ の導出から、ゾンマーフェルト展開を用いて低温で電子比熱が温度 $T$ に比例（$C_V = \\gamma T$）することを示す。",svg:`
        <svg viewBox="0 0 480 210" class="diagram-svg" role="img" aria-label="絶対零度と有限温度のフェルミ分布f(ε)およびD(ε)f(ε)のk_B T幅励起図">
          <defs>
            <pattern id="e2Grid4" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(147,197,253,0.06)" stroke-width="0.7" />
            </pattern>
          </defs>
          <rect width="480" height="210" rx="10" fill="url(#e2Grid4)" />

          <!-- Left: f(ε) -->
          <text x="122" y="22" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="600">フェルミ分布関数 f(ε)</text>
          <line x1="36" y1="164" x2="212" y2="164" stroke="#cbd5e1" stroke-width="1.3" />
          <line x1="36" y1="164" x2="36" y2="42" stroke="#cbd5e1" stroke-width="1.3" />
          <text x="26" y="64" text-anchor="end" fill="#e2e8f0" font-size="9.5">1</text>
          <text x="26" y="168" text-anchor="end" fill="#e2e8f0" font-size="9.5">0</text>
          <text x="216" y="168" fill="#e2e8f0" font-size="10">ε</text>
          <!-- T=0 step -->
          <path d="M 36 60 L 128 60 L 128 164 L 204 164" fill="none" stroke="#93c5fd" stroke-width="2" />
          <!-- T>0 smooth -->
          <path d="M 36 60 L 96 60 C 118 60, 120 112, 128 112 C 136 112, 138 164, 160 164 L 204 164" fill="none" stroke="#e5c88e" stroke-width="2" />
          <text x="128" y="180" text-anchor="middle" fill="#f5e3bc" font-size="9.5">μ₀ (ε_F)</text>
          <line x1="110" y1="50" x2="146" y2="50" stroke="#e5c88e" stroke-width="1.2" />
          <text x="128" y="43" text-anchor="middle" fill="#f5e3bc" font-size="9">幅 ~k_B T</text>
          <text x="72" y="80" fill="#93c5fd" font-size="9">T = 0K</text>
          <text x="172" y="96" fill="#f5e3bc" font-size="9">T &gt; 0</text>

          <line x1="242" y1="24" x2="242" y2="192" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

          <!-- Right: D(ε)f(ε) -->
          <text x="362" y="22" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="600">占有状態数 D(ε)f(ε)</text>
          <line x1="276" y1="164" x2="454" y2="164" stroke="#cbd5e1" stroke-width="1.3" />
          <line x1="276" y1="164" x2="276" y2="42" stroke="#cbd5e1" stroke-width="1.3" />
          <!-- sqrt(ε) dashed -->
          <path d="M 276 164 Q 320 92 438 56" fill="none" stroke="rgba(148,163,184,0.45)" stroke-width="1.2" stroke-dasharray="4 3" />
          <!-- filled area up to μ0 -->
          <path d="M 276 164 Q 320 100 370 79 L 370 164 Z" fill="rgba(147,197,253,0.14)" stroke="#93c5fd" stroke-width="1.6" />
          <!-- excited tail -->
          <path d="M 352 86 C 366 86, 372 128, 396 164" fill="none" stroke="#99f6e4" stroke-width="2" />
          <text x="370" y="180" text-anchor="middle" fill="#f5e3bc" font-size="9.5">μ₀</text>
          <text x="415" y="128" text-anchor="middle" fill="#99f6e4" font-size="9">励起電子数</text>
          <text x="415" y="142" text-anchor="middle" fill="#99f6e4" font-size="8.8">~ N(k_B T / μ₀)</text>
          <text x="362" y="198" text-anchor="middle" fill="#cbd5e1" font-size="9">ΔE ~ N(k_B T/μ₀)×k_B T ∝ T² → C_V ∝ T</text>
        </svg>
      `,logicSteps:[{step:"ステップ 1：状態密度 D(ε) と絶対零度の μ₀, E₀",detail:"スピン縮退度 $g=2$ の3次元自由電子の状態密度は $D(\\varepsilon) = 2\\pi g V\\left(\\frac{2m}{h^2}\\right)^{3/2}\\sqrt{\\varepsilon} = A\\varepsilon^{1/2}$。$T=0$ では $0 \\le \\varepsilon \\le \\mu_0$ が完全に埋まるので、$N = \\int_0^{\\mu_0} D(\\varepsilon)d\\varepsilon = \\frac{2}{3}A\\mu_0^{3/2}$、$E_0 = \\int_0^{\\mu_0} \\varepsilon D(\\varepsilon)d\\varepsilon = \\frac{2}{5}A\\mu_0^{5/2}$。これより **$D(\\mu_0) = \\frac{3N}{2\\mu_0}$** および **$E_0 = \\frac{3}{5}N\\mu_0$** を得る。"},{step:"ステップ 2：ゾンマーフェルト展開で全エネルギー E(T) を求める",detail:"$T \\ll T_F$ の展開式 $\\int_0^\\infty g(\\varepsilon)f(\\varepsilon)d\\varepsilon \\approx \\int_0^\\mu g(\\varepsilon)d\\varepsilon + \\frac{\\pi^2}{6}(k_B T)^2 g'(\\mu)$ を $g=D$ と $g=\\varepsilon D$ にそれぞれ適用する。粒子数保存より $(\\mu - \\mu_0)D(\\mu_0) + \\frac{\\pi^2}{6}(k_B T)^2 D'(\\mu_0) = 0$。これを $E$ の式へ代入すると $D'(\\mu_0)$ の項が相殺し、**$E = E_0 + \\frac{\\pi^2}{6}(k_B T)^2 D(\\mu_0)$** が得られる。"},{step:"ステップ 3：温度微分から C_V = γT と定性的な物理解釈",detail:"$E$ を $T$ で微分すると **$C_V = \\frac{\\pi^2 k_B^2 D(\\mu_0)}{3}T = \\frac{\\pi^2 N k_B^2}{2\\mu_0}T = \\gamma T$**。また $\\gamma = \\frac{g k_B^2 m k_F V}{6\\hbar^2}$。**定性的な理由**：パウリの原理のため、$\\mu_0$ より深い電子は熱励起できず、フェルミ面付近の $k_B T$ 幅にある電子（全粒子の $\\frac{k_B T}{\\mu_0}$ 程度）だけが $k_B T$ のエネルギーを得るため、$\\Delta E \\propto T^2 \\implies C_V \\propto T$ となる（**フェルミ縮退**）。"}],modelAnswer:"3次元自由電子の状態密度は $D(\\varepsilon) = A\\sqrt{\\varepsilon}$ で、$T=0$ において $D(\\mu_0) = \\frac{3N}{2\\mu_0}$、$E_0 = \\frac{3}{5}N\\mu_0$ が成り立つ。$T \\ll T_F$ でゾンマーフェルト展開を $N$ と $E$ に適用して $\\mu - \\mu_0$ の項を消去すると $E = E_0 + \\frac{\\pi^2}{6}(k_B T)^2 D(\\mu_0)$ となる。これを $T$ で微分すれば $C_V = \\frac{\\pi^2 k_B^2 D(\\mu_0)}{3}T = \\frac{\\pi^2 N k_B^2}{2\\mu_0}T = \\gamma T$ と絶対温度に比例する。なお化学ポテンシャルは $\\mu \\approx \\mu_0\\left[1 - \\frac{\\pi^2}{12}\\left(\\frac{T}{T_F}\\right)^2\\right]$ とわずかに減少する。"}],units:[{id:"unit-thermo",chapter:"CHAPTER 01 · 第1回〜第2回（教科書 第1章）",category:"explanation",defaultOpen:!0,title:"熱力学の復習・ポテンシャル・マクスウェルの関係式・相転移",summary:"状態量（示量性/示強性）、理想気体の分子運動論、熱力学第1・第2法則、4つの熱力学ポテンシャル（U, H, F, G）、マクスウェルの関係式、化学ポテンシャル、相転移を整理。",blocks:[{heading:"1. 状態量・分子運動論・熱力学第1法則（第1回）",body:"物質の性質を巨視的変数で記述するのが**熱力学**、原子・分子（$1\\text{ mol} = N_A = 6.02\\times 10^{23}$ 個）の微視的運動から統計的に導くのが**統計力学**である。<br/>・**示量性変数**（物質量に比例）：$V, U, S, H, N$ ／ **示強性変数**（量に依存しない）：$T, p, \\mu$。<br/>・**ギブスの相律**：自由度 $f = c - P + 2$（$c$: 成分数, $P$: 相の数）。水の三重点（0.01℃, 611 Pa）は $f = 1 - 3 + 2 = 0$。<br/>・**ベルヌーイの式と等分配**：分子衝突による圧力から $pV = \\frac{1}{3}Nm\\overline{v^2} = \\frac{2}{3}E$。理想気体 $pV = nRT = Nk_B T$（$k_B = \\frac{R}{N_A} = 1.381\\times 10^{-23}\\text{ J/K}$）と比較して $\\frac{1}{2}m\\overline{v^2} = \\frac{3}{2}k_B T$、熱速度 $v_{\\text{rms}} = \\sqrt{\\frac{3k_B T}{m}} = \\sqrt{\\frac{3RT}{M}}$（酸素は室温で約 $480\\text{ m/s}$）。<br/>・**完全微分と第1法則**：状態量の微小変化は完全微分（$\\frac{\\partial P}{\\partial y} = \\frac{\\partial Q}{\\partial x}$ で経路非依存）。仕事・熱量は状態量でないため不完全微分 $d'W, d'Q$ と書く。$dU = d'Q - pdV$。",formula:"$$C_p - C_V = nR\\;\\text{（マイヤーの関係式）}, \\quad pV^\\gamma = \\text{const.},\\; TV^{\\gamma-1} = \\text{const.}\\;\\left(\\gamma = \\frac{C_p}{C_V}\\right)$$"},{heading:"2. カルノーサイクル・エントロピー・熱力学第2法則（第1回）",body:"可逆なカルノーサイクルでは等温過程の熱量比が $\\frac{Q_2}{Q_1} = -\\frac{T_2}{T_1}$ となり、**クラウジウスの式** $\\oint \\frac{d'Q}{T} = 0$ が成り立つ。これは不完全微分 $d'Q$ に積分因子 $\\frac{1}{T}$ を掛けると状態量**エントロピー $S$**（$dS = \\frac{d'Q}{T}$）になることを意味する。<br/>不可逆過程を含めると**クラウジウスの不等式** $\\oint \\frac{d'Q}{T} \\le 0$（微小変化 $d'Q \\le TdS$）となり、孤立・断熱系（$d'Q = 0$）では **$dS \\ge 0$（エントロピー増大の法則）** が導かれる。",formula:"$$dU = TdS - pdV, \\quad C_V = T\\left(\\frac{\\partial S}{\\partial T}\\right)_V, \\quad C_p = T\\left(\\frac{\\partial S}{\\partial T}\\right)_p$$"},{heading:"3. 4つの熱力学ポテンシャルとマクスウェルの関係式（第2回）",body:"ルジャンドル変換により、実験で制御しやすい独立変数に応じた4つのポテンシャルを定義する。いずれも完全微分であるため、2階偏微分の順序交換から**マクスウェルの関係式4式**が導かれる。また**ギブス-ヘルムホルツの式** $U = F - T\\left(\\frac{\\partial F}{\\partial T}\\right)_V = -T^2\\left(\\frac{\\partial(F/T)}{\\partial T}\\right)_V$ はカノニカル分布の接続に直結する超重要式である。",table:{headers:["ポテンシャル","定義・自然な変数","全微分（粒子数一定）","マクスウェルの関係式"],rows:[["内部エネルギー $U$","$U(S, V)$","$dU = TdS - pdV$","$\\left(\\frac{\\partial T}{\\partial V}\\right)_S = -\\left(\\frac{\\partial p}{\\partial S}\\right)_V$"],["エンタルピー $H$","$H = U + pV,\\; H(S, p)$","$dH = TdS + Vdp$","$\\left(\\frac{\\partial T}{\\partial p}\\right)_S = \\left(\\frac{\\partial V}{\\partial S}\\right)_p$"],["ヘルムホルツ $F$","$F = U - TS,\\; F(T, V)$","$dF = -SdT - pdV$","$\\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial p}{\\partial T}\\right)_V$"],["ギブス $G$","$G = U - TS + pV,\\; G(T, p)$","$dG = -SdT + Vdp$","$\\left(\\frac{\\partial S}{\\partial p}\\right)_T = -\\left(\\frac{\\partial V}{\\partial T}\\right)_p$"]]}},{heading:"4. 化学ポテンシャル・変化の方向・相転移（第2回）",body:"粒子数 $N_i$ が変化する開放系では $dU = TdS - pdV + \\sum_i \\mu_i dN_i$ と拡張される。**化学ポテンシャル** $\\mu_i = \\left(\\frac{\\partial U}{\\partial N_i}\\right)_{S,V} = -T\\left(\\frac{\\partial S}{\\partial N_i}\\right)_{U,V} = \\left(\\frac{\\partial H}{\\partial N_i}\\right)_{S,p} = \\left(\\frac{\\partial F}{\\partial N_i}\\right)_{T,V} = \\left(\\frac{\\partial G}{\\partial N_i}\\right)_{T,p}$。<br/>・**オイラーの同次関係式**：$G(T,p,N_1,\\dots) = \\sum_i N_i \\mu_i$。<br/>・**変化の進む方向**：孤立系で $dS \\gt 0$、**等温・定積で $dF \\lt 0$**（$F$ 極小）、**等温・定圧で $dG \\lt 0$**（$G$ 極小）。<br/>・**相転移**：相転移点では $G$ の傾き $-S = \\left(\\frac{\\partial G}{\\partial T}\\right)_p$ や $V = \\left(\\frac{\\partial G}{\\partial p}\\right)_T$ が不連続に変化する（潜熱 $\\Delta Q = T\\Delta S$）。"}]},{id:"unit-maxwell-dist",chapter:"CHAPTER 02 · 第2回後半〜第3回（教科書 §2.1）",category:"explanation",title:"マクスウェル-ボルツマン速度・エネルギー分布とエネルギーゆらぎ",summary:"速度分布関数、ガウス積分、ガンマ関数を用いたエネルギー分布への変換、エネルギー等分配則の再確認、1粒子エネルギーの分散と比熱の関係を整理。",blocks:[{heading:"1. 速度分布関数とガウス積分（第2回後半）",body:"理想気体の速度空間 $(v_x, v_y, v_z)$ における粒子数密度は、規格化条件 $\\iiint f\\,dv_x dv_y dv_z = N$ とガウス積分 $\\int_{-\\infty}^{\\infty} e^{-ax^2}dx = \\sqrt{\\frac{\\pi}{a}}$ より定まる。また $a$ 微分で $\\int_{-\\infty}^{\\infty} x^2 e^{-ax^2}dx = \\frac{1}{2a}\\sqrt{\\frac{\\pi}{a}}$ を得て、$\\overline{v_x^2} = \\overline{v_y^2} = \\overline{v_z^2} = \\frac{k_B T}{m} \\implies \\frac{1}{2}m\\overline{v^2} = \\frac{3}{2}k_B T$（エネルギー等分配則）。",formula:"$$f(v_x, v_y, v_z) = N\\left(\\frac{m}{2\\pi k_B T}\\right)^{3/2}\\exp\\left[-\\frac{m(v_x^2+v_y^2+v_z^2)}{2k_B T}\\right]$$"},{heading:"2. エネルギー分布関数とガンマ関数（第3回）",body:"運動エネルギー $\\varepsilon = \\frac{1}{2}mv^2$ へ変数変換すると $4\\pi v^2 dv = \\frac{4\\sqrt{2}\\pi\\sqrt{\\varepsilon}}{m^{3/2}}d\\varepsilon$ より、エネルギー分布は $G(\\varepsilon)e^{-\\varepsilon/(k_B T)}d\\varepsilon = D\\sqrt{\\varepsilon}e^{-\\varepsilon/(k_B T)}d\\varepsilon$ となる。<br/>**ガンマ関数** $\\Gamma(s) = \\int_0^\\infty x^{s-1}e^{-x}dx$ の性質（$\\Gamma(s+1)=s\\Gamma(s)$, $\\Gamma(n)=(n-1)!$, $\\Gamma(\\frac{1}{2})=\\sqrt{\\pi}$, $\\Gamma(\\frac{3}{2})=\\frac{\\sqrt{\\pi}}{2}$, $\\Gamma(\\frac{5}{2})=\\frac{3\\sqrt{\\pi}}{4}$）を用いて規格化定数 $D = \\frac{2}{\\sqrt{\\pi}(k_B T)^{3/2}}N$ と平均値 $\\langle \\varepsilon \\rangle = \\frac{3}{2}k_B T$ を得る。"},{heading:"3. 1粒子エネルギーのゆらぎ（分散）と比熱（第3回）",body:"$\\langle \\varepsilon^2 \\rangle = \\frac{15}{4}(k_B T)^2$ を計算すると、分散は $\\langle \\varepsilon^2 \\rangle - \\langle \\varepsilon \\rangle^2 = \\left(\\frac{15}{4} - \\frac{9}{4}\\right)(k_B T)^2 = \\frac{3}{2}(k_B T)^2$。また平均エネルギー $\\langle \\varepsilon \\rangle = \\frac{\\int \\varepsilon G(\\varepsilon)e^{-\\varepsilon/(k_B T)}d\\varepsilon}{\\int G(\\varepsilon)e^{-\\varepsilon/(k_B T)}d\\varepsilon}$ を $T$ で微分すると、**1粒子あたり比熱がエネルギー分散に比例する**一般関係式が導かれる。",formula:"$$c_V = \\frac{d\\langle \\varepsilon \\rangle}{dT} = \\frac{1}{k_B T^2}\\left(\\langle \\varepsilon^2 \\rangle - \\langle \\varepsilon \\rangle^2\\right) = \\frac{3}{2}k_B$$"}]},{id:"unit-principles",chapter:"CHAPTER 03 · 第4回〜第6回（教科書 §2.2〜§2.5）",category:"explanation",title:"等確率の原理・熱力学的重率・スターリングの公式・ギブスの定理",summary:"位相空間（μ・Γ空間）、等確率の原理とエルゴード仮説、状態数・熱力学的重率（量子調和振動子・古典理想気体）、スターリングの公式、エントロピー、結合系の熱平衡とギブスの定理。",blocks:[{heading:"1. 位相空間・等確率の原理・エルゴード仮説（第4回）",body:"一般座標 $q_j$ と共役運動量 $p_j$ を軸にとる空間を**位相空間**という（1粒子3次元は6次元の **$\\mu$ 空間**、$N$ 粒子全体は $6N$ 次元の **$\\Gamma$ 空間**）。$N$ 粒子系の全状態は $\\Gamma$ 空間内の1つの**代表点**で表される。<br/>・**等確率の原理**：孤立系（全エネルギー $E$ 一定）の熱平衡では、$E$ と $E+dE$ に囲まれた領域内の実現可能な**すべての微視状態が等しい出現確率を持つ**。<br/>・**エルゴード仮説**：熱平衡状態での物理量観測値の**長時間平均**は、位相空間上の母集団に対する**位相平均**に等しい。"},{heading:"2. 状態数 Ω(E) と熱力学的重率 W(E)（第4回〜第5回）",body:"エネルギー $0 \\sim E$ の微視状態総数を $\\Omega(E)$ とすると、幅 $\\Delta E$ の微視状態数（**熱力学的重率**）は $W(E) = \\frac{d\\Omega(E)}{dE}\\Delta E$（$\\frac{d\\Omega}{dE}$ は状態密度）。<br/>・**量子調和振動子**（$N$ 個、エネルギー $E = M\\hbar\\omega$、ゼロ点エネルギー無視）：重複組合せ（$M$ 個の量子を $N-1$ 個の仕切りで分ける）より $W_N(M) = \\frac{(M+N-1)!}{M!(N-1)!}$。<br/>・**古典理想気体**（$N$ 粒子・体積 $V$）：不確定性原理 $\\Delta q \\cdot \\Delta p \\sim h$ より $6N$ 次元位相空間体積を $h^{3N}$ で割る。単位 $n$ 次元球体積 $C_n = \\frac{\\pi^{n/2}}{\\Gamma(n/2+1)}$ を使うと、$W(E) = \\frac{V^N}{N!}\\left(\\frac{2\\pi m}{h^2}\\right)^{3N/2}\\frac{1}{\\Gamma(3N/2)}E^{3N/2 - 1}\\Delta E$（**不可区別性のため $N!$ で割る**のが示量性の鍵！）。"},{heading:"3. スターリングの公式とボルツマンの関係式（第6回）",body:"$N \\gg 1$ で $\\ln N! \\approx N(\\ln N - 1) + \\frac{1}{2}\\ln(2\\pi N)$（本講義では主に **$\\ln N! \\approx N(\\ln N - 1)$**）。**ボルツマンの関係式 $S = k_B \\ln W(E)$** に適用すると：<br/>・**量子調和振動子**：$S = k_B N\\left[\\frac{E}{N\\hbar\\omega}\\ln\\left(1+\\frac{N\\hbar\\omega}{E}\\right) + \\ln\\left(1+\\frac{E}{N\\hbar\\omega}\\right)\\right]$。$\\frac{1}{T} = \\frac{\\partial S}{\\partial E}$ から（ゼロ点含む）$E = N\\hbar\\omega\\left(\\frac{1}{2} + \\frac{1}{e^{\\hbar\\omega/(k_B T)}-1}\\right)$。<br/>・**古典理想気体（ザックール-テトローデ式）**：$S = k_B N\\left[\\ln\\frac{V}{N} + \\frac{3}{2}\\ln\\left(\\frac{4\\pi m E}{3h^2 N}\\right) + \\frac{5}{2}\\right]$。$N!$ で割ったことで $S$ が $N$ に比例する示量量になる。"},{heading:"4. 結合系の熱平衡条件とギブスの定理（第6回）",body:"熱接触した2系（全エネルギー $E = E_1 + E_2$ 一定）の合成状態数 $W_{1+2}(E) = \\sum_{E_2} W_1(E-E_2)W_2(E_2)$ が最大となる条件 $\\frac{\\partial S_1}{\\partial E_1} = \\frac{\\partial S_2}{\\partial E_2}$ が熱平衡条件（温度の定義 $\\frac{1}{T} \\equiv \\frac{\\partial S}{\\partial E}$）を与える。<br/>系2が巨大な熱浴（$E_1 \\ll E_2$）のとき、系1がエネルギー $E_1$ をとる確率は **$P(E_1) \\propto W_1(E_1)e^{-E_1/(k_B T)}$（ギブスの定理・ボルツマン因子）** となる。"}]},{id:"unit-ensembles",chapter:"CHAPTER 04 · 第7回〜第8回（教科書 第3章）",category:"explanation",defaultOpen:!0,title:"3つの統計集団（小正準・正準・大正準集団）とゆらぎ",summary:"孤立系・閉鎖系（熱浴接触）・開放系（熱・粒子浴接触）に対応する3大アンサンブルの出現確率、分配関数・大分配関数、熱力学ポテンシャル、エネルギー＆粒子数ゆらぎを完全比較。",blocks:[{heading:"1. 3大統計集団（アンサンブル）の完全比較表（第7回〜第8回）",body:"同じマクロ条件を満たす $M$ 個のコピーを用意し、ラグランジュの未定係数法で状態数 $W$ の対数を最大化することで、3つの分布が統一的に導かれる。",table:{headers:["統計集団（アンサンブル）","固定変数 / 交換量","確率重み / 分配関数","直結する熱力学量・ゆらぎ"],rows:[["**小正準集団**<br/>（ミクロカノニカル）","$(E, V, N)$ 一定<br/>孤立系（交換なし）","等確率 $P = \\frac{1}{W(E)}$<br/>$n_j^* = \\frac{N}{Z_1}\\Delta_j e^{-\\beta \\varepsilon_j}$","$S = k_B \\ln W(E)$<br/>$\\frac{1}{T} = \\frac{\\partial S}{\\partial E} = k_B\\beta$"],["**正準集団**<br/>（カノニカル）","$(T, V, N)$ 一定<br/>エネルギー交換可","$p(E_j) = \\frac{g_j e^{-\\beta E_j}}{Z}$<br/>$Z = \\sum_j g_j e^{-\\beta E_j}$","$F = -k_B T\\ln Z$, $\\langle E \\rangle = -\\partial_\\beta \\ln Z$<br/>$C_V = k_B\\beta^2(\\langle E^2 \\rangle - \\langle E \\rangle^2)$"],["**大正準集団**<br/>（グランドカノニカル）","$(T, V, \\mu)$ 一定<br/>エネルギー・粒子交換可","$p(N_i, E_{ij}) = \\frac{g_{ij}e^{-\\beta(E_{ij}-\\mu N_i)}}{Z_G}$<br/>$Z_G = \\sum_{i,j} g_{ij}e^{-\\beta(E_{ij}-\\mu N_i)}$","$\\Omega = -pV = -k_B T\\ln Z_G$<br/>$\\langle N \\rangle = k_B T(\\partial_\\mu \\ln Z_G)_{V,T}$<br/>$(\\partial_\\mu \\langle N \\rangle)_{V,T} = \\beta(\\langle N^2 \\rangle - \\langle N \\rangle^2)$"]]}},{heading:"2. 状態和の分離と量子調和振動子（第7回）",body:"系が相互作用しない $N$ 個の同等な部分系からなるとき、全分配関数は $Z = Z_1^N$ と積に分解できる。角振動数 $\\omega$ の1次元量子調和振動子（$\\varepsilon_n = \\hbar\\omega(n + \\frac{1}{2})$）では等比級数より $Z_1 = \\frac{e^{-\\beta\\hbar\\omega/2}}{1 - e^{-\\beta\\hbar\\omega}}$。よって $N$ 個の系で $E = N\\hbar\\omega\\left(\\frac{1}{2} + \\frac{1}{e^{\\beta\\hbar\\omega}-1}\\right)$、$F = N\\hbar\\omega\\left[\\frac{1}{2} + \\frac{1}{\\beta\\hbar\\omega}\\ln(1 - e^{-\\beta\\hbar\\omega})\\right]$ が即座に求まる（小正準の結果と完全一致）。"},{heading:"3. 大正準集団とギブス-デュエムの関係式（第8回）",body:"未定係数 $\\gamma$ の意味を特定するため、$d\\ln Z_G = -\\langle E \\rangle d\\beta - \\langle N \\rangle d\\gamma$ と、オイラーの関係式 $G = E - TS + pV = N\\mu$ から導かれる**ギブス-デュエムの式** $Nd\\mu + SdT - Vdp = 0$（変形：$d(pV) = Nd\\mu + SdT + pdV$）を比較すると、**$\\gamma = -\\frac{\\mu}{k_B T} = -\\beta\\mu$** および **$\\ln Z_G = \\frac{pV}{k_B T} = -\\beta\\Omega$** が得られる。<br/>**グランドポテンシャル**：$\\Omega(T,V,\\mu) = F - \\mu N = -pV$、$d\\Omega = -SdT - pdV - Nd\\mu$。"}]},{id:"unit-applications",chapter:"CHAPTER 05 · 第9回〜第10回（教科書 第4章）",category:"explanation",title:"統計力学の応用：2原子分子回転比熱・固体比熱・格子欠陥・吸着",summary:"剛体回転子の低温・高温比熱（オイラー・マクローリン公式）、アインシュタイン/デバイ比熱の完全比較、フレンケル欠陥、ラングミューアの等温吸着式を整理。",blocks:[{heading:"1. 2原子分子気体の回転比熱（第9回 §4.1）",body:"重心まわりの慣性モーメント $I = m_A a_A^2 + m_B a_B^2$ をもつ剛体回転子のエネルギー固有値は $E_l = \\frac{\\hbar^2 l(l+1)}{2I}$（縮退度 $2l+1$）。1分子の分配関数は $Z_1 = \\sum_{l=0}^\\infty (2l+1)e^{-\\beta\\hbar^2 l(l+1)/(2I)}$。<br/>・**低温（$\\frac{\\beta\\hbar^2}{I} \\gg 1$）**：$l=0,1$ のみで $Z_1 \\approx 1 + 3e^{-\\beta\\hbar^2/I}$、$E \\approx 3N\\frac{\\hbar^2}{I}e^{-\\beta\\hbar^2/I}$、$C_V \\approx 3Nk_B\\left(\\frac{\\beta\\hbar^2}{I}\\right)^2 e^{-\\beta\\hbar^2/I} \\to 0$（回転自由度の凍結）。<br/>・**高温（$\\frac{\\beta\\hbar^2}{I} \\ll 1$）**：オイラー・マクローリンの総和公式で $\\sigma = \\frac{\\beta\\hbar^2}{2I}$ とおくと $Z_1 \\approx \\frac{1}{\\sigma} + \\frac{1}{3} + \\frac{\\sigma}{15}$。比熱は $C_V \\approx Nk_B\\left(1 + \\frac{\\beta^2\\hbar^4}{180 I^2}\\right) \\to Nk_B$（**回転自由度2 × $\\frac{1}{2}k_B$** の等分配則）。"},{heading:"2. 固体の格子振動比熱：アインシュタインモデル vs デバイモデル（第9回 §4.2）",body:"3次元固体の $N$ 原子は $3N$ 個の調和振動子モードをもつ。低温極限での振る舞いが実験との決定的な差を生む。",table:{headers:["項目","アインシュタインモデル","デバイモデル"],rows:[["状態密度 $g(\\omega)$","$3N\\delta(\\omega - \\omega_E)$（全モード単一振動数）","$\\frac{9N}{\\omega_D^3}\\omega^2$（$\\omega \\le \\omega_D$、縦波1＋横波2）"],["特性温度","$\\Theta_E = \\frac{\\hbar\\omega_E}{k_B}$","$\\Theta_D = \\frac{\\hbar\\omega_D}{k_B}$"],["定積比熱 $C_V$","$3Nk_B\\left(\\frac{\\Theta_E}{T}\\right)^2\\frac{e^{\\Theta_E/T}}{(e^{\\Theta_E/T}-1)^2}$","$3Nk_B\\left[4D\\left(\\frac{\\Theta_D}{T}\\right) - \\frac{3\\Theta_D/T}{e^{\\Theta_D/T}-1}\\right]$"],["高温極限（$T \\gg \\Theta$）","$3Nk_B = 3R$（デュロン・プティ則）","$3Nk_B = 3R$（$\\approx 1 - \\frac{1}{20}(\\Theta_D/T)^2$）"],["低温極限（$T \\ll \\Theta$）","$3Nk_B(\\Theta_E/T)^2 e^{-\\Theta_E/T}$（急減しすぎ）","$\\frac{12\\pi^4}{5}Nk_B\\left(\\frac{T}{\\Theta_D}\\right)^3 \\propto T^3$（実験と一致）"]]}},{heading:"3. 格子欠陥：フレンケル欠陥の平衡濃度（第10回 §4.3）",body:"原子が格子点から格子間位置（隙間）へ移る欠陥を**フレンケル欠陥**、表面へ抜けて空孔を作る欠陥を**ショットキー欠陥**という。格子点 $N$・隙間 $N'$ に $n$ 個の欠陥（生成エネルギー $n\\varepsilon$）ができる場合の状態数は $W_n = \\frac{N!}{(N-n)!n!}\\frac{N'!}{(N'-n)!n!}$。$F = n\\varepsilon - k_B T\\ln W_n$ を極小にする条件 $\\frac{\\partial F}{\\partial n} = 0$（$N, N' \\gg n$）より **$n \\cong \\sqrt{NN'}\\exp\\left(-\\frac{\\varepsilon}{2k_B T}\\right)$** が得られる（因子 $2$ に注意！）。"},{heading:"4. 気体分子の吸着：ラングミューアの等温吸着式（第10回 §4.4）",body:"固体表面の吸着中心 $N_0$ 個（各サイト最大1分子吸着、吸着エネルギー $-\\varepsilon$）に大正準集団を適用すると、大分配関数は二項定理より $Z_G = \\sum_{n=0}^{N_0} \\binom{N_0}{n}e^{\\beta(\\varepsilon+\\mu)n} = (1 + e^{\\beta(\\varepsilon+\\mu)})^{N_0}$。平均被覆率は $\\frac{\\langle n \\rangle}{N_0} = \\frac{1}{1 + e^{-\\beta(\\varepsilon+\\mu)}}$。理想気体の化学ポテンシャル $e^{\\beta\\mu} = \\frac{p}{k_B T}\\lambda_T^3$（熱的ド・ブロイ波長 $\\lambda_T = \\frac{h}{\\sqrt{2\\pi m k_B T}}$）を代入すると、**低温・高圧ほど吸着が進む**ラングミューア式が得られる。",formula:"$$\\frac{\\langle n \\rangle}{N_0} = \\frac{p}{p + \\frac{k_B T}{\\lambda_T^3}e^{-\\beta\\varepsilon}} \\quad \\text{（ラングミューアの等温吸着式）}$$"}]},{id:"unit-bose-fermi",chapter:"CHAPTER 06 · 第11回〜第12回前半（教科書 第5章）",category:"explanation",title:"ボース統計・フェルミ統計とパウリの排他原理",summary:"同種量子粒子の不可区別性と波動関数の対称性（ボース・フェルミ）、スレーター行列式、パウリの排他原理、小正準＆大正準集団による両分布の導出を整理。",blocks:[{heading:"1. 素粒子の統計性とパウリの排他原理（第11回 §5.1）",body:"同種の量子力学的粒子は区別できないため、2粒子の座標交換で観測量 $|\\psi|^2$ が変わらない条件 $\\psi(\\boldsymbol{r}_2, \\boldsymbol{r}_1) = e^{i\\theta}\\psi(\\boldsymbol{r}_1, \\boldsymbol{r}_2)$ を2回適用すると $(e^{i\\theta})^2 = 1 \\implies e^{i\\theta} = \\pm 1$ となる。<br/>・**対称波動関数（$+$）：ボース粒子（ボソン）**（光子フォトン・フォノン・$\\pi$ 中間子・$^4\\text{He}$ 等）。同じ1粒子状態を**何個でも占有できる**。<br/>・**反対称波動関数（$-$）：フェルミ粒子（フェルミオン）**（電子・陽子・中性子・$^3\\text{He}$ 等）。$N$ 粒子では**スレーター行列式**で表され、同じ状態に2粒子を入れると $\\psi_- = \\phi_\\alpha\\phi_\\alpha - \\phi_\\alpha\\phi_\\alpha = 0$ となるため、**1つの1粒子状態は最大1個しか占有できない（パウリの排他原理）**。"},{heading:"2. ボース分布とフェルミ分布の比較（第11回 §5.2〜第12回 §5.3）",body:"小正準集団でのラグランジュ未定係数法（$\\alpha = -\\frac{\\mu}{k_B T}, \\beta = \\frac{1}{k_B T}$）と、大正準集団の大分配関数 $Z_G = \\prod_j (1 \\mp e^{-\\beta(\\varepsilon_j - \\mu)})^{\\mp 1}$ からの導出 $\\langle n_j \\rangle = \\frac{\\partial \\Omega}{\\partial \\varepsilon_j}$ は完全に一致する。なお $\\beta(\\varepsilon_j - \\mu) \\gg 1$ の古典極限では両者とも**マクスウェル-ボルツマン統計** $\\langle n_j \\rangle \\approx e^{-\\beta(\\varepsilon_j - \\mu)}$ に帰着する。",table:{headers:["比較項目","ボース統計（ボソン）","フェルミ統計（フェルミオン）"],rows:[["波動関数の交換対称性","対称（$+$）：$\\psi(\\boldsymbol{r}_2,\\boldsymbol{r}_1)=+\\psi(\\boldsymbol{r}_1,\\boldsymbol{r}_2)$","反対称（$-$）：$\\psi(\\boldsymbol{r}_2,\\boldsymbol{r}_1)=-\\psi(\\boldsymbol{r}_1,\\boldsymbol{r}_2)$"],["1状態の占有数 $n_j$","$n_j = 0, 1, 2, \\dots, \\infty$","$n_j = 0, 1$（パウリの排他原理）"],["微視状態数 $W(\\{n_j\\})$","$\\prod_j \\frac{(n_j + \\Delta_j - 1)!}{n_j!(\\Delta_j - 1)!}$","$\\prod_j \\frac{\\Delta_j!}{n_j!(\\Delta_j - n_j)!}$"],["大分配関数 $Z_G$","$\\prod_j \\frac{1}{1 - e^{-\\beta(\\varepsilon_j - \\mu)}}$","$\\prod_j \\left(1 + e^{-\\beta(\\varepsilon_j - \\mu)}\\right)$"],["平均占有数 $\\langle n_j \\rangle$","$\\frac{1}{e^{\\beta(\\varepsilon_j - \\mu)} - 1}$","$\\frac{1}{e^{\\beta(\\varepsilon_j - \\mu)} + 1}$"]]}},{heading:"3. グランドポテンシャルとエントロピー（第12回 §5.3）",body:"グランドポテンシャルは $\\Omega = -\\frac{1}{\\beta}\\ln Z_G = \\pm\\frac{1}{\\beta}\\sum_j \\ln(1 \\mp e^{-\\beta(\\varepsilon_j - \\mu)})$（上: ボース, 下: フェルミ）。$S = -\\left(\\frac{\\partial \\Omega}{\\partial T}\\right)_{V,\\mu}$ を $\\langle n_j \\rangle$ で書き直すと **$S = -k_B\\sum_j\\left[\\langle n_j \\rangle\\ln\\langle n_j \\rangle \\mp (1 \\pm \\langle n_j \\rangle)\\ln(1 \\pm \\langle n_j \\rangle)\\right]$** と統一的に表せる。"}]},{id:"unit-quantum-gas",chapter:"CHAPTER 07 · 第12回後半〜第13回（教科書 §6.1〜§6.2）",category:"supplement",defaultOpen:!0,title:"理想量子気体：量子補正・フェルミ気体・金属 K 計算・低温比熱",summary:"k空間の状態密度、熱的ド・ブロイ波長 λ_T による量子補正（ボース引力・フェルミ斥力）、フェルミ波数・温度、金属カリウムの具体計算、低温電子比熱 C_V = γT を整理。",blocks:[{heading:"1. ボルツマン統計に対する量子補正（第12回後半 §6.1）",body:"1辺 $L$ の立方体（$V=L^3$）の周期的境界条件より波数は $\\frac{2\\pi}{L}$ の整数倍となり、スピン縮退度 $g$ を考慮すると $k$ 空間の単位体積あたり $\\frac{gV}{(2\\pi)^3}$ 個の状態が存在する。高温（$e^{\\beta\\mu} \\ll 1$）で展開して $E$ と $pV = \\frac{2}{3}E$ を求めると、熱的ド・ブロイ波長 **$\\lambda_T = \\frac{h}{\\sqrt{2\\pi m k_B T}}$** を用いた第1次量子補正が得られる。",formula:"$$pV = Nk_B T\\left(1 \\mp \\frac{1}{2^{5/2}}\\frac{N}{gV}\\lambda_T^3\\right), \\quad e^{\\beta\\mu} = \\frac{N}{gV}\\lambda_T^3$$"},{heading:"2. 量子補正の符号と古典近似の条件（第12回後半）",body:"・**ボース統計（$-$ 符号）**：見かけ上**引力**が働いたように振る舞い、圧力が古典理想気体より小さくなる（定圧では体積が小さい）。<br/>・**フェルミ統計（$+$ 符号）**：パウリの原理による見かけの**斥力**が働き、圧力・体積が大きくなる。<br/>・**古典極限の条件**：$e^{\\beta\\mu} = \\frac{N}{gV}\\lambda_T^3 \\ll 1 \\iff \\lambda_T \\ll \\left(\\frac{V}{N}\\right)^{1/3}$（粒子の平均間隔が熱的ド・ブロイ波長より十分大きい）。低温・高密度ほど量子効果が顕著になる。"},{heading:"3. 理想フェルミ気体の基本量と金属カリウム（K）数値例（第13回 §6.2）",body:"電子（スピン $s=\\frac{1}{2} \\implies g=2$）では $T=0\\text{ K}$ で $\\varepsilon \\lt \\mu_0$ が占有され、$\\varepsilon \\gt \\mu_0$ は空（**フェルミ球・フェルミ面**）。数密度 $n = \\frac{N}{V}$ に対し、フェルミ波数 $k_F = \\left(\\frac{6\\pi^2 n}{g}\\right)^{1/3} = (3\\pi^2 n)^{1/3}$、フェルミ速度 $v_F = \\frac{\\hbar k_F}{m}$、フェルミエネルギー $\\mu_0 = \\varepsilon_F = \\frac{\\hbar^2 k_F^2}{2m} = k_B T_F$。<br/>・**金属 K の計算例（電卓計算演習に最適！）**：BCC 格子（格子定数 $0.533\\text{ nm}$, 単位格子内2原子）より $n = \\frac{2}{(0.533\\times 10^{-9})^3} \\approx 1.32\\times 10^{28}\\text{ m}^{-3}$。<br/>　→ $k_F = 7.31\\times 10^9\\text{ m}^{-1}$、$v_F = 8.47\\times 10^5\\text{ m/s}$、$\\mu_0 = 3.27\\times 10^{-19}\\text{ J} = \\mathbf{2.04\\text{ eV}}$、$T_F = \\mathbf{2.37\\times 10^4\\text{ K}}$。"},{heading:"4. 低温電子比熱・熱的有効質量・化学ポテンシャルの温度変化（第13回 §6.2）",body:"ゾンマーフェルト展開により低温（$T \\ll T_F$）で $C_V = \\gamma T$（電子比熱係数 $\\gamma = \\frac{\\pi^2 N k_B^2}{2\\mu_0} = \\frac{g k_B^2 m k_F V}{6\\hbar^2}$）。また $e^{\\beta\\mu} \\sim \\frac{4}{3\\sqrt{\\pi}}\\left(\\frac{T_F}{T}\\right)^{3/2}$ となるため、$T_F$ は**縮退温度**とも呼ばれる。<br/>・**金属 K の $\\gamma$（1 mol あたり）**：自由電子値 $\\gamma_{\\text{free}} = 1.73\\times 10^{-3}\\text{ J mol}^{-1}\\text{K}^{-2}$ に対し実験値 $\\gamma_{\\text{exp}} = 2.08\\times 10^{-3}\\text{ J mol}^{-1}\\text{K}^{-2}$。比 **$\\frac{\\gamma_{\\text{exp}}}{\\gamma_{\\text{free}}} = \\frac{m_{\\text{th}}}{m} = 1.20$**（**熱的有効質量**。差異の原因は①結晶格子の周期ポテンシャル、②電子-フォノン相互作用、③電子間相互作用。重い電子系では約1000倍に達するものもある）。",formula:"$$\\mu \\approx \\mu_0\\left[1 - \\frac{\\pi^2}{12}\\left(\\frac{T}{T_F}\\right)^2\\right], \\quad E \\approx \\frac{3}{5}N\\mu_0\\left[1 + \\frac{5\\pi^2}{12}\\left(\\frac{T}{T_F}\\right)^2\\right]$$"}]}],exercises:[{id:"past-2019",set:"★ 過去問（2019年11月7日 1限・常盤和靖 先生・試験60分・全3大問）",items:[{no:"過去問 大問1",badge:"用語・基本式（一問一答・確実な得点源）",question:"以下の内容に関係する用語や式を記入しなさい。<br/>(1) 系が運動するとき、ある物理量の熱平衡状態における観測値について「一つの系の長い時間にわたる平均（長時間平均）は位相空間における母集団に対する平均（位相平均）に等しい」という考え方。<br/>(2) エントロピー $S$ は熱力学的重率 $W(E)$ を用いてどのような式で表されるか。（ボルツマンの関係式）<br/>(3) 固体の格子振動比熱に対するデバイモデルによると、デバイ温度より十分に低温における比熱はどのような温度依存性を示すか。<br/>(4) 素粒子に関して、同等な2つの粒子の波動関数は座標の入れ替えに対して不変であるもの（対称）と、符号を交換して不変であるもの（反対称）が存在する。これらの粒子はそれぞれなんというか。<br/>(5) (4)で反対称な粒子は、同じ状態をただ1個の粒子しか占有することができない。この原理を何というか。",hint:"いずれも講義4・6・9・11回目の最基本キーワード。数式は自然対数（$\\ln$ または $\\log$）で書く。",solution:"(1) **エルゴード仮説**<br/>(2) **$S = k_B \\ln W(E)$**（または $S = k_B \\log W(E)$）<br/>(3) **$T^3$ に比例する（$C_V \\propto T^3$、デバイの $T^3$ 則）**<br/>(4) 対称：**ボース粒子（ボソン）**、反対称：**フェルミ粒子（フェルミオン）**<br/>(5) **パウリの原理（パウリの排他原理）**"},{no:"過去問 大問2",badge:"熱力学関係式・実在気体＆理想気体",question:"ある体系の内部エネルギーを $U$、温度を $T$、体積を $V$、圧力を $p$、エントロピーを $S$ として以下の問いに答えなさい。<br/>(1) 次の関係が成り立つことを証明しなさい。$$\\left(\\frac{\\partial U}{\\partial V}\\right)_T = T\\left(\\frac{\\partial p}{\\partial T}\\right)_V - p$$<br/>(2) 1モルの気体の状態方程式が $\\dfrac{pV}{RT} = 1 + \\dfrac{b}{V} - \\dfrac{a}{RVT}$ で与えられるとして $\\left(\\dfrac{\\partial U}{\\partial V}\\right)_T$ を計算しなさい。ただし $a, b, R$ は定数である。<br/>(3) (2)の特別な場合として、理想気体の状態方程式が成り立つとき、内部エネルギーは $T$ だけの関数で $V$ には依存しないことを示しなさい。",hint:"(1) $F = U - TS$ の全微分からマクスウェルの関係式 $\\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial p}{\\partial T}\\right)_V$ を導く。(2) $p$ について解いてから $T$ で偏微分する。(3) $a = b = 0$ を代入。",solution:"(1) 熱力学第1法則 $dU = TdS - pdV$ と $F = U - TS$ より $dF = -SdT - pdV$。完全微分の条件より $\\left(\\dfrac{\\partial S}{\\partial V}\\right)_T = \\left(\\dfrac{\\partial p}{\\partial T}\\right)_V$。一方 $dS = \\left(\\dfrac{\\partial S}{\\partial T}\\right)_V dT + \\left(\\dfrac{\\partial S}{\\partial V}\\right)_T dV$ を $dU$ に代入して $dV$ の係数を比較（$T$ 一定で $V$ 偏微分）すると、$$\\left(\\frac{\\partial U}{\\partial V}\\right)_T = T\\left(\\frac{\\partial S}{\\partial V}\\right)_T - p = T\\left(\\frac{\\partial p}{\\partial T}\\right)_V - p$$<br/>(2) 与式を $p$ について解くと $p = \\dfrac{RT}{V} + \\dfrac{bRT}{V^2} - \\dfrac{a}{V^2}$。$V$ 一定で $T$ 偏微分すると $\\left(\\dfrac{\\partial p}{\\partial T}\\right)_V = \\dfrac{R}{V} + \\dfrac{bR}{V^2}$。(1)に代入して $$\\left(\\frac{\\partial U}{\\partial V}\\right)_T = T\\left(\\frac{R}{V} + \\frac{bR}{V^2}\\right) - \\left(\\frac{RT}{V} + \\frac{bRT}{V^2} - \\frac{a}{V^2}\\right) = \\mathbf{\\frac{a}{V^2}}$$<br/>(3) 理想気体は $a = 0, b = 0$ の特別な場合なので $\\left(\\dfrac{\\partial U}{\\partial V}\\right)_T = 0$。よって内部エネルギー $U$ は体積 $V$ に依存せず、温度 $T$ のみの関数である。"},{no:"過去問 大問3",badge:"カノニカル集団の分配関数 Z",question:"以下の問いに答えなさい。<br/>(1) 温度 $T$ を持つ外界（熱浴）と接している系がある。系の平均エネルギーを $\\langle E \\rangle$ とするとカノニカル集団の分配関数 $Z$ を用いて $\\langle E \\rangle = -\\dfrac{\\partial \\ln Z}{\\partial \\beta}\\;\\left(\\beta = \\dfrac{1}{k_B T}\\right)$ となることを示せ。<br/>(2) カノニカル集団の分配関数 $Z$ を用いて圧力 $p$ は $p = k_B T\\left(\\dfrac{\\partial \\ln Z}{\\partial V}\\right)_{N,T}$ となることを示しなさい。",hint:"(1) $Z = \\sum_j e^{-\\beta E_j}$ の対数を $\\beta$ で偏微分する。(2) $F = -k_B T\\ln Z$ と $p = -\\left(\\frac{\\partial F}{\\partial V}\\right)_{N,T}$ を使う。",solution:"(1) カノニカル集団の分配関数 $Z = \\sum_j e^{-\\beta E_j}$ に対し、対数 $\\ln Z$ を $\\beta$ で偏微分すると $$-\\frac{\\partial \\ln Z}{\\partial \\beta} = -\\frac{1}{Z}\\frac{\\partial Z}{\\partial \\beta} = -\\frac{1}{Z}\\sum_j (-E_j)e^{-\\beta E_j} = \\sum_j E_j\\frac{e^{-\\beta E_j}}{Z} = \\langle E \\rangle$$<br/>(2) ヘルムホルツの自由エネルギーは $F = -k_B T\\ln Z$。また $dF = -SdT - pdV$（$N$ 一定）より $p = -\\left(\\dfrac{\\partial F}{\\partial V}\\right)_{N,T}$ が成り立つ。したがって $T, N$ 一定のとき、$$p = -\\left(\\frac{\\partial (-k_B T\\ln Z)}{\\partial V}\\right)_{N,T} = \\mathbf{k_B T\\left(\\frac{\\partial \\ln Z}{\\partial V}\\right)_{N,T}}$$"}]},{id:"report-1",set:"★ レポート1 課題・公式解答例（2026/11/30・全5題）",items:[{no:"レポート 問1",badge:"熱力学関係式 ＆ Cp − Cv",question:"(i) 熱力学の基本関係式 $dU = TdS - pdV$ から Maxwell の関係式を使うと $\\left(\\dfrac{\\partial U}{\\partial V}\\right)_T = T\\left(\\dfrac{\\partial p}{\\partial T}\\right)_V - p$ となることを説明しなさい。<br/>(ii) (i)の結果を用いて $C_p - C_V = T\\left(\\dfrac{\\partial p}{\\partial T}\\right)_V\\left(\\dfrac{\\partial V}{\\partial T}\\right)_p$ を証明しなさい。",hint:"$dS$ を $(T,V)$ で展開する方法でも、$F=U-TS$ を使う方法でも導ける。(ii) は $d'Q = C_V dT + [(\\partial U/\\partial V)_T + p]dV$ を圧力一定で $T$ 微分する。",solution:"(i) $dS = \\dfrac{dU+pdV}{T} = \\dfrac{1}{T}\\left(\\dfrac{\\partial U}{\\partial T}\\right)_V dT + \\dfrac{1}{T}\\left[\\left(\\dfrac{\\partial U}{\\partial V}\\right)_T + p\\right] dV$。一方 $dS = \\left(\\dfrac{\\partial S}{\\partial T}\\right)_V dT + \\left(\\dfrac{\\partial S}{\\partial V}\\right)_T dV$ と比較して $\\left(\\dfrac{\\partial U}{\\partial V}\\right)_T = T\\left(\\dfrac{\\partial S}{\\partial V}\\right)_T - p$。Maxwell の関係式 $\\left(\\dfrac{\\partial S}{\\partial V}\\right)_T = \\left(\\dfrac{\\partial p}{\\partial T}\\right)_V$ より **$\\left(\\dfrac{\\partial U}{\\partial V}\\right)_T = T\\left(\\dfrac{\\partial p}{\\partial T}\\right)_V - p$**。<br/>(ii) $d'Q = C_V dT + \\left[\\left(\\dfrac{\\partial U}{\\partial V}\\right)_T + p\\right] dV$ より、定圧条件で $C_p = C_V + \\left[\\left(\\dfrac{\\partial U}{\\partial V}\\right)_T + p\\right]\\left(\\dfrac{\\partial V}{\\partial T}\\right)_p$。(i)を代入して **$C_p - C_V = T\\left(\\dfrac{\\partial p}{\\partial T}\\right)_V\\left(\\dfrac{\\partial V}{\\partial T}\\right)_p$**。"},{no:"レポート 問2",badge:"プランク振動子（Z1, Z, F, S, E, Cv）",question:"黒体輻射を記述するプランク振動子のエネルギー固有値は $\\varepsilon_n = n\\hbar\\omega\\;(n=0,1,2,3,\\dots)$ で与えられる。温度 $T$ の熱浴に接する互いに相互作用しない $N$ 個の振動子について、(1) 1振動子の状態和 $Z_1$、(2) 全体の分配関数 $Z$、(3) 自由エネルギー $F$、(4) エントロピー $S$・エネルギー $E$・定積比熱 $C_V$ を求めよ。",hint:"等比級数 $\\sum_{n=0}^\\infty r^n = \\frac{1}{1-r}$ を使い、$Z = Z_1^N$、$F = -k_B T\\ln Z$ から順次微分する。",solution:"(1) $Z_1 = \\sum_{n=0}^\\infty e^{-\\beta n\\hbar\\omega} = \\mathbf{\\dfrac{1}{1 - e^{-\\beta\\hbar\\omega}}}$<br/>(2) 区別できるので $Z = Z_1^N = \\mathbf{(1 - e^{-\\beta\\hbar\\omega})^{-N}}$<br/>(3) $F = -k_B T\\ln Z = \\mathbf{Nk_B T\\ln(1 - e^{-\\beta\\hbar\\omega})}$<br/>(4)<br/>・$S = -\\left(\\dfrac{\\partial F}{\\partial T}\\right)_V = \\mathbf{-Nk_B\\ln(1 - e^{-\\beta\\hbar\\omega}) + \\dfrac{N\\hbar\\omega}{T(e^{\\beta\\hbar\\omega}-1)}}$<br/>・$E = -\\dfrac{\\partial \\ln Z}{\\partial \\beta} = \\mathbf{\\dfrac{N\\hbar\\omega}{e^{\\beta\\hbar\\omega}-1}}$<br/>・$C_V = -k_B\\beta^2\\left(\\dfrac{\\partial E}{\\partial \\beta}\\right)_V = \\mathbf{Nk_B\\dfrac{(\\beta\\hbar\\omega)^2 e^{\\beta\\hbar\\omega}}{(e^{\\beta\\hbar\\omega}-1)^2}}$"},{no:"レポート 問3",badge:"アインシュタインモデルのエントロピー",question:"アインシュタインモデルにおけるエントロピーが $$S = 3Nk_B\\left[\\frac{\\Theta_E/T}{e^{\\Theta_E/T}-1} - \\ln\\left(1 - e^{-\\Theta_E/T}\\right)\\right]$$ で表されることを示しなさい（$\\Theta_E$ はアインシュタイン温度）。",hint:"$3N$ 個の1次元調和振動子（$\\varepsilon_n = \\hbar\\omega_E(n + \\frac{1}{2})$、$k_B\\Theta_E = \\hbar\\omega_E$）について $F$ と $E$ を求め、$S = \\frac{E - F}{T}$ に代入する。",solution:"$Z_1 = \\dfrac{e^{-\\beta\\hbar\\omega_E/2}}{1 - e^{-\\beta\\hbar\\omega_E}}$、$Z = Z_1^{3N}$ より $F = 3N\\hbar\\omega_E\\left[\\frac{1}{2} + \\frac{1}{\\beta\\hbar\\omega_E}\\ln(1 - e^{-\\beta\\hbar\\omega_E})\\right]$、$E = 3N\\hbar\\omega_E\\left(\\frac{1}{2} + \\frac{1}{e^{\\beta\\hbar\\omega_E}-1}\\right)$。$S = \\dfrac{E - F}{T}$ を計算すると零点エネルギー項 $\\frac{1}{2}$ が相殺され、$\\beta\\hbar\\omega_E = \\dfrac{\\Theta_E}{T}$ を代入して $$S = \\frac{3N\\hbar\\omega_E}{T}\\left[\\frac{1}{e^{\\beta\\hbar\\omega_E}-1} - \\frac{k_B T}{\\hbar\\omega_E}\\ln(1 - e^{-\\beta\\hbar\\omega_E})\\right] = \\mathbf{3Nk_B\\left[\\frac{\\Theta_E/T}{e^{\\Theta_E/T}-1} - \\ln\\left(1 - e^{-\\Theta_E/T}\\right)\\right]}$$"},{no:"レポート 問4",badge:"1次元ゴム高分子鎖（エントロピー弾性）",question:"長さ $a$ の棒状セグメント $N$ 個（$N \\gg 1$）が右または左を向いて1次元に連結した高分子鎖の始点から終点までの変位を $x$ とする。(1) セグメント配置数 $W$ とエントロピー $S$ を求めよ。(2) 温度 $T$ 一定で変位を $x$ に保つために外部から加える力 $f$ と、$\\frac{x}{Na} \\ll 1$ のときのばね定数を求めよ（内部エネルギー $U$ は $x$ に依存しない）。",hint:"右向き $N_+$、左向き $N_-$ とすると $N_+ + N_- = N$, $a(N_+ - N_-) = x$。$W = \\frac{N!}{N_+! N_-!}$ にスターリングの公式を使う。(2) は $f = \\left(\\frac{\\partial F}{\\partial x}\\right)_T = -T\\left(\\frac{\\partial S}{\\partial x}\\right)_T$。",solution:"(1) $N_+ = \\dfrac{N + x/a}{2},\\; N_- = \\dfrac{N - x/a}{2}$ より $W = \\dfrac{N!}{N_+! N_-!}$。スターリングの公式を適用して整理すると $$S = \\mathbf{\\frac{Nk_B}{2}\\left[2\\ln 2 - \\left(1+\\frac{x}{Na}\\right)\\ln\\left(1+\\frac{x}{Na}\\right) - \\left(1-\\frac{x}{Na}\\right)\\ln\\left(1-\\frac{x}{Na}\\right)\\right]}$$<br/>(2) $dF = -SdT + fdx$ と $\\left(\\dfrac{\\partial U}{\\partial x}\\right)_T = 0$ より $$f = -T\\left(\\frac{\\partial S}{\\partial x}\\right)_T = \\mathbf{\\frac{k_B T}{2a}\\ln\\frac{1 + x/(Na)}{1 - x/(Na)}}$$ $\\dfrac{x}{Na} \\ll 1$ で $\\ln(1\\pm u) \\approx \\pm u$ を用いるとゴムが引き戻す力 $f' = -f \\approx -\\dfrac{k_B T}{Na^2}x$。したがってばね定数は **$\\dfrac{k_B T}{Na^2}$**（温度 $T$ に比例するエントロピー弾性）。"},{no:"レポート 問5",badge:"古典理想気体の位相空間分配関数（全7小問）",question:"体積 $V$・質量 $m$・粒子数 $N$ の古典理想気体について、(1) 位相空間積分による $Z(\\beta, V) = \\frac{1}{N!h^{3N}}\\int e^{-\\beta E(\\boldsymbol{q},\\boldsymbol{p})}d\\boldsymbol{q}d\\boldsymbol{p}$ の導出と $1/N!$ の理由、(2) 位置積分、(3) 運動量積分、(4) スターリングの公式による $Z$、(5) 内部エネルギー $U$、(6) 定積モル比熱 $C_V$ と等分配則、(7) 状態方程式 $pV = Nk_B T$ を示しなさい。",hint:"運動量積分はガウス積分の $3N$ 乗。$Z \\simeq \\left(\\frac{2\\pi m}{\\beta h^2}\\right)^{3N/2}\\left(\\frac{eV}{N}\\right)^N$ の対数を $\\beta$ および $V$ で偏微分する。",solution:"(1) 1微視状態の位相空間体積は $h^{3N}$。同種粒子は区別できないため、$N$ 粒子の順列入れ替え **$N!$ 通りの重複**を除く目的で $N!$ で割り $Z(\\beta,V) = \\dfrac{1}{N!h^{3N}}\\int e^{-\\beta E(\\boldsymbol{q},\\boldsymbol{p})}d\\boldsymbol{q}d\\boldsymbol{p}$。<br/>(2) $E = K(\\boldsymbol{p}) = \\sum_{j=1}^N \\frac{1}{2m}(p_{xj}^2+p_{yj}^2+p_{zj}^2)$ は $\\boldsymbol{q}$ に依らないので積に分離でき、位置積分は $\\int d\\boldsymbol{q} = V^N$。<br/>(3) ガウス積分 $\\int_{-\\infty}^\\infty e^{-\\frac{\\beta}{2m}p^2}dp = \\sqrt{\\frac{2\\pi m}{\\beta}}$ の $3N$ 乗より $\\int e^{-\\beta K(\\boldsymbol{p})}d\\boldsymbol{p} = \\left(\\dfrac{2\\pi m}{\\beta}\\right)^{3N/2}$。<br/>(4) $N! \\simeq (N/e)^N$ より $$Z(\\beta,V) \\simeq \\mathbf{\\left(\\frac{2\\pi m}{\\beta h^2}\\right)^{3N/2}\\left(\\frac{eV}{N}\\right)^N}$$<br/>(5) $\\ln Z \\simeq \\frac{3N}{2}\\ln\\left(\\frac{2\\pi m}{\\beta h^2}\\right) + N\\ln\\left(\\frac{eV}{N}\\right)$ より $U = -\\left(\\dfrac{\\partial \\ln Z}{\\partial \\beta}\\right)_{V,N} = \\dfrac{3N}{2\\beta} = \\mathbf{\\dfrac{3}{2}Nk_B T = \\dfrac{3}{2}nRT}$。<br/>(6) $C_V = \\frac{1}{n}\\left(\\dfrac{\\partial U}{\\partial T}\\right)_{V,N} = \\mathbf{\\dfrac{3}{2}R}$。1粒子あたり $\\langle \\varepsilon \\rangle = \\frac{3}{2}k_B T$ で、$x,y,z$ の3自由度それぞれに $\\frac{1}{2}k_B T$ が配分される等分配則に一致。<br/>(7) $p = k_B T\\left(\\dfrac{\\partial \\ln Z}{\\partial V}\\right)_{T,N} = k_B T\\cdot\\dfrac{N}{V} \\implies \\mathbf{pV = Nk_B T = nRT}$。"}]}],quiz:{kicker:"INTERACTIVE 4-CHOICE DRILL — ALL 13 LECTURES & PAST EXAM",heading:"エレクトロニクスの基礎2 理解度チェック 4択問題（全20問）",lead:"過去問・レポート・全13回の講義内容から頻出ポイントを厳選した20問です。カテゴリ絞り込みと不正解レビュー機能で試験前の総仕上げに活用してください。",items:[{id:"elec2-q01",no:"Q01",category:"thermo-principle",categoryLabel:"熱力学・統計力学の原理",lecture:"第1回・第2回",tag:"状態量",question:"熱力学における**示強性変数**（物質の量に依存しない変数）のみを組み合わせたものはどれか。",options:["温度 $T$、圧力 $p$、化学ポテンシャル $\\mu$","体積 $V$、内部エネルギー $U$、エントロピー $S$","温度 $T$、体積 $V$、エンタルピー $H$","圧力 $p$、粒子数 $N$、ギブスの自由エネルギー $G$"],answer:0,explanation:"物質の量に比例する量（$V, U, S, H, G, N$）が**示量性変数**、量に依存しない量（$T, p, \\mu$）が**示強性変数**です。"},{id:"elec2-q02",no:"Q02",category:"thermo-principle",categoryLabel:"熱力学・統計力学の原理",lecture:"第2回 / 過去問大問2",tag:"マクスウェル",question:"ヘルムホルツの自由エネルギー $F(T,V) = U - TS$ の完全微分性（$dF = -SdT - pdV$）から直接導かれるマクスウェルの関係式はどれか。",options:["$\\left(\\dfrac{\\partial T}{\\partial V}\\right)_S = -\\left(\\dfrac{\\partial p}{\\partial S}\\right)_V$","$\\left(\\dfrac{\\partial S}{\\partial V}\\right)_T = \\left(\\dfrac{\\partial p}{\\partial T}\\right)_V$","$\\left(\\dfrac{\\partial S}{\\partial p}\\right)_T = -\\left(\\dfrac{\\partial V}{\\partial T}\\right)_p$","$\\left(\\dfrac{\\partial T}{\\partial p}\\right)_S = \\left(\\dfrac{\\partial V}{\\partial S}\\right)_p$"],answer:1,explanation:"$dF = -SdT - pdV$ より $\\frac{\\partial^2 F}{\\partial V\\partial T} = -\\left(\\frac{\\partial S}{\\partial V}\\right)_T$、$\\frac{\\partial^2 F}{\\partial T\\partial V} = -\\left(\\frac{\\partial p}{\\partial T}\\right)_V$ となり、符号が打ち消し合って $\\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial p}{\\partial T}\\right)_V$ が得られます。"},{id:"elec2-q03",no:"Q03",category:"thermo-principle",categoryLabel:"熱力学・統計力学の原理",lecture:"第4回 / 過去問大問1",tag:"過去問必出",question:"「一つの系の長時間にわたる平均（長時間平均）は、位相空間における母集団に対する平均（位相平均）に等しい」という考え方を何というか。",options:["等確率の原理","エネルギー等分配則","エルゴード仮説","ギブスの定理"],answer:2,explanation:"2019年度過去問 大問1(1) のそのままの出題です。熱平衡状態での時間平均＝位相平均とする考え方が**エルゴード仮説**です。"},{id:"elec2-q04",no:"Q04",category:"thermo-principle",categoryLabel:"熱力学・統計力学の原理",lecture:"第5回・第6回",tag:"熱力学的重率",question:"古典理想気体（$N$ 粒子・体積 $V$）の熱力学的重率 $W(E)$ を計算する際、$6N$ 次元位相空間体積を $h^{3N}$ で割るだけでなく、さらに **$N!$ で割る理由**として正しいものはどれか。",options:["エネルギーのゼロ点振動を差し引くため","ハイゼンベルクの不確定性原理 $\\Delta q\\Delta p \\sim h$ を満たすため","粒子間のファンデルワールス引力を補正するため","同種粒子は区別できず、順列の入れ替え $N!$ 通りの重複を除くため（エントロピーの示量性を保証する）"],answer:3,explanation:"レポート1 問5(1) でも問われる重要ポイントです。$N!$ で割らないと $S$ が $N$ に比例する示量量になりません（ギブスのパラドックス解消）。"},{id:"elec2-q05",no:"Q05",category:"thermo-principle",categoryLabel:"熱力学・統計力学の原理",lecture:"第3回",tag:"ゆらぎと比熱",question:"マクスウェル-ボルツマンのエネルギー分布に従う理想気体分子1個あたりの運動エネルギー平均 $\\langle \\varepsilon \\rangle$ と分散 $\\langle \\varepsilon^2 \\rangle - \\langle \\varepsilon \\rangle^2$ の正しい組み合わせはどれか。",options:["$\\langle \\varepsilon \\rangle = \\dfrac{3}{2}k_B T$, $\\langle \\varepsilon^2 \\rangle - \\langle \\varepsilon \\rangle^2 = \\dfrac{3}{2}(k_B T)^2$","$\\langle \\varepsilon \\rangle = \\dfrac{3}{2}k_B T$, $\\langle \\varepsilon^2 \\rangle - \\langle \\varepsilon \\rangle^2 = \\dfrac{15}{4}(k_B T)^2$","$\\langle \\varepsilon \\rangle = \\dfrac{1}{2}k_B T$, $\\langle \\varepsilon^2 \\rangle - \\langle \\varepsilon \\rangle^2 = \\dfrac{1}{2}(k_B T)^2$","$\\langle \\varepsilon \\rangle = 3k_B T$, $\\langle \\varepsilon^2 \\rangle - \\langle \\varepsilon \\rangle^2 = 3(k_B T)^2$"],answer:0,explanation:"$\\langle \\varepsilon^2 \\rangle = \\frac{15}{4}(k_B T)^2$ なので、分散は $\\left(\\frac{15}{4} - \\frac{9}{4}\\right)(k_B T)^2 = \\frac{3}{2}(k_B T)^2$。また $c_V = \\frac{1}{k_B T^2}(\\langle \\varepsilon^2 \\rangle - \\langle \\varepsilon \\rangle^2) = \\frac{3}{2}k_B$ となります。"},{id:"elec2-q06",no:"Q06",category:"ensembles",categoryLabel:"統計集団の方法",lecture:"第7回・第8回",tag:"3大集団比較",question:"「温度 $T$、体積 $V$、化学ポテンシャル $\\mu$」が固定され、熱浴と**エネルギーおよび粒子**のやり取りが可能な系を扱う統計集団はどれか。",options:["小正準集団（ミクロカノニカル）","大正準集団（グランドカノニカル）","正準集団（カノニカル）","マクスウェル集団"],answer:1,explanation:"小正準は $(E,V,N)$ 一定、正準は $(T,V,N)$ 一定（エネルギー交換）、**大正準は $(T,V,\\mu)$ 一定（エネルギー＋粒子交換）**です。"},{id:"elec2-q07",no:"Q07",category:"ensembles",categoryLabel:"統計集団の方法",lecture:"第7回 / 過去問大問3",tag:"分配関数Z",question:"カノニカル集団の分配関数 $Z$（$\\beta = \\frac{1}{k_B T}$）と自由エネルギー $F$・平均エネルギー $\\langle E \\rangle$・圧力 $p$ の関係式として**誤っているもの**はどれか。",options:["$F = -k_B T \\ln Z$","$\\langle E \\rangle = -\\left(\\dfrac{\\partial \\ln Z}{\\partial \\beta}\\right)_{V,N}$","$p = -k_B T\\left(\\dfrac{\\partial \\ln Z}{\\partial V}\\right)_{N,T}$","$C_V = k_B \\beta^2\\left(\\langle E^2 \\rangle - \\langle E \\rangle^2\\right)$"],answer:2,explanation:"$p = -\\left(\\frac{\\partial F}{\\partial V}\\right)_{N,T}$ と $F = -k_B T\\ln Z$ のマイナス同士が打ち消し合うため、正しくは **$p = +k_B T\\left(\\frac{\\partial \\ln Z}{\\partial V}\\right)_{N,T}$** です。"},{id:"elec2-q08",no:"Q08",category:"ensembles",categoryLabel:"統計集団の方法",lecture:"第7回",tag:"調和振動子",question:"固有エネルギー $\\varepsilon_n = \\hbar\\omega\\left(n + \\frac{1}{2}\\right)\\;(n=0,1,2,\\dots)$ をもつ1次元量子調和振動子1個の状態和 $Z_1$ として正しいものはどれか。",options:["$Z_1 = \\dfrac{1}{1 + e^{-\\beta\\hbar\\omega}}$","$Z_1 = \\dfrac{e^{+\\beta\\hbar\\omega/2}}{1 - e^{-\\beta\\hbar\\omega}}$","$Z_1 = \\dfrac{1}{1 - e^{-\\beta\\hbar\\omega}}$","$Z_1 = \\dfrac{e^{-\\beta\\hbar\\omega/2}}{1 - e^{-\\beta\\hbar\\omega}}$"],answer:3,explanation:"ゼロ点エネルギー $\\frac{1}{2}\\hbar\\omega$ を含む場合は分子に $e^{-\\beta\\hbar\\omega/2}$ が掛かります（ゼロ点を0としたプランク振動子なら $\\frac{1}{1-e^{-\\beta\\hbar\\omega}}$）。"},{id:"elec2-q09",no:"Q09",category:"ensembles",categoryLabel:"統計集団の方法",lecture:"第8回",tag:"大正準集団",question:"大正準集団において、大分配関数 $Z_G$ とグランドポテンシャル $\\Omega = F - \\mu N = -pV$、平均粒子数 $\\langle N \\rangle$ の関係式として正しいものはどれか。",options:["$\\ln Z_G = \\dfrac{pV}{k_B T} = -\\beta\\Omega$, $\\langle N \\rangle = k_B T\\left(\\dfrac{\\partial \\ln Z_G}{\\partial \\mu}\\right)_{V,T}$","$\\ln Z_G = -\\dfrac{pV}{k_B T} = \\beta\\Omega$, $\\langle N \\rangle = -k_B T\\left(\\dfrac{\\partial \\ln Z_G}{\\partial \\mu}\\right)_{V,T}$","$Z_G = -k_B T \\Omega$, $\\langle N \\rangle = \\left(\\dfrac{\\partial \\Omega}{\\partial \\mu}\\right)_{V,T}$","$\\ln Z_G = \\dfrac{G}{k_B T}$, $\\langle N \\rangle = \\beta\\left(\\dfrac{\\partial \\ln Z_G}{\\partial \\mu}\\right)_{V,T}$"],answer:0,explanation:"$Z_G = e^{-\\beta\\Omega}$ より $\\ln Z_G = -\\beta\\Omega = \\frac{pV}{k_B T}$。また $\\langle N \\rangle = -\\left(\\frac{\\partial \\Omega}{\\partial \\mu}\\right)_{V,T} = k_B T\\left(\\frac{\\partial \\ln Z_G}{\\partial \\mu}\\right)_{V,T}$ です。"},{id:"elec2-q10",no:"Q10",category:"ensembles",categoryLabel:"統計集団の方法",lecture:"レポート問4",tag:"ゴム弾性",question:"レポート1 問4 の1次元ゴム高分子鎖モデル（セグメント長 $a$、総数 $N$、温度 $T$、内部エネルギーは変位 $x$ に依存しない）において、$\\frac{x}{Na} \\ll 1$ でのばね定数はいくらか。",options:["$\\dfrac{Na^2}{k_B T}$","$\\dfrac{k_B T}{Na^2}$","$\\dfrac{2k_B T}{Na^2}$","$\\dfrac{k_B T}{2a}$"],answer:1,explanation:"張力は $f = \\frac{k_B T}{2a}\\ln\\frac{1+x/(Na)}{1-x/(Na)}$。$\\frac{x}{Na} \\ll 1$ では $f \\approx \\frac{k_B T}{Na^2}x$ となるため、ばね定数は $\\frac{k_B T}{Na^2}$（温度上昇で硬くなるエントロピー弾性）です。"},{id:"elec2-q11",no:"Q11",category:"applications",categoryLabel:"統計力学の応用",lecture:"第9回 §4.1",tag:"2原子分子回転",question:"2原子分子気体の回転運動による定積比熱 $C_V$ の**高温極限**（$\\frac{\\beta\\hbar^2}{I} \\ll 1$）の値として正しいものはどれか。",options:["$\\dfrac{1}{2}Nk_B$","$\\dfrac{3}{2}Nk_B$","$Nk_B$","$3Nk_B$"],answer:2,explanation:"剛体2原子分子の回転自由度は $\\theta, \\varphi$ の **2** なので、エネルギー等分配則により $2 \\times \\frac{1}{2}k_B \\times N = Nk_B$ に漸近します。"},{id:"elec2-q12",no:"Q12",category:"applications",categoryLabel:"統計力学の応用",lecture:"第9回 §4.2 / 過去問大問1",tag:"過去問必出",question:"固体の格子振動比熱に関する**デバイモデル**の特徴として正しいものはどれか。",options:["すべての振動モードが単一の角振動数 $\\omega_E$ をもつと仮定する","高温極限では $C_V = \\frac{3}{2}R$ に近づく","低温では $C_V \\propto (\\Theta_D/T)^2 e^{-\\Theta_D/T}$ と指数関数的に減少する","低温（$T \\ll \\Theta_D$）で $C_V \\cong \\frac{12\\pi^4}{5}Nk_B\\left(\\frac{T}{\\Theta_D}\\right)^3 \\propto T^3$ となり実験とよく一致する"],answer:3,explanation:"単一振動数・低温指数減衰なのはアインシュタインモデル。デバイモデルは $g(\\omega) \\propto \\omega^2$（1縦波＋2横波）により低温で **$T^3$ 則**、高温で $3R$（デュロン・プティ則）を再現します。"},{id:"elec2-q13",no:"Q13",category:"applications",categoryLabel:"統計力学の応用",lecture:"第9回 §4.2",tag:"状態密度",question:"デバイモデルで3次元固体の弾性波の状態密度 $g(\\omega) = \\frac{9N}{\\omega_D^3}\\omega^2\\;(\\omega \\le \\omega_D)$ を $0$ からカットオフ $\\omega_D$ まで積分した値はいくらか。",options:["$3N$","$N$","$\\dfrac{3}{2}N$","$6N$"],answer:0,explanation:"$N$ 個の原子は3次元空間で計 **$3N$** 個の振動自由度（1縦波＋2横波モード）をもつため、$\\int_0^{\\omega_D} g(\\omega)d\\omega = 3N$ がカットオフ振動数 $\\omega_D$ を決める条件になります。"},{id:"elec2-q14",no:"Q14",category:"applications",categoryLabel:"統計力学の応用",lecture:"第10回 §4.3",tag:"格子欠陥",question:"格子点 $N$、格子間位置（隙間）$N'$、1欠陥生成エネルギー $\\varepsilon$ の結晶において、$N, N' \\gg n$ のときの**フレンケル欠陥**の平衡数 $n$ はどれか。",options:["$n \\cong \\sqrt{NN'}\\exp\\left(-\\dfrac{\\varepsilon}{k_B T}\\right)$","$n \\cong \\sqrt{NN'}\\exp\\left(-\\dfrac{\\varepsilon}{2k_B T}\\right)$","$n \\cong (N+N')\\exp\\left(-\\dfrac{\\varepsilon}{k_B T}\\right)$","$n \\cong \\dfrac{N}{N'}\\exp\\left(-\\dfrac{2\\varepsilon}{k_B T}\\right)$"],answer:1,explanation:"$\\frac{\\partial F}{\\partial n} = 0$ から $\\frac{n^2}{(N-n)(N'-n)} = e^{-\\varepsilon/(k_B T)}$ となるため、平方根をとった結果 **$n \\cong \\sqrt{NN'}\\exp\\left(-\\frac{\\varepsilon}{2k_B T}\\right)$**（指数分母に $2$ が入る）となります。"},{id:"elec2-q15",no:"Q15",category:"applications",categoryLabel:"統計力学の応用",lecture:"第10回 §4.4",tag:"ラングミューア",question:"ラングミューアの等温吸着式 $\\frac{\\langle n \\rangle}{N_0} = \\frac{p}{p + (k_B T/\\lambda_T^3)e^{-\\beta\\varepsilon}}$ が示す物理的傾向として正しいものはどれか。",options:["高温・低圧ほど吸着が進みやすい","圧力 $p$ を限りなく大きくしても吸着率は $1/2$ までしか上がらない","低温・高圧ほど吸着率 $\\langle n \\rangle / N_0$ が高くなり、高圧極限で $1$ に近づく","吸着エネルギー $\\varepsilon$ が大きいほど吸着しにくくなる"],answer:2,explanation:"$\\frac{k_B T}{\\lambda_T^3}e^{-\\beta\\varepsilon}$ は低温ほど小さく、また $p$ が大きいほど分母の定数項が無視できて $\\frac{\\langle n \\rangle}{N_0} \\to 1$ に近づきます。"},{id:"elec2-q16",no:"Q16",category:"quantum-stats",categoryLabel:"量子統計・フェルミ気体",lecture:"第11回 / 過去問大問1",tag:"過去問必出",question:"次の粒子のうち、**ボース粒子（ボソン）**のみを正しく並べた組み合わせはどれか。",options:["電子、陽子、中性子","光子（フォトン）、電子、$^3\\text{He}$","フォノン、中性子、$^4\\text{He}$","光子（フォトン）、フォノン、$\\pi$ 中間子、$^4\\text{He}$"],answer:3,explanation:"ボース粒子の例：フォトン、フォノン、$\\pi$ 中間子、$^4\\text{He}$。フェルミ粒子の例：電子、陽子、中性子、$^3\\text{He}$。"},{id:"elec2-q17",no:"Q17",category:"quantum-stats",categoryLabel:"量子統計・フェルミ気体",lecture:"第11回・第12回",tag:"分布関数",question:"大正準集団の方法で導かれる**フェルミ分布**（1状態を占有する平均粒子数 $\\langle n_j \\rangle$）と大分配関数 $Z_G$ の正しい組はどれか。",options:["$\\langle n_j \\rangle = \\dfrac{1}{e^{\\beta(\\varepsilon_j - \\mu)} + 1}$, $Z_G = \\prod_j \\left(1 + e^{-\\beta(\\varepsilon_j - \\mu)}\\right)$","$\\langle n_j \\rangle = \\dfrac{1}{e^{\\beta(\\varepsilon_j - \\mu)} - 1}$, $Z_G = \\prod_j \\dfrac{1}{1 - e^{-\\beta(\\varepsilon_j - \\mu)}}$","$\\langle n_j \\rangle = \\dfrac{1}{e^{\\beta(\\varepsilon_j + \\mu)} + 1}$, $Z_G = \\prod_j \\left(1 - e^{-\\beta(\\varepsilon_j - \\mu)}\\right)$","$\\langle n_j \\rangle = e^{-\\beta(\\varepsilon_j - \\mu)}$, $Z_G = \\sum_j e^{-\\beta(\\varepsilon_j - \\mu)}$"],answer:0,explanation:"フェルミ粒子はパウリの原理から $n_j = 0, 1$ しか取れないため $Z_G = \\prod_j (1 + e^{-\\beta(\\varepsilon_j - \\mu)})$、平均占有数は分母が **$+1$** のフェルミ分布になります。"},{id:"elec2-q18",no:"Q18",category:"quantum-stats",categoryLabel:"量子統計・フェルミ気体",lecture:"第12回 §6.1",tag:"量子補正",question:"理想量子気体の高温における状態方程式 $pV = Nk_B T\\left(1 \\mp \\frac{1}{2^{5/2}}\\frac{N}{gV}\\lambda_T^3\\right)$ の解釈として正しいものはどれか。",options:["ボース統計は $+$ 符号で見かけの斥力が働く","ボース統計は $-$ 符号で見かけの引力が働き、フェルミ統計は $+$ 符号で見かけの斥力が働く","熱的ド・ブロイ波長 $\\lambda_T$ が粒子平均間隔より十分長いとき古典近似が成り立つ","高温・低密度になるほど量子補正が大きくなる"],answer:1,explanation:"ボース粒子は同一状態に集まりやすいため見かけ上**引力（$-$ 符号・圧力減）**、フェルミ粒子はパウリの排他原理のため見かけ上**斥力（$+$ 符号・圧力増）**が働きます。古典極限は $\\lambda_T \\ll (V/N)^{1/3}$ です。"},{id:"elec2-q19",no:"Q19",category:"quantum-stats",categoryLabel:"量子統計・フェルミ気体",lecture:"第13回 §6.2",tag:"フェルミ比熱",question:"理想フェルミ気体（自由電子）の低温（$T \\ll T_F$）における定積比熱 $C_V = \\gamma T$ が絶対温度 $T$ に比例する物理的理由として正しいものはどれか。",options:["すべての自由電子がそれぞれ $\\frac{3}{2}k_B T$ のエネルギーを吸収するから","高温の電子が格子振動（フォノン）へ完全に変化するから","パウリの原理により、フェルミ面 $\\mu_0$ 付近の幅 $k_B T$ 程度の電子（全体の約 $\\frac{k_B T}{\\mu_0}$）だけが $k_B T$ の熱エネルギーを得るため $\\Delta E \\propto T^2$ となるから","フェルミエネルギー $\\mu_0$ が絶対温度 $T$ に比例して増加するから"],answer:2,explanation:"フェルミ面より深い状態にある電子はパウリの原理で励起できず、自由度が凍結しています（**フェルミ縮退**）。その結果 $\\Delta E \\sim N\\frac{k_B T}{\\mu_0}\\cdot k_B T \\propto T^2 \\implies C_V = \\frac{dE}{dT} \\propto T$ となります。"},{id:"elec2-q20",no:"Q20",category:"quantum-stats",categoryLabel:"量子統計・フェルミ気体",lecture:"第13回 §6.2",tag:"数値・定義",question:"絶対零度における3次元理想フェルミ気体の全エネルギー $E_0$ および低温（$T \\ll T_F$）の化学ポテンシャル $\\mu$ として正しいものはどれか。",options:["$E_0 = \\dfrac{3}{2}N\\mu_0$, $\\mu \\approx \\mu_0\\left[1 + \\dfrac{\\pi^2}{12}\\left(\\dfrac{T}{T_F}\\right)^2\\right]$","$E_0 = \\dfrac{1}{2}N\\mu_0$, $\\mu \\approx \\mu_0\\left[1 - \\dfrac{\\pi^2}{6}\\left(\\dfrac{T}{T_F}\\right)^2\\right]$","$E_0 = N\\mu_0$, $\\mu = \\mu_0$（温度に依存しない）","$E_0 = \\dfrac{3}{5}N\\mu_0$, $\\mu \\approx \\mu_0\\left[1 - \\dfrac{\\pi^2}{12}\\left(\\dfrac{T}{T_F}\\right)^2\\right]$"],answer:3,explanation:"$D(\\varepsilon) \\propto \\varepsilon^{1/2}$ のため、$T=0$ の平均エネルギーは $\\frac{E_0}{N} = \\frac{3}{5}\\mu_0$ です。また有限温度では状態密度が $\\varepsilon$ とともに増加するため、粒子数を保つために $\\mu$ は $\\mu_0$ から $\\frac{\\pi^2}{12}(T/T_F)^2$ だけわずかに低下します。"}]}},bp={notice:"更新された「コンピュータシステム1授業資料.pdf」（第1回〜第14回・全444スライド）をもとに構成しています。期末試験に向け、講義固有の定義・計算式・比較表と、全単元から作成したインタラクティブ4択問題（全32問）で理解度を確認できます（例題集は後日追加予定）。",examFocusTocLabel:"◎ 試験重点 6大テーマ",examFocusKicker:"EXAM PRIORITY — COMPLETE 14 LECTURES",examFocusHeading:"◎ 期末試験 最頻出6大ポイント",unitsTocLabel:"単元別・講義解説（全14回）",unitsKicker:"LECTURE SLIDES #01 – #14 (444 PAGES)",unitsHeading:"単元別・授業資料 詳細解説",quizTocLabel:"4択問題演習（全32問）",examHighlights:[{tag:"重点 1（第1〜3回）",title:"2の補数・IEEE 754浮動小数点・6つの数値誤差",targetAnchor:"#unit-data-rep",summary:"8bit 2の補数表現の範囲（$-128 \\sim +127$）と同符号オーバーフロー則、IEEE 754 単精度/倍精度（非正規化数 $2^{-126}$・$\\pm\\infty$・NaN）、情報落ちと桁落ちの厳密な区別を整理。",keyFormula:"$$(-1)^s \\times 2^{\\text{exp}-127} \\times (1.0 + \\text{frac}), \\quad B = 2^n - A$$"},{tag:"重点 2（第4〜5回）",title:"ExOR加減算回路・FFとSRAM/DRAM・3ポートレジスタ",targetAnchor:"#unit-logic-memory",summary:"半加算器2個＋ORによる全加算器、$S/\\overline{A}$ 信号とExORによる加減算器、エッジトリガJK/D-FF、ROM分類、SRAM/DRAMと3ポートレジスタファイルの違いを押さえる。",keyFormula:"$$X - Y = X + \\overline{Y} + 1 \\quad (S/\\overline{A} = 1,\\; C_{\\text{in}} = 1)$$"},{tag:"重点 3（第6〜8回）",title:"R/I/A型フォーマット・エンディアン・本講義のスタック",targetAnchor:"#unit-isa",summary:"R型・I型・本講義のA型フォーマットのビット幅計算、算術/論理右シフト（`sra`/`srl`）、ビッグ/リトルエンディアン、本講義固有のスタック操作（Pushで`+4`、Popで`-4`）、RISC/CISC比較。",keyFormula:"$$\\text{op}=\\log_2(\\text{命令数}), \\quad \\text{reg}=\\log_2(\\text{レジスタ数})$$"},{tag:"重点 4（第9回）",title:"4段パイプライン（F・D・E・W）とハザード・2bit分岐予測",targetAnchor:"#unit-pipeline",summary:"本講義特有の4ステージ構成とスループット向上（$N$倍）、連続データ依存（16クロック）とフォワーディングのDステージ例外（`add → lw`）、2ビット飽和カウンタBHT（`01`→T1回で即`10`）を完全理解。",keyFormula:"$$\\text{Throughput}=\\frac{1}{T}, \\quad T_{\\text{total}}=(N+K-1)T$$"},{tag:"重点 5（第10〜11回）",title:"キャッシュ連想度（$L=S\\times A$）・性能式と仮想記憶・TLB",targetAnchor:"#unit-cache-vm",summary:"ライトスルー vs ライトバック、ダイレクトマップ／セットアソシアティブ／フルアソシアティブのビット分割と実行時間式 $T_p$、ページフォールト、TLB並列参照とエイリアス問題・表8.1を網羅。",keyFormula:"$$T_p = N\\frac{1 + r_{ls}\\cdot r_{miss}\\cdot t_{mstall}}{C}, \\quad L = S \\times A$$"},{tag:"重点 6（第12〜14回）",title:"VLIW/スーパスカラ・OoO（ROB）とHDD計算・DMA・例外",targetAnchor:"#unit-ilp-ooo",summary:"並列度 $P$ の資源要件（$3P$ポート・$P^2$配線）、トレーススケジューリング、WAR/WAWを解消するレジスタリネーミング（ROB）、HDDアクセス時間計算、アービタ/デイジーチェイン、DMA・マスクレジスタを整理。",keyFormula:"$$T_{\\text{HDD}} = T_{\\text{seek}} + \\frac{0.5}{R/60} + T_{\\text{transfer}}, \\quad \\text{Perf} = \\text{IPC}\\times f$$"}],units:[{id:"unit-intro-structure",chapter:"CHAPTER 01 · 第1回〜第2回（P.1–77）",category:"explanation",defaultOpen:!0,title:"半導体・AIの潮流とノイマン型コンピュータの構造",summary:"ISAとマイクロアーキテクチャの違い、ムーアの法則・SoC・水平分業・富岳（A64FX）・GPGPU、初期電子計算機の比較、5大装置とCPU 6要素、ハーバードアーキテクチャを整理。",blocks:[{heading:"1. ISAとマイクロアーキテクチャ、ムーアの法則とSoC（第1回）",body:"本講義の4本柱は「①コンピュータの構造」「②**命令セットアーキテクチャ（ISA）**＝プロセッサの働き（ソフトウェアから見た仕様）」「③**マイクロアーキテクチャ**＝具体的な中身のハードウェア構造」「④高速化手法」。<br/>**ムーアの法則**（1965年）は「**半導体の性能と集積は2年毎に2倍になる**」という経験則である。近年は汎用CPUの限界・AI等専用処理（アクセラレータ）の増加・垂直統合の強みから、CPU/GPU/メモリ等を1チップに統合する **SoC（System-on-a-Chip）** 独自設計（Apple Mシリーズ、Google Tensor、AWS Graviton）が主流となった。"},{heading:"2. 半導体産業の水平分業と日本の先端企業・スーパーコンピュータ「富岳」（第1回）",body:"・**ファブレス**：工場を持たず設計に特化（Apple, NVIDIA, Qualcomm, AMD, **ソシオネクスト**）。<br/>・**IP/EDAベンダー**：基本設計図（IP）や設計ツール提供（**Arm**, Synopsys, Cadence）。<br/>・**ファウンドリ**：受託製造専門（**TSMC**, Samsung, **Rapidus**＝IBM等と連携し北海道千歳市で2nm GAA量産を2027年度目標）。<br/>・**キオクシア**：NAND型フラッシュメモリ（ストレージ）製造。**富士通**：「富岳」（ARMベース **A64FX**、約41.6京回/秒、TOP500・HPCG・HPL-AI・Graph500の**4冠**）に続き、2027年投入予定の2nm省電力CPU **FUJITSU-MONAKA**（日程上TSMC製造予定、1.4nmのMONAKA-XでRapidus検討）を開発。"},{heading:"3. GPGPU・ディープラーニング・シンギュラリティ（第1回）",body:"**GPGPU** とは GPU を画像処理以外の汎用計算（深層学習など）に最適化したもので、NVIDIA社が牽引している。ディープラーニングは入力層・中間層・出力層からなるニューラルネットワークのうち**中間層（隠れ層）を多層にしたもの**であり、活性化関数として滑らかな単調増加関数である**シグモイド関数**などが用いられる。未来科学者 **レイ・カーツワイル** は2029年にAIが人間の知能を超え、**2045年にシンギュラリティ（技術的特異点）**が到来すると予測した。",formula:"$$f(x) = \\frac{1}{1 + e^{-x}} \\quad \\text{（シグモイド関数：} f(0)=0.5\\text{）}$$"},{heading:"4. 計算機の歴史と初期電子式コンピュータの比較（第2回）",body:"・**ジョン・ネイピア**：乗算補助具「ネイピアの骨」、対数、小数点を発案。**バベッジ**：階差機関。<br/>・**ABC**：2進法採用・コンデンサメモリ（DRAM原型）分離の最初期電子計算機だが、連立一次方程式専用（**汎用でもプログラム内蔵式でもない**）。<br/>・**ENIAC（1946）**：**世界初の電子式汎用コンピュータ**（真空管17,468本、10進方式）。ただし**プログラム内蔵式ではなく**手動で配線を繋ぎ変えていた。<br/>・**EDVAC**：ノイマンが関与した**プログラム内蔵式**コンピュータ。**FUJIC（1956）**：岡崎文次らによる**日本初の電子式コンピュータ**（レンズ設計計算用）。<br/>・**素子世代**：第1世代（真空管）→ 第2世代（トランジスタ）→ 第3世代（IC/LSI）→ 第4世代（VLSI：世界初商用マイクロプロセッサ `Intel 4004`）。"},{heading:"5. ノイマン型・5大装置・CPU 6要素とハーバードアーキテクチャ（第2回）",body:"**ノイマン型の3大特徴**：①プログラム可変内蔵方式、②逐次処理方式、③単一メモリ方式（命令とデータが同一メモリに共存）。<br/>**5大装置**：演算装置・制御装置（合わせて **CPU / プロセッサ**）・記憶装置（主記憶＋補助記憶）・入力・出力装置。入出力や補助記憶のデータは**主記憶装置を経由**して演算装置とやり取りされる。<br/>**CPU 6要素**：演算側の **ALU・汎用レジスタ（GR）・フラグレジスタ（FR）** と、制御側の **プログラムカウンタ（PC：次に実行する命令アドレス）**・**命令レジスタ（IR：取り出した命令 `OP + opr`）**・**デコーダ（DEC：$n$ビットを$2^n$出力に変換する組み合わせ回路）**。<br/>単一メモリ・単一バスで命令フェッチとデータアクセスが競合する問題を**フォン・ノイマンのボトルネック**といい、命令メモリとデータメモリ（およびバス）を分離する**ハーバードアーキテクチャ**で解消できる（**広義にはノイマン型に分類**）。現代のCPUはメインメモリを単一にしつつ**CPU内部のキャッシュを命令用とデータ用に分離**する構成をとる。"}]},{id:"unit-data-rep",chapter:"CHAPTER 02 · 第3回（P.78–111）",category:"explanation",title:"データの表現・2の補数・IEEE 754浮動小数点と6つの誤差",summary:"基数変換アルゴリズム、絶対値／1の補数／2の補数の表現範囲とオーバーフロー判定、IEEE 754（単精度・倍精度・非正規化数）、そして数値計算における6種類の誤差を解説。",blocks:[{heading:"1. 基数変換と負の数の表現（絶対値・1の補数・2の補数）",body:"10進→2進変換は、**整数部**を2で繰り返し割り**余りを下から上へ**並べ、**小数部**は2を繰り返し掛け**整数部を上から順**に並べる。<br/>$n$ bit の負数表現（MSBが `1` で負）：<br/>・**絶対値表現 / 1の補数表現**：範囲は共に $-(2^{n-1}-1) \\sim +(2^{n-1}-1)$（8bitで **$-127 \\sim +127$**）。ゼロが **`+0` と `-0` の2通り**存在する（総数 $2^n - 1$ 個）。1の補数は $C=(2^n-1)-A$（全ビット反転）。<br/>・**2の補数表現**：$B = 2^n - A = C + 1$（**全ビット反転＋1**）。範囲は **$-2^{n-1} \\sim +(2^{n-1}-1)$**（8bitで **$-128 \\sim +127$**、`10000000` が **$-128$**、`11111111` が **$-1$**）。ゼロは**1通り**のみで $2^n$ 個を表せる。<br/>・**オーバーフロー判定**：MSBからの桁上がりは無視し、**同じ符号同士を加算して結果の符号ビット（MSB）が反転したとき**にオーバーフローが発生する（異符号加算では起きない）。",formula:"$$\\text{C言語整数：}\\texttt{short}\\,(16\\text{bit})=\\text{10進5桁}, \\quad \\texttt{int}\\,(32\\text{bit})=\\text{10進10桁}$$"},{heading:"2. IEEE 754 浮動小数点表示（単精度32bit・倍精度64bit）",body:"固定小数点は高速・小回路だがダイナミックレンジが狭い。浮動小数点（IEEE 754）は広いダイナミックレンジを持つ。<br/>・**単精度（32bit / `float`）**：符号 **1** bit ｜ 指数部 **8** bit（バイアス **127**）｜ 仮数部 **23** bit。10進有効桁数 **7桁**。<br/>・**倍精度（64bit / `double`）**：符号 **1** bit ｜ 指数部 **11** bit（バイアス **1023**）｜ 仮数部 **52** bit。10進有効桁数 **15桁**。<br/>・**特殊値の規約（単精度の例）**：<br/>　- $\\text{exp} = 0$（**非正規化数・ゼロ**）：指数は $-127$ ではなく **$2^{-126}$**、隠れビットが `0.0` になる（`frac = 0` で $\\pm 0$）。<br/>　- $\\text{exp} = 255,\\, \\text{frac} = 0$：**無限大（$\\pm\\infty$）**。<br/>　- $\\text{exp} = 255,\\, \\text{frac} \\neq 0$：**非数（NaN）**。",formula:"$$(-1)^{\\text{sign}} \\times 2^{\\text{exp}-127} \\times (1.0 + \\text{frac}) \\quad (1 \\le \\text{exp} \\le 254)$$",svg:`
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
          `},{heading:"4. 例外処理の3分類・手順・マスクレジスタと割込みベクタ（第14回）",body:"通常のプログラムにはない処理が必要な状態を**例外**という。処理手順は以下の4段階：<br/>① **受付判定**：**マスクレジスタ**（各ビットが優先度に対応し、**`1` のときは受け付けない**。カーネルのみ**特権命令**で設定可能）を確認し、複数要因が重なった場合は**最も高い優先度の要因を1つ選択**する。<br/>② **状態の退避**：実行中プログラムの**データレジスタ・PC・状態レジスタ**などを主記憶の適切な場所へ退避する。<br/>③ **カーネル起動**：状態レジスタの要因や**割込みベクタ**（例外処理ルーチンの先頭番地）に基づき、OSの中核である**カーネルプログラム**を起動して要因別の処理を実行する。<br/>④ **復帰**：処理完了後、必要に応じてPC等を復帰し元のプログラム実行へ戻る。",table:{headers:["例外の分類（表7.2）","主な発生要因","カーネルによる処理内容"],rows:[["ハードウェアエラー","電源エラー、バスエラー","プログラムの終了"],["命令実行による例外","オーバフロー、アドレスエラー、メモリ保護違反 ／ **ページフォルト** ／ **TLBミス** ／ 未定義命令 ／ **システムコール（トラップ）**","終了等 ／ **ページスワップ** ／ **TLBエントリ読込** ／ 専用ルーチン ／ **カーネルプログラム実行**"],["プログラム外割込み","**入出力要求** ／ **タイマ割込み**","データ転送後に復帰 ／ **プロセススイッチ**など"]]}}]}],quiz:{kicker:"INTERACTIVE 4-CHOICE DRILL",heading:"4択問題演習（全14回スライド完全対応・全32問）",lead:"第1回〜第14回（全444スライド）の定義・計算式・比較表・赤字強調ポイントから作成した4択問題です。選択肢をクリックすると即座に正誤判定と詳しい解説が表示されます（例題集は準備でき次第追加予定）。",items:[{id:"cs-q01",no:"Q01",category:"structure",categoryLabel:"構造・歴史・半導体",lecture:"第1回",tag:"定義確認",question:"命令セットアーキテクチャ（ISA）とマイクロアーキテクチャ、および半導体分業に関する記述として**正しいもの**はどれか。",options:["ISAは具体的な内部ハードウェア構造そのものを指し、マイクロアーキテクチャはソフトウェアから見た命令仕様を指す。","AppleやNVIDIA、ソシオネクストは製造工場を持たずに独自設計に特化する「ファブレス」企業に分類される。","スーパーコンピュータ「富岳」に搭載されたA64FXは、Intel x86アーキテクチャをベースに設計されている。","GPGPUとは、CPUとGPUを1つの半導体チップ上に統合したSoCを指す用語である。"],answer:1,explanation:"Apple・NVIDIA・ソシオネクストはファブレス企業です（ArmはIPベンダー、TSMCやRapidusはファウンドリ）。ISA＝「プロセッサの働き（仕様）」・マイクロアーキテクチャ＝「具体的ハードウェア構造」でAは逆。「富岳」のA64FXはARMベースであり、GPGPUはGPUを汎用計算（深層学習など）に最適化した技術です。"},{id:"cs-q02",no:"Q02",category:"structure",categoryLabel:"構造・歴史・半導体",lecture:"第2回",tag:"ひっかけ注意",question:"初期の電子式コンピュータ（ABC・ENIAC・EDVAC・FUJIC）に関する説明として**最も適切なもの**はどれか。",options:["ENIACは世界初の電子式汎用コンピュータであり、当初からプログラム内蔵式として動作した。","ABCは2進法を採用しメモリと演算機能を分離した最初期の電子計算機だが、プログラム内蔵式の汎用機ではなかった。","FUJICは日本で最初に開発されたトランジスタ式コンピュータであり、数値制御工作機械の制御に使われた。","EDVACは第3世代（IC/LSI）素子を用いて設計された世界初のプログラム内蔵式コンピュータである。"],answer:1,explanation:"ABCは2進法・コンデンサメモリ分離を備えた最初期の電子計算機ですが、連立一次方程式専用の非汎用機かつプログラム内蔵式ではありません。ENIACは世界初の電子式「汎用」機ですがプログラム内蔵式ではなく配線繋ぎ変えが必要でした。FUJIC（1956）は日本初の電子式（真空管式）コンピュータでレンズ設計用、EDVACも第1世代（真空管）です。"},{id:"cs-q03",no:"Q03",category:"structure",categoryLabel:"構造・歴史・半導体",lecture:"第2回",tag:"重要概念",question:"CPU内部の構成要素およびデコーダの定義に関する組み合わせとして**正しいもの**はどれか。",options:["プログラムカウンタ（PC）：主記憶から取り出した命令コードとオペランドそのものを一時記憶するレジスタ","命令レジスタ（IR）：次に実行すべき命令が格納されているメモリの番地を保持するレジスタ","デコーダ（DEC）：$n$ ビットの入力信号を $2^n$ 本の一意の出力に変換し、制御信号を生成する組み合わせ論理回路","フラグレジスタ（FR）：入力装置から送られたデータを演算装置へ直接中継するための専用バス制御レジスタ"],answer:2,explanation:"デコーダは $n$ ビット入力を $2^n$ の一意の出力に変換する組み合わせ論理回路です。選択肢Aは命令レジスタ（IR）の説明、Bはプログラムカウンタ（PC）の説明で役割が逆になっています。またFRはALUの演算結果によるCPU状態（ゼロ・負・桁上がり等）を保持するステータスレジスタです。"},{id:"cs-q04",no:"Q04",category:"structure",categoryLabel:"構造・歴史・半導体",lecture:"第2回",tag:"赤字重要",question:"フォン・ノイマンのボトルネックとハーバードアーキテクチャに関する説明として**誤っているもの**はどれか。",options:["フォン・ノイマンのボトルネックは、単一メモリ上の命令とデータが同一のデータバスで競合し速度が制限される問題である。","ハーバードアーキテクチャは命令メモリとデータメモリ（およびバス）を分離し、命令取出しとデータアクセスを並列化する。","ハーバードアーキテクチャは広義にはノイマン型コンピュータには分類されず、全く別の非ノイマン型体系である。","現代の多くのプロセッサは、メインメモリを単一にしつつCPU内部のキャッシュを命令用とデータ用に分離して高速化している。"],answer:2,explanation:"講義スライド（P.71）に明記されている通り、ハーバードアーキテクチャはプログラム内蔵・逐次処理などの基本特徴を備えているため、**広義にはノイマン型コンピュータに分類されます**。現代CPUがL1命令キャッシュとL1データキャッシュを分離している点も正しい記述です。"},{id:"cs-q05",no:"Q05",category:"data",categoryLabel:"数値表現・IEEE754・誤差",lecture:"第3回",tag:"計算",question:"10進数 $21.625_{(10)}$ を2進数に変換し、さらに「符号付き8ビット・2の補数表現」における `-1` を2進数で表した組み合わせとして**正しいもの**はどれか。",options:["$21.625_{(10)} = 10101.101_{(2)}$、8ビット2の補数の `-1` = `11111111`","$21.625_{(10)} = 10101.101_{(2)}$、8ビット2の補数の `-1` = `10000001`","$21.625_{(10)} = 10110.011_{(2)}$、8ビット2の補数の `-1` = `11111111`","$21.625_{(10)} = 10101.011_{(2)}$、8ビット2の補数の `-1` = `11111110`"],answer:0,explanation:"$21 = 16 + 4 + 1 = 10101_{(2)}$、小数部 $0.625 = 0.5 + 0.125 = 2^{-1} + 2^{-3} = 0.101_{(2)}$ です。また8bitの `+1`（`00000001`）を全ビット反転して `1` を足すと `11111110 + 1 = 11111111` になります（`10000001` は絶対値表現の `-1`、`11111110` は1の補数の `-1`）。"},{id:"cs-q06",no:"Q06",category:"data",categoryLabel:"数値表現・IEEE754・誤差",lecture:"第3回",tag:"ひっかけ注意",question:"8ビット2の補数表現とオーバーフローに関する記述として**正しいもの**はどれか。",options:["8ビット2の補数表現では `+0` と `-0` の2つのゼロが存在し、表現範囲は $-127 \\sim +127$ である。","ビット列 `10000000` は 10進数で $-127$ を表し、`+128` は8ビット2の補数で表せる最大値である。","2の補数加算では、異符号の2数を加算したときに最上位ビットからの桁上がりが発生するとオーバーフローになる。","2の補数加算では最上位からの桁上がりは無視し、同じ符号の数を加えて結果の符号ビットが変化したときにオーバーフローとなる。"],answer:3,explanation:"8bit 2の補数表現はゼロが `00000000` の1通りのみで、範囲は $-128 \\sim +127$（`10000000` $= -128$）です。加算時はMSBからのキャリーアウトを無視し、**同符号同士を加えて結果の符号ビット（MSB）が反転したとき**にのみオーバーフローが発生します（異符号加算ではオーバーフローしません）。"},{id:"cs-q07",no:"Q07",category:"data",categoryLabel:"数値表現・IEEE754・誤差",lecture:"第3回",tag:"規格詳細",question:"IEEE 754 単精度浮動小数点（32ビット）規格に関する記述として**誤っているもの**はどれか。",options:["符号部 1ビット、指数部 8ビット（バイアス 127）、仮数部 23ビットで構成され、10進有効桁数は約7桁である。","指数部が `0`（`00000000`）の非正規化数では、値式は $(-1)^{\\text{sign}} \\times 2^{-127} \\times (1.0 + \\text{frac})$ で計算される。","指数部が `255`（`11111111`）かつ仮数部がすべて `0` のとき、符号に応じて $+\\infty$ または $-\\infty$ を表す。","指数部が `255`（`11111111`）かつ仮数部が `0` でないとき、非数（NaN）を表す。"],answer:1,explanation:"重要な規約として、指数部 `exp = 0` の非正規化数では指数は $-127$ ではなく **`-126`** となり、隠れビット `1.0` も外れて **`(0.0 + frac)`** で計算されます（よって $(-1)^{\\text{sign}} \\times 2^{-126} \\times (0.0 + \\text{frac})$）。これにより `0` 周辺へ滑らかに接続できます。"},{id:"cs-q08",no:"Q08",category:"data",categoryLabel:"数値表現・IEEE754・誤差",lecture:"第3回",tag:"定義区別",question:"数値計算における誤差の名称と原因の組み合わせとして**正しいもの**はどれか。",options:["情報落ち：値がほぼ等しい2つの数の減算を行い、上位の有効数字が打ち消し合って有効桁数が急減する誤差","桁落ち：絶対値が極めて大きい数と小さい数を加減算し、小さい数の有効桁が仮数部からはみ出して失われる誤差","丸め誤差：10進の `0.1` のように2進で無限循環小数となる値を有限ビットに収める際などに生じる誤差","アンダーフロー：負の方向に絶対値が大きくなりすぎて最小表現可能数（例：$-10^{400}$）を下回ること"],answer:2,explanation:"選択肢AとBは「情報落ち（大小差が激しい加減算）」と「桁落ち（ほぼ等しい数の減算）」の定義が入れ替わっています。Dは「負のオーバーフロー」であり、アンダーフローは **0付近の微小な絶対値** が小さすぎて表せなくなる現象です。Cの丸め誤差（$0.1_{(10)} = 0.000110011\\dots_{(2)}$）が正解です。"},{id:"cs-q09",no:"Q09",category:"logic-mem",categoryLabel:"論理回路・ROM/RAM",lecture:"第4回",tag:"回路構成",question:"全加算器・$n$ビット加減算器およびALUに関する説明として**正しいもの**はどれか。",options:["全加算器（FA）は、半加算器（HA）2個と、それぞれの桁上げ出力を結合する ANDゲート 1個で構成される。","$n$ビット加減算器では、減数の各ビットに ExORゲート を接続し、制御信号 $S/\\overline{A}=1$ を全ExORと最下位 $C_{\\text{in}}$ に同時入力して減算を実現する。","浮動小数点数の加算では、仮数部の桁合わせを行う際に指数部を「小さい方」に合わせて仮数を左シフトする。","一般的なALU（74181など）は、整数の四則演算・論理演算だけでなく IEEE 754 浮動小数点演算も直接実行できる。"],answer:1,explanation:"Aは誤りで、2つの半加算器の桁上げは **ORゲート** で結合します。Cは「大きい方」の指数に合わせて小さい方の仮数を右シフトします。Dは誤りで、スライド（P.128）に「※一般的にALUでは浮動小数点演算は出来ない」と明記されています。BのExORと $C_{\\text{in}}=1$ による2の補数減算が正解です。"},{id:"cs-q10",no:"Q10",category:"logic-mem",categoryLabel:"論理回路・ROM/RAM",lecture:"第4回",tag:"順序回路",question:"立ち上がりエッジトリガ型 JKフリップフロップ（`↑` の瞬間に同期）と Dフリップフロップに関する記述として**誤っているもの**はどれか。",options:["クロックが High（`1`）に保たれている定常状態の間に入力 $J, K$ が変化すると、その瞬間に即座に出力 $Q$ が切り替わる。","立ち上がりエッジ `↑` の瞬間に $J=1,\\, K=1$ であれば、出力は直前状態の反転（$\\overline{Q_n}$）となる。","立ち上がりエッジ `↑` の瞬間に $J=0,\\, K=1$ であればリセット（$Q_{n+1}=0$）、$J=1,\\, K=0$ であればセット（$Q_{n+1}=1$）となる。","JKフリップフロップの $J$ に信号 $D$ を入れ、NOTゲートで反転した $\\overline{D}$ を $K$ に入力すると Dフリップフロップを構成できる。"],answer:0,explanation:"エッジトリガ方式では、出力の発振・意図しない反転を防ぐため、**クロックが立ち上がる瞬間（`↑`）にだけ**入力を取り込みます。クロックが High や Low で一定の期間中に入力が変化しても出力 $Q$ は変化しません。"},{id:"cs-q11",no:"Q11",category:"logic-mem",categoryLabel:"論理回路・ROM/RAM",lecture:"第5回",tag:"分類整理",question:"不揮発性メモリ（ROM）の分類と消去・書込み特性の組み合わせとして**正しいもの**はどれか。",options:["ヒューズROM：紫外線を用いて何度でも消去・書込みが可能である。","UVEPROM：電気的に1バイト単位で消去・書込みが行われる。","フラッシュメモリ：電気的に消去・書込みができ、ブロック単位での消去と高速書込みが可能である。","マスクROM：電源を切ると内容が消える揮発性メモリであり、ユーザが自由に書き換えられる。"],answer:2,explanation:"ROMはいずれも不揮発性です。ヒューズROM＝1回のみ書込可、UVEPROM＝紫外線で消去、EEPROM＝電気的に消去、フラッシュメモリ＝電気的に**ブロック単位**の消去・高速書込みが可能、マスクROM＝設計時固定で書換不可です。"},{id:"cs-q12",no:"Q12",category:"logic-mem",categoryLabel:"論理回路・ROM/RAM",lecture:"第5回",tag:"赤字重要",question:"SRAM・DRAM・レジスタファイルおよび主記憶装置の比較として**誤っているもの**はどれか。",options:["DRAMセルは「1トランジスタ＋1コンデンサ」で構成され、自然放電を防ぐため定期的なリフレッシュ操作が必要である。","SRAMセルは「4〜6トランジスタ」のフリップフロップで構成され、リフレッシュ不要で高速なためキャッシュやレジスタに使われる。","主記憶装置とレジスタファイルの相違点の1つは、構成素子が前者はDRAM、後者はSRAMである点である。","レジスタファイルは主記憶装置と同様に、1回のアクセスで原則1語の読出しまたは書込みしか行えない（1ポート構成）。"],answer:3,explanation:"レジスタファイルは演算サイクル（`レジスタ ⇒ ALU ⇒ レジスタ`）を1回で回すため、**2語の読出し＋1語の書込みを同時に行える3ポート構成**（読出しポート×2、書込みポート×1）を持っています。主記憶装置が原則1回に1語アクセスです。"},{id:"cs-q13",no:"Q13",category:"isa",categoryLabel:"命令セット・スタック",lecture:"第7回",tag:"計算",question:"命令語長が **32ビット**、命令の種類数（命令セットの大きさ）が **128種類**、汎用レジスタ数が **64個** のプロセッサを考える。R型（`op | rs | rt | rd | aux`）および I型（`op | rs | rt | imm`）における `aux` と `imm` のビット数として**正しいもの**はどれか。",options:["`aux` = 7ビット、`imm` = 13ビット","`aux` = 8ビット、`imm` = 14ビット","`aux` = 11ビット、`imm` = 16ビット","`aux` = 6ビット、`imm` = 12ビット"],answer:0,explanation:"公式より `op` $= \\log_2(128) = 7$ bit、各レジスタ番号（`rs`, `rt`, `rd`）$= \\log_2(64) = 6$ bit となります。よって R型の `aux` $= 32 - (7 + 6 \\times 3) = 32 - 25 =$ **7ビット**、I型の `imm` $= 32 - (7 + 6 \\times 2) = 32 - 19 =$ **13ビット** です。"},{id:"cs-q14",no:"Q14",category:"isa",categoryLabel:"命令セット・スタック",lecture:"第7回",tag:"ビット操作",question:"8ビットの2進数 `10110100` に対し、2ビットの**算術右シフト（`sra`）**を行った結果と、2ビットの**論理右シフト（`srl`）**を行った結果の組み合わせとして**正しいもの**はどれか。",options:["`sra` = `00101101`、`srl` = `11101101`","`sra` = `11101101`、`srl` = `00101101`","`sra` = `10101101`、`srl` = `00101101`","`sra` = `11101101`、`srl` = `11101101`"],answer:1,explanation:"`sra`（算術右シフト）は右に2ビットずらして空いた左端2ビットに**元の符号ビット（MSB = `1`）と同じ値**を詰めるため **`11101101`** となります。一方 `srl`（論理右シフト）は空いた左端2ビットに**常に `0`** を詰めるため **`00101101`** となります。"},{id:"cs-q15",no:"Q15",category:"isa",categoryLabel:"命令セット・スタック",lecture:"第8回",tag:"赤字重要",question:"本講義（第8回）で定義されているスタック操作（プッシュ／ポップ）、エンディアン、およびゼロレジスタ `r0` に関する記述として**正しいもの**はどれか。",options:["プッシュは `subi sp, sp, 4` の後に `sw r1, 0(sp)` を行い、ポップは `lw r1, 0(sp)` の後に `addi sp, sp, 4` を行う。","ビッグエンディアンでは、32ビットデータ `1A 3B 44 C1` を若い番地 $A_{00}$ から順に `C1, 44, 3B, 1A` と格納する。","プッシュは `sw r1, 0(sp)` の後に `addi sp, sp, 4` を行い、ポップは `subi sp, sp, 4` の後に `lw r1, 0(sp)` を行う。","ゼロレジスタ `r0` を用いて `r1` の全ビット反転を行う命令は `xor r1, r0, r1` である。"],answer:2,explanation:"第8回スライド（P.247）で赤字強調されている通り、本講義のスタックはプッシュで `sw r1, 0(sp)` → **`addi sp, sp, 4`**、ポップで **`subi sp, sp, 4`** → `lw r1, 0(sp)` と定義されています。ビッグエンディアンは上位から `1A, 3B, 44, C1`、ビット反転は `0` との同値演算 **`eq r1, r0, r1`**（`xor` では不変）です。"},{id:"cs-q16",no:"Q16",category:"isa",categoryLabel:"命令セット・スタック",lecture:"第7・8回",tag:"比較整理",question:"RISC と CISC の設計手法、および命令形式の分類に関する記述として**誤っているもの**はどれか。",options:["RISCではメモリアクセスを LOAD/STORE 命令のみに限定し、演算対象はレジスタのみとするためパイプライン処理が容易である。","RISCの制御方式には主にワイヤードロジック制御が用いられ、CISCには主にマイクロプログラム制御が用いられる。","代表例として ARM・MIPS・RISC-V は RISC に分類され、Intel x86 や AMD の多くのアーキテクチャは CISC に分類される。","`j` 命令および `jal` 命令は R型、`jr` 命令は A型に分類され、`jal` は戻り番地をレジスタ `R0` に保存する。"],answer:3,explanation:"`j` と `jal` は **A型**、`jr` は **R型** に分類されます。さらに `jal` が戻り番地 `(pc)+4` を保存するレジスタは `R0`（ゼロレジスタ）ではなく **`R31`** です。A・B・CのRISC/CISC対比はいずれも正しい記述です。"},{id:"cs-q17",no:"Q17",category:"pipeline",categoryLabel:"パイプライン・分岐予測",lecture:"第9回",tag:"基本公式",question:"1ステージの処理時間が $T$ の $N$ 段パイプライン（ハザードなし・オーバーヘッド無視）の性能に関する説明として**正しいもの**はどれか。",options:["パイプライン化によって 1命令あたりの実行時間（レイテンシ）が $T$ へと $1/N$ に短縮される。","パイプライン化により 1命令の実行時間は $N \\times T$ のままだが、スループットが $1/T$（非パイプライン時の $N$ 倍）に向上する。","$K$ 個の命令を $N$ 段パイプラインで実行完了するまでの総時間は $(N \\times K) \\times T$ となる。","各ステージの処理時間が不均一な場合、パイプライン全体のスループットは「全ステージの平均時間」で決まる。"],answer:1,explanation:"パイプライン化しても1命令単体の実行時間は $N \\times T$ のまま短縮されず、向上するのは**スループット（$1/T$＝$N$ 倍）**です。$K$ 命令の総実行時間は $(N + K - 1)T$、ボトルネックは平均ではなく**もっとも遅いステージの処理時間 $T_{\\max}$** で決まります。"},{id:"cs-q18",no:"Q18",category:"pipeline",categoryLabel:"パイプライン・分岐予測",lecture:"第9回",tag:"計算",question:"本講義の 4ステージ構成（F・D・E・W）のパイプラインで、**フォワーディングなし**の場合、5つの命令が**毎回すぐ直前の命令の結果レジスタを参照する（データ依存が連続する）**とき、5命令すべての完了までに何クロックかかるか。",options:["8 クロック","10 クロック","16 クロック","20 クロック"],answer:2,explanation:"第9回スライド（P.267）の計算例そのものです。直前命令の Wステージ終了後にレジスタ値が確定するため、第2〜第5命令はそれぞれ F のあと **2クロックずつストール** します。よって第1命令の4クロック＋後続4命令 $\\times$ 3クロックずつ $= 4 + 12 =$ **16クロック** です（1つおきに依存する場合は10クロック）。"},{id:"cs-q19",no:"Q19",category:"pipeline",categoryLabel:"パイプライン・分岐予測",lecture:"第9回",tag:"ひっかけ注意",question:"本講義の 4段パイプライン（F・D・E・W）におけるハザード解消法に関する記述として**誤っているもの**はどれか。",options:["Eステージの演算結果を転送するフォワーディングは、直後の命令だけでなく「2つ後の命令」にも適用する必要がある。","メモリアドレス加算器がDステージにある構成では、`add r1, r2, r3` の直後に `lw r4, dpl(r1)` が来ても E→E フォワーディングだけでは間に合わずストールする。","コンパイラが行う「命令スケジューリング」は、構造ハザードの解消に対しても効果が大きいソフトウェア的手法である。","4段パイプラインにおいて無条件分岐命令の分岐先決定を Wステージから Dステージに早めると、制御ハザードのストールが 3クロックから 0クロックになる。"],answer:3,explanation:"無条件分岐命令のアドレス確定を Dステージに早めても、Dステージ実行中に次の命令を誤ってF（フェッチ）してしまっているため、**1クロック分のストール**が残ります（3クロック → 1クロックに削減）。0クロックにするには「遅延分岐」や「完全一致する分岐予測」が必要です。A・B・Cはすべてスライドに明記された重要事項です。"},{id:"cs-q20",no:"Q20",category:"pipeline",categoryLabel:"パイプライン・分岐予測",lecture:"第9回",tag:"分岐予測",question:"動的な分岐予測（2ビット予測器および2レベル適応形予測器）の動作として**正しいもの**はどれか。",options:["BHT値が `01`（予測：分岐せず）のとき、実際に「分岐した（T）」場合でも BHT値は `01` のまま変化しない。","BHT値が `01`（予測：分岐せず）のとき、実際に「分岐した（T）」場合はパイプラインをフラッシュし、BHT値は `10`（予測：分岐する）へ更新される。","2レベル適応形予測器では、各分岐命令ごとの個別履歴のみを用い、他の分岐命令の履歴（大域履歴）は一切参照しない。","投機実行で分岐予測が外れた場合、Wステージの完了まで待ってからレジスタファイル上の計算結果を上書きして破棄する。"],answer:1,explanation:"本講義の2ビット飽和カウンタ（P.284–286）では、`01` で「分岐した（T）」場合は1回で即座に **`10`** へ遷移し、誤って実行中だった `F, D, E` の命令を**フラッシュ**します。また2レベル適応形予測器は「分岐命令ごとの履歴」と「全分岐の大域履歴」の**両方**を利用して90%超の成功率を出します。"},{id:"cs-q21",no:"Q21",category:"cache-vm",categoryLabel:"キャッシュ・仮想記憶",lecture:"第10回",tag:"方式比較",question:"キャッシュの書き込み方式（ライトスルー・ライトバック）および命令キャッシュに関する記述として**正しいもの**はどれか。",options:["ライトスルー方式ではストア命令実行のたびにキャッシュと主記憶の両方へ書き込むため高速なライトバッファを別途実装するが、命令キャッシュには書き戻し機構自体が不要である。","ライトバック方式ではストア命令の実行時に毎回主記憶へ書き込むため、キャッシュライン追い出し時の主記憶への書き戻しは不要である。","ライトスルー方式の方がライトバック方式よりもハードウェア実装が複雑であり、ライン追い出しが頻発した際にボトルネックとなりやすい。","データキャッシュでキャッシュミスが発生した場合でも、CPUはパイプラインを止めずに後続命令の実行を継続する。"],answer:0,explanation:"ライトスルー方式は毎回主記憶へもストアするため**ライトバッファ**を実装し、追出し時の書戻しは不要で実装が単純です（ライトバック方式は追出し時のみライン全体を書戻し、実装が複雑）。また**命令キャッシュは書込みが発生しないため書き戻し機構は不要**（P.318）であり、キャッシュミス時はパイプライン全体を止めてライン交換を行います。"},{id:"cs-q22",no:"Q22",category:"cache-vm",categoryLabel:"キャッシュ・仮想記憶",lecture:"第10回",tag:"計算・公式",question:"32ビットアドレス、容量 **32KB**（$2^{15}\\text{ B}$）、ラインサイズ **16B（4語）** の **2ウェイ・セットアソシアティブ形キャッシュ**における「タグ」と「インデックス」のビット数、および総命令数 $N$・クロック速度 $C$・ロード/ストア割合 $r_{ls}=0.3$・ミス率 $r_{miss}=0.05$・ストール時間 $t_{mstall}=20$ クロックのときの実行時間 $T_p$ の組み合わせとして**正しいもの**はどれか。",options:["タグ = 17ビット・インデックス = 11ビット、$T_p = 1.3 N / C$","タグ = 18ビット・インデックス = 10ビット、$T_p = 1.15 N / C$","タグ = 28ビット・インデックス = 0ビット、$T_p = 2.0 N / C$","タグ = 18ビット・インデックス = 10ビット、$T_p = 1.3 N / C$"],answer:3,explanation:"ライン内オフセットは $\\log_2(16) = 4$ bit、総ライン数 $L = 2^{15}/2^4 = 2^{11} = 2048$ です。2ウェイ（$A=2$）では $S = L/A = 1024 = 2^{10}$ より**インデックス 10ビット**、**タグ $= 32 - 10 - 4 =$ 18ビット**（P.313）となります（17/11はダイレクトマップ、28/0はフルアソシアティブ）。実行時間は $T_p = N(1 + r_{ls}\\cdot r_{miss}\\cdot t_{mstall})/C = N(1 + 0.3\\times 0.05\\times 20)/C =$ **$1.3 N / C$**（P.321）です。"},{id:"cs-q23",no:"Q23",category:"cache-vm",categoryLabel:"キャッシュ・仮想記憶",lecture:"第11回",tag:"ひっかけ注意",question:"ページング方式の仮想記憶・ページフォールト・TLB（Translation Lookaside Buffer）に関する記述として**誤っているもの**はどれか。",options:["ページテーブルの先頭物理アドレスを保持するページテーブルレジスタの値はプログラム（プロセス）ごとに決まり、ページテーブルはOSが管理するためユーザプログラムからの書き換えはできない。","二次記憶へのアクセス速度は極めて遅いため、仮想記憶の構成にはフルアソシアティブ形かつライトバック方式が用いられる。","ページテーブルの有効ビットが `0` のときに起こるページフォールトは、数クロックで完了するためOSを介さずCPUの専用ハードウェア回路のみで処理される。","TLBはページテーブル専用のフルアソシアティブ形キャッシュであり、そのタグの大きさは仮想ページアドレスの大きさに等しい。"],answer:2,explanation:"有効ビットが `0`（対象ページが主記憶に不在）で発生する**ページフォールト**は二次記憶アクセスを伴い非常に時間がかかるため、ハードウェアだけでなく**例外を発生させてOSの特権命令（ソフトウェア）でページイン／ページアウトとページテーブル更新を行います**（P.332）。A・B・Dはいずれも講義スライド通りの重要事項です。"},{id:"cs-q24",no:"Q24",category:"cache-vm",categoryLabel:"キャッシュ・仮想記憶",lecture:"第11回",tag:"表8.1・比較",question:"キャッシュとTLBを組み合わせたメモリアクセス機構、および「仮想メモリとキャッシュメモリの比較（表8.1）」に関する記述として**正しいもの**はどれか。",options:["並列形物理アドレスキャッシュは、TLB参照と同時にページ内オフセットをインデックスとしてキャッシュを引くため高速でエイリアスも生じないが、キャッシュサイズが制限される。","仮想アドレスキャッシュは、高速かつキャッシュサイズの制限がなく、複数の仮想アドレスが同一物理アドレスを指すエイリアス（別名）問題も一切発生しない。","直列形物理アドレスキャッシュは、3方式の中で語アクセスまでの時間が最も短いが、インデックスがページ内オフセットに制限される。","表8.1において、仮想メモリの制御方法は「ハードウェア主体（高速性を重視）」であり、キャッシュメモリの制御方法は「OS主体」である。"],answer:0,explanation:"**並列形物理アドレスキャッシュ**はページ内オフセットでキャッシュ探索をTLBと並列化するため高速・エイリアスなしですが、インデックス幅がページ内オフセットに縛られ容量制限があります（P.343）。仮想アドレスキャッシュは**エイリアスが発生**し、直列形は制限なしですが**遅い**です。また表8.1（P.351）の通り、仮想メモリ＝空間的増大・**OS主体**、キャッシュメモリ＝時間的高速化・**ハードウェア主体**です。"},{id:"cs-q25",no:"Q25",category:"ilp-ooo",categoryLabel:"並列処理・OoO",lecture:"第12回",tag:"比較・資源計算",question:"並列度 $P$ の並列パイプラインにおけるハードウェア要件、および VLIW とスーパスカラの比較として**誤っているもの**はどれか。",options:["並列度 $P$ のパイプラインでは、レジスタファイルに「読み出し用 $2P$ 個・書き込み用 $P$ 個」の合計 $3P$ ポートが必要となり、フォワーディングのマルチプレクサ規模は $P^2$ に増大する。","VLIWは1命令（100ビット以上）中に複数演算を詰め込みコンパイラが静的にハザードを解決するため制御ロジックが簡単になるが、プロセッサ構成に固定化され互換性・透過性が失われる。","スーパスカラは逐次形の機械語プログラムを入力とし、命令プリデコード段階でハードウェアが動的に依存関係を検出して並列実行するため、透過性と互換性が維持される。","VLIWは命令フィールドの無駄が一切生じず高いバイナリ互換性を持つのに対し、スーパスカラはコンパイラのみでハザードを検出するためハードウェアが極めて単純である。"],answer:3,explanation:"P.366の比較表の通り、**VLIW**は透過性・互換性が `×`・静的（コンパイラ）並列化・ハード簡単・制御遅延小・**命令フィールドの無駄「有」**（メモリ上で圧縮し解凍）、**スーパスカラ**は透過性・互換性が `○`・動的（ハードウェアのプリデコード）並列化・ハード複雑・制御遅延大・命令フィールドの無駄「無」であり、Dはすべて逆です。"},{id:"cs-q26",no:"Q26",category:"ilp-ooo",categoryLabel:"並列処理・OoO",lecture:"第12回",tag:"静的最適化",question:"コンパイラが行う静的最適化（ループアンローリング・ソフトウェアパイプライニング・トレーススケジューリング）に関する説明として**正しいもの**はどれか。",options:["トレーススケジューリングでは、実行確率の最も高い分岐パス上の基本ブロックを「トレース」として統合し分岐命令を超えた命令移動を行うが、トレース外へ分岐する入口には補正コード（ブックキーピング）を入れる。","ループアンローリングは、1周分のループ本体を細かく分割して分岐命令の数を増やすことで、制御ハザードの影響を軽減する手法である。","ソフトウェアパイプライニングは、同一ループ反復（イテレーション）の内部だけで命令を並べ替え、ループ間をまたぐ命令移動は一切行わない手法である。","基本ブロックとは、サブルーチンの先頭から終了命令まですべての分岐命令を内部に含んだプログラム単位のことである。"],answer:0,explanation:"**トレーススケジューリング**（P.375–377）は最頻パスの基本ブロック（ある分岐直後から次の分岐までの命令列）を統合して**トレース**とし、分岐を超えた命令移動とトレース外入口への補正コード（**ブックキーピング**）挿入を行います。ループアンローリングは複数周を1つにまとめて分岐命令を削減する手法、ソフトウェアパイプライニングは**ループ反復間にまたがって命令を移動**する手法です。"},{id:"cs-q27",no:"Q27",category:"ilp-ooo",categoryLabel:"並列処理・OoO",lecture:"第13回",tag:"依存関係",question:"アウトオブオーダ処理における3種類のデータ依存関係（フロー依存・逆依存・出力依存）と命令ウィンドウに関する記述として**正しいもの**はどれか。",options:["逆依存（WAR）および出力依存（WAW）は「真の依存関係」と呼ばれ、レジスタリネーミングを行っても解消できない。","レジスタリネーミングを行うことでレジスタ数不足に起因する逆依存（WAR）と出力依存（WAW）を解消でき、残るデータハザードは真の依存関係であるフロー依存（RAW）のみとなる。","命令Aが書き込んだ値を後続の命令Bが読み出す関係を「逆依存（WAR）」といい、命令Aが読み出したレジスタに後続の命令Bが書き込む関係を「フロー依存（RAW）」という。","各演算ユニットごとに配置する分散形命令ウィンドウ（リザベーションステーション）は、集中形に比べて動作が遅くなる代わりに全体の回路規模を小さくできる。"],answer:1,explanation:"命令Aが書いた値をBが読む**フロー依存（RAW）**が真の依存関係です。Aが読んだ後にBが書く**逆依存（WAR）**と、Aが書いた後にBがまた書く**出力依存（WAW）**はレジスタ不足による見かけ上の依存であり、**レジスタリネーミングで解消されてハザードはRAWだけになります**（P.392–393）。分散形（リザベーションステーション）は高速動作できる反面、全体の回路規模が大きくなります。"},{id:"cs-q28",no:"Q28",category:"ilp-ooo",categoryLabel:"並列処理・OoO",lecture:"第13回",tag:"リネーミング・性能",question:"ハードウェアによる動的レジスタリネーミング（マッピングテーブル・リオーダバッファ）およびプロセッサ性能指標に関する記述として**誤っているもの**はどれか。",options:["マッピングテーブル方式は、命令中の論理レジスタアドレスを多数の物理レジスタアドレスへ動的に対応付ける方式で、エントリ作成まではインオーダで処理されパイプラインステージが1つ増える。","リオーダバッファ（ROB）方式は、命令ごとのエントリ番号をレジスタアドレスの代わりに使ってWAR/WAWを防ぎ、リタイア（コミット）時に元のプログラム順通りにレジスタファイルへ移すことで実行順の乱れを回復する。","プロセッサの性能は「クロックあたりの平均実行命令数 $\\times$ クロック周波数」で表され、MIPSは1秒間に実行される命令数を百万（$10^6$）単位で表した指標である。","リオーダバッファ（ROB）方式では、演算が完了した命令から順不同のまま即座にレジスタファイル本体を上書きするため、例外発生時のプログラム順序整合性は失われる。"],answer:3,explanation:"リオーダバッファ（ROB）の核心は、演算完了がアウトオブオーダ（順不同）であっても、**リタイア（コミット）時に元のプログラム順番通りにROBからレジスタファイルへ書き戻すことで、例外やプログラムの見かけ上の整合性（実行順の乱れ）を回復する**点にあります（P.401, P.404）。"},{id:"cs-q29",no:"Q29",category:"io-exc",categoryLabel:"入出力・HDD・例外",lecture:"第14回",tag:"計算",question:"シーク時間が **$15\\text{ ms}$**、1トラックあたりの記憶容量が **$25,000\\text{ バイト}$**、回転数が **$6,000\\text{ rpm}$**（回／分）のハードディスクにおいて、**$5,000\\text{ バイト}$** のデータを読み取る場合の平均アクセス時間（オーバーヘッド無視）として**正しいもの**はどれか。",options:["$17\\text{ ms}$","$20\\text{ ms}$","$22\\text{ ms}$","$27\\text{ ms}$"],answer:2,explanation:"講義スライド（P.427–428）と同じ3ステップで求めます。①**シーク時間** $= 15\\text{ ms}$。②**サーチ時間（平均0.5回転）**：$6,000\\text{ rpm} = 100\\text{ 回/秒}$ より1回転は $10\\text{ ms}$、よって平均半回転は **$5\\text{ ms}$**。③**データ伝送時間**：転送速度 $= 25,000\\text{ B} / 10\\text{ ms} = 2,500\\text{ B/ms}$ より、$5,000\\text{ B}$ の転送は $5,000 / 2,500 =$ **$2\\text{ ms}$**。合計 $= 15 + 5 + 2 =$ **$22\\text{ ms}$** です。"},{id:"cs-q30",no:"Q30",category:"io-exc",categoryLabel:"入出力・HDD・例外",lecture:"第14回",tag:"周辺機器・バス",question:"周辺機器（TN型液晶ディスプレイ・磁気ディスク）およびバス・入出力起動方式に関する記述として**正しいもの**はどれか。",options:["TN型液晶ディスプレイでは、偏光方向を直交させた2枚の偏光フィルター間に90度ねじれた液晶を挟み、電圧OFFで光が通過し、電圧ONで液晶分子が直立して光を遮断するシャッター機能を利用する。","複数のアクセスアームが同時に指す同一半径トラックの集合を「クラスタ」と呼び、外周ほど分割数を減らす改良方式を「ゾーンビット記録方式」と呼ぶ。","CPUと周辺装置を接続するバスは複数回路からの同時出力が可能であり、周辺装置との通信はすべてCPUクロックに完全同期して行われる。","ポーリング方式は周辺装置からCPUへ割込み信号を送るため無駄な時間が一切なく、割込み方式はCPUが定期的に見回るため前処理と後処理が非常に軽い。"],answer:0,explanation:"TN型液晶は直交偏光板＋90度ねじれ液晶により「電圧OFF＝光通過、電圧ON＝分子直立で光遮断」のシャッター動作を行います（P.419）。同一半径トラックの集合は**シリンダ**（ゾーンビット記録は外周ほど分割数を増やし高密度化）、バスは**同時出力不可かつCPUクロックと非同期**（P.430）、Dはポーリングと割込みの説明が逆です。"},{id:"cs-q31",no:"Q31",category:"io-exc",categoryLabel:"入出力・HDD・例外",lecture:"第14回",tag:"割込み調停・DMA",question:"割込みの調停方式（アービタ・デイジーチェイン）およびデータ転送方式（メモリマップドI/O・DMA）に関する記述として**誤っているもの**はどれか。",options:["アービタ方式では、同一優先度の複数装置からの割込みをランダムアービタが乱数で選び、異なる優先度間はプライオリティエンコーダが優先度順に選択する。","デイジーチェイン方式はアービタを用いず、CPUからの割込み許可信号をCPUに近い装置から直列に順送りするため、優先度の高い装置が独占する場合がある。","メモリマップドI/Oは周辺装置にメモリアドレスを割り振ってロード／ストア命令で読み書きする方式であり、入出力専用命令方式と同様にCPUを利用したデータ転送である。","DMA転送では、1語を書き込むたびにCPUが介入してDMAC内のMARを1減らし、カウンタ（C）が最大値に達したところで転送を終了する。"],answer:3,explanation:"DMA転送（P.441）では、最初にCPUがDMACの **MAR（開始アドレス）** と **カウンタC（転送量）** を設定した後はCPUがバスアクセスをやめ、DMACがバス主導権を握って主記憶へ書き込むたびに **`MAR` を1増やし、`C` を1減らし、`C = 0` になったところで転送を終了**してバス制御をCPUへ返します。"},{id:"cs-q32",no:"Q32",category:"io-exc",categoryLabel:"入出力・HDD・例外",lecture:"第14回",tag:"例外処理",question:"例外処理の分類・マスクレジスタ・処理手順に関する記述として**正しいもの**はどれか。",options:["マスクレジスタの各ビットは例外の優先度に対応しており、ビットが `1` のときはその例外を受け付けず、そのセットはカーネルプログラムの特権命令でのみ可能である。","システムコール（トラップ）やページフォルトは「プログラム外割込み」に分類され、タイマ割込みや入出力要求は「命令実行による例外」に分類される。","CPUが例外を受け付けた際、実行中プログラムのPCやデータレジスタの退避は行わず、ユーザプログラム自身が直接例外処理を実行する。","複数の例外要因が重なって発生した場合、CPUは最も優先度の低い要因から順番にすべて同時に受け付ける。"],answer:0,explanation:"マスクレジスタ（P.444）は各ビットが優先度に対応し、**`1` のときは受け付けず、カーネルの特権命令のみセット可能**です。システムコールやページフォルトは「命令実行による例外」、タイマ割込み（プロセススイッチ等）や入出力要求は「プログラム外割込み」です。受付時は最高優先度を1つ選び、データレジスタ・PC・状態レジスタ等を退避してから割込みベクタ経由でカーネルを起動します。"}]}},$p=[{id:"electromagnetics",code:"01",name:"電磁気工学",enName:"ELECTROMAGNETICS",accent:"#7dd3fc",statusBadge:"EXAM READY · 過去問2年分 & ◎6大必出 & 4択12問",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-30 12 12)"/></svg>',shortDesc:"過去問2年分（2025・2024）× ノート全18ページ完全統合！0点・減点回避ルール、同軸回路L、◎波動方程式導出と4択12問で高得点を狙えます。",overview:"2025年度・2024年度 期末テスト過去問（生野先生）と授業ノート全18ページ・テキスト第9/10/12章・配布演習（#09・#11）を完全統合した試験得点特化ページです。2年連続出題の「マクスウェル4式・波動方程式導出・同軸往復回路 $L$・交流コンデンサ・太陽光/レーザ」を中心に、0点/減点回避ルールと全問途中式つき解説・直前4択12問を収録しています。",richContent:_p,lectures:[],glossary:[{term:"レンツの法則",desc:"誘導起電力（誘導電流）は、それを引き起こす磁束の変化を妨げる向きに生じるという法則（式の負号に対応）。"},{term:"ローレンツ力 F = q(E + v × B)",desc:"電場と磁場の中で運動する電荷に働く力。単極誘導やスイッチ付き回路の論述の出発点。"},{term:"自己・相互インダクタンス（L, M）",desc:"電流変化に対して自身または他方のコイルに生じる誘導起電力の比例定数。単位はヘンリー [H]。"},{term:"時定数 τ = L / R",desc:"RL回路の過渡現象で電流が定常値の約63.2%（1 - 1/e）に達する、または約36.8%（1/e）に減衰する時間。"},{term:"うず電流・表皮効果",desc:"変化磁場により導体内部に渦状に流れる誘導電流。高周波では内部で打ち消し合い表面付近に集中する。"},{term:"変位電流 I_d = ε₀ dΦ_E/dt",desc:"コンデンサ極板間など伝導電流のない空間で、電場の時間変化が磁場を生む働きを電流とみなしたもの。"},{term:"電磁波の波動方程式と光速 c = 1/√(ε₀μ₀)",desc:"真空中のマクスウェル方程式から導かれる波動方程式。有効数字4桁で 2.998×10⁸ m/s となり光速と一致。過去問では途中式が必須。"},{term:"ポインティング・ベクトル S = (E × B)/μ₀",desc:"電磁場が単位時間に単位面積を通って運ぶエネルギーの流れ [W/m²]。向きは電磁波の進行方向に一致する。"},{term:"電磁場のエネルギー保存則（連続の方程式）",desc:"ジュール熱がない空間で dU_em/dt + ∫ S·n dS = 0（微分形 ∂u_em/∂t + ∇·S = 0）が成り立つという法則。"},{term:"偏光と偏光板（U_e = U₀ cos²θ）",desc:"電磁波の電場振動方向の偏り。偏りのない自然光を偏光板に通すと透過エネルギー（強度）は半分（U₀/2）になる。"},{term:"同軸往復回路の内部インダクタンス（μ₁l / 8π）",desc:"内円柱導体（0 < r < a）では磁束が内側電流 r²/a² としか鎖交しないため部分鎖交磁束 Φ₁ = μ₁Il/(8π)（磁気エネルギーからは L₁ = μ₁l/(8π)）となる。"},{term:"ビオ・サバールの法則と磁気双極子磁場",desc:"軸上磁場 B = μ₀N₁Ia² / [2(a²+r²)^(3/2)] や、xz平面遠方点での Bx = (μ₀Ia²/4r³)(3xz/r²), Bz = (μ₀Ia²/4r³)(2 - 3x²/r²) の導出に用いる基礎法則。"}]},{id:"electronics",code:"02",name:"エレクトロニクスの基礎2",enName:"FUNDAMENTALS OF ELECTRONICS 2",accent:"#93c5fd",statusBadge:"EXAM READY · 全13回 & 過去問/レポート & 4択20問",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h5l3-5v10l-3-5"/><path d="M12 12h8"/><path d="M16 8v8"/></svg>',shortDesc:"統計力学（常盤先生・全13回）と過去問・レポート1全5題を完全収録！証明ドリル4題と4択20問で高得点を狙えます。",overview:"講義資料全13回（担当：常盤和靖 先生／教科書：裳華房『統計力学』岡部豊 著）をもとに、熱力学の復習・マクスウェルの関係式・3大統計集団・固体比熱（デバイの T³ 則）・格子欠陥・ラングミューア吸着・ボース/フェルミ統計・理想フェルミ気体の低温電子比熱までを体系化。2019年度過去問・レポート1公式解答例（全5題）・4択問題演習（全20問）を収録しています。",richContent:xp,lectures:[],glossary:[{term:"エルゴード仮説",desc:"熱平衡状態である物理量の長時間平均が、位相空間における母集団に対する位相平均に等しいという考え方。"},{term:"等確率の原理",desc:"エネルギー一定の孤立系において、実現可能なすべての微視状態が等しい出現確率を持つという統計力学の根本仮定。"},{term:"ボルツマンの関係式 S = k_B ln W(E)",desc:"熱力学的重率（微視状態数）W(E) とエントロピー S を結びつける基本式。スターリングの公式と組んで用いる。"},{term:"マクスウェルの関係式",desc:"U, H, F, G が完全微分であることから導かれる偏微分関係式4式。特に (∂S/∂V)_T = (∂p/∂T)_V は証明問題で最頻出。"},{term:"正準集団（カノニカル）と分配関数 Z",desc:"温度 T・体積 V・粒子数 N 一定の平衡系。Z = Σ g_j e^(−βE_j) から F = −k_B T ln Z, ⟨E⟩ = −∂lnZ/∂β, p = k_B T(∂lnZ/∂V)_T,N を導く。"},{term:"大正準集団（グランドカノニカル）と Z_G",desc:"T, V, 化学ポテンシャル μ 一定（粒子数も変動）の系。Ω = −pV = −k_B T ln Z_G、⟨N⟩ = k_B T(∂lnZ_G/∂μ)_V,T。"},{term:"アインシュタインモデルとデバイの T³ 則",desc:"単一振動数モデルでは低温で指数減衰しすぎるが、デバイモデル（g(ω) ∝ ω²）は低温で C_V ∝ T³ を再現する。"},{term:"フレンケル欠陥の平衡濃度",desc:"原子が格子点から隙間へ移動する欠陥。生成エネルギーを ε とすると平衡数は n ≅ √(NN') exp(−ε / 2k_B T)。"},{term:"ラングミューアの等温吸着式",desc:"固体表面サイトへの分子吸着率を大正準集団で導いた式。低温・高圧ほど吸着が進み高圧極限で1に近づく。"},{term:"ボース粒子とフェルミ粒子",desc:"同種粒子の交換で波動関数が対称ならボース粒子（光子・フォノン・⁴He）、反対称ならフェルミ粒子（電子・陽子・中性子・³He）。"},{term:"パウリの排他原理",desc:"反対称波動関数を持つフェルミ粒子は、同じ1粒子量子状態を2個以上占有できない（最大1個）という原理。"},{term:"熱的ド・ブロイ波長 λ_T とフェルミ縮退",desc:"λ_T = h / √(2πmk_B T)。粒子平均間隔が λ_T より長いと古典近似が成立。低温フェルミ気体では自由度が凍結し C_V = γT となる。"}]},{id:"circuits",code:"03",name:"電気回路2",enName:"ELECTRIC CIRCUITS 2",accent:"#a5f3fc",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h3l2-5 3 10 3-10 2 5h7"/><circle cx="19" cy="12" r="2"/></svg>',shortDesc:"直流・交流回路の解析手法、フェーザ表示、過渡現象の解き方をステップ別に解説します。",overview:"オームの法則・キルヒホッフの法則を出発点に、テブナンの定理、複素数を用いた交流回路計算、RLC回路の過渡応答や周波数特性までを体系的に補足します。",lectures:[{number:"第1回",category:"explanation",categoryLabel:"本編解説",title:"キルヒホッフの法則と回路方程式",summary:"節点電流則（KCL）と閉路電圧則（KVL）の立て方のコツを整理します。",supplement:"複雑な回路でも迷わず立式できるように、基準節点の選び方やループ電流法の使い分けを具体例つきでまとめていきます。"},{number:"補足",category:"supplement",categoryLabel:"発展・補足",title:"交流回路とフェーザ表示のメリット",summary:"三角関数の微分・積分を複素数の四則演算に置き換える考え方を補足します。",supplement:"インダクタ（jωL）とキャパシタ（1/jωC）の位相の進み・遅れを複素平面上で視覚化すると、インピーダンス計算がスムーズになります。"}],glossary:[{term:"インピーダンス Z",desc:"交流回路における電流の流れにくさを複素数で表した量。"},{term:"フェーザ表示",desc:"正弦波交流の振幅と位相を複素ベクトルとして表現する手法。"},{term:"共振周波数",desc:"誘導性リアクタンスと容量性リアクタンスが打ち消し合う周波数。"}]},{id:"electrical-statistics",code:"04",name:"電気統計学",enName:"ELECTRICAL STATISTICS",accent:"#c4b5fd",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19h18"/><path d="M4 17c3 0 4.5-11 8-11s5 11 8 11"/><line x1="12" y1="6" x2="12" y2="19" stroke-dasharray="2 2"/></svg>',shortDesc:"確率分布・データ解析・推定や検定など、工学データの扱い方をわかりやすく補足します。",overview:"測定誤差の扱いや確率変数、正規分布・ポアソン分布などの主要分布、統計的推定・仮説検定まで、電気・電子工学で活きる統計の考え方を整理します。",lectures:[{number:"第1回",category:"explanation",categoryLabel:"本編解説",title:"記述統計とデータのばらつき",summary:"平均・分散・標準偏差の意味と、測定データの整理方法を確認します。",supplement:"標本分散で n ではなく n-1 で割る理由（不偏分散）など、授業中につまずきやすいポイントを具体例で補足していきます。"},{number:"補足",category:"supplement",categoryLabel:"発展・補足",title:"正規分布と標準化の考え方",summary:"異なる尺度のデータを標準正規分布へ変換して確率を読み取る手順を補足します。",supplement:"ノイズ解析や品質管理で頻繁に登場する「±1σ・±2σ・±3σ」の区間確率の感覚を身につけておくと実践で役立ちます。"}],glossary:[{term:"期待値・分散",desc:"確率変数の中心的な値（平均）と、そこからの散らばり具合を表す指標。"},{term:"中心極限定理",desc:"独立な確率変数の和が、サンプル数の増加に伴い正規分布に近づく定理。"},{term:"信頼区間",desc:"標本データから母集団の真のパラメータが含まれると推定される範囲。"}]},{id:"precision-machining",code:"05",name:"精密加工法",enName:"PRECISION MACHINING",accent:"#bae6fd",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1"/></svg>',shortDesc:"切削・研削・微細加工の原理と、高精度なものづくりを支える計測・誤差要因を補足します。",overview:"機械加工の基礎から、研削・研磨・放電加工・レーザー加工などの精密・微細加工技術、加工精度を左右する熱変形や振動要因までをわかりやすく整理します。",lectures:[{number:"第1回",category:"explanation",categoryLabel:"本編解説",title:"精密加工の分類と加工精度の指標",summary:"除去加工・付加加工・変形加工の違いと、寸法公差・表面粗さの基本を整理します。",supplement:"マイクロメートル（μm）やナノメートル（nm）オーダーの精度を実現するために、機械剛性や温度管理がなぜ重要なのかを補足します。"},{number:"補足",category:"supplement",categoryLabel:"発展・補足",title:"切削加工と研削・特殊加工の使い分け",summary:"加工対象（難削材・微細形状など）に応じた最適な加工法の選び方を補足します。",supplement:"工具摩耗やバリの発生メカニズム、放電加工・化学研磨などの非接触・微細加工の特徴を比較表で整理していく予定です。"}],glossary:[{term:"表面粗さ（Ra / Rz）",desc:"加工面の微細な凹凸の大きさを定量的に表す評価指標。"},{term:"寸法公差",desc:"設計寸法に対して許容される誤差の上限・下限の範囲。"},{term:"放電加工（EDM）",desc:"電極と工作物の間に微小な放電を発生させ、硬い金属も高精度に加工する手法。"}]},{id:"computer-system-1",code:"06",name:"コンピュータシステム1",enName:"COMPUTER SYSTEMS 1",accent:"#99f6e4",statusBadge:"EXAM READY · 全14回 & 4択32問",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/></svg>',shortDesc:"数値表現・論理回路・ISA・パイプライン・キャッシュ/仮想記憶・OoO・入出力まで、全14回資料と4択32問を完全収録。",overview:"第1回〜第14回の授業資料（全444スライド）をもとに、2の補数・IEEE 754・論理回路・命令セット（R/I/A型）・4段パイプライン・キャッシュと仮想記憶（TLB）・スーパスカラ/アウトオブオーダ処理・入出力（HDD計算・DMA・例外処理）までを体系的に解説し、即座に理解度を確認できる4択問題演習（全32問）を備えた試験対策ページです。",richContent:bp,lectures:[],glossary:[{term:"2の補数とオーバーフロー判定",desc:"全ビット反転＋1で負数を表す方式（8bitで -128〜+127）。MSBからの桁上がりは無視し、同符号加算でMSBが反転したときのみオーバーフロー。"},{term:"IEEE 754 と非正規化数",desc:"単精度は符号1・指数8（バイアス127）・仮数23bit。exp=0 の非正規化数は (-1)^s × 2^(-126) × (0.0 + frac) で表す。"},{term:"情報落ち・桁落ち",desc:"大小差が極端な加減算で小さい数が失われるのが「情報落ち」、ほぼ等しい数の減算で有効桁が激減するのが「桁落ち」。"},{term:"SRAM・DRAM と3ポートレジスタ",desc:"SRAM（4〜6Tr FF・高速・キャッシュ/レジスタ用）に対し、DRAM（1Tr+1C・要リフレッシュ・主記憶用）。レジスタファイルは読出2＋書込1の3ポート構成。"},{term:"R型・I型・A型命令とエンディアン",desc:"本講義の32bit命令3形式（j/jalはA型でR31に戻り番地保存、jrはR型）。Bigは上位バイトから、Littleは下位バイトから若い番地へ格納。"},{term:"4段パイプライン（F・D・E・W）",desc:"本講義独自の4段構成。Dステージにメモリアドレス加算があるため add 直後の lw（ベース参照）はフォワーディングのみでは間に合わず命令スケジューリングを併用。"},{term:"ライトスルーとライトバック",desc:"毎回主記憶へも書くライトスルー（ライトバッファ併用）と、ライン追出し時のみまとめて書戻すライトバック。命令キャッシュは書戻し機構不要。"},{term:"連想度（L = S × A）とLRU",desc:"総ライン数 L = セット数 S × 連想度 A（A=1がダイレクトマップ、S=1がフルアソシアティブ）。追出しには最も長く未使用のラインを選ぶLRU等を使う。"},{term:"TLB と並列形物理アドレスキャッシュ",desc:"TLBはページテーブル専用のフルアソシアティブキャッシュ。ページ内オフセットでキャッシュをTLBと並列探索することで高速かつエイリアスなしを実現。"},{term:"VLIW とスーパスカラ",desc:"コンパイラが静的に複数演算を長大命令へ束ねるVLIW（互換性×・ハード簡単）と、ハードがプリデコードで動的に並列発行するスーパスカラ（互換性○・ハード複雑）。"},{term:"レジスタリネーミングとROB",desc:"逆依存（WAR）と出力依存（WAW）を解消しRAWのみにする技術。リオーダバッファ（ROB）はOoO完了した結果をリタイア時に元の順序でコミットする。"},{term:"DMA とマスクレジスタ",desc:"DMACがCPUを介さず主記憶⇔周辺装置間を直接転送（1語ごとにMAR+1, C-1）。マスクレジスタはビット1で該当優先度の例外受付を禁止する（特権命令のみ変更可）。"}]},{id:"programming-practice-2",code:"07",name:"プログラミング実習2",enName:"PROGRAMMING PRACTICE 2",accent:"#86efac",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><polyline points="8 8 4 12 8 16"/><polyline points="16 8 20 12 16 16"/><line x1="13.5" y1="6" x2="10.5" y2="18"/></svg>',shortDesc:"実践的なプログラム設計・データ構造・デバッグの進め方をコード例とともに補足します。",overview:"関数分割や構造体・ポインタ・配列処理、アルゴリズムの実装、エラー原因の切り分け方まで、実習課題を進めるうえで役立つ実践的なポイントを解説・補足するページです。",lectures:[{number:"第1回",category:"explanation",categoryLabel:"本編解説",title:"プログラム設計と関数分割の基本",summary:"処理を小さな関数に整理し、読みやすく再利用しやすいコードを書くコツを整理します。",supplement:"引数と戻り値の設計方法や、変数のスコープ（有効範囲）を意識することで、バグの少ない実装ができるようになります。"},{number:"補足",category:"supplement",categoryLabel:"発展・補足",title:"つまずきやすいエラーとデバッグの進め方",summary:"コンパイルエラー・実行時エラーの読み取り方と、原因を特定する手順を補足します。",supplement:"エラーメッセージの行番号を確認する習慣や、途中経過の変数を出力して期待値と比較する切り分け手法をまとめていきます。"}],glossary:[{term:"スコープ（有効範囲）",desc:"変数や関数を参照できる範囲のこと。ローカル変数とグローバル変数の違いに注意。"},{term:"デバッグ",desc:"プログラムの不具合（バグ）の原因を特定し、正しく動作するように修正する作業。"},{term:"アルゴリズム",desc:"ある問題を解決するための計算手順や処理の流れを体系化したもの。"}]},{id:"information-theory",code:"08",name:"情報理論",enName:"INFORMATION THEORY",accent:"#f9a8d4",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="7" height="14" rx="1.5"/><path d="M14 7h7M14 12h7M14 17h5"/><path d="M6.5 9v6"/></svg>',shortDesc:"情報量・エントロピー・情報源符号化（ハフマン符号等）・通信路容量と誤り訂正符号の基礎を整理します。",overview:"シャノンの情報理論を出発点に、自己情報量・エントロピー・相互情報量の定義から、クラフトの不等式やハフマン符号などの情報源符号化、通信路容量と誤り訂正符号の基礎までを体系的にまとめるページです。",lectures:[{number:"第1回",category:"explanation",categoryLabel:"本編解説",title:"自己情報量とエントロピー（平均情報量）の基礎",summary:"事象の生起確率から情報量を定義し、情報源の不確かさを表すエントロピーの性質を整理します。",supplement:"対数の底に 2 を用いるビット（bit）単位の扱いと、条件付きエントロピー・結合エントロピー・相互情報量の関係を図式（ベン図）で直観的に理解するのがポイントです。"},{number:"補足",category:"supplement",categoryLabel:"発展・補足",title:"情報源符号化と通信路符号化の考え方",summary:"データ圧縮（ハフマン符号・シャノン-ファノ符号）と雑音下での信頼性向上（通信路容量・誤り訂正）の違いを補足します。",supplement:"平均符号長の下限を与えるシャノンの情報源符号化定理と、誤り確率を任意に小さくできる通信路符号化定理の対比を押さえておくと全体像がつかめます。"}],glossary:[{term:"エントロピー H(X)",desc:"情報源が出力する記号1個あたりの平均情報量。確率分布が一様なときに最大となる。"},{term:"相互情報量 I(X; Y)",desc:"一方の確率変数 Y を観測することで得られる、もう一方 X に関する情報量。通信路容量の定義に用いる。"},{term:"ハフマン符号",desc:"出現確率の高い記号に短い符号語を割り当てることで平均符号長を最小化する代表的な最適接頭符号。"}]}],no={scatter:"01 // CONVERGENCE",sphere:"01 // LUMINOUS SPHERE",collapse:"02 // SINGULARITY",explode:"03 // EMERGENCE",whale:"04 // COMPLETE"},vp=document.getElementById("whale-canvas"),ro=document.getElementById("phase-label"),ao=document.getElementById("intro-progress-fill"),Zr=document.getElementById("skip-btn"),tr=document.getElementById("subjects-grid"),yp=new gp(vp,{onPhaseChange(n){ro&&no[n]&&(ro.textContent=no[n])},onProgress(n){ao&&(ao.style.width=`${Math.round(n*100)}%`)},onIntroComplete(){document.body.classList.remove("intro-active")}});Zr==null||Zr.addEventListener("click",()=>{yp.skipToWhale()});const er=document.getElementById("mobile-menu-btn"),ji=document.getElementById("mobile-drawer");if(er&&ji){const n=()=>{ji.hidden=!0,er.setAttribute("aria-expanded","false")};er.addEventListener("click",t=>{t.stopPropagation();const e=ji.hidden;ji.hidden=!e,er.setAttribute("aria-expanded",String(e))}),document.addEventListener("click",t=>{!ji.hidden&&!t.target.closest(".mobile-nav-wrap")&&n()}),document.addEventListener("keydown",t=>{t.key==="Escape"&&!ji.hidden&&n()})}const Sp=["subject-card--featured","subject-card--span2","subject-card--span2","subject-card--span2","subject-card--span2","subject-card--span2","subject-card--span2","subject-card--span2"],Mp=`
  <svg class="featured-art" viewBox="0 0 260 170" fill="none" aria-hidden="true">
    <path d="M20 85 C70 20, 190 20, 240 85" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 4" />
    <path d="M20 85 C85 45, 175 45, 240 85" stroke="currentColor" stroke-width="1" />
    <path d="M20 85 C70 150, 190 150, 240 85" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 4" />
    <path d="M20 85 C85 125, 175 125, 240 85" stroke="currentColor" stroke-width="1" />
    <circle cx="70" cy="85" r="5" fill="currentColor" opacity="0.7" />
    <circle cx="190" cy="85" r="5" fill="currentColor" opacity="0.7" />
  </svg>
`;if(tr){tr.innerHTML=$p.map((t,e)=>{const i=Sp[e]||"subject-card--span2",r=e===0;return`
      <a
        href="./subject.html?id=${encodeURIComponent(t.id)}"
        class="subject-card ${i}"
        style="--card-accent: ${t.accent}; transition-delay: ${Math.min(e*65,360)}ms;"
      >
        <span class="card-watermark" aria-hidden="true">${t.code}</span>
        ${r?Mp:""}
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
    `}).join(""),tr.querySelectorAll(".subject-card").forEach(t=>{t.addEventListener("pointermove",e=>{const i=t.getBoundingClientRect();t.style.setProperty("--mx",`${e.clientX-i.left}px`),t.style.setProperty("--my",`${e.clientY-i.top}px`)})});const n=tr.querySelectorAll(".subject-card");if("IntersectionObserver"in window){const t=new IntersectionObserver(e=>{e.forEach(i=>{i.isIntersecting&&(i.target.classList.add("is-visible"),t.unobserve(i.target))})},{threshold:.12});n.forEach(e=>t.observe(e))}else n.forEach(t=>t.classList.add("is-visible"))}
